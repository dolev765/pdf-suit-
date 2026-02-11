// Best PDF generation using Paged.js (excellent CSS @page support)
const { chromium } = require('playwright');
const { waitForImages } = require('./wait-for-images.js');
const config = require('./config.js');
const fs = require('fs');
const path = require('path');

function toFileUrl(filePath) {
  return 'file:///' + filePath.replace(/\\/g, '/');
}

async function generateDossierPdf() {
  const fileUrl = toFileUrl(config.htmlFile);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1600, height: 1200 },
  });
  const page = await context.newPage();

  // Set print media type for CSS @page rules
  await page.emulateMedia({ media: 'print' });
  
  // Load the HTML file
  await page.goto(fileUrl, { waitUntil: 'networkidle', timeout: 60000 });
  await waitForImages(page);

  // Promote oversized exhibits before pagination so @page rules are applied correctly.
  const imageLayout = await page.evaluate(async () => {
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
  if (imageLayout.promoted > 0) {
    console.log(`Promoted oversized evidence images to full-page layout: ${imageLayout.promoted}`);
  }
  if (imageLayout.stretched > 0) {
    console.log(`Stretched promoted images to exact A4 dimensions: ${imageLayout.stretched}`);
  }
  if (imageLayout.totalStretched > 0) {
    console.log(`Total images currently A4-stretched for print: ${imageLayout.totalStretched}`);
  }
  
  // Inject and initialize Paged.js
  await page.addScriptTag({ 
    url: 'https://unpkg.com/pagedjs/dist/paged.polyfill.js' 
  });
  
  // Wait for Paged.js to load
  await page.waitForFunction(() => typeof window.PagedPolyfill !== 'undefined', { timeout: 30000 });
  
  // Initialize Paged.js preview
  await page.evaluate(() => {
    return new Promise((resolve) => {
      if (window.PagedPolyfill && window.PagedPolyfill.Previewer) {
        const preview = new window.PagedPolyfill.Previewer();
        preview.preview(document.body, [], document.body).then(() => {
          console.log('Paged.js processing complete');
          resolve();
        }).catch(resolve);
      } else {
        resolve();
      }
    });
  });
  
  // Wait for Paged.js to create pages
  await page.waitForFunction(() => {
    return document.querySelector('.pagedjs_pages') !== null || 
           document.querySelector('.pagedjs_page') !== null;
  }, { timeout: 30000 }).catch(() => {
    console.warn('Paged.js pages not detected, proceeding anyway...');
  });
  
  // Additional wait for rendering
  await page.waitForTimeout(3000);
  
  // Generate PDF - Use explicit format but Paged.js has processed CSS @page rules
  // For landscape pages, Paged.js will have applied the @page rules correctly
  await page.pdf({
    path: config.pdfFile,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true, // Critical - respects @page size rules
    margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
  });
  
  // Verify PDF was created
  if (!fs.existsSync(config.pdfFile)) {
    throw new Error(`PDF file not created: ${config.pdfFile}`);
  }
  const stat = fs.statSync(config.pdfFile);
  if (stat.size === 0) {
    throw new Error(`PDF file is empty: ${config.pdfFile}`);
  }

  await browser.close();
  return config.pdfFile;
}

module.exports = { generateDossierPdf };
