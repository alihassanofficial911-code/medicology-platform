const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Medical Stethoscope with ECG Heartbeat Pulse wave inside Teal Squircle
// Clean, elegant, academic medical icon. ZERO plus/cross (+) signs.
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <!-- Background Linear Gradient: Teal-600 to Teal-800 -->
    <linearGradient id="medicologyBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d9488"/>
      <stop offset="100%" stop-color="#0f766e"/>
    </linearGradient>

    <!-- Subtle diagonal highlight shine -->
    <linearGradient id="glossGrad" x1="0%" y1="0%" x2="50%" y2="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>

    <!-- Ambient Shadow for Medical Equipment -->
    <filter id="medShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#042f2e" flood-opacity="0.32"/>
    </filter>
  </defs>

  <!-- 1. Squircle Rounded Base -->
  <rect width="512" height="512" rx="118" fill="url(#medicologyBg)"/>

  <!-- 2. Subtle Gloss Overlay -->
  <rect width="512" height="512" rx="118" fill="url(#glossGrad)"/>

  <!-- 3. Crisp Inner Border -->
  <rect x="10" y="10" width="492" height="492" rx="108" fill="none" stroke="#2dd4bf" stroke-width="3.5" stroke-opacity="0.4"/>

  <!-- 4. Medical Symbol Group -->
  <g filter="url(#medShadow)">
    <!-- Stethoscope Binaural Headset (Earpieces) -->
    <!-- Left Eartip -->
    <ellipse cx="178" cy="116" rx="14" ry="11" fill="#ffffff" transform="rotate(-15 178 116)"/>
    <!-- Right Eartip -->
    <ellipse cx="334" cy="116" rx="14" ry="11" fill="#ffffff" transform="rotate(15 334 116)"/>

    <!-- Left & Right Binaural Curved Metal Tubes -->
    <path d="M 178 126 C 178 200, 236 244, 256 244 C 276 244, 334 200, 334 126" 
          fill="none" stroke="#ffffff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Headset Spring Bar Connector -->
    <path d="M 200 176 Q 256 190 312 176" 
          fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>

    <!-- Flexible Tubing Loop (descending and looping back gracefully) -->
    <path d="M 256 244 C 256 345, 195 400, 142 400 C 90 400, 68 355, 78 308 C 88 260, 145 250, 175 250" 
          fill="none" stroke="#ffffff" stroke-width="20" stroke-linecap="round"/>

    <!-- Tube continuation to chestpiece -->
    <path d="M 175 250 C 235 250, 300 290, 340 330 C 352 342, 362 355, 375 365" 
          fill="none" stroke="#ffffff" stroke-width="20" stroke-linecap="round"/>

    <!-- Chestpiece / Diaphragm -->
    <g transform="translate(390, 376)">
      <!-- Outer Metal Ring -->
      <circle cx="0" cy="0" r="42" fill="none" stroke="#ffffff" stroke-width="16"/>
      <!-- Inner Acoustic Diaphragm Core -->
      <circle cx="0" cy="0" r="22" fill="#ffffff"/>
      <!-- Stem connecting to tube -->
      <path d="M -15 -10 L -30 -22" stroke="#ffffff" stroke-width="18" stroke-linecap="round"/>
    </g>

    <!-- Dynamic Vibrant ECG Heartbeat Pulse Line (P - QRS - T) -->
    <!-- Runs through the center with electric life -->
    <path d="M 85 292 L 175 292 L 195 272 L 210 310 L 235 180 L 265 375 L 290 292 L 315 292 L 332 268 L 350 292 L 427 292" 
          fill="none" stroke="#ffffff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;

// Helper to create an ICO file buffer wrapping a PNG buffer
function createIcoFromPng(pngBuffer, width, height) {
  const icoHeader = Buffer.alloc(6);
  icoHeader.writeUInt16LE(0, 0); // Reserved
  icoHeader.writeUInt16LE(1, 2); // Type 1 = Icon
  icoHeader.writeUInt16LE(1, 4); // 1 Image

  const dirEntry = Buffer.alloc(16);
  dirEntry.writeUInt8(width >= 256 ? 0 : width, 0);
  dirEntry.writeUInt8(height >= 256 ? 0 : height, 1);
  dirEntry.writeUInt8(0, 2); // Colors
  dirEntry.writeUInt8(0, 3); // Reserved
  dirEntry.writeUInt16LE(1, 4); // Color planes
  dirEntry.writeUInt16LE(32, 6); // Bits per pixel
  dirEntry.writeUInt32LE(pngBuffer.length, 8); // Size
  dirEntry.writeUInt32LE(22, 12); // Offset (6 header + 16 entry = 22)

  return Buffer.concat([icoHeader, dirEntry, pngBuffer]);
}

async function generateAllIcons() {
  const root = path.resolve(__dirname, '..');
  const publicDir = path.join(root, 'public');
  const iconsDir = path.join(publicDir, 'icons');
  const srcAppDir = path.join(root, 'src', 'app');

  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
  }

  const svgBuffer = Buffer.from(svgContent, 'utf-8');

  // 1. Save SVG files
  fs.writeFileSync(path.join(iconsDir, 'icon-512.svg'), svgContent, 'utf-8');
  fs.writeFileSync(path.join(iconsDir, 'icon-192.svg'), svgContent, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'icon.svg'), svgContent, 'utf-8');

  console.log('✓ SVGs written successfully');

  // 2. Generate PNGs: 512, 192, 180 (Apple touch), 32, 16
  const png512 = await sharp(svgBuffer).resize(512, 512).png().toBuffer();
  const png192 = await sharp(svgBuffer).resize(192, 192).png().toBuffer();
  const png180 = await sharp(svgBuffer).resize(180, 180).png().toBuffer();
  const png32 = await sharp(svgBuffer).resize(32, 32).png().toBuffer();
  const png16 = await sharp(svgBuffer).resize(16, 16).png().toBuffer();

  // Save to public/
  fs.writeFileSync(path.join(publicDir, 'icon-512.png'), png512);
  fs.writeFileSync(path.join(publicDir, 'icon-192.png'), png192);
  fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), png512);
  fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), png192);
  fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), png180);
  fs.writeFileSync(path.join(publicDir, 'favicon-32x32.png'), png32);
  fs.writeFileSync(path.join(publicDir, 'favicon-16x16.png'), png16);

  // Also save to src/app/ for Next.js app directory icon discovery if present
  fs.writeFileSync(path.join(srcAppDir, 'icon.png'), png192);
  fs.writeFileSync(path.join(srcAppDir, 'apple-icon.png'), png180);

  // 3. Generate favicon.ico (32x32)
  const icoBuffer = createIcoFromPng(png32, 32, 32);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);
  fs.writeFileSync(path.join(srcAppDir, 'favicon.ico'), icoBuffer);

  console.log('✓ All PNG and ICO icons generated successfully!');
}

generateAllIcons().catch((err) => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
