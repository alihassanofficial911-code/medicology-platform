import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

async function setupGit() {
  const destDir = 'C:\\Users\\TARGET\\mingit';
  const gitExe = path.join(destDir, 'cmd', 'git.exe');

  if (fs.existsSync(gitExe)) {
    console.log('MinGit already exists at:', gitExe);
    const ver = execSync(`"${gitExe}" --version`).toString();
    console.log('Version:', ver.trim());
    return;
  }

  const url = 'https://github.com/git-for-windows/git/releases/download/v2.47.0.windows.1/MinGit-2.47.0-64-bit.zip';
  const zipPath = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'mingit.zip');

  console.log('Downloading MinGit from GitHub...');
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed: HTTP ${res.status}`);
  const buffer = await res.arrayBuffer();
  fs.writeFileSync(zipPath, Buffer.from(buffer));
  console.log(`Downloaded ${(buffer.byteLength / 1024 / 1024).toFixed(2)} MB`);

  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

  console.log('Extracting MinGit...');
  execSync(`tar -xf "${zipPath}" -C "${destDir}"`);
  fs.unlinkSync(zipPath);

  const ver = execSync(`"${gitExe}" --version`).toString();
  console.log('Git installed successfully! Version:', ver.trim());
}

setupGit().catch(console.error);
