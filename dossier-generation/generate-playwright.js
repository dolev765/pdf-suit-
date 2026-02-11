// Improved PDF generation using Playwright (better CSS @page support)
const fs = require('fs');
const { chromium } = require('playwright');
const { waitForImages } = require('./wait-for-images.js');
const config = require('./config.js');

function toFileUrl(filePath) {
  return 'file:///' + filePath.replace(/\\/g, '/');
}

async function waitForFontsAndImageDecode(page) {
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const images = Array.from(document.images);
    await Promise.all(images.map(async (img) => {
      if (!img.complete) {
        await new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch (_) {
          // Ignore decode failures and allow broken-image preflight to report.
        }
      }
    }));
  });
}

async function promoteOversizedImagesToFullPage(page) {
  const result = await page.evaluate(async () => {
    let promoted = 0;
    let stretched = 0;
    let totalStretched = 0;
    if (typeof window.classifyOversizedEvidenceImages === 'function') {
      promoted = window.classifyOversizedEvidenceImages();
    }
    if (typeof window.stretchPromotedImagesToA4 === 'function') {
      stretched = await window.stretchPromotedImagesToA4();
    }
    totalStretched = document.querySelectorAll('img[data-a4-stretched="1"]').length;
    return { promoted, stretched, totalStretched };
  });
  return result;
}

async function assertNoBrokenImages(page) {
  const brokenImages = await page.evaluate(() => (
    Array.from(document.images)
      .filter((img) => !img.complete || img.naturalWidth === 0 || img.naturalHeight === 0)
      .map((img) => img.getAttribute('src') || '[inline]')
  ));

  if (brokenImages.length > 0) {
    throw new Error(
      `Detected ${brokenImages.length} broken/missing images: ${brokenImages.slice(0, 10).join(', ')}`
    );
  }
}

async function writePdfWithCompatibilityFallback(page, pdfPath, basePdfOptions) {
  const attempts = [
    { ...basePdfOptions, path: pdfPath, outline: true, tagged: true },
    { ...basePdfOptions, path: pdfPath },
  ];

  let lastError;
  for (const options of attempts) {
    try {
      await page.pdf(options);
      return;
    } catch (error) {
      lastError = error;
      const message = String(error && error.message ? error.message : error);
      const unsupportedOption = message.includes('Unknown') || message.includes('Unexpected');
      if (!unsupportedOption) {
        throw error;
      }
    }
  }

  throw lastError;
}

async function generateDossierPdf() {
  const fileUrl = toFileUrl(config.htmlFile);

  const browser = await chromium.launch(config.playwright.launch);
  const context = await browser.newContext({
    viewport: config.viewport,
  });
  const page = await context.newPage();

  // Set print media type for better CSS @page rule support
  await page.emulateMedia({ media: 'print' });
  
  await page.goto(fileUrl, config.playwright.goto);
  await waitForImages(page);
  await waitForFontsAndImageDecode(page);
  const imageLayout = await promoteOversizedImagesToFullPage(page);
  if (imageLayout.promoted > 0) {
    console.log(`Promoted oversized evidence images to full-page layout: ${imageLayout.promoted}`);
  }
  if (imageLayout.stretched > 0) {
    console.log(`Stretched promoted images to exact A4 dimensions: ${imageLayout.stretched}`);
  }
  if (imageLayout.totalStretched > 0) {
    console.log(`Total images currently A4-stretched for print: ${imageLayout.totalStretched}`);
  }
  await waitForImages(page);
  await waitForFontsAndImageDecode(page);
  await assertNoBrokenImages(page);
  await page.waitForTimeout(250);
  
  // Generate PDF with improved settings for legal print quality.
  await writePdfWithCompatibilityFallback(page, config.pdfFile, config.pdf);

  await browser.close();

  if (!fs.existsSync(config.pdfFile)) {
    throw new Error(`PDF file not created: ${config.pdfFile}`);
  }
  const stat = fs.statSync(config.pdfFile);
  if (stat.size === 0) {
    throw new Error(`PDF file is empty: ${config.pdfFile}`);
  }

  return config.pdfFile;
}

module.exports = { generateDossierPdf };
