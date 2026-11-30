const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to http://localhost:3001/ ...');
  await page.goto('http://localhost:3001/', { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 1500));

  await page.waitForSelector('.skills-lunar-runway', { timeout: 15000 });

  const runwayInfo = await page.evaluate(() => {
    const el = document.querySelector('.skills-lunar-runway');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    return {
      top: rect.top + scrollTop,
      height: el.offsetHeight,
    };
  });

  const { top, height } = runwayInfo;

  // Function to check how many bubbles are near (0, 0)
  const checkTopLeftBubbles = async () => {
    return page.evaluate(() => {
      const bubbleNodes = document.querySelectorAll('.tech-glass-bubble');
      let countAtTopLeft = 0;
      const positions = [];
      bubbleNodes.forEach(b => {
        const rect = b.getBoundingClientRect();
        const style = window.getComputedStyle(b);
        const opacity = parseFloat(style.opacity);
        if (opacity > 0 && rect.top < 100 && rect.left < 100 && rect.width > 0) {
          countAtTopLeft++;
        }
        positions.push({
          label: b.getAttribute('aria-label'),
          top: Math.round(rect.top),
          left: Math.round(rect.left),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          opacity: Number(opacity.toFixed(2)),
          transform: style.transform,
        });
      });
      return { countAtTopLeft, positions };
    });
  };

  // 1. Scroll to Stage 1 trigger
  console.log('Triggering Stage 1 scroll...');
  await page.evaluate((y) => {
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
    else window.scrollTo({ top: y, behavior: 'instant' });
  }, top + (height - 900) * 0.18);

  // Check immediately while meteors are falling (200ms)
  await new Promise(r => setTimeout(r, 200));
  const midFlight1 = await checkTopLeftBubbles();
  console.log('Stage 1 Mid-flight Top-Left Clustered Bubbles:', midFlight1.countAtTopLeft);

  // Wait for Stage 1 to settle
  await new Promise(r => setTimeout(r, 2000));

  // 2. Trigger Stage 2
  console.log('Triggering Stage 2 scroll...');
  await page.evaluate((y) => {
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
    else window.scrollTo({ top: y, behavior: 'instant' });
  }, top + (height - 900) * 0.50);

  // Check mid-flight (200ms)
  await new Promise(r => setTimeout(r, 200));
  const midFlight2 = await checkTopLeftBubbles();
  console.log('Stage 2 Mid-flight Top-Left Clustered Bubbles:', midFlight2.countAtTopLeft);

  // Wait for Stage 2 to settle
  await new Promise(r => setTimeout(r, 2000));

  // 3. Trigger Stage 3 (where the user took their screenshot!)
  console.log('Triggering Stage 3 scroll (where user screenshot was taken)...');
  await page.evaluate((y) => {
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
    else window.scrollTo({ top: y, behavior: 'instant' });
  }, top + (height - 900) * 0.85);

  // Check immediately mid-flight (200ms)
  await new Promise(r => setTimeout(r, 200));
  const midFlight3 = await checkTopLeftBubbles();
  console.log('Stage 3 Mid-flight Top-Left Clustered Bubbles:', midFlight3.countAtTopLeft);
  
  // Capture mid-flight screenshot to prove meteors fall cleanly with zero phantom bubbles
  const midFlightPath = 'C:\\Users\\shail\\.gemini\\antigravity\\brain\\bb45beb5-295f-48b7-b4cc-1a6f980104e6\\verify_stage3_midflight_clean.png';
  await page.screenshot({ path: midFlightPath });
  console.log('Saved mid-flight screenshot to:', midFlightPath);

  // Wait for impact and bubbles to ascend and float
  await new Promise(r => setTimeout(r, 2800));

  const finalCheck = await checkTopLeftBubbles();
  console.log('Final Settled Top-Left Clustered Bubbles count:', finalCheck.countAtTopLeft);

  const settledPath = 'C:\\Users\\shail\\.gemini\\antigravity\\brain\\bb45beb5-295f-48b7-b4cc-1a6f980104e6\\verify_stage3_settled_clean.png';
  await page.screenshot({ path: settledPath });
  console.log('Saved final settled screenshot to:', settledPath);

  await browser.close();
  console.log('All top-left cluster glitch checks completed!');
})();
