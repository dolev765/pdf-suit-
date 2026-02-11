// Process ALL landscape images in the images folder: rotate and resize to A4 portrait
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// A4 portrait dimensions in pixels at 300 DPI (print quality)
const A4_PORTRAIT_WIDTH = 2480;  // 210mm at 300 DPI
const A4_PORTRAIT_HEIGHT = 3508; // 297mm at 300 DPI

async function isLandscape(imagePath) {
  try {
    const metadata = await sharp(imagePath).metadata();
    return metadata.width > metadata.height;
  } catch (error) {
    return false;
  }
}

async function processImageToPortrait(inputPath, outputPath) {
  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    
    console.log(`Processing: ${path.basename(inputPath)}`);
    console.log(`  Original: ${metadata.width}x${metadata.height} (${metadata.format})`);
    
    // Rotate 90° clockwise to convert landscape to portrait
    let processed = image.rotate(90);
    console.log(`  Rotated: 90° clockwise`);
    
    // Resize to exact A4 portrait dimensions with fill (stretch)
    processed = processed.resize(A4_PORTRAIT_WIDTH, A4_PORTRAIT_HEIGHT, {
      fit: 'fill', // Stretches to exact dimensions
      position: 'center',
    });
    
    // Save processed image
    await processed.toFile(outputPath);
    
    const outputMetadata = await sharp(outputPath).metadata();
    console.log(`  Output: ${outputMetadata.width}x${outputMetadata.height}`);
    console.log(`  Saved: ${outputPath}\n`);
    
    return outputPath;
  } catch (error) {
    console.error(`Error processing ${inputPath}:`, error.message);
    throw error;
  }
}

async function processAllLandscapeImages() {
  const imagesDir = path.join(__dirname, '..', 'images');
  const processedDir = path.join(imagesDir, 'processed');
  
  // Create processed directory if it doesn't exist
  if (!fs.existsSync(processedDir)) {
    fs.mkdirSync(processedDir, { recursive: true });
  }
  
  // Get all image files
  const imageExtensions = ['.png', '.jpg', '.jpeg', '.PNG', '.JPG', '.JPEG'];
  const files = fs.readdirSync(imagesDir).filter(file => 
    imageExtensions.some(ext => file.endsWith(ext))
  );
  
  console.log(`Found ${files.length} image files\n`);
  console.log('Processing landscape images to portrait A4 full-page...\n');
  
  let processedCount = 0;
  
  for (const file of files) {
    const inputPath = path.join(imagesDir, file);
    
    // Check if it's a landscape image
    const landscape = await isLandscape(inputPath);
    
    if (!landscape) {
      console.log(`Skipping ${file} (not landscape)\n`);
      continue;
    }
    
    // Create output filename
    const ext = path.extname(file);
    const name = path.basename(file, ext);
    const outputFile = `${name}_portrait${ext}`;
    const outputPath = path.join(processedDir, outputFile);
    
    await processImageToPortrait(inputPath, outputPath);
    processedCount++;
  }
  
  console.log(`\nProcessing complete!`);
  console.log(`Processed ${processedCount} landscape images`);
  console.log(`Processed images saved to: ${processedDir}`);
}

// Run if called directly
if (require.main === module) {
  processAllLandscapeImages().catch(console.error);
}

module.exports = { processImageToPortrait, processAllLandscapeImages };
