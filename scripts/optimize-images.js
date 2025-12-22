const sharp = require('sharp');
const path = require('path');

const imagesDir = path.join(__dirname, '../public/images');

async function optimizeImages() {
  try {
    // Create 640w version
    await sharp(path.join(imagesDir, 'superutils-bg.png'))
      .resize(640, 360, { fit: 'cover' })
      .webp({ quality: 80 })
      .toFile(path.join(imagesDir, 'superutils-bg-640w.webp'));
    console.log('✓ Created superutils-bg-640w.webp');

    // Create 1280w version
    await sharp(path.join(imagesDir, 'superutils-bg.png'))
      .resize(1280, 720, { fit: 'cover' })
      .webp({ quality: 85 })
      .toFile(path.join(imagesDir, 'superutils-bg-1280w.webp'));
    console.log('✓ Created superutils-bg-1280w.webp');

    console.log('\nAll images optimized!');
  } catch (err) {
    console.error('Error optimizing images:', err);
    process.exit(1);
  }
}

optimizeImages();
