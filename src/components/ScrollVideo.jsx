import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export const ScrollVideo = forwardRef(({ onVideoLoaded, onSeekUpdate, isAudioEnabled }, ref) => {
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const [videoDuration, setVideoDuration] = useState(0);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const targetTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const rafIdRef = useRef(null);
  const lastSetTimeRef = useRef(-1);

  // Keep callback refs stable to prevent unneeded effect re-runs
  const onVideoLoadedRef = useRef(onVideoLoaded);
  onVideoLoadedRef.current = onVideoLoaded;
  const onSeekUpdateRef = useRef(onSeekUpdate);
  onSeekUpdateRef.current = onSeekUpdate;

  // Map scroll progress to video time with a dedicated complete freeze on the cockpit frame
  const calculateVideoTime = (progress) => {
    const {
      cockpitZoneStartProgress,
      cockpitZoneEndProgress,
      cockpitHoldVideoTime,
      heroApproachEndProgress,
      holdFrameTime,
    } = PORTFOLIO_CONFIG.videoConfig;

    const effectiveDuration = videoDuration || holdFrameTime || 23.76;
    const maxTime =
      holdFrameTime && holdFrameTime <= effectiveDuration
        ? holdFrameTime
        : Math.max(0, effectiveDuration - 0.05);

    if (progress <= 0) {
      return 0;
    }

    // Stage 1: Space Flight (0.00 to 0.40 progress -> 0.0s to 14.45s)
    if (progress <= cockpitZoneStartProgress) {
      const norm = progress / cockpitZoneStartProgress;
      return norm * cockpitHoldVideoTime;
    }

    // Stage 2: Cockpit Freeze / Hold Zone (0.40 to 0.58 progress)
    // The video frame is 100% frozen on the cockpit shot even as the user continues scrolling!
    if (progress <= cockpitZoneEndProgress) {
      return cockpitHoldVideoTime;
    }

    // Stage 3: Landing Ramp & Character Approach (0.58 to 0.74 progress -> 14.45s to 21.9s)
    if (progress < heroApproachEndProgress) {
      const norm =
        (progress - cockpitZoneEndProgress) /
        (heroApproachEndProgress - cockpitZoneEndProgress);
      return cockpitHoldVideoTime + norm * (maxTime - cockpitHoldVideoTime);
    }

    // Stage 4: Hold on Final Hero Frame (0.74 to 1.0)
    return maxTime;
  };

  useImperativeHandle(ref, () => ({
    seekToProgress: (progress) => {
      if (!videoRef.current) return;
      const targetTime = calculateVideoTime(progress);
      targetTimeRef.current = targetTime;
    },
    getVideoElement: () => videoRef.current,
    getAudioElement: () => audioRef.current,
    getDuration: () => videoDuration,
    jumpToTime: (time) => {
      if (videoRef.current) {
        targetTimeRef.current = time;
        videoRef.current.currentTime = time;
      }
    },
  }));

  // Manage independent continuous background audio (uninterrupted by scroll scrubbing)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isAudioEnabled) {
      audio.volume = 0.8;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((e) => {
          console.warn('Audio play waiting for interaction:', e);
        });
      }
    } else {
      audio.pause();
    }
  }, [isAudioEnabled]);

  // Video metadata and readiness: Attach ONCE on mount, NEVER reset currentTime to 0 during scroll!
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      if (video.duration && !isNaN(video.duration)) {
        setVideoDuration(video.duration);
        // Do NOT force video.currentTime = 0; preserve wherever the user has already scrolled!
        if (targetTimeRef.current > 0) {
          video.currentTime = targetTimeRef.current;
        }
      }
    };

    const handleCanPlay = () => {
      setIsVideoReady(true);
      if (onVideoLoadedRef.current) {
        onVideoLoadedRef.current(video.duration || 0);
      }
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      if (onSeekUpdateRef.current) {
        onSeekUpdateRef.current(video.currentTime);
      }
    };

    const handleError = (error) => {
      console.warn('Video load error fallback:', error);
      setVideoError(true);
      setIsVideoReady(true);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('error', handleError);

    if (video.readyState >= 1 && video.duration) {
      handleLoadedMetadata();
    }
    if (video.readyState >= 3) {
      handleCanPlay();
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('error', handleError);
    };
  }, []); // Run once on mount!

  // High performance RAF loop for smooth seeking with failsafe unlock
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let seekTimeout = null;

    const renderLoop = () => {
      const targetTime = targetTimeRef.current;

      // Only seek if video is ready (readyState >= 2: HAVE_CURRENT_DATA)
      if (video.readyState >= 2) {
        const diff = Math.abs(video.currentTime - targetTime);

        // Threshold of 0.02s (~1 frame at 50fps) prevents redundant decodes
        if (!isSeekingRef.current && diff > 0.02) {
          if (Math.abs(lastSetTimeRef.current - targetTime) > 0.01) {
            isSeekingRef.current = true;
            lastSetTimeRef.current = targetTime;

            if (typeof video.fastSeek === 'function' && diff > 0.3) {
              video.fastSeek(targetTime);
            } else {
              video.currentTime = targetTime;
            }

            // Failsafe: clear isSeekingRef after 100ms in case 'seeked' event is delayed
            if (seekTimeout) clearTimeout(seekTimeout);
            seekTimeout = setTimeout(() => {
              isSeekingRef.current = false;
            }, 100);
          }
        }
      }

      rafIdRef.current = requestAnimationFrame(renderLoop);
    };

    rafIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (seekTimeout) {
        clearTimeout(seekTimeout);
      }
    };
  }, []);

  return (
    <>
      {/* Visual Video Element - Always muted to prevent audio stutter during scroll scrubbing */}
      <video
        ref={videoRef}
        className="hero-video-element"
        src={PORTFOLIO_CONFIG.videoConfig.src}
        muted
        playsInline
        preload="auto"
        tabIndex={-1}
        aria-hidden="true"
      />

      {/* Independent Soundtrack Audio Element - Plays continuously when audio is turned ON */}
      <audio
        ref={audioRef}
        src={PORTFOLIO_CONFIG.videoConfig.src}
        loop
        preload="auto"
      />

      {videoError && (
        <div
          className="hero-video-fallback"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/hero-fallback.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 2,
          }}
          aria-label="Planet Slikzrena Cinematic Background"
        />
      )}
    </>
  );
});

ScrollVideo.displayName = 'ScrollVideo';
