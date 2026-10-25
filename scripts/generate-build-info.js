const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

let commitHash = 'unknown';
try {
  commitHash = execSync('git rev-parse --short HEAD', { encoding: 'utf-8' }).trim();
} catch (e) {
  commitHash = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || 'dev-build';
}

const buildInfo = {
  commit: commitHash,
  buildTime: new Date().toISOString(),
  nodeVersion: process.version,
  environment: process.env.NODE_ENV || 'production',
};

const targetPath = path.join(__dirname, '..', 'src', 'lib', 'build-info.json');
fs.writeFileSync(targetPath, JSON.stringify(buildInfo, null, 2), 'utf-8');
console.log('Generated build-info.json:', buildInfo);
