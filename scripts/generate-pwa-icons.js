const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function generate() {
  const root = path.resolve(__dirname, '..');
  const svgPath = path.join(root, 'public', 'icon.svg');
  const svgBuffer = fs.readFileSync(svgPath);

  // 1. Copy SVG to src/app/icon.svg
  fs.writeFileSync(path.join(root, 'src', 'app', 'icon.svg'), svgBuffer);
  console.log('✓ src/app/icon.svg written');

  // 2. Render 192x192 PNGs
  const png192 = await sharp(svgBuffer).resize(192, 192).png().toBuffer();
  fs.writeFileSync(path.join(root, 'public', 'medicology-icon-192.png'), png192);
  fs.writeFileSync(path.join(root, 'public', 'icons', 'medicology-app-192.png'), png192);
  fs.writeFileSync(path.join(root, 'public', 'icons', 'icon-192.png'), png192);
  fs.writeFileSync(path.join(root, 'public', 'icons', 'medicology-logo-192.png'), png192);
  fs.writeFileSync(path.join(root, 'src', 'app', 'icon.png'), png192);
  console.log('✓ 192x192 PNG icons written');

  // 3. Render 512x512 PNGs
  const png512 = await sharp(svgBuffer).resize(512, 512).png().toBuffer();
  fs.writeFileSync(path.join(root, 'public', 'medicology-icon-512.png'), png512);
  fs.writeFileSync(path.join(root, 'public', 'icons', 'medicology-app-512.png'), png512);
  fs.writeFileSync(path.join(root, 'public', 'icons', 'icon-512.png'), png512);
  fs.writeFileSync(path.join(root, 'public', 'icons', 'medicology-logo-512.png'), png512);
  console.log('✓ 512x512 PNG icons written');

  // 4. Render 180x180 Apple touch icon
  const png180 = await sharp(svgBuffer).resize(180, 180).png().toBuffer();
  fs.writeFileSync(path.join(root, 'public', 'apple-touch-icon.png'), png180);
  fs.writeFileSync(path.join(root, 'src', 'app', 'apple-icon.png'), png180);
  console.log('✓ 180x180 Apple touch icons written');

  console.log('All PWA and favicon icons generated successfully!');
}

generate().catch((err) => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
