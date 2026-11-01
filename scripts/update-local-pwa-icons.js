const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');

async function updateLocalPwaIcons() {
  const root = path.resolve(__dirname, '..');
  const svgPath = path.join(root, 'public', 'icons', 'medicology-logo.svg');
  const newIcoPath = path.join(root, 'public', 'medicology.ico');

  if (!fs.existsSync(svgPath) || !fs.existsSync(newIcoPath)) {
    console.error('Source icon files not found in public/');
    return;
  }

  const svgBuffer = fs.readFileSync(svgPath);
  const icoBuffer = fs.readFileSync(newIcoPath);

  // Chrome PWA directories
  const localAppData = process.env.LOCALAPPDATA || 'C:\\Users\\TARGET\\AppData\\Local';
  const pwaDir = path.join(localAppData, 'Google', 'Chrome', 'User Data', 'Profile 2', 'Web Applications', '_crx_fefghgjcponnendoifeokoigphhjdigd');
  const manifestResDir = path.join(localAppData, 'Google', 'Chrome', 'User Data', 'Profile 2', 'Web Applications', 'Manifest Resources', 'fefghgjcponnendoifeokoigphhjdigd');

  console.log('Target PWA dir:', pwaDir);

  if (fs.existsSync(pwaDir)) {
    // 1. Update Medicology.ico
    const targetIco = path.join(pwaDir, 'Medicology.ico');
    fs.writeFileSync(targetIco, icoBuffer);
    console.log('✓ Replaced Medicology.ico with new multi-frame icon');

    // 2. Compute 16-byte raw binary MD5
    const md5Hash = crypto.createHash('md5').update(icoBuffer).digest();
    fs.writeFileSync(path.join(pwaDir, 'Medicology.ico.md5'), md5Hash);
    console.log('✓ Updated Medicology.ico.md5 checksum');
  }

  if (fs.existsSync(manifestResDir)) {
    const sizes = [16, 32, 48, 64, 96, 128, 192, 256, 512];
    const sizeBuffers = {};

    for (const s of sizes) {
      sizeBuffers[s] = await sharp(svgBuffer).resize(s, s).png().toBuffer();
    }

    // Recursively replace png files in manifestResDir
    function walkAndReplace(dir) {
      const items = fs.readdirSync(dir);
      for (const item of items) {
        const full = path.join(dir, item);
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
          walkAndReplace(full);
        } else if (item.endsWith('.png')) {
          const match = item.match(/^(\d+)\.png$/);
          if (match) {
            const size = parseInt(match[1], 10);
            if (sizeBuffers[size]) {
              fs.writeFileSync(full, sizeBuffers[size]);
              console.log(`✓ Updated cached PWA resource: ${item} in ${path.basename(dir)}`);
            }
          }
        }
      }
    }

    walkAndReplace(manifestResDir);
    console.log('✓ All Chrome PWA Manifest Resources refreshed');
  }
}

updateLocalPwaIcons().catch((err) => {
  console.error('Error updating local PWA icons:', err);
});
