import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { PROJECTS_DATA } from '../../config/projectsData';
import { createPlanetTexture, createRingTexture } from './planetTextures';

/**
 * 3D Project Galaxy Canvas (Three.js)
 * Implements the refined 3D Tilted Elliptical Orbit with Continuous Dynamic Planet Scaling:
 * - Single orbital angle as the single source of truth for all 5 planets
 * - Visibly tilted 3D elliptical orbit (26.4° perspective tilt)
 * - Continuous depth-based planet scaling:
 *     * Front: 1.15–1.20 (prominent, largest, radiant glow)
 *     * Side: 0.75–0.85 (medium)
 *     * Back: 0.45–0.52 (smallest, recessed in depth)
 * - Smooth manual drag rotation with inertia and damping
 * - Gentle auto-rotation that pauses during user interaction
 * - Raycaster click to smoothly rotate clicked planet to front-center
 * - Real-time 2D screen coordinate projection for HUD labels
 */

export const GalaxyCanvas = ({ activeProjectId, onSelectProject, onLabelsUpdate }) => {
  const mountRef = useRef(null);

  // Single source of truth for orbital motion
  const stateRef = useRef({
    orbitAngle: 0,
    targetOrbitAngle: 0,
    isAnimatingToTarget: false,
    dragVelocity: 0,
    isDragging: false,
    lastPointerX: 0,
    lastInteractionTime: Date.now(),
    autoRotateSpeed: 0.0045, // Slightly faster, smooth cinematic orbital motion
    activeId: activeProjectId || 'guardiantwin',
  });

  // Calculate target orbital angle when activeProjectId prop changes (e.g. from buttons or initial load)
  useEffect(() => {
    if (activeProjectId) {
      stateRef.current.activeId = activeProjectId;
      const index = PROJECTS_DATA.findIndex((p) => p.id === activeProjectId);
      if (index !== -1) {
        const step = (Math.PI * 2) / PROJECTS_DATA.length;
        // For planet at index to be at the front (phi = 0), we want:
        // (targetAngle + index * step) % (2pi) = 0  => targetAngle = -index * step
        const desiredTarget = -index * step;
        const currentAngle = stateRef.current.orbitAngle;

        // Find shortest rotational path
        let delta = (desiredTarget - currentAngle) % (Math.PI * 2);
        if (delta > Math.PI) delta -= Math.PI * 2;
        if (delta < -Math.PI) delta += Math.PI * 2;

        stateRef.current.targetOrbitAngle = currentAngle + delta;
        stateRef.current.isAnimatingToTarget = true;
      }
    }
  }, [activeProjectId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
    // Responsive camera zoom: adapts on narrow/mobile viewports so the entire orbit remains centered and visible
    const updateCameraDistance = (w, h) => {
      const aspect = w / h;
      camera.aspect = aspect;
      if (aspect < 1.7) {
        const factor = Math.min(1.7 / Math.max(aspect, 0.45), 2.2);
        camera.position.set(0, 5.8 * Math.min(factor, 1.25), 25.5 * factor);
      } else {
        camera.position.set(0, 5.8, 25.5);
      }
      camera.lookAt(0, 1.3, 0);
      camera.updateProjectionMatrix();
    };
    updateCameraDistance(width, height);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // 3. Lighting (Directional Key Light + Violet Rim Light + Ambient Space Fill)
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.9);
    sunLight.position.set(20, 22, 28);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x9b83d5, 1.8);
    rimLight.position.set(-25, -12, -22);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.85);
    fillLight.position.set(12, -18, 18);
    scene.add(fillLight);

    const ambientLight = new THREE.AmbientLight(0x182038, 1.2);
    scene.add(ambientLight);

    // 4. Orbital Ring Geometry (Prominent & Spacious 3D Ellipse)
    // Tilted around X-axis: spacious radius horizontally and vertically centered
    const ORBIT_RX = 16.8; // Wide, prominent horizontal radius
    const ORBIT_RZ = 7.0;  // Prominent depth curve
    const TILT_X = 0.28;   // ~16.0 degrees gentle tilt

    const orbitGroup = new THREE.Group();
    orbitGroup.position.y = 1.6; // Elevated to maintain generous clearance from bottom panel
    orbitGroup.rotation.x = TILT_X;
    scene.add(orbitGroup);

    // Smooth continuous elliptical ring curve
    const ringCurvePoints = [];
    const segments = 180;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      ringCurvePoints.push(
        new THREE.Vector3(Math.sin(theta) * ORBIT_RX, 0, Math.cos(theta) * ORBIT_RZ)
      );
    }
    const ringGeometry = new THREE.BufferGeometry().setFromPoints(ringCurvePoints);
    const ringMaterial = new THREE.LineBasicMaterial({
      color: 0x9b83d5,
      transparent: true,
      opacity: 0.42,
      linewidth: 1.5,
    });
    const orbitRingLine = new THREE.Line(ringGeometry, ringMaterial);
    orbitRingLine.renderOrder = 0;
    orbitGroup.add(orbitRingLine);

    // Luminous beads along the ring path
    const beadGeo = new THREE.SphereGeometry(0.08, 12, 12);
    const beadMat = new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.8 });
    for (let b = 0; b < 20; b++) {
      const beadTheta = (b / 20) * Math.PI * 2;
      const beadMesh = new THREE.Mesh(beadGeo, beadMat);
      beadMesh.position.set(
        Math.sin(beadTheta) * ORBIT_RX,
        0,
        Math.cos(beadTheta) * ORBIT_RZ
      );
      orbitGroup.add(beadMesh);
    }

    // 5. Build 3D Planets along the single orbit path
    const planetMeshes = [];
    const guardianRingTex = createRingTexture();
    const step = (Math.PI * 2) / PROJECTS_DATA.length; // 72 degrees

    PROJECTS_DATA.forEach((project, idx) => {
      const theme = project.planetTheme;
      const baseRadius = theme.radius || 1.2;
      const texture = createPlanetTexture(theme);

      // Planet Sphere
      const sphereGeo = new THREE.SphereGeometry(baseRadius, 64, 64);
      const sphereMat = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.6,
        metalness: 0.18,
        emissive: new THREE.Color(theme.emissive),
        emissiveIntensity: 0.28,
      });

      const mesh = new THREE.Mesh(sphereGeo, sphereMat);
      mesh.userData = { id: project.id, baseRadius, index: idx };
      mesh.renderOrder = 1;

      // Outer atmospheric glow layer
      const glowGeo = new THREE.SphereGeometry(baseRadius * 1.05, 32, 32);
      const glowMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(theme.glowColor || theme.color),
        transparent: true,
        opacity: 0.2,
        side: THREE.BackSide,
      });
      const glowMesh = new THREE.Mesh(glowGeo, glowMat);
      mesh.add(glowMesh);

      // Planetary Ring for GuardianTwin
      let ringMesh = null;
      if (theme.hasRing) {
        const ringGeo = new THREE.RingGeometry(baseRadius * 1.25, baseRadius * 1.75, 64);
        const ringMat = new THREE.MeshStandardMaterial({
          map: guardianRingTex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.85,
          roughness: 0.7,
        });
        ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2.25;
        ringMesh.rotation.y = 0.22;
        mesh.add(ringMesh);
      }

      mesh.rotation.z = 0.16;
      orbitGroup.add(mesh);

      planetMeshes.push({
        project,
        mesh,
        glowMesh,
        glowMat,
        sphereMat,
        ringMesh,
        baseIndex: idx,
        baseRadius,
      });
    });

    // 6. Active Indicator Diamond Marker (3D octahedron above front planet)
    const markerGeo = new THREE.OctahedronGeometry(0.25, 0);
    const markerMat = new THREE.MeshBasicMaterial({ color: 0xc084fc });
    const topMarkerMesh = new THREE.Mesh(markerGeo, markerMat);
    scene.add(topMarkerMesh);

    // Initial positioning: set currently active project to front-center (phi = 0)
    const targetInitialIndex = PROJECTS_DATA.findIndex((p) => p.id === activeProjectId);
    const initialOrbitOffset = -(targetInitialIndex >= 0 ? targetInitialIndex : 0) * step;
    stateRef.current.orbitAngle = initialOrbitOffset;
    stateRef.current.targetOrbitAngle = initialOrbitOffset;

    // 7. Raycaster for Planet Hover and Click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const getPointerPos = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const rect = container.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * 2 - 1,
        y: -((clientY - rect.top) / rect.height) * 2 + 1,
        clientX,
        clientY,
      };
    };

    let isPointerDown = false;
    let downPointerX = 0;
    let downTime = 0;

    const onPointerDown = (e) => {
      isPointerDown = true;
      stateRef.current.isDragging = true;
      stateRef.current.isAnimatingToTarget = false;
      stateRef.current.dragVelocity = 0;

      const pos = getPointerPos(e);
      stateRef.current.lastPointerX = pos.clientX;
      downPointerX = pos.clientX;
      downTime = Date.now();
      stateRef.current.lastInteractionTime = Date.now();
    };

    const onPointerMove = (e) => {
      const pos = getPointerPos(e);
      pointer.x = pos.x;
      pointer.y = pos.y;

      if (isPointerDown) {
        const deltaX = pos.clientX - stateRef.current.lastPointerX;
        stateRef.current.lastPointerX = pos.clientX;
        // Sensitivity maps horizontal pixels to orbital angle rotation
        const deltaAngle = deltaX * 0.0042;
        stateRef.current.orbitAngle += deltaAngle;
        stateRef.current.dragVelocity = deltaAngle * 0.85;
        stateRef.current.lastInteractionTime = Date.now();
      } else {
        raycaster.setFromCamera(pointer, camera);
        const intersects = raycaster.intersectObjects(
          planetMeshes.map((p) => p.mesh),
          false
        );
        container.style.cursor = intersects.length > 0 ? 'pointer' : 'grab';
      }
    };

    const onPointerUp = (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      stateRef.current.isDragging = false;
      container.style.cursor = 'grab';

      const pos = getPointerPos(e);
      const moveDist = Math.abs(pos.clientX - downPointerX);
      const duration = Date.now() - downTime;

      // Click detected (short tap without drag)
      if (moveDist < 8 && duration < 350) {
        raycaster.setFromCamera(pointer, camera);
        const intersects = raycaster.intersectObjects(
          planetMeshes.map((p) => p.mesh),
          false
        );
        if (intersects.length > 0) {
          const clickedPlanetId = intersects[0].object.userData.id;
          const targetIndex = PROJECTS_DATA.findIndex((p) => p.id === clickedPlanetId);
          if (targetIndex !== -1) {
            // Target angle to rotate clicked planet to front (phi = 0)
            const currentAngle = stateRef.current.orbitAngle;
            const desiredTarget = -targetIndex * step;
            let delta = (desiredTarget - currentAngle) % (Math.PI * 2);
            if (delta > Math.PI) delta -= Math.PI * 2;
            if (delta < -Math.PI) delta += Math.PI * 2;

            stateRef.current.targetOrbitAngle = currentAngle + delta;
            stateRef.current.isAnimatingToTarget = true;
            stateRef.current.lastInteractionTime = Date.now();

            if (onSelectProject) {
              onSelectProject(PROJECTS_DATA[targetIndex]);
            }
          }
        }
      } else {
        // On drag release, snap gently to nearest of the 5 planet positions
        const currentAngle = stateRef.current.orbitAngle;
        const normalizedAngle = (-currentAngle) % (Math.PI * 2);
        const positiveAngle = normalizedAngle < 0 ? normalizedAngle + Math.PI * 2 : normalizedAngle;
        const nearestIndex = Math.round(positiveAngle / step) % PROJECTS_DATA.length;

        const desiredTarget = -nearestIndex * step;
        let delta = (desiredTarget - currentAngle) % (Math.PI * 2);
        if (delta > Math.PI) delta -= Math.PI * 2;
        if (delta < -Math.PI) delta += Math.PI * 2;

        stateRef.current.targetOrbitAngle = currentAngle + delta;
        stateRef.current.isAnimatingToTarget = true;
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // 8. Resize Handling with ResizeObserver
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        renderer.setSize(w, h);
        updateCameraDistance(w, h);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    // 9. Animation Loop with Continuous Depth-Based Planet Scaling & Viewport Intersection Throttling
    let lastNotifiedActiveId = '';
    let isVisible = true;

    const animate = () => {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }
      animationFrameId = requestAnimationFrame(animate);

      const state = stateRef.current;
      const now = Date.now();
      const timeSinceInteraction = now - state.lastInteractionTime;

      // Handle rotation interpolation or drag velocity
      if (!state.isDragging) {
        if (state.isAnimatingToTarget) {
          const diff = state.targetOrbitAngle - state.orbitAngle;
          if (Math.abs(diff) < 0.001) {
            state.orbitAngle = state.targetOrbitAngle;
            state.isAnimatingToTarget = false;
          } else {
            state.orbitAngle += diff * 0.085;
          }
        } else {
          // Inertia damping
          if (Math.abs(state.dragVelocity) > 0.0001) {
            state.orbitAngle += state.dragVelocity;
            state.dragVelocity *= 0.92;
          }

          // Slow automatic orbital rotation resumes smoothly 2.5s after interaction
          if (timeSinceInteraction > 2500) {
            const blendFactor = Math.min((timeSinceInteraction - 2500) / 2000, 1);
            state.orbitAngle -= state.autoRotateSpeed * blendFactor;
          }
        }
      }

      // Update All 5 Planets from the Single Orbital Angle (theta)
      const currentOrbitAngle = state.orbitAngle;
      const labelsData = [];
      let frontPlanet = null;
      let maxFrontness = -999;

      planetMeshes.forEach((item) => {
        // Individual planet orbital angle
        const phi = currentOrbitAngle + item.baseIndex * step;

        // Position on the tilted orbital ellipse (local coordinates inside tilted orbitGroup)
        const x = Math.sin(phi) * ORBIT_RX;
        const z = Math.cos(phi) * ORBIT_RZ; // +z is front (closer), -z is back (further)
        const y = 0;

        item.mesh.position.set(x, y, z);

        // Continuous planetary axial spin
        item.mesh.rotation.y += 0.012;

        // --- DYNAMIC PLANET SCALING ---
        // Normalized depth along the orbit:
        // cos(phi) = 1.0 (Front) -> t = 1.0
        // cos(phi) = 0.0 (Sides) -> t = 0.5
        // cos(phi) = -1.0 (Back)  -> t = 0.0
        const t = (Math.cos(phi) + 1) / 2;

        // Front planet reaches 1.50x prominence; sides are ~0.86x; back planets recede to 0.44x
        const scaleMultiplier = 0.44 + 1.06 * Math.pow(t, 1.35);
        item.mesh.scale.set(scaleMultiplier, scaleMultiplier, scaleMultiplier);

        // Visual emphasis on front planet (glowing atmospheric corona & emissive boost)
        item.sphereMat.emissiveIntensity = 0.16 + 0.44 * Math.pow(t, 1.4);
        item.glowMat.opacity = 0.08 + 0.32 * Math.pow(t, 1.4);

        // World position & camera projection
        const worldPos = new THREE.Vector3();
        item.mesh.getWorldPosition(worldPos);

        // Track front-most planet
        if (Math.cos(phi) > maxFrontness) {
          maxFrontness = Math.cos(phi);
          frontPlanet = item;
        }

        // Project 2D coordinates for HUD labels
        const screenPos = worldPos.clone().project(camera);
        const screenX = (screenPos.x * 0.5 + 0.5) * width;
        // Clamp screenX to keep labels safely inside the stage container (no edge cutoff)
        const halfLabelWidth = 95;
        const clampedX = Math.max(halfLabelWidth, Math.min(width - halfLabelWidth, screenX));

        // Anchor label cleanly below the scaled planet sphere
        const labelWorldPos = worldPos.clone();
        labelWorldPos.y -= item.baseRadius * scaleMultiplier + 0.65;
        const screenLabelPos = labelWorldPos.clone().project(camera);
        const rawScreenY = (-(screenLabelPos.y * 0.5) + 0.5) * height;

        // Clamp screenY strictly within the stage so labels never dip into the project card below
        const screenY = Math.min(height - 48, Math.max(30, rawScreenY));

        // Labels are shown for front and side planets (t > 0.28)
        // Receding back planets have labels hidden to preserve clean space depth
        labelsData.push({
          id: item.project.id,
          name: item.project.name,
          subtitle: item.project.subtitle,
          x: clampedX,
          y: screenY,
          depthZ: worldPos.z,
          visible: screenPos.z < 1.0 && t > 0.28,
          isFront: false,
          scale: scaleMultiplier,
        });
      });

      // Update front-most planet highlights and top indicator marker
      if (frontPlanet) {
        const activeLabel = labelsData.find((l) => l.id === frontPlanet.project.id);
        if (activeLabel) {
          activeLabel.isFront = true;
        }

        // Position top indicator diamond directly above the front-facing planet
        const frontWorld = new THREE.Vector3();
        frontPlanet.mesh.getWorldPosition(frontWorld);
        const frontScale = frontPlanet.mesh.scale.x;

        topMarkerMesh.position.set(
          frontWorld.x,
          frontWorld.y + frontPlanet.baseRadius * frontScale + 0.95,
          frontWorld.z
        );
        topMarkerMesh.rotation.y += 0.035;
        topMarkerMesh.rotation.x += 0.02;

        // Notify parent if active front planet changed while user is manually dragging orbit
        if (stateRef.current.isDragging && frontPlanet.project.id !== lastNotifiedActiveId) {
          lastNotifiedActiveId = frontPlanet.project.id;
          if (onSelectProject) {
            onSelectProject(frontPlanet.project);
          }
        }
      }

      // Send 2D HUD label coordinates to parent
      if (onLabelsUpdate) {
        onLabelsUpdate(labelsData);
      }

      renderer.render(scene, camera);
    };

    // Pause WebGL rendering loop when Galaxy is outside viewport
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animationFrameId) {
          animationFrameId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    animationFrameId = requestAnimationFrame(animate);

    // 10. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      intersectionObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      guardianRingTex.dispose();
    };
  }, [onSelectProject, onLabelsUpdate]);

  return <div ref={mountRef} className="galaxy-three-canvas-container" />;
};
