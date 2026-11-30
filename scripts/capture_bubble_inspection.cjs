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
  await page.goto('http://localhost:3001/', { waitUntil: 'networkidle2' });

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

  const scrollToSkillsProgress = async (p) => {
    const targetScrollY = top + (height - 900) * p;
    await page.evaluate((y) => {
      if (window.__lenis) {
        window.__lenis.scrollTo(y, { immediate: true });
      } else {
        window.scrollTo({ top: y, behavior: 'instant' });
      }
    }, targetScrollY);
    await new Promise((r) => setTimeout(r, 2200));
  };

  console.log('Triggering Stage 1...');
  await scrollToSkillsProgress(0.18);

  console.log('Triggering Stage 2...');
  await scrollToSkillsProgress(0.52);

  console.log('Triggering Stage 3...');
  await scrollToSkillsProgress(0.85);

  const bubblesInfo = await page.evaluate(() => {
    const bubbleNodes = document.querySelectorAll('.tech-glass-bubble');
    return Array.from(bubbleNodes).map(b => {
      const svg = b.querySelector('svg');
      const container = b.querySelector('.bubble-logo-container');
      const bRect = b.getBoundingClientRect();
      const cRect = container ? container.getBoundingClientRect() : null;
      const sRect = svg ? svg.getBoundingClientRect() : null;
      return {
        label: b.getAttribute('aria-label'),
        bubbleDiameter: Math.round(bRect.width),
        iconContainerSize: cRect ? Math.round(cRect.width) : 0,
        svgSize: sRect ? Math.round(sRect.width) : 0,
        ratioPercent: cRect ? Math.round((cRect.width / bRect.width) * 100) + '%' : '0%'
      };
    });
  });

  console.log('Bubbles rendered count:', bubblesInfo.length);
  console.log('Bubbles detail:');
  console.log(JSON.stringify(bubblesInfo, null, 2));

  const screenshotPath = 'C:\\Users\\shail\\.gemini\\antigravity\\brain\\bb45beb5-295f-48b7-b4cc-1a6f980104e6\\verify_enlarged_bubble_icons.png';
  await page.screenshot({ path: screenshotPath });
  console.log('Saved screenshot to:', screenshotPath);

  await browser.close();
})();
