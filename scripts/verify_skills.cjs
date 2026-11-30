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

  // Wait 1.5 seconds for assets to load
  await new Promise((r) => setTimeout(r, 1500));

  // Scroll to #skills
  await page.evaluate(() => {
    const el = document.getElementById('skills');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });

  await new Promise((r) => setTimeout(r, 1000));

  // 1. Screenshot of the Standalone Title Section
  const titleEl = await page.$('.skills-title-section');
  if (titleEl) {
    await titleEl.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_title_section.png',
    });
    console.log('Captured verify_skills_title_section.png');
  }

  // 2. Scroll directly into the Lunar Stage and capture after bubbles ascend to resting altitude
  await page.evaluate(() => {
    const el = document.querySelector('.skills-lunar-scene-wrapper');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });

  // Wait 3.8s for meteors and bubble ascent to zero-gravity constellation
  await new Promise((r) => setTimeout(r, 3800));

  const lunarStage = await page.$('.skills-lunar-scene-wrapper');
  if (lunarStage) {
    await lunarStage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_lunar_stage.png',
    });
    console.log('Captured verify_skills_lunar_stage.png');
  }

  // 3. Hover over Python bubble to verify tooltip
  const pythonBubble = await page.$('.tech-glass-bubble[aria-label*="Python"]');
  if (pythonBubble) {
    await pythonBubble.hover();
    await new Promise((r) => setTimeout(r, 600));
    if (lunarStage) {
      await lunarStage.screenshot({
        path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_bubble_hover.png',
      });
      console.log('Captured verify_skills_bubble_hover.png');
    }
  }

  // 4. Mobile Viewport (375x812)
  await page.setViewport({ width: 375, height: 812 });
  await page.evaluate(() => {
    const el = document.querySelector('.skills-lunar-scene-wrapper');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 1500));

  const mobileStage = await page.$('.skills-lunar-scene-wrapper');
  if (mobileStage) {
    await mobileStage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_mobile.png',
    });
    console.log('Captured verify_skills_mobile.png');
  }

  await browser.close();
  console.log('Verification finished successfully.');
})();
