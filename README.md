# إنك ستور | INK STORE

موقع متجر **إنك ستور** الإلكتروني: واجهة تسوق عربية (من اليمين إلى اليسار) ولوحة إدارة، مبنيان بـ Next.js و TypeScript، والبيانات في MySQL.

---

## العربية

### ما هو المشروع

إنك ستور متجر إلكتروني لتوزيعات المناسبات والحفلات، وللدفاتر والكتب التي تُطبع حسب طلب الزبون. الزائر يتصفح المنتجات ويضيفها إلى السلة ويكمل الطلب، والمدير يدير الكتالوج والطلبات من لوحة تحكم محمية. لغة الواجهة عربية (`lang="ar"` و `dir="rtl"`) بخط Cairo، وأسماء المنتجات والأوصاف لها حقل عربي وآخر إنجليزي.

### المزايا

**واجهة المتجر**

- الصفحة الرئيسية تعرض نص الترحيب وشريط الإعلان من إعدادات المتجر، ثم الأقسام، والمنتجات المميزة، والأكثر مبيعاً، ووصل حديثاً.
- صفحة المتجر (`/shop`) تدعم البحث، والتصفية حسب القسم والسعر والتخفيضات والجديد والأكثر مبيعاً، وترتيب النتائج.
- صفحة المنتج تعرض الصور والألوان والمقاسات والمخزون، مع الإضافة إلى السلة أو المفضلة.
- السلة تُحفظ في المتصفح (`localStorage`) وهي ما تعتمده صفحة السلة والدفع. عند الإضافة من بطاقة المنتج تُرسل نسخة أيضاً إلى `/api/cart`. يمكن تطبيق كوبون خصم قبل الدفع.
- إتمام الطلب متاح للزائر دون حساب: الاسم، البريد، الهاتف، العنوان، والمحافظة. الشحن يُحسب حسب المحافظة السورية، ويصبح مجانياً إذا بلغ المجموع بعد الخصم حد الشحن المجاني في الإعدادات.
- طرق الدفع في صفحة الدفع: الدفع عند الاستلام، وتحويل شام كاش. بعد إنشاء الطلب تُفتح رسالة واتساب بنص الطلب لتأكيده.
- تبديل العرض بين الدولار الأمريكي والليرة السورية حسب سعر الصرف المحفوظ في الإعدادات.
- حساب العميل: تسجيل، دخول، وصفحة الحساب (`/account`). كلمة المرور تُخزَّن بعد تشفيرها بـ bcrypt، والجلسة رمز JWT في كوكي `customer_token` لمدة سبعة أيام.
- المفضلة تُحفظ محلياً، وتُزامَن مع قاعدة البيانات عندما يكون العميل مسجّل الدخول.
- التذييل وقائمة الجوال يعرضان روابط واتساب وإنستغرام وفيسبوك من إعدادات المتجر.

**لوحة الإدارة** (`/admin`)

الدخول من `/admin/login`، والجلسة كوكي `admin_token`. القائمة الجانبية تضم:

- لوحة الأرقام: الإيرادات، عدد الطلبات (بما فيها قيد الانتظار والمسلَّمة)، العملاء، المنتجات، وتنبيه المنتجات منخفضة المخزون.
- المنتجات: إضافة وتعديل وحذف، مع الصور والألوان والمقاسات والمخزون، وعلامات «مميز» و«الأكثر مبيعاً» و«وصل حديثاً».
- الطلبات: عرض التفاصيل، وتغيير الحالة (قيد الانتظار، مؤكد، قيد التجهيز، تم الشحن، تم التوصيل، ملغي)، وتصدير ملف PDF.
- العملاء، وكوبونات الخصم (نسبة مئوية أو مبلغ ثابت، حد أدنى للشراء، حد أقصى للاستخدام، وتاريخ انتهاء).
- الإعدادات: اسما المتجر، العملة وسعر الصرف، حد الشحن المجاني وتكلفة الشحن، البريد والهاتف، روابط التواصل، عنوان الصفحة الرئيسية ونصها الفرعي، وشريط الإعلان.

