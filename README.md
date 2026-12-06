<div align="center">

# 🩺 Medicology

### Bilingual Smart Medical Question Bank & Clinical Learning PWA
**المنصة الطبية الذكية وبنك الحالات الإكلينيكية التفاعلي لطلاب كليات الطب البشري في مصر**

[![Live Production](https://img.shields.io/badge/🚀_Live_Platform-medicology--eg.vercel.app-0d9488?style=for-the-badge)](https://medicology-eg.vercel.app)
[![Mirror CDN](https://img.shields.io/badge/🌐_Fast_Mirror-medicology--app.vercel.app-0284c7?style=for-the-badge)](https://medicology-app.vercel.app)

[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%26_RLS-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Paymob](https://img.shields.io/badge/Paymob-HMAC--SHA512-0ea5e9?style=flat-square)](https://paymob.com/)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline_Ready-10b981?style=flat-square&logo=pwa&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![License: All Rights Reserved](https://img.shields.io/badge/License-All_Rights_Reserved-slate?style=flat-square)](LICENSE)

**[🚀 Launch Live App (Primary Production)](https://medicology-eg.vercel.app)** &nbsp;•&nbsp; **[🌐 Fast CDN Mirror](https://medicology-app.vercel.app)**

</div>

---

## 🎯 Case Study Overview

**Medicology** is a production, bilingual (**Arabic / English**) medical question bank and clinical exam simulator built as an offline-capable **Progressive Web App (PWA)** for **Egyptian medical students** across all 6 years of medical school preparing for university exams, **EMLE** (Egyptian Medical Licensing Examination), and **USMLE** blueprints.

> [!NOTE]
> **Portfolio Repository Scope:** This public repository showcases the full production application architecture, UI/UX engineering, security hardening, database migrations, and automated test suites. All proprietary clinical question banks (4,800+ vignettes) and medical lecture assets are stored exclusively in **Supabase PostgreSQL & Storage** and are intentionally excluded from Git.

---

## 📸 Screenshots

| Home (Light Mode) | Clinical Quiz Simulator & Tools | 3D Clinical Flashcards |
| :---: | :---: | :---: |
| ![Medicology Home](docs/screenshots/home.png) | ![Quiz Session](docs/screenshots/quiz-session.png) | ![3D Flashcards](docs/screenshots/flashcards.png) |

---

## 🏗️ Architecture & Engineering Highlights

| Pillar | Engineering Implementation |
| :--- | :--- |
| **App Framework & Type Safety** | **Next.js 14 (App Router)** + React 18 + **TypeScript 5 (Strict Mode)** across 57+ dynamic/static routes and REST API handlers. |
| **Database, RLS & Cloud Storage** | **Supabase PostgreSQL (`eu-west-3`, Paris)** with strict **Row-Level Security (RLS)** isolation across student notes, mistakes, subscriptions, and admin tables, plus Supabase Storage for PDFs and certificates. |
| **Payment Security (Paymob)** | **Paymob** checkout & webhook pipeline hardened with constant-time **HMAC-SHA512** signature verification (`crypto.timingSafeEqual`), strict server-side plan/year validation, transaction idempotency, and automated refund revocation. |
| **Auth, TOTP 2FA & Fail-Closed Security** | **PBKDF2-SHA512** (210,000 iterations), HS256 signed session tokens with mandatory expiration, **RFC 6238 TOTP 2FA** (AES-256-GCM encrypted secrets at rest, replay-attack protection, single-use recovery codes, dual IP+account rate limiting), per-request nonce **CSP** in `src/middleware.ts`, and fail-closed production env guards. |
| **Offline Resilience & PWA** | Custom Service Worker (`sw.js`), dual session persistence, and an offline answer queue (`medicology_offline_sync_queue`) that automatically syncs to the server upon reconnection. |
| **60fps Clinical UI/UX** | Instant **AR/EN (`RTL`/`LTR`)** switching, USMLE text highlighter, distractor strikethrough, keyboard HUD, finger-tracked **3D flip flashcards**, interactive high-res medical SVGs (ECG/CXR/Histology), bedside clinical calculators, and a medical-abbreviation-aware neural audio reader. |
| **Low-Latency Deployment** | Hosted on **Vercel** with serverless functions pinned to **Paris (`cdg1`)** via `vercel.json` to minimize round-trip latency to Supabase (`eu-west-3`) and Egyptian users. |

---

## 🌐 Live Access | الوصول للمنصة

Medicology is live in production and installable as a **PWA** directly from your browser on mobile or desktop:

| Environment | URL | Region & Stack |
| :--- | :--- | :--- |
| **🚀 Primary Production** | **[https://medicology-eg.vercel.app](https://medicology-eg.vercel.app)** | Vercel (`cdg1`) + Supabase (`eu-west-3`) |
| **🌐 Fast CDN Mirror** | **[https://medicology-app.vercel.app](https://medicology-app.vercel.app)** | Secondary production mirror |

<div dir="rtl">

يمكنك تجربة منصة **Medicology** مباشرة عبر المتصفح أو تثبيتها كتطبيق ويب تقدمي (**PWA**) على الهاتف أو الكمبيوتر:
- **🚀 الرابط الرسمي الرئيسي:** [https://medicology-eg.vercel.app](https://medicology-eg.vercel.app)
- **🌐 الرابط البديل السريع:** [https://medicology-app.vercel.app](https://medicology-app.vercel.app)

</div>

---

## 📖 Table of Contents

- [✨ نظرة عامة (Arabic Overview)](#-نظرة-عامة)
- [🔥 المميزات الرئيسية للمنصة (Core Features)](#-المميزات-الرئيسية-للمنصة)
- [📁 هيكل المشروع (Project Structure)](#-هيكل-المشروع)
- [🔐 Security & Privacy](#-security--privacy)
- [📄 License](#-license)

---

## ✨ نظرة عامة

<div dir="rtl">

تم تصميم منصة **Medicology** لتكون الرفيق الأكاديمي والسريري الأول لطالب الطب في مصر، حيث تجمع بين قوة محاكيات الامتحانات العالمية مثل **UWorld** و **AMBOSS**، وبين ملاءمة المناهج المصرية المعتمدة لامتحان مزاولة المهنة المصري (**EMLE**) والبورد العربي وامتحانات الكليات (قصر العيني، عين شمس، الإسكندرية، المنصورة، وغيرها).

تعتمد المنصة نهج **التعلم القائم على الحالات الإكلينيكية (Vignette-Based Learning)** لترسيخ التفكير التشخيصي السليم، مع شروحات فارقة مفصلة لكل خيار، وتظليل تلقائي للعلامات الحيوية المفتاحية (**Key Clues**)، ونظام مراجعة متباعدة ذكي يضمن بقاء المعلومة في الذاكرة طويلة الأمد.

</div>

---

## 🔥 المميزات الرئيسية للمنصة

<div dir="rtl">

### 1. بنك الحالات الإكلينيكية الشامل (+4,800 سؤال) وفق نظام 5+2 المصري المعتمد
- **تغطية السنوات الدراسية الـ 5 ومسار الامتياز بالكامل (نظام 5+2: 16 مادة طبية عبر 94 فصلاً دراسياً) مع تخصيص المنهج حسب كل جامعة مصرية:**
  - **الفرقة الأولى (العلوم الأساسية والموديولات التأسيسية):** التشريح (Anatomy)، الفسيولوجيا (Physiology)، الكيمياء الحيوية (Biochemistry)، الهستولوجيا (Histology).
  - **الفرقة الثانية (الموديولات التكاملية لأجهزة الجسم):** علم الأمراض (Pathology)، علم الأدوية (Pharmacology)، الميكروبيولوجي والمناعة (Microbiology & Immunology)، علم الطفيليات (Parasitology).
  - **الفرقة الثالثة (بداية الإكلينيكي والتخصصات البينية):** طب المجتمع (Community Medicine)، الطب الشرعي والسموم الإكلينيكية (Forensic & Toxicology)، طب وجراحة العيون (Ophthalmology)، الأنف والأذن والحنجرة (ENT).
  - **الفرقة الرابعة (الراوندات الإكلينيكية الكبرى I):** طب الأطفال وحديثي الولادة (Pediatrics)، التوليد وأمراض النساء (OB/GYN).
  - **الفرقة الخامسة (الراوندات الإكلينيكية الكبرى II — سنة التخرج):** الباطنة العامة والتخصصية والجلدية (Internal Medicine & Subspecialties)، الجراحة العامة والطوارئ (General Surgery).
  - **مسار الامتياز والامتحان القومي `EMLE (5+2)`:** بلوكات تدريبية شاملة للتخصصات الإكلينيكية وأدوار امتحان مزاولة المهنة المصري (فبراير / مايو / نوفمبر).
- **ثنائية اللغة بالكامل (AR / EN):** تحويل فوري وديناميكي مع تبديل اتجاه النص والخطوط (`RTL` / `LTR`).

### 2. محاكي الاختبارات السريرية (UWorld & AMBOSS Style)
- **وضع التدريب الفوري (Practice Mode)** و **وضع الامتحان الزمني (Timed Exam Mode)**.
- **أدوات تفاعل الطبيب:** المظلل الطبي (`USMLE Text Highlighter`)، شطب الخيارات غير المحتملة (`Distractor Strikethrough`)، التأكيد بالنقر المزدوج، واختصارات لوحة المفاتيح (`Keyboard HUD`).

### 3. عارض الأشعة وتخطيط القلب التفاعلي (Clinical Media Viewer)
- رسومات متجهة طبية عالية الدقة (`STEMI ECG`، `Atrial Fibrillation`، `Tension Pneumothorax CXR`، و `Reed-Sternberg Histology`) مع تكبير وملء الشاشة وكشف العلامات التشخيصية.

### 4. القارئ الصوتي العصبي والحاسبات السريرية
- قارئ صوتي طبي ذكي يوسّع الاختصارات (`BP`، `HR`، `CXR`، `ECG`) تلقائياً، وحاسبات سريرية مدمجة (`Anion Gap`، `Corrected Calcium`، `Holliday-Segar 4-2-1`، `Cockcroft-Gault`) مع دليل القيم المخبرية المرجعية.

### 5. التكرار المتباعد، سجل الأخطاء، والبطاقات الذكية 3D
- نظام لايتنر للتكرار المتباعد، تصدير مذكرة أخطاء PDF للطباعة (`@media print`)، بطاقات ذكية ثلاثية الأبعاد (`3D Flip Flashcards`)، وتحدي الأصدقاء عبر روابط مخصصة.

### 6. الصمود عند انقطاع الإنترنت والمزامنة التلقائية (Offline-First PWA)
- استمرار الحل عند انقطاع الشبكة مع طابور مزامنة تلقائي يرفع الإجابات للسحابة فور عودة الاتصال.

### 7. لوحة تحكم الإدارة الشاملة والشهادات الأكاديمية (`/admin`)
- إدارة المحتوى الطبي والمحاضرات والمذكرات عبر `Supabase Storage`، وإصدار شهادات إتمام بكود تحقق فريد مع حماية RBAC و TOTP 2FA.

</div>

---

## 📁 هيكل المشروع

```text
medicology-platform/
├── docs/
│   ├── screenshots/            # Live UI screenshots showcased above
│   └── social-preview.png      # 1280×640 repository social preview banner
├── public/                     # PWA icons, manifest.json, Service Worker (sw.js)
├── scripts/                    # Backend, RLS, TOTP 2FA, and admin security verification suites
├── src/
│   ├── app/                    # Next.js 14 App Router pages & REST API routes
│   ├── components/             # Modular UI (home, layout, quiz tools, stats, 3D flashcards)
│   ├── context/                # Auth, Language (AR/EN), Quiz, Subscription, and Theme providers
│   └── lib/                    # Subject metadata, DB abstraction, Supabase & server security modules
├── supabase/                   # PostgreSQL schema & Row-Level Security (RLS) migrations
├── vercel.json                 # Vercel Paris (cdg1) region & scheduled cron configuration
├── .env.example                # Environment variable placeholders (zero real secrets)
└── package.json
```

---

## 🔐 Security & Privacy

- **Fail-Closed Secrets:** Production enforces `JWT_SECRET`, `TOTP_ENCRYPTION_KEY`, and complex `INITIAL_ADMIN_PASSWORD` environment variables with zero hardcoded fallbacks.
- **Cryptographic Controls:** PBKDF2-SHA512 (210,000 iterations), timing-safe comparisons (`crypto.timingSafeEqual`), HS256 JWT validation with mandatory expiration, and AES-256-GCM encrypted TOTP secrets with replay protection.
- **Defense in Depth:** Per-request nonce Content Security Policy (`src/middleware.ts`), server-side `/admin` RBAC boundary, single-device session enforcement, and PostgreSQL Row-Level Security (RLS).

---

## 📄 License

**Copyright © 2026 Ali Hassan. All Rights Reserved.**  
This repository is source-available strictly for **portfolio review and technical evaluation**. See [LICENSE](LICENSE) for full terms.

<div align="center">

**Medicology Platform © 2026 — Engineered by Ali Hassan 🇪🇬**

</div>
