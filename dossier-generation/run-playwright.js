// Entry point: build HTML from parts, then run improved Playwright PDF generation.
require('./build.js');
const { generateDossierPdf } = require('./generate-playwright.js');

(async () => {
  console.log('Starting Playwright PDF generation (improved)...');
  try {
    const pdfPath = await generateDossierPdf();
    console.log(`PDF saved: ${pdfPath}`);
  } catch (error) {
    console.error('PDF generation failed:', error);
    process.exit(1);
  }
})();