صفحة `/admin/categories` تحدّث صور الأقسام فقط، وهي غير مضافة إلى القائمة الجانبية.

**الحماية والرفع**

- `middleware.ts` يطلب جلسة مدير لمسارات `/admin` وواجهات الإدارة (الكتابة على المنتجات والأقسام، والطلبات، والعملاء، والكوبونات، والإعدادات). صفحة الحساب تطلب جلسة عميل. قراءة المنتجات والأقسام والإعدادات، وإنشاء الطلب، والتحقق من كوبون بالكود، متاحة بدون تسجيل دخول.
- رفع صور المنتجات يتم عبر UploadThing، وللمدير المسجّل فقط: صور حتى 4 ميغابايت، وبحد أقصى خمس صور في الطلب الواحد.

### التقنيات

من `package.json` وملفات الإعداد:

| الطبقة | التقنية |
| --- | --- |
| الإطار | Next.js 16.2 (App Router) و React 19.2 |
| اللغة | TypeScript 5.7 (وضع `strict`) |
| التنسيق | Tailwind CSS 4 عبر `@tailwindcss/postcss`، ومكوّنات واجهة بأسلوب shadcn/ui (New York) على Radix UI |
| الأيقونات والإشعارات | lucide-react و sonner |
| قاعدة البيانات | MySQL عبر `mysql2` |
| الجلسات | JWT بمكتبة `jose` (توقيع HS256)، وكلمات المرور بـ `bcryptjs` |
| النماذج | react-hook-form و zod |
| الصور | UploadThing (`uploadthing` و `@uploadthing/react`) و `next/image` |
| فواتير الطلبات | `@react-pdf/renderer` |

المسارات في `tsconfig.json` تستخدم الاختصار `@/*` لجذر المشروع. سكربت `lint` في `package.json` يشغّل `eslint .`.

### هيكل المشروع

```text
app/                  الصفحات ومسارات API (App Router)
  page.tsx            الصفحة الرئيسية
  shop/               المتجر
  product/[id]/       صفحة المنتج
  cart/  checkout/    السلة وإتمام الطلب
  wishlist/           المفضلة
  login/  register/   دخول العميل وتسجيله
  account/            حساب العميل
  admin/              لوحة الإدارة (منتجات، طلبات، عملاء، كوبونات، إعدادات، أقسام)
  api/                واجهات المنتجات، الأقسام، الطلبات، الكوبونات، العملاء،
                      الإعدادات، السلة، المفضلة، المصادقة، و UploadThing
components/           ترويسة وتذييل المتجر، بطاقة المنتج، مبدّل العملة،
                      مكوّنات الواجهة، وملف PDF للطلب
hooks/                use-admin-session و use-mobile و use-toast
lib/                  الاتصال بقاعدة البيانات، المصادقة، الشحن، السلة والمفضلة،
                      الأنواع، والدوال المساعدة
middleware.ts         حماية المسارات وترويسات التخزين المؤقت
public/               الشعار والأيقونات وصور الأقسام وخط Cairo
app/globals.css       تنسيقات Tailwind
```

الجداول التي يقرأها `lib/db.ts` ويكتب فيها: `products`، `categories`، `orders`، `customers`، `admins`، `coupons`، `settings` (الصف ذو `id = 1`)، `cart`، `wishlist`.

### البدء

**المتطلبات**

- Node.js 20.9 أو أحدث (يشترطه Next.js 16)
- npm
- خادم MySQL يحتوي الجداول أعلاه

**التثبيت**

```bash
npm install
cp .env.example .env
```

املأ `.env` بالقيم الحقيقية على جهازك. لا ترفع هذا الملف إلى Git؛ `.gitignore` يتجاهل `.env` و `.env*.local`.

**متغيرات البيئة**

الأسماء كما في `.env.example`:

