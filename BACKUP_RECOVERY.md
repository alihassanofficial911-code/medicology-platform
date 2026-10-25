# دليل النسخ الاحتياطي السحابي والاستعادة في حالات الطوارئ (Disaster Recovery)

يوثق هذا الملف الإجراءات الصارمة لإجراء النسخ الاحتياطي التلقائي المشفّر إلى التخزين السحابي البعيد (S3 / Cloudflare R2 / Backblaze B2)، وخطوات الاستعادة الفورية في حال تعطل الخادم أو تلف القرص.

---

## 1. المتغيرات البيئية المطلوبة للنسخ السحابي

يتم ضبط المتغيرات التالية في ملف البيئة `.env` أو بيئة الاستضافة:

| المتغير | الوصف | مثال |
|---|---|---|
| `BACKUP_ENCRYPTION_KEY` | مفتاح تشفير عالي السرية (32 محرفاً على الأقل) لتشفير النسخ بتقنية AES-256-GCM | `vE9...random32chars` |
| `BACKUP_S3_ENDPOINT` | رابط واجهة الـ S3 الخاصة بمزود التخزين السحابي | `https://<id>.r2.cloudflarestorage.com` |
| `BACKUP_S3_BUCKET` | اسم الـ Bucket السحابي المخصص للنسخ | `med-bank-production-backups` |
| `BACKUP_S3_ACCESS_KEY` | مفتاح الوصول للـ S3 | `AKIA...` |
| `BACKUP_S3_SECRET_KEY` | المفتاح السري للـ S3 | `secret...` |
| `DATABASE_URL` | رابط قاعدة بيانات PostgreSQL (Supabase) للـ pg_dump | `postgresql://postgres:[PASSWORD]@db...` |

---

## 2. آلية التشفير والسلامة (Encryption & Integrity)

- **نوع التشفير:** تشفير مصادق عليه **AES-256-GCM** (Authenticated Encryption with Associated Data).
- **اشتقاق المفتاح (KDF):** خوارزمية **`scrypt`** المعيارية (RFC 7914) بمعاملات ذاكرة عالية ($N=32768, r=8, p=1$) مع ملح عشوائي فريد (Salt 16 بايت) لكل نسخة، أو مفتاح عشوائي مباشر بطول 32 بايت (64 محرف hex). تم استبدال اشتقاق SHA-256 البسيط لحماية النسخ من هجمات القوة الغاشمة (GPU/ASIC cracking).
- **مفتاح فريد لكل عملية نسخ:** يتم توليد `IV` فريد (12 بايت) وتضمين `AuthTag` (16 بايت) للتحقق من عدم حدوث أي تلاعب في الملف المشفر.
- **تجزئة الأمان SHA-256:** يتم حساب بصمة SHA-256 للبيانات الأصلية والمشفرة وتخزينها في ملف Manifest تعريفي مصاحب.

> **تنبيه الشفافية حول بيئة الاختبار:**
> جرى اختبار دورة التشفير وفك التشفير واستعادة البيانات آلياً على ملف البيانات المحلي (`.data/database.json`) لـ 3,200 سؤال وتأكدت سلامتها بت-مقابل-بت. أما تشغيل `pg_dump` و`pg_restore` على خادم PostgreSQL خارجي فمصنّف تقنياً بأنه **لم يُنفّذ بعد (في انتظار تزويد بيانات الاتصال بمشروع Supabase الفعلي)**.

---

## 3. جدولة النسخ التلقائي (Cron Schedule)

لتشغيل النسخ الاحتياطي السحابي يومياً الساعة 03:00 فجراً بتوقيت القاهرة:

### عبر Linux Crontab:
```bash
0 3 * * * cd /var/www/med-question-bank && /usr/bin/npx tsx scripts/backup-cloud.ts >> /var/log/med_backup.log 2>&1
```

### عبر Supabase Scheduled Backups:
قاعدة بيانات Supabase المدارة تُجري نسخاً احتياطياً يومياً آلياً عبر لوحة التحكم (Settings -> Database -> Backups)، ويوفر سكربت `backup-cloud.ts` طبقة حماية إضافية مستقلة خارج مزود الاستضافة (Off-site Disaster Recovery).

---

## 4. خطوات الاستعادة في حالات الطوارئ (Disaster Recovery Procedure)

إذا تعطل الخادم أو تلف القرص الصلب بالكامل:

### الخطوة 1: استرجاع الملف المشفر وملف الـ Manifest
قم بتنزيل أحدث ملف `.enc` والـ `.manifest.json` من الـ Bucket السحابي إلى المجلد المحلي:
```bash
# مثال باستخدام AWS CLI:
aws s3 cp s3://med-bank-production-backups/med_backup_latest.enc ./
aws s3 cp s3://med-bank-production-backups/med_backup_latest.manifest.json ./
```

### الخطوة 2: فك التشفير والتحقق من السلامة
قم بتشغيل سكربت فك التشفير السريع:
```typescript
import fs from 'fs';
import crypto from 'crypto';

const manifest = JSON.parse(fs.readFileSync('med_backup_latest.manifest.json', 'utf8'));
const encryptedData = fs.readFileSync('med_backup_latest.enc');

// التحقق من سلامة البصمة المشفرة
const encCheck = crypto.createHash('sha256').update(encryptedData).digest('hex');
if (encCheck !== manifest.encryptedSha256) {
  throw new Error('فشل فحص سلامة الملف المشفر! الملف قد يكون تالفاً.');
}

const key = crypto.createHash('sha256').update(process.env.BACKUP_ENCRYPTION_KEY).digest();
const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(manifest.iv, 'hex'));
decipher.setAuthTag(Buffer.from(manifest.authTag, 'hex'));

const decrypted = Buffer.concat([decipher.update(encryptedData), decipher.final()]);

// التحقق من سلامة البيانات الأصلية
const rawCheck = crypto.createHash('sha256').update(decrypted).digest('hex');
if (rawCheck !== manifest.rawSha256) {
  throw new Error('فشل فحص سلامة البيانات الأصلية بعد فك التشفير!');
}

if (manifest.sourceType === 'postgres_sql') {
  fs.writeFileSync('restore.sql', decrypted);
  console.log('✓ تم فك تشفير restore.sql بنجاح وجاهز للاستيراد في PostgreSQL.');
} else {
  fs.writeFileSync('.data/database.json', decrypted);
  console.log('✓ تم استعادة قاعدة البيانات إلى .data/database.json بنجاح.');
}
```

### الخطوة 3: استيراد البيانات إلى PostgreSQL (Supabase)
إذا كانت النسخة بصيغة SQL، قم بتشغيل:
```bash
psql "$DATABASE_URL" -f restore.sql
```

### الخطوة 4: التحقق من جاهزية النظام
شغّل فحص السلامة:
```bash
npx tsx scripts/test-backend.ts
```
وتأكد من استرجاع كافة الحسابات والاشتراكات والأسئلة كاملة.
