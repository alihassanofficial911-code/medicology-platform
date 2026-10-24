/**
 * Development & Testing Seed Script
 * Contains test promo codes and testing accounts for local development.
 *
 * Run with: npx tsx scripts/seed-dev.ts
 */

import { db } from '../src/lib/db';

async function seedDev() {
  console.log('Seeding development testing promo codes...');

  const devPromoCodes = [
    {
      code: 'WELCOME100',
      planType: 'monthly_all' as const,
      discountPercent: 100,
      durationDays: 30,
      maxUses: 500,
      usedCount: 0,
      isActive: true,
      description: 'كود تجريبي مجاني 100% لمدة شهر كامل (بيئة التطوير)',
    },
    {
      code: 'KASR50',
      planType: 'monthly_all' as const,
      discountPercent: 50,
      durationDays: 30,
      maxUses: 200,
      usedCount: 0,
      isActive: true,
      description: 'كود تجريبي خصم 50% لطلاب قصر العيني وعين شمس',
    },
    {
      code: 'YEAR2026',
      planType: 'yearly_year' as const,
      discountPercent: 30,
      durationDays: 365,
      maxUses: 100,
      usedCount: 0,
      isActive: true,
      description: 'كود تجريبي خصم 30% على اشتراك العام الدراسي',
    },
    {
      code: 'DEVTEST',
      planType: 'single_subject' as const,
      subjectId: 'anatomy',
      discountPercent: 100,
      durationDays: 14,
      maxUses: 1000,
      usedCount: 0,
      isActive: true,
      description: 'كود تجريبي لاختبار اشتراك مادة التشريح',
    },
  ];

  for (const code of devPromoCodes) {
    await db.promoCodes.create(code);
  }

  console.log('✅ Dev seed completed successfully with 4 testing promo codes.');
}

seedDev().catch(console.error);