| المتغير | وظيفته |
| --- | --- |
| `DB_HOST` | عنوان خادم MySQL |
| `DB_USER` | اسم مستخدم قاعدة البيانات |
| `DB_PASSWORD` | كلمة مرور مستخدم قاعدة البيانات |
| `DB_NAME` | اسم قاعدة البيانات. إن تُرك فارغاً يستخدم الكود `ink_store` |
| `ADMIN_EMAIL` | بريد المدير الذي ينشئه `npm run seed` |
| `ADMIN_PASSWORD` | كلمة مرور ذلك المدير. لا تكتبيها في ملف يُرفع إلى Git |
| `ADMIN_NAME` | اسم المدير في البذرة. إن تُرك فارغاً يُستخدم «مدير إنك ستور» |
| `NEXT_PUBLIC_SITE_URL` | عنوان الموقع المطلق لمعاينات المشاركة. الافتراضي `http://localhost:3002` |
| `JWT_SECRET` | سر توقيع جلسات العميل والمدير. إلزامي في الإنتاج؛ استخدم سلسلة عشوائية طويلة |
| `UPLOADTHING_TOKEN` | رمز UploadThing لرفع صور المنتجات |
| `UPLOADTHING_SECRET` | سر UploadThing |

الكود يقرأ أيضاً هذه المتغيرات الاختيارية، وهي غير مذكورة في `.env.example`:

| المتغير | وظيفته |
| --- | --- |
| `DB_PORT` | منفذ MySQL. القيمة الافتراضية `3306` |
| `DB_SSL` | فعّل الاتصال المشفّر عند تعيينه إلى `true` أو `1` |
| `DB_SSL_REJECT_UNAUTHORIZED` | عند `false` يقبل الشهادة حتى لو فشل التحقق منها |

**التشغيل**

```bash
npm run dev        # التطوير على http://localhost:3002
npm run build      # بناء الإنتاج
npm start          # تشغيل البناء
npm run lint       # eslint .
npm run typecheck  # tsc --noEmit
npm run seed       # إعدادات المتجر، مدير، وأقسام البداية
```

**قاعدة البيانات**

أنشئ قاعدة MySQL بالاسم الذي وضعته في `DB_NAME` والجداول التسعة جاهزة. `npm run seed` يملأ ما يحتاجه المتجر للتشغيل عندما تكون الجداول فارغة، ويمكن تشغيله أكثر من مرة دون تكرار الصفوف أو تغيير كلمة مرور مدير موجود:

- صف الإعدادات `settings.id = 1` باسم إنك ستور ونص الصفحة الرئيسية، إن لم يكن موجوداً. حفظ الإعدادات من لوحة الإدارة ينشئ هذا الصف أيضاً إذا كان مفقوداً.
- مدير واحد. البريد وكلمة المرور من `ADMIN_EMAIL` و `ADMIN_PASSWORD`، أو من وسائط سطر الأوامر. كلمة المرور تُخزَّن بعد تشفيرها بـ bcrypt عبر `createAdmin` في `lib/db.ts`، وهو ما يتحقق منه `verifyAdmin`.
- أقسام البداية، بهذا الترتيب: توزيعات أعراس وخطوبة، توزيعات مواليد واستقبال، توزيعات أعياد ميلاد وحفلات، توزيعات تخرّج، توزيعات رمضان والعيد، دفاتر مخصّصة ومهام، كتب ومذكّرات مطبوعة، وستيكرات وبطاقات ودعوات.

```bash
npm run seed -- --email you@example.com --password 'choose-a-password'
# أو، بعد تعبئة ADMIN_EMAIL و ADMIN_PASSWORD في .env:
npm run seed
```

لا تضعي كلمة مرور حقيقية في المستودع. كلمات مرور العملاء والمديرين مخزّنة كناتج bcrypt.

### النشر

الموقع منشور على **Hostinger**، والخادم يسحب التحديثات من مستودع GitHub هذا. عند النشر:

- أبقِ ملف `.env` الموجود على الخادم كما هو، ولا تستبدله بنسخة فارغة من المستودع.
- لا تضف `.env` إلى Git ولا ترفع أسراراً (كلمة مرور قاعدة البيانات، `JWT_SECRET`، رموز UploadThing) في أي ملف يُتتبَّع.

