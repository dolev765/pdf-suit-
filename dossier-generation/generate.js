// Launches browser, loads HTML, waits for images, generates PDF.
const puppeteer = require('puppeteer');
const { waitForImages } = require('./wait-for-images.js');
const config = require('./config.js');

function toFileUrl(filePath) {
  return 'file:///' + filePath.replace(/\\/g, '/');
}

async function generateDossierPdf() {
  const fileUrl = toFileUrl(config.htmlFile);

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  await page.setViewport(config.viewport);
  await page.emulateMediaType('print');
  await page.goto(fileUrl, config.goto);
  await waitForImages(page);
  await page.pdf({
    path: config.pdfFile,
    ...config.pdf,
  });

  await browser.close();
  return config.pdfFile;
}

module.exports = { generateDossierPdf };
