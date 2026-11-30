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

  // Find the runway element dimensions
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

  console.log('Skills runway info:', runwayInfo);
  if (!runwayInfo) {
    console.error('Skills runway element not found!');
    await browser.close();
    return;
  }

  const { top, height } = runwayInfo;
  const stage = await page.$('.skills-lunar-pinned-stage');

  const scrollToSkillsProgress = async (p) => {
    const targetScrollY = top + (height - 900) * p;
    await page.evaluate((y) => {
      if (window.__lenis) {
        window.__lenis.scrollTo(y, { immediate: true });
      } else {
        window.scrollTo({ top: y, behavior: 'instant' });
      }
    }, targetScrollY);
    // Wait for meteors to hit and bubbles to settle in zero-g
    await new Promise((r) => setTimeout(r, 2200));
  };

  // 1. Stage 0: Before reaching scroll threshold (progress = 0)
  console.log('Checking Stage 0 (no meteors/bubbles initially)...');
  await page.evaluate((y) => {
    if (window.__lenis) {
      window.__lenis.scrollTo(y - 200, { immediate: true });
    } else {
      window.scrollTo({ top: y - 200, behavior: 'instant' });
    }
  }, top);
  await new Promise((r) => setTimeout(r, 600));
  if (stage) {
    await stage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_stage0_initial.png',
    });
  }

  // 2. Stage 1: Scroll to progress ~ 0.15 (Trigger Batch 1: 4 Core bubbles)
  console.log('Triggering Stage 1 (Batch 1: 4 Core Bubbles)...');
  await scrollToSkillsProgress(0.18);
  if (stage) {
    await stage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_stage1_four_bubbles.png',
    });
  }

  // 3. Stage 2: Scroll to progress ~ 0.50 (Trigger Batch 2: 5 more bubbles -> 9 total)
  console.log('Triggering Stage 2 (Batch 2: 9 Bubbles total with size hierarchy)...');
  await scrollToSkillsProgress(0.52);
  if (stage) {
    await stage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_stage2_nine_bubbles.png',
    });
  }

  // 4. Stage 3: Scroll to progress ~ 0.85 (Trigger Batch 3: 4 more bubbles -> 13 total)
  console.log('Triggering Stage 3 (Batch 3: All 13 Bubbles with 3-tier size hierarchy)...');
  await scrollToSkillsProgress(0.85);
  if (stage) {
    await stage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_stage3_all_thirteen_bubbles.png',
    });
  }

  // 5. Test Click on Python bubble to open verified technology information panel
  console.log('Testing click to reveal technology information panel...');
  const pythonBubble = await page.$('.tech-glass-bubble[aria-label*="Python"]');
  if (pythonBubble) {
    await pythonBubble.click();
    await new Promise((r) => setTimeout(r, 600));
    if (stage) {
      await stage.screenshot({
        path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_info_panel_open.png',
      });
    }

    // Close the panel via close button
    const closeBtn = await page.$('.info-card-close-btn');
    if (closeBtn) {
      await closeBtn.click();
      await new Promise((r) => setTimeout(r, 400));
    }
  }

  // 6. Test dragging interaction (move Python bubble across the sky)
  console.log('Testing bubble drag interaction...');
  if (pythonBubble) {
    const bubbleBox = await pythonBubble.boundingBox();
    if (bubbleBox) {
      await page.mouse.move(bubbleBox.x + bubbleBox.width / 2, bubbleBox.y + bubbleBox.height / 2);
      await page.mouse.down();
      await page.mouse.move(bubbleBox.x - 140, bubbleBox.y - 100, { steps: 12 });
      await new Promise((r) => setTimeout(r, 400));
      if (stage) {
        await stage.screenshot({
          path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_bubble_dragging.png',
        });
      }
      await page.mouse.up();
    }
  }

  // 7. Mobile Viewport (375x812)
  console.log('Capturing Mobile Viewport...');
  await page.setViewport({ width: 375, height: 812 });
  await page.evaluate(() => window.dispatchEvent(new Event('resize')));
  await scrollToSkillsProgress(0.85);
  await new Promise((r) => setTimeout(r, 1500));
  const mobileStage = await page.$('.skills-lunar-pinned-stage');
  if (mobileStage) {
    await mobileStage.screenshot({
      path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_mobile_batches.png',
    });

    // Test mobile info card
    const mobilePyBubble = await page.$('.tech-glass-bubble[aria-label*="Python"]');
    if (mobilePyBubble) {
      await mobilePyBubble.click();
      await new Promise((r) => setTimeout(r, 600));
      await mobileStage.screenshot({
        path: 'C:/Users/shail/.gemini/antigravity/brain/bb45beb5-295f-48b7-b4cc-1a6f980104e6/verify_skills_mobile_card.png',
      });
    }
  }

  await browser.close();
  console.log('Verification finished successfully!');
})();
