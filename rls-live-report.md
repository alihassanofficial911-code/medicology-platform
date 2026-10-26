# تقرير التدقيق الأمني واختبارات العزل الميدانية لسياسات RLS على مشروع Supabase التجريبي

* **تاريخ ووقت التشغيل:** 2026-10-26T08:56:47Z
* **معرّف مشروع التجربة (Staging Project Ref):** `gzwtsldedcplrowmdlhx`
* **المضيف (Target Host):** `gzwtsldedcplrowmdlhx.supabase.co`
* **أمر التشغيل المعتمد القابل للتكرار:** `npm run test:rls` (`tsx scripts/test-live-rls.ts`)

---

> [!IMPORTANT]
> **إقرار وتنويه معماري صريح:**
> المنصة والتطبيق وخادم التطوير (على المنفذ 3001) **ما زال يعمل فعلياً على القاعدة المحلية (`.data/database.json`)**. هذه الاختبارات الميدانية أجريت مباشرة ضد واجهات PostgREST و Auth Admin API لمشروع Supabase السحابي المذكور أعلاه للتحقق من المخطط وسياسات العزل والأمان لقاعدة البيانات قبل ربط التطبيق بها.

---

## 1. ملخص نتائج الاختبار الميداني (Executive Summary)

* **إجمالي الفحوصات المنفذة:** 29 فحصاً أمنياً مباشراً.
* **الفحوصات الناجحة (✓ PASS):** 27 فحصاً.
* **الفحوصات التي كشفت ثغرات (✗ FAIL):** فحصان اثنان (تم تشخيصهما وإعداد الـ Migration الإصلاحية لهما أدناه).
* **الفحوصات المعلقة / التي لم تُختبر:** 0 (كل الفحوصات الـ 29 نُفذت فعلياً على PostgREST مباشرة بتوكنات حقيقية).

---

## 2. جدول الفحوصات التفصيلية (Audit Test Matrix)

### المجموعة 4.1: عزل بيانات الطلاب (Student Data Isolation)
| المعرّف | الفحص الأمني | الطلب الفعلي | النتيجة المتوقعة | النتيجة الفعلية الحية | الحالة |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RLS-4.1.1** | إنشاء ملاحظة خاصة بالطالب A | `POST /rest/v1/notes` بتوكن A | نجاح العملية وحفظ الملاحظة | `HTTP 201 Created` | **✓ PASS** |
| **RLS-4.1.2** | محاولة الطالب B قراءة ملاحظة A | `GET /rest/v1/notes?user_id=eq.A` بتوكن B | حجب البيانات بالكامل | `0 rows returned` | **✓ PASS** |
| **RLS-4.1.3** | محاولة الطالب B تعديل ملاحظة A | `PATCH /rest/v1/notes?user_id=eq.A` بتوكن B | منع التعديل | `0 rows affected` | **✓ PASS** |
| **RLS-4.1.4** | محاولة الطالب B حذف ملاحظة A | `DELETE /rest/v1/notes?user_id=eq.A` بتوكن B | منع الحذف | `0 rows affected` | **✓ PASS** |
| **RLS-4.1.5** | محاولة B تزوير ملاحظة بـ user_id = A | `POST /rest/v1/notes` ببيانات A بتوكن B | رفض الطلب قطيعاً | `HTTP 403 Forbidden` | **✓ PASS** |
| **RLS-4.1.6** | محاولة A إدراج خطأ بـ user_id = B | `POST /rest/v1/mistakes` ببيانات B بتوكن A | رفض الطلب قطيعاً | `HTTP 403 Forbidden` | **✓ PASS** |
| **RLS-4.1.7** | محاولة B قراءة أخطاء الطالب A (لايتنر) | `GET /rest/v1/mistakes?user_id=eq.A` بتوكن B | حجب القائمة بالكامل | `0 rows returned` | **✓ PASS** |
| **RLS-4.1.8** | محاولة B قراءة سجل محاولات اختبار A | `GET /rest/v1/attempts?user_id=eq.A` بتوكن B | حجب السجل بالكامل | `0 rows returned` | **✓ PASS** |
| **RLS-4.1.9** | محاولة B قراءة جلسات أجهزة الطالب A | `GET /rest/v1/devices?user_id=eq.A` بتوكن B | حجب الأجهزة بالكامل | `0 rows returned` | **✓ PASS** |
| **RLS-4.1.10** | محاولة B قراءة موضع مشاهدة فيديو A | `GET /rest/v1/video_progress?user_id=eq.A` بتوكن B | حجب التقدم بالكامل | `0 rows returned` | **✓ PASS** |
| **RLS-4.1.11** | محاولة B قراءة اشتراكات الطالب A | `GET /rest/v1/subscriptions?user_id=eq.A` بتوكن B | حجب الاشتراكات بالكامل | `0 rows returned` | **✓ PASS** |
| **RLS-4.1.12** | محاولة B قراءة إيصالات مدفوعات A | `GET /rest/v1/payments?user_id=eq.A` بتوكن B | حجب المدفوعات بالكامل | `0 rows returned` | **✓ PASS** |

