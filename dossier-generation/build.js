// Assembles Gerichtsdossier-Power-Dossier.html from html/*.html partials.
const fs = require('fs');
const path = require('path');
const config = require('./config.js');

const PARTS = [
  'head',
  'cover',
  'notice',
  'toc',
  'summary',
  'v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7',
  'folgeschaeden',
  'notices',
  'footer',
];

const htmlDir = path.join(__dirname, 'html');
const outPath = config.htmlFile;

const parts = PARTS.map((name) => {
  const file = path.join(htmlDir, name + '.html');
  return fs.readFileSync(file, 'utf8');
});

const html = `${parts.join('\n')}\n</body>\n</html>\n`;
fs.writeFileSync(outPath, html, 'utf8');
console.log('Built:', outPath);
