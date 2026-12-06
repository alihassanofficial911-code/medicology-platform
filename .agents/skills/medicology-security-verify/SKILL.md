---
name: medicology-security-verify
description: >-
  Run the full Medicology verification suite (TypeScript, backend regression tests,
  TOTP 2FA suite, admin security checks, production build) and Supabase migration
  hygiene checks before committing or deploying changes.
---

# Medicology Security & Migration Verification

## 1. Supabase Migration Hygiene (when SQL changes)
1. Save the migration in `supabase/migrations/<YYYYMMDD>_<name>.sql` and mirror the changes in `supabase/schema.sql`.
2. Apply via Supabase MCP `apply_migration` on project `gzwtsldedcplrowmdlhx`.
   - **Fallback if `apply_migration` auto-cancels:** provide the SQL file link so the user can run it in Supabase Dashboard SQL Editor, then verify with `execute_sql`.
3. Run `get_advisors(type: "security")` and confirm **0** SQL / `SECURITY DEFINER` warnings.

## 2. Local Verification Suite (Windows PowerShell 5.1)
Run in PowerShell using `; if ($?) { ... }` (never `&&`):

```powershell
npx tsc --noEmit
if ($?) { npx tsx scripts/test-backend.ts }
if ($?) { npx tsx scripts/test-totp-suite.ts }
if ($?) { npx tsx scripts/test-admin-security.ts }
if ($?) { npm run build }
```

## 3. Pre-Commit Checks
- Confirm `git status` contains no `.env*` files, temporary dumps, or `.data/database.json` test pollution.
- Commit only when requested by the user, with author `Ali Hassan <alihassanofficial911@gmail.com>`.
