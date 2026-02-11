// Entry point: build HTML from parts, then run Paged.js PDF generation (best CSS support).
require('./build.js');
const { generateDossierPdf } = require('./generate-pagedjs.js');

(async () => {
  console.log('Starting Paged.js PDF generation (best CSS @page support)...');
  try {
    const pdfPath = await generateDossierPdf();
    console.log(`PDF saved: ${pdfPath}`);
  } catch (error) {
    console.error('PDF generation failed:', error);
    process.exit(1);
  }
})();
