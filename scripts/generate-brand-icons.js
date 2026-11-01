const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Luxury Medicology Brand Icon
// Deep navy (#0f172a), glowing emerald/teal (#0d9488 -> #10b981), luminous glassmorphic border
// Center: Architectural Medical 'M' + Stethoscope Headset & Chestpiece + Vibrant Glowing ECG Heartbeat Pulse
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <!-- Background Deep Midnight Slate / Navy Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090d16"/>
      <stop offset="45%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#042f2e"/>
    </linearGradient>

    <!-- Luxury Radial Teal / Emerald Center Glow -->
    <radialGradient id="tealAura" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#0d9488" stop-opacity="0.45"/>
      <stop offset="40%" stop-color="#10b981" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
    </radialGradient>

    <!-- Glowing Glassmorphic Border Gradient -->
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.75"/>
      <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#10b981" stop-opacity="0.7"/>
    </linearGradient>

    <!-- Medical 'M' White / Metallic Silver Gradient -->
    <linearGradient id="mGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="40%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#ccfbf1"/>
    </linearGradient>

    <!-- Electric Cyan / Emerald ECG Pulse Gradient -->
    <linearGradient id="ecgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2dd4bf"/>
      <stop offset="30%" stop-color="#38bdf8"/>
      <stop offset="65%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#2dd4bf"/>
    </linearGradient>

    <!-- Chestpiece Core Glowing Emerald Gradient -->
    <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="60%" stop-color="#0d9488"/>
      <stop offset="100%" stop-color="#042f2e"/>
    </radialGradient>

    <!-- Diagonal Glass Reflection Highlight -->
    <linearGradient id="glossHighlight" x1="0%" y1="0%" x2="70%" y2="70%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.14"/>
      <stop offset="35%" stop-color="#ffffff" stop-opacity="0.04"/>
      <stop offset="70%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>

    <!-- 3D Drop Shadow for central emblem -->
    <filter id="emblemShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#021312" flood-opacity="0.6"/>
    </filter>

    <!-- High-energy neon glow for ECG pulse -->
    <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- 1. Luxury Squircle Base -->
  <rect width="512" height="512" rx="120" fill="url(#bgGrad)"/>

  <!-- 2. Ambient Emerald / Teal Aura Glow in center -->
  <rect width="512" height="512" rx="120" fill="url(#tealAura)"/>

  <!-- 3. Glass Reflection Highlight -->
  <rect width="512" height="512" rx="120" fill="url(#glossHighlight)"/>

  <!-- 4. Luminous Border -->
  <rect x="11" y="11" width="490" height="490" rx="110" fill="none" stroke="url(#borderGrad)" stroke-width="3"/>

  <!-- 5. Central Emblem Group: Architectural 'M' + Stethoscope + Diaphragm -->
  <g filter="url(#emblemShadow)">
    <!-- Stethoscope Binaural Eartips (Cushions) -->
    <!-- Left Eartip -->
    <ellipse cx="148" cy="112" rx="14" ry="11" fill="#2dd4bf" transform="rotate(-18 148 112)"/>
    <ellipse cx="148" cy="112" rx="9" ry="7" fill="#ffffff" transform="rotate(-18 148 112)"/>

    <!-- Right Eartip -->
    <ellipse cx="364" cy="112" rx="14" ry="11" fill="#2dd4bf" transform="rotate(18 364 112)"/>
    <ellipse cx="364" cy="112" rx="9" ry="7" fill="#ffffff" transform="rotate(18 364 112)"/>

    <!-- Binaural Top Chrome Tubes connecting into 'M' Shoulders -->
    <path d="M 148 122 C 148 152, 154 168, 160 188" 
          fill="none" stroke="url(#mGrad)" stroke-width="20" stroke-linecap="round"/>
    <path d="M 364 122 C 364 152, 358 168, 352 188" 
          fill="none" stroke="url(#mGrad)" stroke-width="20" stroke-linecap="round"/>

    <!-- Binaural Tension Arch Spring -->
    <path d="M 172 162 Q 256 178 340 162" 
          fill="none" stroke="#2dd4bf" stroke-width="4.5" stroke-linecap="round" stroke-opacity="0.85"/>

    <!-- The Architectural 'M' Body -->
    <!-- Left Vertical Column of 'M' -->
    <line x1="160" y1="188" x2="160" y2="352" stroke="url(#mGrad)" stroke-width="22" stroke-linecap="round"/>

    <!-- Right Vertical Column of 'M' -->
    <line x1="352" y1="188" x2="352" y2="352" stroke="url(#mGrad)" stroke-width="22" stroke-linecap="round"/>

    <!-- Left Inner Diagonal of 'M' -->
    <path d="M 160 188 L 256 286" stroke="url(#mGrad)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Right Inner Diagonal of 'M' -->
    <path d="M 352 188 L 256 286" stroke="url(#mGrad)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Lower Stethoscope Tubing Stem & Diaphragm -->
    <!-- Tubing descending from center valley -->
    <path d="M 256 286 L 256 385" stroke="url(#mGrad)" stroke-width="20" stroke-linecap="round"/>

    <!-- Stethoscope Chestpiece / Diaphragm Assembly at bottom center -->
    <g transform="translate(256, 416)">
      <!-- Outer Metal Ring -->
      <circle cx="0" cy="0" r="34" fill="#0b1320" stroke="url(#mGrad)" stroke-width="8"/>
      <!-- Inner Acoustic Sensor Core -->
      <circle cx="0" cy="0" r="22" fill="url(#coreGlow)"/>
      <!-- Core Optical Center Dot -->
      <circle cx="0" cy="0" r="9" fill="#ffffff" opacity="0.95"/>
    </g>
  </g>

  <!-- 6. Vibrant Electric ECG Heartbeat Pulse Line (P - QRS - T) -->
  <g filter="url(#neonGlow)">
    <!-- Electric Pulse Path -->
    <path d="M 68 262 L 140 262 Q 155 244 170 262 L 195 262 L 208 280 L 228 152 L 250 338 L 268 262 L 292 262 Q 314 234 336 262 L 444 262" 
          fill="none" stroke="url(#ecgGrad)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Ultra-bright white core center line for electric neon feel -->
    <path d="M 68 262 L 140 262 Q 155 244 170 262 L 195 262 L 208 280 L 228 152 L 250 338 L 268 262 L 292 262 Q 314 234 336 262 L 444 262" 
          fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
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

  // Also save to src/app/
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
