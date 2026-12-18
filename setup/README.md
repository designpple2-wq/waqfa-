# تشغيل نسخة مستقلة من وقفة وزاد

الخطوات دي بتعمل لك سيرفر خاص بيك: حساباتك وبياناتك واستهلاك الذكاء الاصطناعي كله عندك إنت.

## اللي هتحتاجه (كله مجاني)
- حساب GitHub
- حساب Supabase (supabase.com)
- حساب Vercel (vercel.com)
- اختياري: مفتاح Gemini من aistudio.google.com، وده احتياطي لو رصيد Vercel خلص

## ١. خد نسخة من الكود
افتح الريبو على GitHub ← Fork.

## ٢. جهّز المفاتيح
- **مفتاح الذكاء الاصطناعي:** من Vercel ← AI Gateway ← API Keys ← Create key.
- **مفاتيح الإشعارات (VAPID):** شغّل الأمر ده مرة واحدة على أي كمبيوتر عليه Node:
  `npx web-push generate-vapid-keys`
  هيطلعلك Public Key و Private Key.
- **CRON_KEY:** أي كلمة سر طويلة عشوائية تخترعها.

## ٣. قاعدة البيانات
١. Supabase ← New project.
٢. افتح `setup/schema.sql`، وحط مفاتيحك مكان القيم اللي بين `<>` في جزء «المفاتيح».
٣. Supabase ← SQL Editor ← New query، والصق الملف كله **لحد قبل** جزء «الإشعارات كل ١٠ دقايق»، وبعدين Run.
٤. Database ← Extensions، وشغّل `pg_cron` و `pg_net`.
٥. ارجع لـ SQL Editor وشغّل جزء «الإشعارات كل ١٠ دقايق» لوحده، بعد ما تغيّر `<PROJECT_REF>` بكود مشروعك. الكود ده موجود في رابط المشروع، زي `abcd1234` في `https://abcd1234.supabase.co`.

## ٤. دوال السيرفر
Supabase ← Edge Functions ← Deploy a new function، واعمل ٣ دوال بنفس الأسماء دي بالظبط، وكل واحدة تلصق فيها الكود من الفولدر بتاعها:

| الاسم | الكود من | Verify JWT |
|---|---|---|
| `ocr` | `setup/functions/ocr/index.ts` | شغّال |
| `revise` | `setup/functions/revise/index.ts` | شغّال |
| `push` | `setup/functions/push/index.ts` | **مقفول** |

لو عندك مفتاح Gemini: Edge Functions ← Secrets ← ضيف `GEMINI_API_KEY`.

## ٥. اربط التطبيق بالسيرفر بتاعك
من Supabase ← Project Settings ← API، خد **Project URL** و **Publishable key**، وغيّرهم في الملفات دي:

- `app.js`: السطر اللي بيبدأ بـ `const SB=` ← حط فيه الـ URL والـ key بتوعك.
- `widget.js`: نفس السطر `const SB=`.
- `app.js`: السطر اللي بيبدأ بـ `const VAPID=` ← حط فيه الـ VAPID Public Key بتاعك.

**مهم:** لو ما غيّرتش السطور دي، نسختك هتفضل شغالة على سيرفر صاحب الكود الأصلي.

## ٦. انشر التطبيق
١. Vercel ← Add New ← Project، واختار الريبو بتاعك.
٢. Framework: **Other**، ومن غير أي build command، وبعدين Deploy.
٣. وقفة هتبقى على الرابط الرئيسي، وزاد على `/zad`.
٤. ارجع لـ Supabase ← Authentication ← URL Configuration، وحط رابط Vercel بتاعك في **Site URL**.

## ٧. جرّب
- افتح التطبيق واعمل حساب.
- جرّب «تدوين درس» في زاد، ده بيختبر الذكاء الاصطناعي.
- من الإعدادات شغّل الإشعارات واضغط «إرسال إشعار تجربة».

## ملاحظات
- الكود فيه ملفين بيتبنوا للتطبيقين مع بعض: `app.js` و `app.css`، والمتغيّر `APP` هو اللي بيفرّق بين وقفة وزاد.
- لما تعدّل في الكود، غيّر رقم النسخة (زي `2026-12-18a`) في `sw.js` و `zad/sw.js` و `index.html` و `zad/index.html`، عشان الموبايلات تنزّل التحديث.