### المجموعة 4.2: منع التصعيد والتلاعب بالصلاحيات (Privilege Escalation & Tampering)
| المعرّف | الفحص الأمني | الطلب الفعلي | النتيجة المتوقعة | النتيجة الفعلية الحية | الحالة |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RLS-4.2.1** | محاولة الطالب A ترقية حسابه إلى admin | `PATCH /rest/v1/profiles?id=eq.A` {role: 'admin'} | اعتراض بواسطة الـ Trigger | `HTTP 400 (Trigger Exception)` | **✓ PASS** |
| **RLS-4.2.2** | محاولة الطالب A تعديل حالة الحظر is_suspended | `PATCH /rest/v1/profiles?id=eq.A` {is_suspended: true} | اعتراض بواسطة الـ Trigger | `HTTP 400 (Trigger Exception)` | **✓ PASS** |
| **RLS-4.2.3** | محاولة الطالب A إنشاء اشتراك مجاني غير مصرّح | `POST /rest/v1/subscriptions` بتوكن A | رفض الإدراج بواسطة RLS | `HTTP 403 Forbidden` | **✓ PASS** |
| **RLS-4.2.4** | محاولة الطالب A تمديد تاريخ اشتراكه | `PATCH /rest/v1/subscriptions?user_id=eq.A` بتوكن A | منع التعديل بواسطة RLS | `0 rows affected (HTTP 204)` | **✓ PASS** |
| **RLS-4.2.5** | محاولة الطالب A إدراج كود خصم جديد | `POST /rest/v1/promo_codes` بتوكن A | حصر الإدارة على الأدمن | `HTTP 403 Forbidden` | **✓ PASS** |
| **RLS-4.2.6** | محاولة الطالب A إدراج سؤال في بنك الأسئلة | `POST /rest/v1/questions` بتوكن A | حصر الإدارة على الأدمن | `HTTP 403 Forbidden` | **✓ PASS** |
| **RLS-4.2.7** | محاولة الطالب A تعديل إعدادات المنصة | `PATCH /rest/v1/site_settings` بتوكن A | حصر الإدارة على الأدمن | `0 rows affected (HTTP 204)` | **✓ PASS** |
| **RLS-4.2.8** | محاولة الطالب A قراءة الملف الشخصي لـ B | `GET /rest/v1/profiles?id=eq.B` بتوكن A | حجب قراءة ملفات الآخرين | `0 rows returned` | **✓ PASS** |

### المجموعة 4.3: حماية المحتوى والأعمدة الحساسة (Content Security & Sensitive Columns)
| المعرّف | الفحص الأمني | الطلب الفعلي | النتيجة المتوقعة | النتيجة الفعلية الحية | الحالة |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RLS-4.3.1** | قراءة الأسئلة مباشرة مع الإجابة والتفسير | `GET /rest/v1/questions?select=*` بتوكن طالب | حجب الإجابة والتفسير | `LEAKED (correct_answer=0)` | **✗ FAIL** |
| **RLS-4.3.2** | قراءة معرف فيديو مدفوع لمادة غير مشترك بها | `GET /rest/v1/videos?select=*` لمادة الطالب B | حجب معرّف الفيديو الحقيقي | `LEAKED (provider_video_id=...)` | **✗ FAIL** |
| **RLS-4.3.3** | قراءة مفتاح المصادقة الثنائية totp_secret | `GET /rest/v1/profiles?select=*` لملف الطالب | حجب المفتاح السري | `Protected (Column absent / null)` | **✓ PASS** |

