const puppeteer = require('puppeteer-core');
const path = require('path');

const ARTIFACTS_DIR = 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6';

async function verifyCertificates() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    console.log('Navigating to http://localhost:3001 ...');
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle2', timeout: 30000 });

    // Wait for the achievements section to be in DOM
    await page.waitForSelector('#achievements', { timeout: 10000 });
    console.log('Found #achievements section.');

    // Scroll to the Trophy Gallery Runway
    await page.evaluate(() => {
      const runway = document.querySelector('.hall-of-fame-gallery-runway');
      if (runway) {
        // Scroll so all 6 certificates have launched (e.g. progress ~0.95)
        const rect = runway.getBoundingClientRect();
        const runwayTop = window.scrollY + rect.top;
        const runwayHeight = rect.height;
        window.scrollTo({
          top: runwayTop + runwayHeight * 0.94,
          behavior: 'instant'
        });
      }
    });

    // Wait 1.5s for GSAP ScrollTrigger to update and certificates to settle
    await new Promise(r => setTimeout(r, 1500));

    // Capture screenshot of all 6 orbiting certificates with real previews
    const orbitScreenshot = path.join(ARTIFACTS_DIR, 'verify_certificates_orbit_real_previews.png');
    await page.screenshot({ path: orbitScreenshot });
    console.log(`Saved orbit screenshot: ${orbitScreenshot}`);

    // Check how many certificate frames are visible
    const certFramesCount = await page.evaluate(() => {
      const frames = document.querySelectorAll('.arena-certificate-frame');
      const imgs = document.querySelectorAll('.cert-seal-thumb-img');
      return {
        framesTotal: frames.length,
        imgsTotal: imgs.length,
        sources: Array.from(imgs).map(img => img.src)
      };
    });
    console.log('Certificate frames and thumbnail images in DOM:', JSON.stringify(certFramesCount, null, 2));

    // Hover over the first certificate frame (PixxelHack)
    const firstCert = await page.$('.arena-certificate-frame');
    if (firstCert) {
      await firstCert.hover();
      await new Promise(r => setTimeout(r, 600));

      const hoverScreenshot = path.join(ARTIFACTS_DIR, 'verify_certificate_seal_hover.png');
      await page.screenshot({ path: hoverScreenshot });
      console.log(`Saved hover screenshot: ${hoverScreenshot}`);

      // Click the certificate to open the modal
      console.log('Clicking certificate seal to open HonorDetailModal...');
      await firstCert.click();
      await new Promise(r => setTimeout(r, 800));

      const modalScreenshot = path.join(ARTIFACTS_DIR, 'verify_certificate_modal_dossier.png');
      await page.screenshot({ path: modalScreenshot });
      console.log(`Saved modal screenshot: ${modalScreenshot}`);

      // Check modal contents
      const modalInfo = await page.evaluate(() => {
        const modal = document.querySelector('.honor-modal-dialog');
        if (!modal) return null;
        const title = modal.querySelector('.honor-modal-title')?.textContent;
        const certImg = modal.querySelector('.honor-modal-cert-img')?.src;
        const pdfLink = modal.querySelector('.honor-modal-pdf-btn')?.href;
        return { title, certImg, pdfLink };
      });
      console.log('Modal inspection info:', JSON.stringify(modalInfo, null, 2));
    }

  } catch (err) {
    console.error('Error in verification:', err);
  } finally {
    await browser.close();
  }
}

verifyCertificates();
