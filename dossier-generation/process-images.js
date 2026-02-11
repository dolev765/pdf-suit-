// Process landscape images: rotate to portrait and resize to fill A4 portrait page
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// A4 portrait dimensions in pixels at 300 DPI (print quality)
const A4_PORTRAIT_WIDTH = 2480;  // 210mm at 300 DPI
const A4_PORTRAIT_HEIGHT = 3508; // 297mm at 300 DPI

// A4 landscape dimensions in pixels at 300 DPI
const A4_LANDSCAPE_WIDTH = 3508;  // 297mm at 300 DPI
const A4_LANDSCAPE_HEIGHT = 2480; // 210mm at 300 DPI

async function processImage(inputPath, outputPath, options = {}) {
  const {
    rotate = false,
    targetWidth = A4_PORTRAIT_WIDTH,
    targetHeight = A4_PORTRAIT_HEIGHT,
    fit = 'fill', // 'fill' stretches to exact dimensions
  } = options;

  try {
    let image = sharp(inputPath);
    const metadata = await image.metadata();
    
    console.log(`Processing: ${path.basename(inputPath)}`);
    console.log(`  Original: ${metadata.width}x${metadata.height} (${metadata.format})`);
    
    // Rotate if needed (90 degrees clockwise to convert landscape to portrait)
    if (rotate) {
      image = image.rotate(90);
      console.log(`  Rotated: 90° clockwise`);
    }
    
    // Resize to exact A4 dimensions with fill (stretch)
    image = image.resize(targetWidth, targetHeight, {
      fit: fit, // 'fill' stretches to exact dimensions, 'cover' crops, 'contain' fits within
      position: 'center',
    });
    
    // Save processed image
    await image.toFile(outputPath);
    
    const outputMetadata = await sharp(outputPath).metadata();
    console.log(`  Output: ${outputMetadata.width}x${outputMetadata.height}`);
    console.log(`  Saved: ${outputPath}\n`);
    
    return outputPath;
  } catch (error) {
    console.error(`Error processing ${inputPath}:`, error.message);
    throw error;
  }
}

async function processLandscapeImages() {
  const imagesDir = path.join(__dirname, '..', 'images');
  const processedDir = path.join(imagesDir, 'processed');
  
  // Create processed directory if it doesn't exist
  if (!fs.existsSync(processedDir)) {
    fs.mkdirSync(processedDir, { recursive: true });
  }
  
  // Landscape images to process
  const landscapeImages = [
    {
      input: 'inbox_harassment_confirm_cancel.png',
      output: 'inbox_harassment_confirm_cancel_portrait.png',
      rotate: true, // Rotate 90° to make it portrait
      targetWidth: A4_PORTRAIT_WIDTH,
      targetHeight: A4_PORTRAIT_HEIGHT,
    },
  ];
  
  console.log('Processing landscape images to portrait A4 full-page...\n');
  
  for (const img of landscapeImages) {
    const inputPath = path.join(imagesDir, img.input);
    const outputPath = path.join(processedDir, img.output);
    
    if (!fs.existsSync(inputPath)) {
      console.warn(`Warning: ${img.input} not found, skipping...\n`);
      continue;
    }
    
    await processImage(inputPath, outputPath, {
      rotate: img.rotate,
      targetWidth: img.targetWidth,
      targetHeight: img.targetHeight,
      fit: 'fill', // Stretch to fill exact dimensions
    });
  }
  
  console.log('Image processing complete!');
  console.log(`Processed images saved to: ${processedDir}`);
}

// Run if called directly
if (require.main === module) {
  processLandscapeImages().catch(console.error);
}

module.exports = { processImage, processLandscapeImages };
