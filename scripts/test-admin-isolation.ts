import fs from 'fs';
import path from 'path';

/**
 * Architectural Security Linter & Boundary Verification
 * 
 * Enforces that:
 * 1. supabaseAdmin and SUPABASE_SERVICE_ROLE_KEY are NEVER imported or referenced
 *    in student-facing routes (e.g. /api/notes, /api/quiz, /api/stats, /api/profile, etc.).
 * 2. Elevated admin credentials are strictly isolated to /api/admin/ and webhook handlers.
 */

function scanDirectory(dir: string, fileList: string[] = []): string[] {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      scanDirectory(fullPath, fileList);
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

function runAdminIsolationAudit() {
  console.log('========================================================================');
  console.log('🛡️  ADMIN CREDENTIAL ISOLATION & STUDENT ROUTE BOUNDARY AUDIT');
  console.log('========================================================================\n');

  const apiDir = path.resolve(process.cwd(), 'src/app/api');
  const allApiFiles = scanDirectory(apiDir);

  const allowedAdminPaths = [
    path.normalize('src/app/api/admin'),
    path.normalize('src/app/api/payments/paymob/webhook'),
  ];

  let violations = 0;
  let auditedCount = 0;

  for (const filePath of allApiFiles) {
    const relativePath = path.relative(process.cwd(), filePath);
    const isAdminOrWebhook = allowedAdminPaths.some(p => relativePath.includes(p));

    if (!isAdminOrWebhook) {
      auditedCount++;
      const content = fs.readFileSync(filePath, 'utf8');

      // Check forbidden symbols in student-facing code
      const forbiddenPatterns = [
        { name: 'supabaseAdmin', regex: /\bsupabaseAdmin\b/ },
        { name: 'SUPABASE_SERVICE_ROLE_KEY', regex: /\bSUPABASE_SERVICE_ROLE_KEY\b/ },
      ];

      for (const pattern of forbiddenPatterns) {
        if (pattern.regex.test(content)) {
          console.error(`❌ VIOLATION: ${pattern.name} detected in student-facing route: ${relativePath}`);
          violations++;
        }
      }
    }
  }

  console.log(`Audited ${auditedCount} student-facing API routes.`);
  if (violations === 0) {
    console.log('✓ PASS: supabaseAdmin is strictly confined to admin and webhook directories.');
    console.log('✓ PASS: Zero leakages of service role access in student routes.\n');
  } else {
    console.error(`\n❌ FAILED: Found ${violations} security boundary violation(s).`);
    process.exit(1);
  }
  console.log('========================================================================\n');
}

runAdminIsolationAudit();
