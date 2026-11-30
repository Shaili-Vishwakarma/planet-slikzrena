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

  // Get dimensions of runway
  const runwayInfo = await page.evaluate(() => {
    const el = document.querySelector('.hall-of-fame-gallery-runway');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    return {
      top: rect.top + scrollTop,
      height: el.offsetHeight,
    };
  });

  console.log('Runway info:', runwayInfo);
  if (!runwayInfo) {
    console.error('Runway element not found!');
    await browser.close();
    return;
  }

  const { top, height } = runwayInfo;
  const stage = await page.$('.trophy-gallery-pinned-stage');

  // Helper to scroll to a specific progress within the runway
  const scrollToProgress = async (p) => {
    const targetScrollY = top + (height - 900) * p;
    await page.evaluate((y) => {
      window.scrollTo({ top: y, behavior: 'instant' });
    }, targetScrollY);
    await new Promise((r) => setTimeout(r, 700));
  };

  // 1. Stage 0: Initial Trophy view (progress ~ 0.05)
  console.log('Capturing Stage 0 (Trophy background anchor)...');
  await scrollToProgress(0.04);
  if (stage) {
    await stage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_trophy_stage0_initial.png',
    });
  }

  // 2. Stage 1: Certificate 1 launching upward into light beam (progress ~ 0.16)
  console.log('Capturing Stage 1 (Certificate 1 launch & curve right)...');
  await scrollToProgress(0.18);
  if (stage) {
    await stage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_trophy_stage1_launch1.png',
    });
  }

  // 3. Stage 2: Certificate 2 launching and curving left (progress ~ 0.32)
  console.log('Capturing Stage 2 (Certificate 2 launch & curve left)...');
  await scrollToProgress(0.32);
  if (stage) {
    await stage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_trophy_stage2_launch2.png',
    });
  }

  // 4. Stage 3: 4 Certificates in orbit (progress ~ 0.60)
  console.log('Capturing Stage 3 (4 Certificates orbiting)...');
  await scrollToProgress(0.60);
  if (stage) {
    await stage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_trophy_stage3_four_certs.png',
    });
  }

  // 5. Stage 4: All 6 Certificates in orbit (progress ~ 0.95)
  console.log('Capturing Stage 4 (All 6 Certificates revolving in orbit)...');
  await scrollToProgress(0.96);
  if (stage) {
    await stage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_trophy_stage4_all_six_certs.png',
    });
  }

  // 6. Hover over a certificate to test HUD tooltip
  console.log('Hovering certificate for HUD preview...');
  const certFrame = await page.$('.arena-certificate-frame');
  if (certFrame) {
    await certFrame.hover();
    await new Promise((r) => setTimeout(r, 500));
    if (stage) {
      await stage.screenshot({
        path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_trophy_cert_hover.png',
      });
    }
  }

  // 7. Mobile Viewport (375x812)
  console.log('Capturing Mobile Viewport...');
  await page.setViewport({ width: 375, height: 812 });
  await scrollToProgress(0.95);
  await new Promise((r) => setTimeout(r, 600));
  const mobileStage = await page.$('.trophy-gallery-pinned-stage');
  if (mobileStage) {
    await mobileStage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_trophy_mobile.png',
    });
  }

  await browser.close();
  console.log('All verification screenshots captured successfully!');
})();