---

## English

### What this project is

INK STORE is an Arabic, right-to-left shop for party and event favours, and for notebooks and books printed to each order. Visitors browse products, keep a cart, and place orders. Staff manage the catalog and orders from `/admin`. Product names and descriptions are stored in Arabic and English. The UI language is Arabic (`lang="ar"`, `dir="rtl"`) with the Cairo font.

### Features

**Storefront**

- The home page shows the hero copy and announcement bar from store settings, then categories, featured products, best sellers, and new arrivals.
- `/shop` supports search, filters (category, price, sale, new, best sellers), and sorting.
- A product page shows images, colors, sizes, and stock, and can add the item to the cart or wishlist.
- The cart lives in the browser (`localStorage`), which is what the cart and checkout pages read. Adding a product from a product card also posts a copy to `/api/cart`. A coupon can be applied before checkout.
- Checkout does not require an account. The form collects name, email, phone, address, and governorate. Shipping is priced per Syrian governorate and drops to zero when the discounted subtotal reaches the free-shipping threshold from settings.
- Payment choices on the checkout page are cash on delivery and a Sham Cash transfer. After the order is created, the page opens a WhatsApp message with the order summary.
- Prices can be shown in US dollars or Syrian pounds using the exchange rate stored in settings.
- Customers can register, log in, and open `/account`. Passwords are hashed with bcrypt. The session is a JWT in the `customer_token` cookie and lasts seven days.
- The wishlist is stored locally and is synced to MySQL while a customer is signed in.
- The footer and mobile navigation show WhatsApp, Instagram, and Facebook links from store settings.

**Admin** (`/admin`)

Sign-in is at `/admin/login`. The session cookie is `admin_token`. The sidebar includes:

- A dashboard with revenue, order counts (including pending and delivered), customers, products, and a low-stock warning.
- Products: create, edit, and delete, including images, colors, sizes, stock, and featured / best-seller / new-arrival flags.
- Orders: details, status changes (`pending`, `confirmed`, `processing`, `shipped`, `delivered`, `cancelled`), and a PDF export.
- Customers, and discount coupons (percentage or fixed amount, minimum purchase, max uses, and an expiry date).
- Settings: store names, currency and exchange rate, free-shipping threshold and shipping cost, contact email and phone, social links, hero title and subtitle, and the announcement bar.

`/admin/categories` only updates category images. It is not linked from the sidebar.

**Auth and uploads**

- `middleware.ts` requires an admin session for `/admin` and for admin APIs (product and category writes, orders, customers, coupons, and settings). `/account` requires a customer session. Product, category, and settings reads, order creation, and coupon lookup by code stay public.
- Product images are uploaded through UploadThing and only for a signed-in admin: images up to 4 MB, at most five files per request.

### Tech stack

From `package.json` and the config files:

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.2 (App Router) and React 19.2 |
| Language | TypeScript 5.7 (`strict`) |
| Styling | Tailwind CSS 4 via `@tailwindcss/postcss`, and shadcn/ui (New York) components on Radix UI |
| Icons and toasts | lucide-react and sonner |
| Database | MySQL through `mysql2` |
| Sessions | JWTs with `jose` (HS256) and passwords with `bcryptjs` |
| Forms | react-hook-form and zod |
| Images | UploadThing (`uploadthing`, `@uploadthing/react`) and `next/image` |
| Order PDFs | `@react-pdf/renderer` |

`tsconfig.json` maps `@/*` to the project root. The `lint` script runs `eslint .`.

### Project structure

