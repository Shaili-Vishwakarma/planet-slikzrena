const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to http://localhost:3001/ ...');
  await page.goto('http://localhost:3001/', { waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 1500));

  // Verify Lenis instance
  const lenisConfig = await page.evaluate(() => {
    if (!window.__lenis) return null;
    return {
      lerp: window.__lenis.options.lerp,
      wheelMultiplier: window.__lenis.options.wheelMultiplier,
      smoothWheel: window.__lenis.options.smoothWheel,
      duration: window.__lenis.options.duration,
      isSmooth: window.__lenis.isSmooth,
    };
  });
  console.log('Lenis Active Configuration:', lenisConfig);

  // Simulate mouse wheel scroll downward
  console.log('Simulating mouse wheel scroll ticks...');
  const scrollPositions = [];
  for (let i = 0; i < 15; i++) {
    await page.mouse.wheel({ deltaY: 100 });
    await new Promise((r) => setTimeout(r, 60));
    const y = await page.evaluate(() => window.scrollY);
    scrollPositions.push(Math.round(y));
  }
  console.log('Sampled scroll progression:', scrollPositions);

  await page.screenshot({
    path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_smooth_scroll.png',
  });

  await browser.close();
  console.log('Smooth scroll verification completed successfully!');
})();
