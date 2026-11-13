# 🩺 Medicology — Smart Medical Question Bank & Clinical Learning Platform

<div align="center">

[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-10b981?style=for-the-badge&logo=pwa&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![License: MIT](https://img.shields.io/badge/License-MIT-teal?style=for-the-badge)](LICENSE)

**المنصة الطبية الذكية الأولى وبنك الحالات الإكلينيكية التفاعلي لطلاب كليات الطب البشري في مصر**  
*The premier smart clinical question bank and interactive exam simulator engineered for medical students in Egypt, aligned with EMLE and USMLE blueprints.*

---

### 🌐 المعاينة الحية والتجربة المباشرة | Live Platform Links
**[🚀 الدخول للمنصة الرئيسية (Primary Production)](https://medicology-eg.vercel.app)**  
**[🌐 الرابط البديل (Fast CDN Mirror)](https://medicology-app.vercel.app)**

---

</div>

## 📖 جدول المحتويات | Table of Contents
- [✨ نظرة عامة | Overview](#-نظرة-عامة--overview)
- [🔥 المميزات الحقيقية للمنصة | Core Features](#-المميزات-الحقيقية-للمنصة--core-features)
  - [1. بنك الحالات الإكلينيكية الشامل (+4,800 سؤال)](#1-بنك-الحالات-الإكلينيكية-الشامل-4800-سؤال)
  - [2. محاكي الاختبارات السريرية (UWorld & AMBOSS Style)](#2-محاكي-الاختبارات-السريرية-uworld--amboss-style)
  - [3. عارض الأشعة وتخطيط القلب التفاعلي (Clinical Media Viewer)](#3-عارض-الأشعة-وتخطيط-القلب-التفاعلي-clinical-media-viewer)
  - [4. القارئ الصوتي العصبي والحاسبات السريرية](#4-القارئ-الصوتي-العصبي-والحاسبات-السريرية)
  - [5. التكرار المتباعد، سجل الأخطاء، والبطاقات الذكية 3D](#5-التكرار-المتباعد-سجل-الأخطاء-والبطاقات-الذكية-3d)
  - [6. الصمود عند انقطاع الإنترنت والمزامنة التلقائية](#6-الصمود-عند-انقطاع-الإنترنت-والمزامنة-التلقائية)
  - [7. لوحة تحكم الإدارة الشاملة والشهادات الأكاديمية (/admin)](#7-لوحة-تحكم-الإدارة-الشاملة-والشهادات-الأكاديمية-admin)
- [🛠️ البنية التقنية | Tech Stack & Architecture](#️-البنية-التقنية--tech-stack--architecture)
- [📁 هيكل المجلدات | Project Structure](#-هيكل-المجلدات--project-structure)
- [💻 التشغيل المحلي والتثبيت | Getting Started](#-التشغيل-المحلي-والتثبيت--getting-started)
- [🔐 الأمان وحماية البيانات | Security & Privacy](#-الأمان-وحماية-البيانات--security--privacy)

---

## ✨ نظرة عامة | Overview

تم تصميم منصة **Medicology** لتكون الرفيق الأكاديمي والسريري الأول لطالب الطب في مصر، حيث تجمع بين قوة محاكيات الامتحانات العالمية مثل **UWorld** و **AMBOSS**، وبين ملاءمة المناهج المصرية المعتمدة لامتحان مزاولة المهنة المصري (**EMLE**) والبورد العربي وامتحانات الكليات (قصر العيني، عين شمس، الإسكندرية، المنصورة، إلخ).

تعتمد المنصة نهج **التعلم القائم على الحالات الإكلينيكية (Vignette-Based Learning)** لترسيخ التفكير التشخيصي السليم، مع شروحات فارقة مفصلة لكل خيار، وتظليل تلقائي للعلامات الحيوية المفتاحية (**Key Clues**)، ونظام مراجعة متباعدة ذكي يضمن بقاء المعلومة في الذاكرة طويلة الأمد.

---

## 🔥 المميزات الحقيقية للمنصة | Core Features

### 1. بنك الحالات الإكلينيكية الشامل (+4,800 سؤال)
- **تغطية الفرق الدراسية الـ 6 بالكامل**:
  - **الفرقة الأولى:** التشريح الإكلينيكي (Anatomy)، الفسيولوجيا (Physiology)، الكيمياء الحيوية (Biochemistry)، الهستولوجيا (Histology).
  - **الفرقة الثانية:** علم الأمراض (Pathology)، علم الأدوية (Pharmacology)، الميكروبيولوجي والمناعة (Microbiology & Immunology)، علم الطفيليات (Parasitology).
  - **الفرقة الثالثة:** طب المجتمع والصحة العامة (Community Medicine)، الطب الشرعي والسموم الإكلينيكية (Forensic & Toxicology).
  - **الفرقة الرابعة:** طب وجراحة العيون (Ophthalmology)، الأنف والأذن والحنجرة (ENT).
  - **الفرقة الخامسة:** طب الأطفال (Pediatrics)، التوليد وأمراض النساء (OB/GYN).
  - **الفرقة السادسة:** الباطنة العامة والتخصصية (Internal Medicine)، الجراحة العامة (General Surgery).
- **16 مادة طبية معتمدة** بمعدل `+300` سؤال نوعي لكل مادة عبر **94 فصلاً وباباً دراسياً**.
- **ثنائية اللغة بالكامل (AR / EN)**: تحويل فوري وديناميكي بدون إعادة تحميل الصفحة مع تبديل محاذاة النص والخطوط (`RTL` مع خط Cairo للعربية، و `LTR` مع خط Inter للإنجليزية).

### 2. محاكي الاختبارات السريرية (UWorld & AMBOSS Style)
- **نمطا الاختبار الأساسيان**:
  - **وضع التدريب الفوري (Practice Mode):** كشف الإجابة، الشرح التفصيلي، التفسير الفارقي لكل اختيار، والوسيلة المساعدة للتذكر (`Mnemonic`) فور حل السؤال.
  - **وضع الامتحان الزمني (Timed Exam Mode):** عداد وقت تنازلي واقعي، حجب النتائج أثناء الجلسة، وتقرير نهائي شامل بالدرجات والتحليل الإحصائي.
- **أدوات تفاعل الطبيب المتقدمة**:
  - **المظلل الطبي (USMLE Text Highlighter):** إمكانية تظليل الجمل والعلامات الإكلينيكية المهمة داخل نص السؤال بالماوس أو اللمس.
  - **شطب الخيارات غير المحتملة (Distractor Strikethrough):** بنقرة يمين أو الضغط على أيقونة الاستبعاد لاستبعاد الخيارات الخاطئة بالخط المشطوب.
  - **التأكيد السريع بالنقر المزدوج (Double-Click / Double-Tap Confirmation):** لتسريع وتيرة الحل وتأكيد الاختيار مباشرة.
  - **لوحة اختصارات الكيبورد السريعة للمحترفين (`Keyboard HUD`):**
    - `1-4` أو `A-D`: اختيار الخيار وتأكيده بالنقر المزدوج السريع.
    - `Enter`: تأكيد الإرسال.
    - `Space` أو `ArrowRight`: الانتقال السريع للسؤال التالي.
    - `H`: تلميحة الاستشاري (`Attending Tip`).
    - `L`: جدول التحاليل والقيم المخبرية الطبيعية (`Lab Values`).
    - `C`: حاسبات الطب السريري (`Clinical Calculators`).
    - `V`: تشغيل القارئ الصوتي العصبي.
    - `F`: وضع علامة تمييز (`Flag Question`).
    - `?` أو `/`: إظهار نافذة الاختصارات التفاعلية.

### 3. عارض الأشعة وتخطيط القلب التفاعلي (Clinical Media Viewer)
- مكوّن تشخيصي بصري متقدم (`ClinicalMediaViewer.tsx`) مدمج في جلسة الاختبار.
- **رسومات متجهة عالية الدقة (High-Resolution Medical SVGs)** لمحاكاة أشهر الحالات الطارئة:
  - تخطيط القلب لجلطة الشريان التاجي الحادة مع ارتفاع قطاع ST (`STEMI ST-Elevation ECG`).
  - الرجفان الأذيني وتذبذب موجات ضربات القلب (`Atrial Fibrillation Rhythm Strip`).
  - أشعة الصدر لاسترواح الصدر الضاغط (`Tension Pneumothorax CXR`).
  - شرائح الباثولوجيا لخلايا عين البومة في ليمفوما هودجكين (`Reed-Sternberg Cells Histology`).
- **أدوات التحكم البصري**: تكبير، تصغير، تصفير القياس، ووضع ملء الشاشة (`Lightbox Fullscreen`).
- **زر كشف العلامات التشخيصية (`👁️ إظهار العلامات التشخيصية`):** يُظهر دوائر ومؤشرات نبضية ملونة تشير مباشرة إلى موضع الخلل التشخيصي مع بطاقة تلخيص سريري مدمجة.

### 4. القارئ الصوتي العصبي والحاسبات السريرية
- **القارئ الصوتي الطبي العصبي (Neural Medical Voice Reader):**
  - يستمع لمحرك Web Speech API باختيار الأصوات الطبيعية العصبية (`Google US/UK English`, `Microsoft Natural`).
  - **توسيع ذكي للمصطلحات والاختصارات الطبية** قبل النطق (مثال: نطق `BP` كـ *Blood Pressure*، و `HR` كـ *Heart Rate*، و `yo` كـ *year-old*، و `CXR` كـ *Chest X-Ray*، و `ECG` كـ *Electrocardiogram*).
- **حاسبات الطب السريري المدمجة (Bedside Clinical Calculators):**
  - فجوة الأنيونات (`Serum Anion Gap`).
  - الكالسيوم المصحح لنقص الألبيومين (`Corrected Calcium`).
  - محاليل الإدامة للأطفال بقاعدة 4-2-1 (`Holliday-Segar Maintenance Fluids`).
  - تصفية الكرياتينين ووظائف الكلى (`Cockcroft-Gault Creatinine Clearance`).
- **دليل القيم المخبرية المرجعية (Normal Lab Values):** جدول بحث فوري مصنف للتحاليل الكيميائية، الدموية، الغازية، والسوائل الحيوية.

### 5. التكرار المتباعد، سجل الأخطاء، والبطاقات الذكية 3D
- **سجل الأخطاء بنظام لايتنر (Leitner Spaced Repetition):** تصنيف تلقائي للأسئلة الخاطئة ونقلها عبر مستويات الذاكرة لضمان عدم تكرار الخطأ.
- **تصدير ملخص الأخطاء كمذكرة PDF جاهزة للطباعة (`Printable Revision Sheet`):**
  - تنسيق طباعة أكاديمي مخصص (`@media print`) يخفي أشرطة التنقل والأزرار، مع ترويسة أكاديمية وهوامش مدعومة لكتابة الملاحظات ومفتاح تصحيح في نهاية المذكرة.
- **البطاقات الذكية ثلاثية الأبعاد (3D Flip Flashcards):**
  - حركة تقليب متزامنة لحظياً بنسبة 1:1 مع حركة الإصبع (`onTouchMove Finger-Tracked`) بدون أي وميض أو تأخير.
- **تحدي الأصدقاء والمشاركة الاجتماعية:**
  - إنشاء رابط تحدي مخصص (`?challenge=...`) لخوض نفس مجموعة الأسئلة ومقارنة النتيجة.
  - توليد وتصدير بطاقة إنجاز ومشاركة عالية الدقة مقاس `1080×1080` بكسل مصممة للنشر المباشر كقصة على Instagram و Facebook و WhatsApp.

### 6. الصمود عند انقطاع الإنترنت والمزامنة التلقائية
- **حفظ فوري ومزدوج للجلسة:** حفظ تلقائي لحظي في `localStorage` و `sessionStorage`.
- **متابعة حالة الشبكة (`online` / `offline`):**
  - عند انقطاع الاتصال: يظهر شريط تنبيه أخضر مطمئن `"⚡ وضع عدم الاتصال مفعل — إجاباتك محفوظة محلياً"`.
  - يستمر الطالب في الحل ورؤية الشرح والتقييم محلياً دون أي انقطاع أو رسائل خطأ.
  - توضع الإجابات في طابور محلي (`medicology_offline_sync_queue`).
- **المزامنة التلقائية بالخلفية:** فور عودة الاتصال، يتم تفريغ الطابور وإرسال النتائج للسيرفر تلقائياً مع ظهور إشعار تأكيد زمردي `"✅ تمت مزامنة إجاباتك سحابياً"`.

### 7. لوحة تحكم الإدارة الشاملة والشهادات الأكاديمية (/admin)
- **إدارة المحتوى الطبي:** إضافة وتعديل وحذف الأسئلة، المواد، الفصول الدراسية، وبنوك الحالات.
- **مكتبة المحاضرات والمذكرات:** رفع وتنظيم الفيديوهات التعليمية والمذكرات والكتب بصيغة PDF عبر مساحات تخزين `Supabase Storage`.
- **نظام الشهادات والأكواد الأكاديمية:** إصدار شهادات إتمام التدريب بكود تحقق فريد (`Verification Code`) قابل للفحص والتأكيد الرقمي.
- **حماية أمنية صارمة:** قيود حماية الصلاحيات (RBAC)، وعزل كامل للمفاتيح السرية، وسياسات أمان قواعد البيانات على مستوى الصفوف (Row Level Security - RLS).

---

## 🛠️ البنية التقنية | Tech Stack & Architecture

| الطبقة | التقنيات المستخدمة |
| :--- | :--- |
| **Framework & Runtime** | [Next.js 14 (App Router)](https://nextjs.org/), React 18, Node.js |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) (Strict Mode) |
| **Styling & Design** | [Tailwind CSS 3.4](https://tailwindcss.com/), CSS 3D Perspective, Lucide Icons |
| **Database & Auth** | [Supabase](https://supabase.com/) (PostgreSQL), Supabase Auth, Row-Level Security (RLS) |
| **Cloud Storage** | Supabase Storage (PDF Handouts, Clinical Images, Certificates) |
| **Charts & Data Viz** | [Recharts](https://recharts.org/), Native Medical SVG Vectors |
| **Offline & PWA** | Custom Service Worker (`sw.js`), Web App Manifest, Local Storage Sync Queue |
| **Deployment & Hosting**| [Vercel Edge Network](https://vercel.com/) with Custom Security Headers & CSP |

---

## 📁 هيكل المجلدات | Project Structure

```text
med-question-bank/
├── public/                     # الأيقونات، الخطوط، ملف المانيفست، والـ Service Worker
│   ├── icons/                  # أيقونات الـ PWA بمختلف المقاسات
│   ├── manifest.json           # إعدادات تطبيق الويب التقدمي (PWA)
│   └── sw.js                   # محرك التخزين المؤقت والعمل بدون إنترنت
├── src/
│   ├── app/                    # مسارات Next.js 14 App Router
│   │   ├── page.tsx            # الصفحة الرئيسية وسؤال اليوم التفاعلي
│   │   ├── subjects/           # تصفح المواد الـ 16 والسنوات الدراسية
│   │   ├── quiz/               # إعداد وتخصيص الجلسات وامتحانات البورد
│   │   │   └── session/        # شاشة الاختبار التفاعلية ومحاكي الامتحانات
│   │   ├── flashcards/         # البطاقات الذكية ثلاثية الأبعاد
│   │   ├── stats/              # لوحة الإحصائيات ورسوم التقدم ودقة المواد
│   │   ├── mistakes/           # سجل الأخطاء وخوارزمية لايتنر للتكرار المتباعد
│   │   ├── results/            # تقرير النتيجة ومشاركة التحديات والشهادات
│   │   ├── pricing/            # خطط وباقات الاشتراك وتفعيل الأكواد
│   │   ├── admin/              # لوحة تحكم الإدارة الشاملة
│   │   └── api/                # مسارات الـ API (الأسئلة، المصادقة، التقارير)
│   ├── components/
│   │   ├── home/               # أقسام الصفحة الرئيسية والتوصيات
│   │   ├── layout/             # الهيدر، الفوتر، القائمة السفلية، والبحث الشامل
│   │   ├── quiz/               # عارض الأشعة، الحاسبات، التحاليل، والاختصارات
│   │   ├── stats/              # المتصدرون ولوحة شرف كليات الطب المصرية
│   │   └── ui/                 # البطاقات ثلاثية الأبعاد، أشرطة التقدم، والأنيميشن
│   ├── context/
│   │   ├── AuthContext.tsx     # إدارة تسجيل الدخول والصلاحيات
│   │   ├── LanguageContext.tsx # إدارة التبديل اللحظي بين العربية والإنجليزية
│   │   ├── QuizContext.tsx     # محرك جلسات الأسئلة والمزامنة والصمود
│   │   ├── SubscriptionContext # إدارة الباقات والوصول
│   │   └── ThemeContext.tsx    # إدارة الوضع الليلي والنهاري
│   └── lib/
│       ├── data/               # بنوك الأسئلة المدمجة والمواد وسؤال اليوم
│       ├── db/                 # طبقة التجريد لقواعد البيانات
│       ├── supabase/           # عملاء Supabase للسيرفر والمتصفح
│       └── utils.ts            # الدوال المساعدة والحسابات السريرية
├── supabase/                   # ملفات الـ SQL ومخططات الهجرة (Migrations & RLS)
├── package.json                # التبعيات والأوامر البرمجية
└── tailwind.config.ts          # إعدادات التصميم والألوان والأنيميشن
```

---

## 💻 التشغيل المحلي والتثبيت | Getting Started

### 1. المتطلبات الأساسية
- تثبيت [Node.js](https://nodejs.org/) (الإصدار 18 أو أحدث).
- مدير الحزم `npm` أو `pnpm`.

### 2. استنساخ المستودع وتثبيت الحزم
```bash
# استنساخ المستودع
git clone https://github.com/alihassanofficial911-code/medicology-platform.git

# الدخول إلى مجلد المشروع
cd medicology-platform

# تثبيت الحزم والتبعيات
npm install
```

### 3. ضبط المتغيرات البيئية (`.env.local`)
أنشئ ملفاً جديداً باسم `.env.local` في جذر المشروع وضع المتغيرات التالية (يمكنك استخدام المتغيرات التوضيحية للتطوير المحلي):

```env
# Next.js App Environment
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# Optional Monitoring & Analytics
NEXT_PUBLIC_SENTRY_DSN=
```

> [!IMPORTANT]
> **تنبيه أمني:** لا تقم أبداً برفع ملف `.env.local` أو تضمين مفاتيح الإنتاج السرية (`SUPABASE_SERVICE_ROLE_KEY`) في مستودعات Git العامة.

### 4. تشغيل خادم التطوير
```bash
npm run dev
```
افتح المتصفح وتوجه إلى الرابط: **`http://localhost:3000`**

### 5. بناء وتشغيل نسخة الإنتاج المحلية
```bash
# بناء نسخة الإنتاج المجهزة والمحسنة
npm run build

# تشغيل خادم الإنتاج
npm run start -- -p 3005
```
ستعمل المنصة على المنفذ: **`http://localhost:3005`**

---

## 🔐 الأمان وحماية البيانات | Security & Privacy

- **سياسة أمان المحتوى الصارمة (Content Security Policy):** توجيهات أمان متقدمة لمنع هجمات XSS وحقن الشيفرات الخبيثة عبر إعدادات `middleware.ts`.
- **أمان قاعدة البيانات (Row-Level Security):** كل جدول محمي بسياسات RLS دقيقة في Supabase تمنع الوصول غير المصرح به للبيانات الحساسة أو تعديل الأسئلة والاشتراكات.
- **التشفير وحماية الجلسات:** تشفير كامل للاتصالات عبر بروتوكول HTTPS وحفظ آمن للتوكنات المشفرة.

---

<div align="center">

**Medicology Platform © 2026 — هندسة وتطوير مخصص لخدمة مجتمع طلاب الطب البشري في مصر 🇪🇬**

</div>