```text
app/                  Pages and route handlers (App Router)
  page.tsx            Home
  shop/               Catalog
  product/[id]/       Product detail
  cart/  checkout/    Cart and checkout
  wishlist/           Wishlist
  login/  register/   Customer sign-in and registration
  account/            Customer account
  admin/              Admin (products, orders, customers, coupons, settings, categories)
  api/                Products, categories, orders, coupons, customers, settings,
                      cart, wishlist, auth, and UploadThing
components/           Store header and footer, product card, currency switcher,
                      UI kit, and the order PDF
hooks/                use-admin-session, use-mobile, and use-toast
lib/                  Database access, auth, shipping, cart and wishlist,
                      types, and helpers
middleware.ts         Route protection and cache headers
public/               Logo, icons, category images, and the Cairo font
app/globals.css       Tailwind styles
```

Tables read and written by `lib/db.ts`: `products`, `categories`, `orders`, `customers`, `admins`, `coupons`, `settings` (the row with `id = 1`), `cart`, and `wishlist`.

### Getting started

**Prerequisites**

- Node.js 20.9 or newer (required by Next.js 16)
- npm
- A MySQL server that already has the tables above

**Install**

```bash
npm install
cp .env.example .env
```

Fill `.env` with real values on your machine. Do not commit it. `.gitignore` ignores `.env` and `.env*.local`.

**Environment variables**

Names from `.env.example`:

| Variable | Purpose |
| --- | --- |
| `DB_HOST` | MySQL server host |
| `DB_USER` | Database user |
| `DB_PASSWORD` | Database password |
| `DB_NAME` | Database name. If unset, the code uses `ink_store` |
| `ADMIN_EMAIL` | Email of the admin created by `npm run seed` |
| `ADMIN_PASSWORD` | Password for that admin. Do not commit a real value |
| `ADMIN_NAME` | Admin display name for the seed. Defaults to مدير إنك ستور |
| `NEXT_PUBLIC_SITE_URL` | Absolute site URL for social preview images. Defaults to `http://localhost:3002` |
| `JWT_SECRET` | Secret used to sign customer and admin session tokens. Required in production; use a long random string |
| `UPLOADTHING_TOKEN` | UploadThing token for product image uploads |
| `UPLOADTHING_SECRET` | UploadThing secret |

The code also reads these optional variables, which are not listed in `.env.example`:

| Variable | Purpose |
| --- | --- |
| `DB_PORT` | MySQL port. Defaults to `3306` |
| `DB_SSL` | Turn on SSL when set to `true` or `1` |
| `DB_SSL_REJECT_UNAUTHORIZED` | When `false`, the connection accepts a certificate that fails verification |

**Commands**

```bash
npm run dev        # development server at http://localhost:3002
npm run build      # production build
npm start          # serve the production build
npm run lint       # eslint .
npm run typecheck  # tsc --noEmit
npm run seed       # settings row, admin, and starter categories
```

**Database**

Create a MySQL database using the name in `DB_NAME`, with the nine tables already in place. `npm run seed` fills what an empty database needs to run, and it is safe to run again: existing rows are left as they are, including an admin password.

- Settings row `settings.id = 1`, with the INK STORE name and home-page copy, when that row is missing. Saving settings in the admin also inserts the row if it is absent.
- One admin. The email and password come from `ADMIN_EMAIL` and `ADMIN_PASSWORD`, or from CLI arguments. The password is stored as a bcrypt hash through `createAdmin` in `lib/db.ts`, which is what `verifyAdmin` checks.
- Starter categories, in this order: wedding and engagement favours, newborn and welcome favours, birthday and party favours, graduation favours, Ramadan and Eid favours, custom notebooks and planners, printed books and journals, and stickers, cards, and invitations.

```bash
npm run seed -- --email you@example.com --password 'choose-a-password'
# or, after ADMIN_EMAIL and ADMIN_PASSWORD are set in .env:
npm run seed
```

Do not commit a real password. Customer and admin passwords are stored as bcrypt hashes.

### Deployment

The site is deployed on **Hostinger**. The server pulls updates from this GitHub repository. When deploying:

- Leave the server’s `.env` in place. Do not replace it with an empty copy from the repo.
- Never commit `.env`, and never put secrets (the database password, `JWT_SECRET`, or UploadThing tokens) in a tracked file.
