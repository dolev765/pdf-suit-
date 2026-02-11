// Process a single image to portrait A4
const sharp = require('sharp');
const path = require('path');

const A4_PORTRAIT_WIDTH = 2480;  // 210mm at 300 DPI
const A4_PORTRAIT_HEIGHT = 3508; // 297mm at 300 DPI

async function processToPortrait(inputPath, outputPath) {
  const image = sharp(inputPath);
  const metadata = await image.metadata();
  
  console.log(`Processing: ${path.basename(inputPath)}`);
  console.log(`  Original: ${metadata.width}x${metadata.height}`);
  
  let processed = image;
  
  // Rotate if landscape
  if (metadata.width > metadata.height) {
    processed = processed.rotate(90);
    console.log(`  Rotated: 90° clockwise`);
  }
  
  // Resize to exact A4 portrait with fill (stretch)
  processed = processed.resize(A4_PORTRAIT_WIDTH, A4_PORTRAIT_HEIGHT, {
    fit: 'fill',
    position: 'center',
  });
  
  await processed.toFile(outputPath);
  console.log(`  Output: ${A4_PORTRAIT_WIDTH}x${A4_PORTRAIT_HEIGHT}`);
  console.log(`  Saved: ${outputPath}`);
}

const input = process.argv[2] || 'images/inbox_harassment_new.png';
const output = process.argv[3] || 'images/processed/inbox_harassment_new_portrait.png';

processToPortrait(input, output).catch(console.error);
