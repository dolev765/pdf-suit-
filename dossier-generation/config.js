// Paths and options for dossier PDF generation.
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

module.exports = {
  rootDir,
  htmlFile: path.join(__dirname, 'Gerichtsdossier-Power-Dossier.html'),
  pdfFile: path.join(rootDir, 'Gerichtsdossier-Power-Dossier.pdf'),
  viewport: {
    width: 1600,
    height: 1200,
    deviceScaleFactor: 2,
  },
  goto: {
    waitUntil: 'networkidle0',
    timeout: 60000,
  },
  playwright: {
    launch: {
      headless: true,
      args: ['--font-render-hinting=medium'],
    },
    goto: {
      waitUntil: 'networkidle',
      timeout: 60000,
    },
  },
  pdf: {
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
  },
};
