const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3001', { waitUntil: 'networkidle2' });
  await page.evaluate(() => {
    const runway = document.querySelector('.hall-of-fame-gallery-runway');
    if (runway) {
      const rect = runway.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + rect.top + rect.height * 0.95, behavior: 'instant' });
    }
  });
  await new Promise(r => setTimeout(r, 1200));
  // Click the 5th certificate (Personifwy)
  const certs = await page.$$('.arena-certificate-frame');
  if (certs[4]) {
    await certs[4].click();
    await new Promise(r => setTimeout(r, 800));
    const outPath = 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_personifwy_dual_cert.png';
    await page.screenshot({ path: outPath });
    console.log('Saved personifwy modal screenshot:', outPath);
  }
  await browser.close();
})();
