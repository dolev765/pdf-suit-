// Entry point: build HTML from parts, then run dossier PDF generation.
require('./build.js');
const { generateDossierPdf } = require('./generate.js');

(async () => {
  console.log('Starting Puppeteer PDF generation...');
  const pdfPath = await generateDossierPdf();
  console.log('PDF saved:', pdfPath);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