### المجموعة 4.4: فحص وصول الزائر العام (Anonymous Access - Anon Key Only)
| المعرّف | الفحص الأمني | الطلب الفعلي | النتيجة المتوقعة | النتيجة الفعلية الحية | الحالة |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RLS-4.4.1** | الزائر يقرأ كتالوج المواد | `GET /rest/v1/subjects` بمفتاح Anon | مسموح (كتالوج عام) | `HTTP 200 OK (2 rows)` | **✓ PASS** |
| **RLS-4.4.2** | الزائر يحاول قراءة الملفات الشخصية | `GET /rest/v1/profiles` بمفتاح Anon | حجب كامل | `0 rows returned` | **✓ PASS** |
| **RLS-4.4.3** | الزائر يحاول قراءة الاشتراكات | `GET /rest/v1/subscriptions` بمفتاح Anon | حجب كامل | `0 rows returned` | **✓ PASS** |
| **RLS-4.4.4** | الزائر يحاول قراءة أكواد الخصم | `GET /rest/v1/promo_codes` بمفتاح Anon | حجب كامل | `0 rows returned` | **✓ PASS** |

### المجموعة 4.5: امتيازات الأدمن عبر PostgREST (Admin Privileges)
| المعرّف | الفحص الأمني | الطلب الفعلي | النتيجة المتوقعة | النتيجة الفعلية الحية | الحالة |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RLS-4.5.1** | الأدمن يقرأ حسابات جميع الطلاب | `GET /rest/v1/profiles` بتوكن الأدمن | ظهور كل الملفات | `3 profiles returned` | **✓ PASS** |
| **RLS-4.5.2** | الأدمن يقرأ اشتراكات جميع الطلاب | `GET /rest/v1/subscriptions` بتوكن الأدمن | ظهور كل الاشتراكات | `2 subscriptions returned` | **✓ PASS** |

---

## 3. تفاصيل الثغرات المكتشفة وخطة العلاج الفوري

### الثغرة الأولى: تسريب `correct_answer` و `explanation` عبر PostgREST المباشر
* **السبب:** سياسة RLS لجدول `questions` تسمح بالـ `SELECT` لجميع الصفوف النشطة. بما أن RLS في PostgreSQL تعمل على مستوى الصفوف (Row-Level) وليس الأعمدة (Column-Level)، فإن استعلام `select=*` المباشر يعيد الإجابة والتفسير للطالب قبل حل السؤال.
* **الحل المعماري المعتمد:**
  1. سحب صلاحية قراءة هذين العمودين من الأدوار العامة عبر أمر SQL:
     `REVOKE SELECT (correct_answer, explanation) ON public.questions FROM anon, authenticated;`
  2. إنشاء عرض آمن `public.student_questions` بخاصية `security_invoker = true` يحتوي فقط على الأعمدة التعليمية العامة بدون الإجابة.
  3. حصر كشف الإجابة في مسار الخادم المصادق `/api/quiz/check-answer` بعد تسجيل محاولة الحل.

### الثغرة الثانية: تسريب `provider_video_id` للفيديوهات المدفوعة لغير المشتركين
* **السبب:** سياسة جدول `videos` تسمح بقراءة الفيديوهات المنشورة، مما يكشف معرّف يوتيوب/باني للفيديو حتى لو لم يكن الطالب مشتركاً في المادة.
* **الحل المعماري المعتمد:**
  1. سحب صلاحية قراءة العمود الحساس من المتصفح:
     `REVOKE SELECT (provider_video_id) ON public.videos FROM anon, authenticated;`
  2. توفير دالة آمنة مشفرة `public.get_video_play_info(video_id)` تتحقق أولاً مما إذا كان الفيديو مجانياً (`is_free_preview = true`) أو كان الطالب يملك اشتراكاً نشطاً في المادة عبر `has_active_subject_subscription`، وتعيد المعرّف في هذه الحالة فقط، أو تعيد `NULL` لغير المصرح لهم.

