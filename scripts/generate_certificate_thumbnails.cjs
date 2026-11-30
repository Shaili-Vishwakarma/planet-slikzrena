const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const certFiles = [
  { pdf: 'pixelhack-cert.pdf', out: 'pixelhack-cert.png' },
  { pdf: 'Apna_college_sigma_cert.pdf', out: 'Apna_college_sigma_cert.png' },
  { pdf: 'personify_project_completion_cert.pdf', out: 'personify_project_completion_cert.png' },
  { pdf: 'personify_participation_cert.pdf', out: 'personify_participation_cert.png' },
  { pdf: 'NLOM 2_cert.pdf', out: 'NLOM_2_cert.png' },
  { pdf: 'MumbaiHacks_cert.pdf', out: 'MumbaiHacks_cert.png' },
  { pdf: 'MUN_participation_cert.pdf', out: 'MUN_participation_cert.png' },
];

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 1000 });

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
      <style>
        body { margin: 0; padding: 0; background: transparent; overflow: hidden; }
        canvas { display: block; }
      </style>
    </head>
    <body>
      <canvas id="pdfCanvas"></canvas>
      <script>
        pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        window.renderPdfData = async function(base64Data) {
          try {
            const raw = atob(base64Data);
            const uint8Array = new Uint8Array(raw.length);
            for (let i = 0; i < raw.length; i++) {
              uint8Array[i] = raw.charCodeAt(i);
            }
            const pdf = await pdfjsLib.getDocument({ data: uint8Array }).promise;
            const page = await pdf.getPage(1);
            const viewport = page.getViewport({ scale: 2.0 });
            const canvas = document.getElementById("pdfCanvas");
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            const ctx = canvas.getContext("2d");
            await page.render({ canvasContext: ctx, viewport }).promise;
            return { success: true, width: viewport.width, height: viewport.height };
          } catch (err) {
            return { success: false, error: err.message };
          }
        };
      </script>
    </body>
    </html>
  `;

  await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

  const certsDir = path.join(__dirname, '..', 'public', 'Certificates');
  const outputDir = path.join(certsDir, 'previews');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (const item of certFiles) {
    const filePath = path.join(certsDir, item.pdf);
    if (!fs.existsSync(filePath)) {
      console.warn('File not found:', filePath);
      continue;
    }

    console.log(`Rendering ${item.pdf} ...`);
    const fileBase64 = fs.readFileSync(filePath).toString('base64');

    const result = await page.evaluate(async (data) => {
      return await window.renderPdfData(data);
    }, fileBase64);

    if (result.success) {
      const canvas = await page.$('#pdfCanvas');
      const outPath = path.join(outputDir, item.out);
      await canvas.screenshot({ path: outPath });
      console.log(`Saved preview: ${item.out} (${Math.round(result.width)}x${Math.round(result.height)})`);
    } else {
      console.error(`Failed to render ${item.pdf}:`, result.error);
    }
  }

  await browser.close();
  console.log('All certificate preview thumbnails generated successfully!');
})();
