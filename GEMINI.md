---
description: Project-specific security, Supabase, testing, and workflow guardrails for Medicology (med-question-bank).
---

# Medicology Workspace Rules

## 1. Supabase Safety (`gzwtsldedcplrowmdlhx`)
- This Supabase project is shared with unrelated portfolio tables. **Never** alter, drop, or inspect tables outside Medicology.
- Keep RLS helper functions (`is_admin()`, `current_user_year()`, `has_active_subject_subscription()`) in the `private` schema.
- Any server-only `SECURITY DEFINER` RPC in `public` (e.g., `redeem_promo_code_atomic`, `check_rate_limit_atomic`) must declare `SET search_path = ''`, fully qualify all objects (`public.*`, `pg_catalog.*`), and run:
  `REVOKE ALL ON FUNCTION ... FROM PUBLIC, anon, authenticated; GRANT EXECUTE ON FUNCTION ... TO service_role;`
- After every migration, update `supabase/schema.sql` and verify `get_advisors(type: "security")` reports **0** SQL / `SECURITY DEFINER` warnings.

## 2. Security Invariants (No Regressions)
- Admin endpoints must enforce `requireAdminRequest`; never trust client-supplied `role` or `amount` (compute prices server-side via `selection.amountEgp`).
- Validate all user-supplied URLs (`proofImageUrl`, `att.url`, etc.) with `sanitizeSafeUrl()` on both server and client.
- Keep strict field allowlists on `/api/auth/me` and `/api/settings/public`; enforce `totpEnabled` 2FA on every admin auth path (`password`, `accessToken`, and OAuth callback).
- Keep `/api/upload` gated by `requireAdminRequest` + extension/MIME allowlist + magic bytes, and `/api/uploads/[...path]` confined to `uploadsRoot + path.sep` (blocking `.svg`/`.html`).

## 3. Node/TSX Timers & Test Isolation
- Any module-level `setInterval` (e.g., in `src/lib/server/rate-limit.ts`) must call `.unref()` so standalone `tsx` scripts exit cleanly. Standalone test runners (`scripts/test-*.ts`) should end with `process.exit(0)` on pass.
- In `scripts/test-backend.ts`, generate unique timestamp-suffixed non-UUID user IDs (`u_..._${Date.now().toString(36)}`) so re-runs do not collide with persisted `.data/database.json` state or pollute live Supabase tables.

## 4. Workflow & Reporting Preferences
- Tackle multi-issue audits/refactors incrementally: show a concise `diff` summary + `npx tsc --noEmit` + regression test results before moving to the next item.
- Respond in Arabic (العربية) while keeping code identifiers, commands, and file paths in English.
- Only commit/push when explicitly requested, using author `Ali Hassan <alihassanofficial911@gmail.com>`.
