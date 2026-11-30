const puppeteer = require('puppeteer-core');
const path = require('path');

const ARTIFACTS_DIR = 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6';

async function verifyMobileTrophy() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

    console.log('Navigating to http://localhost:3001 on mobile...');
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle2', timeout: 30000 });

    await page.evaluate(() => {
      const runway = document.querySelector('.hall-of-fame-gallery-runway');
      if (runway) {
        const rect = runway.getBoundingClientRect();
        const runwayTop = window.scrollY + rect.top;
        const runwayHeight = rect.height;
        window.scrollTo({
          top: runwayTop + runwayHeight * 0.65,
          behavior: 'instant'
        });
      }
    });

    await new Promise(r => setTimeout(r, 1500));

    const mobilePath = path.join(ARTIFACTS_DIR, 'verify_trophy_two_panel_mobile.png');
    await page.screenshot({ path: mobilePath });
    console.log('Saved Mobile screenshot:', mobilePath);

  } catch (err) {
    console.error('Mobile test failed:', err);
  } finally {
    await browser.close();
  }
}

verifyMobileTrophy();
