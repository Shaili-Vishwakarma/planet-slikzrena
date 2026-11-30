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

  // Check if "Comprehensive Verified Competencies" text exists anywhere on the page
  const textFound = await page.evaluate(() => {
    return document.body.innerText.includes('Comprehensive Verified Competencies');
  });
  console.log('Is "Comprehensive Verified Competencies" found on page?', textFound);

  // Check runway and stage
  const runway = await page.$('.skills-lunar-runway');
  console.log('Is .skills-lunar-runway present?', !!runway);

  // Check if .skills-directory-section exists
  const directorySection = await page.$('.skills-directory-section');
  console.log('Is .skills-directory-section present?', !!directorySection);

  // Scroll to skills runway end and into Achievements
  const runwayInfo = await page.evaluate(() => {
    const el = document.querySelector('.skills-lunar-runway');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    return { top: rect.top + scrollTop, height: el.offsetHeight };
  });

  if (runwayInfo) {
    const afterSkillsY = runwayInfo.top + runwayInfo.height + 100;
    await page.evaluate((y) => {
      if (window.__lenis) {
        window.__lenis.scrollTo(y, { immediate: true });
      } else {
        window.scrollTo({ top: y, behavior: 'instant' });
      }
    }, afterSkillsY);
    await new Promise((r) => setTimeout(r, 1000));

    await page.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_transition_to_achievements.png',
    });
  }

  await browser.close();
  console.log('Check complete!');
})();
