import { execSync, spawn, ChildProcess } from 'child_process';
import fs from 'fs';
import path from 'path';

/**
 * Unified Pre-Deploy Verification Suite (npm run predeploy)
 * 
 * Orchestrates:
 * 1. Build Verification & Build Info Generation
 * 2. Client Bundle Secret Scanner & NEXT_PUBLIC Inspection
 * 3. Credential Isolation & Boundary Linter
 * 4. Anti-Regression Admin Security & TOTP MFA
 * 5. YouTube Integration & Placeholder Verification
 * 6. Backend Logic, Difficulty Heuristics, & Rate-Limiting
 * 7. Database AES-256-GCM Backup Encryption & Restoration Cycle
 * 8. Live Rendered HTML Audit (Zero Leaks, Strict 403, No Hyperbole)
 * 9. Real-Browser (Headless Chrome) Content-Security-Policy Audit
 */

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;

function runStep(name: string, command: string) {
  console.log(`\n========================================================================`);
  console.log(`🚀 [PREDEPLOY STEP] ${name}`);
  console.log(`========================================================================`);
  try {
    execSync(command, { stdio: 'inherit', env: { ...process.env, TEST_BASE_URL: BASE_URL } });
    console.log(`\n✓ ${name} completed successfully.`);
  } catch (err: any) {
    console.error(`\n✗ FAILED AT STEP: ${name}`);
    process.exit(1);
  }
}

function scanForSecretLeaks() {
  console.log(`\n========================================================================`);
  console.log(`🔍 [PREDEPLOY STEP] Client Bundle Secret Scanner & NEXT_PUBLIC Audit`);
  console.log(`========================================================================`);

  const forbiddenKeys = [
    'SUPABASE_SERVICE_ROLE_KEY',
    'PAYMOB_SECRET_KEY',
    'JWT_SECRET',
    'INITIAL_ADMIN_PASSWORD',
    'BACKUP_ENCRYPTION_KEY',
    'admin123',
    'MedAdmin@2026Secure',
  ];

  // 1. Inspect .env and .env.production for NEXT_PUBLIC exposure
  const envFiles = ['.env', '.env.local', '.env.production', '.env.staging'];
  for (const envFile of envFiles) {
    const fullPath = path.resolve(process.cwd(), envFile);
    if (fs.existsSync(fullPath)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const lines = content.split('\n');
      for (const line of lines) {
        if (line.trim().startsWith('NEXT_PUBLIC_')) {
          for (const secretKey of forbiddenKeys) {
            if (line.toUpperCase().includes(secretKey.toUpperCase())) {
              console.error(`[FATAL LEAK DETECTED] Server secret exposed under NEXT_PUBLIC in ${envFile}: ${line.trim()}`);
              process.exit(1);
            }
          }
        }
      }
    }
  }

  // 2. Scan .next/static client JavaScript bundles
  const staticDir = path.resolve(process.cwd(), '.next/static');
  if (fs.existsSync(staticDir)) {
    const checkDir = (dir: string) => {
      const files = fs.readdirSync(dir, { withFileTypes: true });
      for (const file of files) {
        const p = path.join(dir, file.name);
        if (file.isDirectory()) {
          checkDir(p);
        } else if (file.name.endsWith('.js')) {
          const js = fs.readFileSync(p, 'utf8');
          for (const forbidden of forbiddenKeys) {
            if (js.includes(forbidden)) {
              console.error(`[FATAL LEAK DETECTED] Forbidden secret "${forbidden}" found in client JS bundle: ${path.relative(process.cwd(), p)}`);
              process.exit(1);
            }
          }
        }
      }
    };
    checkDir(staticDir);
  }

  console.log('✓ Secret Scanner & NEXT_PUBLIC audit passed with 0 leaks.');
}

async function isServerReady(url: string): Promise<boolean> {
  try {
    const res = await fetch(`${url}/api/health`, { signal: AbortSignal.timeout(1000) });
    return res.ok;
  } catch {
    return false;
  }
}

async function ensureServerRunning(): Promise<{ process?: ChildProcess; cleanup: () => void }> {
  const ready = await isServerReady(BASE_URL);
  if (ready) {
    console.log(`Server already running and healthy at ${BASE_URL}.`);
    return { cleanup: () => {} };
  }

  console.log(`Starting production Next.js server on port ${PORT}...`);
  const serverProc = spawn('npm', ['run', 'start', '--', '-p', String(PORT)], {
    shell: true,
    stdio: 'ignore',
  });

  // Wait for server to become ready
  let attempts = 0;
  while (attempts < 20) {
    await new Promise((r) => setTimeout(r, 1000));
    if (await isServerReady(BASE_URL)) {
      console.log(`Production server successfully started at ${BASE_URL}.`);
      break;
    }
    attempts++;
  }

  if (attempts >= 20) {
    serverProc.kill();
    console.error('Failed to start Next.js server within 20 seconds.');
    process.exit(1);
  }

  return {
    process: serverProc,
    cleanup: () => {
      console.log('Stopping temporary test server...');
      serverProc.kill();
    },
  };
}

async function main() {
  console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║             MED-QUESTION-BANK PRE-DEPLOY VERIFICATION                    ║
║                   Full Pre-Launch Security & Quality Gate                ║
╚══════════════════════════════════════════════════════════════════════════╝
  `);

  // Step 1: Secret Scanner in code & NEXT_PUBLIC
  scanForSecretLeaks();

  // Step 2: Build Verification
  runStep('Production Build & Artifact Generation', 'npm run build');

  // Step 3: Admin Isolation & Credential Boundary
  runStep('Admin Credential Isolation Boundary Audit', 'npx tsx scripts/test-admin-isolation.ts');

  // Step 4: Admin Security & TOTP MFA Anti-Regression
  runStep('Admin Security & TOTP MFA Verification', 'npx tsx scripts/test-admin-security.ts');

  // Step 5: YouTube Video Integration & Placeholder Audit
  runStep('YouTube Video Player & CSP Integration Test', 'npx tsx scripts/test-youtube-integration.ts');

  // Step 6: Backend Unit Tests & Rate-Limiter Verification
  runStep('Backend Engine & Rate-Limiting Unit Tests', 'npx tsx scripts/test-backend.ts');

  // Step 7: Database AES-256-GCM Encryption & Restoration Cycle
  runStep('Database AES-256-GCM Restoration Cycle Test', 'npx tsx scripts/test-restore-cycle.ts');

  // Step 8: Ensure Server Running for Live HTTP & Browser Tests
  const { cleanup } = await ensureServerRunning();

  try {
    // Step 9: Live Rendered HTML Audit
    runStep('Live Rendered HTML Audit (Forbidden Claims & Admin 403)', 'npx tsx scripts/test-html-audit.ts');

    // Step 10: Headless Chrome Browser CSP Verification
    runStep('Real Headless Chrome Browser CSP Audit', 'npx tsx scripts/test-browser-csp.ts');
  } finally {
    // Clean up temporary server if we started one
    cleanup();
  }

  console.log(`
╔══════════════════════════════════════════════════════════════════════════╗
║               🎉 ALL PREDEPLOY VERIFICATION CHECKS PASSED                ║
║                 The platform is hardened and ready for release.          ║
╚══════════════════════════════════════════════════════════════════════════╝
  `);
}

main().catch((err) => {
  console.error('Predeploy suite encountered an error:', err);
  process.exit(1);
});
