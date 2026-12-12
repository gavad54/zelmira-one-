# وایرو | VAYRO

**پلتفرم مستقل مدیریت و خدمات دیجیتال**

VAYRO تنها محصول فعال این مخزن است. مالکیت، هویت کاربران، سازمان‌ها، داده‌ها، زیرساخت، عملیات و چرخه انتشار آن باید مستقل باشد.

## وضعیت فعلی

**در حال توسعه — عملیاتی و تجاری نشده — انتشار مسدود است.**

در مخزن، بخش‌هایی از هسته نرم‌افزاری، احراز هویت، مدیریت مالک، مدیریت tenant، کنترل وظایف، مجوزها و آزمون‌های PostgreSQL ایزوله وجود دارد. این موارد به معنی استقرار مستقل یا آمادگی تولید نیستند.

آخرین بررسی زنده در ۱۲ دسامبر ۲۰۲۶ نشان داد:
- پروژه Supabase با نام VAYRO-CORE وضعیت `INACTIVE` دارد؛ بنابراین ممیزی زنده پایگاه داده در آن زمان ممکن نبود.
- در Railway پروژه مستقلی با نام VAYRO وجود ندارد. تنها سرویس با نام VAYRO در پروژه LEADORA قرار دارد؛ وضعیت سرویس `OFFLINE` و فیلد latest deployment برابر `FAILED` است. هیچ دامنه، متغیر محیطی یا volume اختصاصی برای آن مشاهده نشد. یک deployment تاریخی نیز وضعیت `REMOVED` دارد.
- backup و restore واقعی production اثبات نشده‌اند.
- پرداخت زنده، مشتری پرداخت‌کننده، درآمد وصول‌شده و UAT نهایی اثبات نشده‌اند.

گزارش جامع: [VAYRO Historical Requirements and Delivery Audit](docs/audits/VAYRO-HISTORICAL-REQUIREMENTS-AND-DELIVERY-AUDIT-2026-12-12.md)

## مرز معماری

- فقط VAYRO محصول فعال این مخزن است.
- هیچ DB، نشست کاربر، secret، دسترسی مدیر یا منطق حیاتی محصول دیگری نباید به VAYRO قرض داده شود.
- داده‌ها و فایل‌های تاریخی حفظ می‌شوند؛ حفظ تاریخچه به معنی فعال بودن آن قابلیت‌ها نیست.
- اتصال‌های آینده فقط با قرارداد نسخه‌دار، هویت سرویس‌به‌سرویس، حداقل دسترسی و audit مجاز هستند.
- هیچ منبع پولی، migration تولیدی، تغییر secret، merge نهایی یا انتشار عمومی بدون مجوز مالک انجام نمی‌شود.

## شواهد مهندسی

- PR #78: اصلاح worker و وابستگی‌ها؛ CI روی head دقیق موفق است، اما PR ادغام نشده است.
- PR #87: ممیزی زیرساخت و Runbook؛ CI کامل، CodeQL و lockfile validation روی head فعلی موفق‌اند؛ backup واقعی هنوز اثبات نشده است.
- PR #89: تک‌محصولی‌کردن کاتالوگ و رابط مالک؛ تغییرات آن در مسیر اصلاح‌شده PR #90 بررسی می‌شود؛ PR #89 مستقل باز و ادغام‌نشده است.
- PR #90: اصلاح مرز فعال VAYRO؛ باز و ادغام‌نشده. تست هدفمند محلی ۱۰/۱۰ موفق؛ VAYRO CI، CodeQL و lockfile validation روی commit کد `d4b7909cd3c9b182420e98188679e765a3e34fcc` موفق‌اند؛ head فعلی شاخه `4d66fc81710129abd8c2900a9b4a1bbd00745e10` فقط مستندات را به‌روز کرده است؛ این به معنی آمادگی production نیست.

## فناوری

- Next.js App Router، React و TypeScript
- PostgreSQL 17 و Prisma
- Zod validation
- GitHub Actions، CodeQL و تست‌های PostgreSQL ایزوله
- Android WebView source در وضعیت ناقص؛ APK امضاشده و تست دستگاه تأیید نشده است.

## توسعه محلی

1. Node.js 22 یا بالاتر و PostgreSQL 17 نصب کنید.
2. `.env.example` را به `.env` کپی و یک دیتابیس توسعه خصوصی تنظیم کنید.
3. `npm ci`
4. `npm run db:generate`
5. `npm run dev`

## فرمان‌های بررسی

- `npm test`
- `npm run test:integration`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run db:validate`

**هشدار:** `npm run db:migrate:deploy` فقط پس از backup مستقل، restore تأییدشده، تطبیق schema و مجوز صریح مالک قابل اجرا است.

هرگز secret، کلید امضا، credential، داده مشتری یا backup را commit نکنید.
