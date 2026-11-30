const puppeteer = require('puppeteer-core');
const path = require('path');

const ARTIFACTS_DIR = 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6';

async function verifyTwoPanelTrophy() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    console.log('Navigating to http://localhost:3001 ...');
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle2', timeout: 30000 });

    // Scroll to the Trophy Gallery Runway so all certificates are launched and in orbit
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

    // Wait 1.5s for GSAP ScrollTrigger to update and settle
    await new Promise(r => setTimeout(r, 1500));

    // 1. Capture initial Desktop state (Two-panel layout)
    const initialScreenshot = path.join(ARTIFACTS_DIR, 'verify_trophy_two_panel_desktop.png');
    await page.screenshot({ path: initialScreenshot });
    console.log(`Saved initial desktop screenshot: ${initialScreenshot}`);

    // Inspect the markers and right details panel in DOM
    const layoutInfo = await page.evaluate(() => {
      const visualCol = document.querySelector('.trophy-visual-col');
      const detailsCol = document.querySelector('.trophy-details-col');
      const detailsCard = document.querySelector('.trophy-details-card');
      const title = detailsCard?.querySelector('.details-card-title')?.textContent;
      const certImg = detailsCard?.querySelector('.details-card-cert-img')?.src;
      const pdfBtn = detailsCard?.querySelector('.details-card-pdf-btn')?.href;
      const markers = document.querySelectorAll('.arena-certificate-frame');

      return {
        hasVisualCol: !!visualCol,
        hasDetailsCol: !!detailsCol,
        markersCount: markers.length,
        activeTitle: title,
        activeCertImg: certImg,
        activePdf: pdfBtn
      };
    });
    console.log('Layout Info:', JSON.stringify(layoutInfo, null, 2));

    // 2. Hover over marker #04 (MUN - index 3)
    const markers = await page.$$('.arena-certificate-frame');
    console.log(`Found ${markers.length} markers.`);
    if (markers.length >= 4) {
      console.log('Hovering over marker #04 (MUN)...');
      await markers[3].hover();
      await new Promise(r => setTimeout(r, 600));

      const hoverMunScreenshot = path.join(ARTIFACTS_DIR, 'verify_trophy_hover_mun_marker.png');
      await page.screenshot({ path: hoverMunScreenshot });
      console.log(`Saved MUN hover screenshot: ${hoverMunScreenshot}`);

      // Click marker #04 to make it persistent
      console.log('Clicking marker #04 to lock persistent selection...');
      await markers[3].click();
      await new Promise(r => setTimeout(r, 400));

      // Move mouse away to empty space (e.g. 100, 100)
      await page.mouse.move(100, 100);
      await new Promise(r => setTimeout(r, 600));

      const clickedMunScreenshot = path.join(ARTIFACTS_DIR, 'verify_trophy_clicked_mun_persistent.png');
      await page.screenshot({ path: clickedMunScreenshot });
      console.log(`Saved persistent MUN screenshot: ${clickedMunScreenshot}`);
    }

    // 3. Hover over marker #05 (Personifwy - index 4) to verify dual tabs
    if (markers.length >= 5) {
      console.log('Clicking marker #05 (Personifwy AI)...');
      await markers[4].click();
      await new Promise(r => setTimeout(r, 600));

      const personifwyScreenshot = path.join(ARTIFACTS_DIR, 'verify_trophy_personifwy_panel.png');
      await page.screenshot({ path: personifwyScreenshot });
      console.log(`Saved Personifwy panel screenshot: ${personifwyScreenshot}`);
    }

    // 4. Test Mobile Responsive Viewport (390 x 844)
    console.log('Testing Mobile Viewport (390 x 844)...');
    await page.setViewport({ width: 390, height: 844 });
    await new Promise(r => setTimeout(r, 800));

    const mobileScreenshot = path.join(ARTIFACTS_DIR, 'verify_trophy_two_panel_mobile.png');
    await page.screenshot({ path: mobileScreenshot });
    console.log(`Saved Mobile screenshot: ${mobileScreenshot}`);

  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    await browser.close();
  }
}

verifyTwoPanelTrophy();
