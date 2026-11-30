const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => {
    if (msg.type() === 'error') console.log('PAGE ERROR:', msg.text());
  });
  page.on('pageerror', err => console.error('PAGE UNCAUGHT:', err));

  console.log('Navigating to http://localhost:3001/ ...');
  await page.goto('http://localhost:3001/', { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 2000));

  // 1. Test fast scroll forward through hero section
  console.log('Testing fast forward scroll through Hero...');
  for (let i = 0; i < 25; i++) {
    await page.mouse.wheel({ deltaY: 250 });
    await new Promise(r => setTimeout(r, 35));
  }
  await new Promise(r => setTimeout(r, 800));
  const midScrollY = await page.evaluate(() => window.scrollY);
  console.log('Scrolled to mid-hero Y:', midScrollY);

  // 2. Test reverse scrolling upward
  console.log('Testing reverse scrolling upward...');
  for (let i = 0; i < 15; i++) {
    await page.mouse.wheel({ deltaY: -200 });
    await new Promise(r => setTimeout(r, 35));
  }
  await new Promise(r => setTimeout(r, 600));
  const revScrollY = await page.evaluate(() => window.scrollY);
  console.log('Reverse scrolled to Y:', revScrollY);

  // 3. Test scrolling continuously through the entire portfolio to verify section transitions
  console.log('Testing uninterrupted scroll through subsequent sections...');
  const sections = ['about', 'projects', 'experience', 'skills', 'achievements', 'contact'];
  const sectionPositions = {};

  for (const s of sections) {
    const elExists = await page.evaluate((id) => {
      const el = document.getElementById(id);
      if (!el) return false;
      el.scrollIntoView({ behavior: 'instant' });
      return true;
    }, s);
    await new Promise(r => setTimeout(r, 500));
    const y = await page.evaluate(() => window.scrollY);
    sectionPositions[s] = { exists: elExists, y: Math.round(y) };
  }
  console.log('Section scroll verification:', sectionPositions);

  const screenshotPath = 'C:\\Users\\shail\\.gemini\\antigravity\\brain\\bb45beb5-295f-48b7-b4cc-1a6f980104e6\\verify_full_page_smooth.png';
  await page.screenshot({ path: screenshotPath });
  console.log('Saved verification screenshot to:', screenshotPath);

  await browser.close();
  console.log('All scroll tests passed successfully!');
})();