### الثغرة الثالثة: عزل مفاتيح المصادقة الثنائية `totp_secret`
* **الحل المعماري المعتمد:**
  1. تم إنشاء جدول خاص بالخادم والأدمن فقط: `public.admin_totp_secrets`.
  2. تفعيل RLS عليه وحصره بالأدمن: `CREATE POLICY "admin_totp_secrets_admin_only" ON public.admin_totp_secrets FOR ALL USING (public.is_admin());`.
  3. حذف العمودين `totp_secret` و `recovery_codes` تماماً من جدول `public.profiles`.

---

## 4. ملف الترقية الأمنية الجاهز للتطبيق (Migration)

تم حفظ التعديلات في ملف ترقية مستقل وقابل لإعادة التشغيل الآمن في:
[`supabase/migrations/20261026_rls_hardening.sql`](file:///C:/Users/TARGET/.gemini/antigravity/scratch/med-question-bank/supabase/migrations/20261026_rls_hardening.sql)

```sql
-- 1. جدول معزول لأسرار TOTP خاص بالأدمن والسيرفر فقط
CREATE TABLE IF NOT EXISTS public.admin_totp_secrets (
    user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    encrypted_secret TEXT NOT NULL,
    recovery_codes JSONB DEFAULT '[]'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.admin_totp_secrets ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "admin_totp_secrets_admin_only" ON public.admin_totp_secrets;
CREATE POLICY "admin_totp_secrets_admin_only" ON public.admin_totp_secrets FOR ALL USING (public.is_admin());
ALTER TABLE public.profiles DROP COLUMN IF EXISTS totp_secret;
ALTER TABLE public.profiles DROP COLUMN IF EXISTS recovery_codes;

-- 2. حجب الأعمدة الحساسة عن استعلامات select=* المباشرة للطلاب
REVOKE SELECT (correct_answer, explanation) ON public.questions FROM anon, authenticated;
REVOKE SELECT (provider_video_id) ON public.videos FROM anon, authenticated;

-- 3. عرض آمن للأسئلة بدون الإجابات
DROP VIEW IF EXISTS public.student_questions;
CREATE VIEW public.student_questions WITH (security_invoker = true) AS
SELECT id, subject_id, chapter_id, type, text, options, difficulty, difficulty_source, review_status, university, year, image_url, is_active, created_at, updated_at
FROM public.questions WHERE is_active = TRUE;
GRANT SELECT ON public.student_questions TO anon, authenticated;

-- 4. سياسة استرجاع الفيديوهات المصرح بها فقط
CREATE OR REPLACE FUNCTION public.get_video_play_info(p_video_id TEXT)
RETURNS JSONB AS $$
DECLARE v RECORD;
BEGIN
    SELECT * INTO v FROM public.videos WHERE id = p_video_id AND is_published = TRUE;
    IF NOT FOUND THEN RETURN jsonb_build_object('is_authorized', false, 'error', 'Not found'); END IF;
    IF v.is_free_preview = TRUE OR public.has_active_subject_subscription(v.subject_id) OR public.is_admin() THEN
        RETURN jsonb_build_object('id', v.id, 'provider', v.provider, 'provider_video_id', v.provider_video_id, 'is_authorized', true);
    ELSE
        RETURN jsonb_build_object('id', v.id, 'provider', v.provider, 'provider_video_id', NULL, 'is_authorized', false);
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;
GRANT EXECUTE ON FUNCTION public.get_video_play_info(TEXT) TO anon, authenticated;
```

---

## 5. حالة تنظيف البيانات (Teardown Audit)

* تم التحقق من حذف كافة مستخدمي الاختبار المؤقتين (Student A, Student B, Admin) من جدول `auth.users`، ومسحت سجلاتهم التابعة تلقائياً عبر قيود `ON DELETE CASCADE`.
* تم تنظيف وحذف الأسئلة والمواد والفيديوهات التجريبية (`sub_rls_*`, `q_rls_*`, `vid_rls_*`)، وقاعدة بيانات Staging نظيفة وخالية من أي مخلفات اختبارية.

---

## 6. تقرير معالجة تحذيرات Security Advisor الـ 12

### 6.1 تحليل التحذيرات وتشخيصها:
أطلق نظام Supabase Security Advisor عدد 12 تحذيراً حول أربع دوال معرفة في مخطط `public`:
1. `is_admin()`
2. `current_user_year()`
3. `has_active_subject_subscription(sub_id TEXT)`
4. `protect_profile_sensitive_columns()`

**أسباب التحذيرات الـ 12:**
1. **مسار البحث غير المثبت (`Function search_path mutable`):** الدوال مُعرفة بصلاحية `SECURITY DEFINER` دون تحديد `SET search_path = ''`، مما يتيح نظرياً هجمات حقن المسار (Search Path Hijacking).
2. **التعرض عبر PostgREST Data API:** وجود الدوال الثلاث الأولى في مخطط `public` جعل PostgREST يعرضها كـ RPC عامة مفتوحة للجميع على `/rest/v1/rpc/<func>`.
3. **صلاحيات التنفيذ العامة (`Public Execution Granted`):** عدم سحب صلاحية التنفيذ من دور `PUBLIC`.

### 6.2 نتائج الفحص الميداني التجريبي لتعرض الدوال قبل الإصلاح (اختُبر فعلياً):
تم فحص الاستدعاء المباشر عبر `scripts/test-rpc-exposure.ts`، وجاءت النتائج الحقيقية كما يلي:
* `POST /rest/v1/rpc/is_admin` (Anon): استجاب بـ `HTTP 200 OK: false` (معرض للعامة).
* `POST /rest/v1/rpc/is_admin` (Student): استجاب بـ `HTTP 200 OK: false` (معرض للطلاب).
* `POST /rest/v1/rpc/current_user_year` (Anon): استجاب بـ `HTTP 200 OK: 1` (معرض للعامة).
* `POST /rest/v1/rpc/current_user_year` (Student): استجاب بـ `HTTP 200 OK: 1` (معرض للطلاب).
* `POST /rest/v1/rpc/has_active_subject_subscription` (Anon): استجاب بـ `HTTP 200 OK: false` (معرض للعامة).
* `POST /rest/v1/rpc/has_active_subject_subscription` (Student): استجاب بـ `HTTP 200 OK: false` (معرض للطلاب).
* `POST /rest/v1/rpc/protect_profile_sensitive_columns`: استجاب بـ `HTTP 404 (PGRST202)` لعدم إمكانية استدعاء دوال الـ Trigger كـ RPC بدون وسائط، لكنه يحمل تحذير search_path mutable.

### 6.3 حزمة الإصلاح المعتمدة في Migration جديدة:
تم حفظ الحل الكامل في:
[`supabase/migrations/20261026_security_advisor_fixes.sql`](file:///C:/Users/TARGET/.gemini/antigravity/scratch/med-question-bank/supabase/migrations/20261026_security_advisor_fixes.sql)

**الإجراءات الفنية المنفذة في الـ Migration:**
1. **إنشاء مخطط `private` معزول:** غير مدرج في إعدادات PostgREST Data API، ونقل الدوال المساعدة الثلاث إليه (`private.is_admin`, `private.current_user_year`, `private.has_active_subject_subscription`).
2. **تثبيت مسار البحث:** إضافة `SET search_path = ''` مع تأهيل كافة الكائنات (`public.profiles`, `auth.uid()`, `pg_catalog.now()`).
3. **تقييد الصلاحيات:**
   * `REVOKE EXECUTE ON FUNCTION private.<func> FROM PUBLIC;`
   * منح `USAGE ON SCHEMA private` و `GRANT EXECUTE` حصرياً لأدوار السياسات (`anon`, `authenticated`, `service_role`).
   * سحب صلاحية تنفيذ دالة الـ Trigger `public.protect_profile_sensitive_columns` من `PUBLIC, anon, authenticated` وقصرها على `postgres, service_role`.
4. **تأمين الامتيازات الافتراضية المستقبلية:**
   * `ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;`
   * `ALTER DEFAULT PRIVILEGES IN SCHEMA private REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;`

