import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const DATA_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'database.json');
const BACKUPS_DIR = path.join(DATA_DIR, 'backups');

function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(BACKUPS_DIR)) {
    fs.mkdirSync(BACKUPS_DIR, { recursive: true });
  }
}

function backupDatabase() {
  ensureDirectories();

  if (!fs.existsSync(DB_FILE)) {
    console.error(`[BACKUP ERROR] Database file not found at: ${DB_FILE}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(DB_FILE, 'utf-8');
  let parsed: any;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    console.error('[BACKUP ERROR] Corrupt JSON in database file! Aborting backup.');
    process.exit(1);
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFileName = `backup_${timestamp}.json`;
  const backupFilePath = path.join(BACKUPS_DIR, backupFileName);

  // Compute SHA256 checksum for backup integrity verification
  const checksum = crypto.createHash('sha256').update(raw).digest('hex');

  fs.writeFileSync(backupFilePath, raw, 'utf-8');
  const stats = fs.statSync(backupFilePath);
  const sizeKb = (stats.size / 1024).toFixed(2);

  console.log(`=======================================================`);
  console.log(`📦 Med Question Bank - Database Automated Backup System`);
  console.log(`=======================================================`);
  console.log(`✓ Backup created successfully!`);
  console.log(`  File:        ${backupFileName}`);
  console.log(`  Path:        ${backupFilePath}`);
  console.log(`  Size:        ${sizeKb} KB`);
  console.log(`  SHA256:      ${checksum}`);
  console.log(`-------------------------------------------------------`);
  console.log(`  Total Questions:      ${parsed.questions?.length || 0}`);
  console.log(`  Total Users:          ${parsed.users?.length || 0}`);
  console.log(`  Total Subscriptions:  ${parsed.subscriptions?.length || 0}`);
  console.log(`  Total Attempts:       ${parsed.attempts?.length || 0}`);
  console.log(`  Total Refunds:        ${parsed.refunds?.length || 0}`);
  console.log(`=======================================================`);

  // Rotate backups: keep the 10 most recent backups
  const allBackups = fs
    .readdirSync(BACKUPS_DIR)
    .filter((f) => f.startsWith('backup_') && f.endsWith('.json'))
    .sort()
    .reverse();

  if (allBackups.length > 10) {
    const toPrune = allBackups.slice(10);
    toPrune.forEach((file) => {
      fs.unlinkSync(path.join(BACKUPS_DIR, file));
      console.log(`  [Pruned old backup]: ${file}`);
    });
  }
}

backupDatabase();
