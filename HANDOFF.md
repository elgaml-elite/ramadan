# HANDOFF — شغل توبة المحلي (فرع wip)

آخر تحديث: ٢ يناير ٢٠٢٧، ١:٣٠ ص (EET)

## الحالة
- **الحي (main) شغال على v1.31** ومتسق مع اللي إسماعيل وافق عليه: `elgaml-elite.github.io/ramadan/` (version.js = 1.31، ١٣ باب ذنوب، باب الإسراء، الأدعية ٢٠ تصنيف).
- **الشغل الجديد كله لسه محلي** ومرفوع هنا كنسخة احتياطية بس، **مش موافق عليه**.
- الأبك: `/downloads/tawba-v1.32-preview.apk` (versionCode 33، موقّع بنفس الشهادة b4fe2a9a…c193، sha256 c37b990a…31613).

## الملفات الصح (الأسماء النضيفة اللي المفروض تبقى)
| الملف الصح | المقابل في الفرع | الحجم | إيه اللي فيه |
|---|---|---|---|
| `app/assets/app.js` | `wip/app (5).js` | 70714 | v1.32: شيل كارت «اتكلم معايا» من الرئيسية + pushState لكل شاشة + استماع online + إخفاء واجهة التحديث |
| `app/assets/index.html` | `wip/index (4).html` | 11496 | سطر `<script src="js/install.js?v=32" defer>` |
| `app/assets/app.css` | `wip/app (3).css` | 30674 | زي الحي |
| `app/assets/version.js` | `wip/version (3).js` | 27 | 1.31 |
| `app/assets/sw.js` | `wip/sw (3).js` | 1172 | service worker (شبكة الأول + كاش) |
| `app/assets/install.html` | `wip/install (4).html` | 6644 | صفحة التثبيت (عربي/إنجليزي) |
| `app/assets/data/sins.js` | `wip/data/sins (2).js` | 67016 | قاعدة العامية: ٤٥ صندوق اتشال / ٢٥ فضل |
| `app/assets/data/isra.js` | `wip/data/isra (2).js` | 11559 | نفس القاعدة على باب الإسراء |
| `app/assets/js/install.js` | `wip/js/install (2).js` | 17035 | الشريط الصغير + لغة الجهاز + CFG |

## اللي فاضل
1. **تنضيف أسماء فرع wip**: فيه نسخ مكرّرة بأسماء زي `app (2).js`, `app (3).js`, `index (2).html`, `index (3).html`, `install (2).html`, `sw (2).js`, وكل اللي في مجلد `wip/` مسمّى بـ" (n)". الطريقة الصح: افتح كل ملف → Edit → انسخ المحتوى → Delete الأصلي → Create file بالاسم النضيف. (الـuploader في GitHub بيضيف " (2)" لما الاسم يكون مستخدم.)
2. **الشريط على المنصة**: الملفات جاهزة محليًا (`platform/install-platform.html`, `platform/js/install.js`, `platform/preview-bar-v5.js`, `platform/platform-v1-bar5.html`). المشكلة: صفحة المنصة بتبدّل الـDOM بعد التحميل فالشريط مش بيثبت. اللي اتجرب: append على `document.body` (اشتغل مرة في صورة)، على `<html>`، MutationObserver، setInterval كل ٢ ثانية — لسه مش ظاهر على صفحة المعاينة بعد التحميل الكامل. **الخطوة الجاية:** اقرأ كود المنصة (`app.js` بتاع المنصة) واعرف إمتى بيعيد بناء الصفحة، وحُط الشريط جوه نفس الـrender loop بتاعها، أو اعمله iframe ثابت فوق الصفحة (position:fixed) بدل عنصر جوه الـbody.
3. **الحي للمنصة**: ممنوع لمسه. نسخة احتياطية من index.html المحلي: `platform/index.html.bak` (31439 بايت، هاش ae711cb276de = الحي الحالي). التغيير المطلوب لما يتوافق: سطر واحد قبل `</body>` = +52 بايت.
4. **الرفع النهائي لتوبة** (لما يوافق): `app.js`, `index.html`, `app.css`, `version.js`, `data/sins.js`, `data/isra.js`, `js/install.js`, `install.html`, `sw.js` على ريبو **`elgaml-elite/ramadan`** (branch main) — **مش** مجلد ramadan في ريبو المنصة (ده مش بيتخدم خالص).

## ملاحظات تقنية مهمة
- الموقع بيتقدّم من ريبو **`elgaml-elite/ramadan`**، والحي بيتأخر ~٣٠–٦٠ ثانية بعد الكوميت (CDN).
- GitHub upload UI في الريبوهات دي بيضيف " (n)" لأي اسم موجود بدل ما يستبدله.
- `pages-test.txt` و`install-platform.html` اتشالوا من جذر المنصة (اتأكدت 404)، والحي متطابق بالهاش مع النسخة الاحتياطية.
