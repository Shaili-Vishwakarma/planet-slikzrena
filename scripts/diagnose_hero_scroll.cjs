const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => console.log('BROWSER LOG:', msg.type(), msg.text()));
  page.on('pageerror', err => console.error('BROWSER ERROR:', err));

  console.log('Navigating to http://localhost:3001/ ...');
  await page.goto('http://localhost:3001/', { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 2000));

  // Inspect video element status
  const videoStatus = await page.evaluate(() => {
    const video = document.querySelector('video.hero-video-element');
    return {
      duration: video ? video.duration : null,
      readyState: video ? video.readyState : null,
      currentTime: video ? video.currentTime : null,
      paused: video ? video.paused : null,
      seeking: video ? video.seeking : null,
      src: video ? video.currentSrc : null,
    };
  });
  console.log('Initial video status:', videoStatus);

  // Let's attach a listener in page to record scroll events and video currentTime over time
  await page.evaluate(() => {
    window.__scrollLog = [];
    const video = document.querySelector('video.hero-video-element');
    let lastY = 0;
    
    // Check every animation frame
    function track() {
      const y = window.scrollY;
      const vTime = video ? video.currentTime : -1;
      const seeking = video ? video.seeking : false;
      if (y !== lastY || seeking) {
        window.__scrollLog.push({
          time: Math.round(performance.now()),
          y: Math.round(y),
          vTime: Number(vTime.toFixed(3)),
          seeking,
        });
        lastY = y;
      }
      requestAnimationFrame(track);
    }
    requestAnimationFrame(track);
  });

  // Now simulate user scrolling gently down at the very starting
  console.log('Simulating gentle scroll near start...');
  for (let i = 0; i < 30; i++) {
    await page.mouse.wheel({ deltaY: 80 });
    await new Promise(r => setTimeout(r, 50));
  }

  // Wait a moment
  await new Promise(r => setTimeout(r, 1000));

  // Fetch the log
  const scrollLog = await page.evaluate(() => window.__scrollLog);
  console.log(`Recorded ${scrollLog.length} scroll/video frames.`);
  console.log('First 15 frames:');
  console.log(scrollLog.slice(0, 15));
  console.log('Frames around middle:');
  console.log(scrollLog.slice(Math.floor(scrollLog.length / 2), Math.floor(scrollLog.length / 2) + 15));
  console.log('Last 10 frames:');
  console.log(scrollLog.slice(-10));

  // Check if scrollY ever decreased (reset) during forward scroll
  let resets = [];
  for (let i = 1; i < scrollLog.length; i++) {
    if (scrollLog[i].y < scrollLog[i - 1].y && scrollLog[i].time - scrollLog[i-1].time < 500) {
      resets.push({ from: scrollLog[i-1], to: scrollLog[i] });
    }
  }
  console.log('Scroll backward jumps detected:', resets);

  // Check if video currentTime ever jumped backwards
  let videoJumps = [];
  for (let i = 1; i < scrollLog.length; i++) {
    if (scrollLog[i].vTime < scrollLog[i - 1].vTime - 0.1) {
      videoJumps.push({ from: scrollLog[i-1], to: scrollLog[i] });
    }
  }
  console.log('Video backward jumps detected:', videoJumps);

  await browser.close();
})();
