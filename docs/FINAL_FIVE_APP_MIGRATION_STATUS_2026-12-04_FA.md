# وضعیت اجرایی مهاجرت به پنج اپ مستقل — 2026-12-04

## 1. معماری مصوب

هدف دقیقاً پنج اپ مستقل است:

1. ARVAND
2. ARMIN MARKET
3. ARIA
4. LEADORA
5. ARIANA

VAYRO و DANA در معماری هدف وجود ندارند. این مخزن فقط آرشیو تاریخی برای نگهداری تاریخچه و ممیزی/استخراج کنترل‌شده است؛ محصول یا runtime قابل انتشار نیست.

## 2. موجودی کامل منبع تاریخی

منبع: FINAL_FIVE_APP_EXECUTION_WORKPLAN_2026-12-03.xlsx و گزارش همراه آن.

| شاخص | تعداد | تفسیر |
|---|---:|---|
| ردیف‌های منبع تاریخی | 842 | کل lineage حفظ‌شده |
| ردیف‌های Source Lineage | 583 | نگاشت پیشنهادی ROUTED_DRAFT، نه مالکیت قطعی |
| کلیدهای کاندید canonical | 310 | 287 شناسه موجود + 23 کلید موقت |
| الگوهای مستقل اپلیکیشن | 92 | باید در هر پنج اپ به‌صورت مستقل پیاده شوند |
| صف بازبینی | 167 | تصمیم مالک هنوز ثبت نشده |
| استقرار Production در این کار | 0 | هیچ deploy انجام نشده |

### 2.1 نگاشت پیشنهادی 583 ردیف منبع

| محصول | ردیف‌های lineage | وضعیت |
|---|---:|---|
| ARIA | 372 | ROUTED_DRAFT |
| ARMIN MARKET | 127 | ROUTED_DRAFT |
| LEADORA | 65 | ROUTED_DRAFT |
| ARIANA | 14 | ROUTED_DRAFT |
| ARVAND | 5 | ROUTED_DRAFT |

### 2.2 کلیدهای canonical پیشنهادی

| محصول | کلید کاندید |
|---|---:|
| ARIA | 198 |
| ARMIN MARKET | 63 |
| LEADORA | 34 |
| ARIANA | 13 |
| ARVAND | 2 |
| **جمع** | **310** |

تمام 310 کلید در workbook با وضعیت NOT_IMPLEMENTED_OR_VERIFIED و owner_approval=PENDING ثبت شده‌اند. این اعداد شمارش قابلیت عملیاتی نیستند.

### 2.3 صف بازبینی 167 ردیفی

- 162 ردیف به‌صورت موقت ARIA پیشنهاد شده‌اند، چون مالک محصول دیگری در منبع مشخص نیست؛ این پیشنهاد به معنی تأیید مالک نیست.
- 5 ردیف مبهم یا دارای شکاف منبع‌اند.
- هر 167 مورد REVIEW_REQUIRED و تصمیم PENDING دارند.
- کاتالوگ مستقل 50 ایده در منبع پیدا نشده است؛ نباید 50 ایده حدس زده یا تولید شود.

### 2.4 الگوهای مستقل

92 ردیف APP_PATTERN هستند و همگی باید در هر اپ به‌صورت مستقل پیاده‌سازی شوند. Shared service، دیتابیس، هویت یا runtime اجباری ایجاد نشود.

## 3. قواعد نگاشت تاریخی

- CHARSU و GANJINEH → قابلیت‌های بازارگاه/فروشگاه در ARMIN MARKET.
- NEGAH و NAMA → استودیو خلاق، تولید محتوا و سایت‌ساز در ARIA.
- PAYAM → بازاریابی، CRM و رشد در LEADORA.
- قابلیت‌های حسابداری/دفترکل/مالیات/ERP → ARIANA.
- تجارت B2B، واردات/صادرات و تأمین بین‌المللی → ARVAND.
- SEPEHR اپ ششم نیست؛ زیرساخت هر اپ باید مستقل باشد.
- قابلیت‌های مدیریتی و AI تاریخی DANA در صورت مفید بودن، فقط به شکل مراکز محلی و مستقل در محصول مالک بازطراحی می‌شوند؛ هیچ سرویس DANA باقی نمی‌ماند.
- هیچ قابلیت، شناسه، داده یا lineage بدون ممیزی و برنامه انتقال قابل بازگشت حذف نمی‌شود.

## 4. وضعیت PRها و شواهد کد

| محصول/مخزن | PR | وضعیت قابل اتکا | محدودیت |
|---|---|---|---|
| آرشیو تاریخی | #84 | معماری پنج‌اپ + patch امنیتی وابستگی؛ Draft و unmerged | روی HEAD `d92b314c77aa401c6a21fa7de912cf5da0bfca11`: VAYRO CI run `47312486066` موفق، npm lockfile run `47312486131` موفق، CodeQL run `47312486234` موفق؛ `npm audit` صفر آسیب‌پذیری گزارش کرد. این فقط CI شاخه است، نه مجوز merge یا انتشار |
| ARVAND | آرشیو #13 | مشخصات محصول و ماژول‌ها به معماری مستقل اصلاح شده | مخزن مستقل ARVAND در جست‌وجوی GitHub پیدا نشد؛ runtime مستقل اثبات نشده |
| ARIA | #3 | exact-head CI و CodeQL موفق در شاخه engineering | شاخه بزرگ و مبتنی بر شاخه مهندسی؛ merge مستقیم به main مجاز نیست |
| ARIA | #11 | مراکز مالک/AI در شاخه جدا | 1,529 commit ahead و 3 behind در بررسی قبلی؛ باید تغییرات محدود روی main تازه استخراج شوند |
| ARIA | #13 | سند معماری پنج اپ | CI به‌علت نبود backend/modules در base/main شکست خورده؛ dependency با PR #3 حل‌نشده |
| ARIANA | #3 | Owner/AI و accounting API CI موفق | حسابداری پایه است، ERP/Tax کامل نیست |
| ARIANA | #5 | مستندات معماری مستقل | Draft، بدون تغییر runtime |
| LEADORA | #56 | مرکز مالک، migration نسخه‌دار، JSON snapshot restore و tenant-scoped owner membership | روی HEAD `6e3ab4a28ba8c7080fe6f248bd66cdf8d930bbae`: CI run `47278391060` و regression/security run `47278391042` موفق؛ 113 آزمون passed و 2 warning. حسابداری تاریخی تا parity در ARIANA باقی می‌ماند |
| LEADORA | #58 | مستندات معماری مستقل | Draft، بدون تغییر runtime |
| ARMIN MARKET | #5 | backend بازارگاه و مرکز مالک/AI؛ CI قبلی موفق | Android client هنوز به APIهای buyer/seller متصل و E2E نشده؛ پرداخت/حمل/بازپرداخت ناموجود یا unverified |
| ARMIN MARKET | #7 | مستندات معماری مستقل | Draft، بدون تغییر runtime |

## 5. یافته‌های باز کد و امنیت

### LEADORA
- مهاجرت schema مرکز مالک از import-time DDL خارج و نسخه‌دار شده است.
- snapshot JSON رمزگذاری‌شده اکنون مسیر verify و restore به فایل staging ایزوله دارد؛ این بازیابی دیتابیس زنده یا offsite backup proof نیست.
- مجوز مرکز مالک به عضویت product+tenant+user وابسته شده است؛ allowlist سراسری برای آن کافی نیست.
- AI فعلی فقط تحلیل قاعده‌محور وابستگی‌هاست، نه سامانه جامع تعمیر خودکار.
- حسابداری دوبل تاریخی هنوز در LEADORA وجود دارد و باید پس از parity در ARIANA منتقل شود؛ حذف زودهنگام ممنوع.

### ARIA
- 167 مورد بازبینی و 92 الگوی مستقل باید حفظ و بررسی شوند.
- شاخه‌های بزرگ و diverged نباید مستقیم ادغام شوند.
- کاتالوگ و registry به‌تنهایی اثبات پیاده‌سازی کامل نیستند.

### ARIANA
- API فعلی حسابداری پایه شامل سرفصل حساب، ثبت سند متوازن و تراز آزمایشی است؛ صورت سود و زیان، چرخهٔ پیش‌نویس/تأیید، اسناد خودکار فروش/هزینه/دریافت/پرداخت، ورود CSV، برگشت سند، بستن دوره، مالیات و parity کامل با LEADORA هنوز پیاده‌سازی/اثبات نشده‌اند.

### ARMIN MARKET
- backend API موجود بودن به معنی اتصال Android client نیست.
- پرداخت، shipping، refund، settlement و Android buyer/seller E2E نیازمند پیاده‌سازی و شواهد جداگانه‌اند.

## 6. PRهای قدیمی VAYRO/DANA

PRهای مشخصاً مربوط به مادر VAYRO، کنترل‌پلین مشترک یا runtime DANA بسته شده‌اند تا به‌عنوان مسیر ادغام فعال باقی نمانند. تاریخچه کد و diffها در GitHub حفظ شده‌اند و حذف فیزیکی انجام نشده است. patchهای عمومی امنیتی/وابستگی به‌عنوان نامزد قابل انتقال باقی می‌مانند.

## 7. ممیزی فقط‌خواندنی زیرساخت زنده — 2026-12-04

### Railway
در حساب متصل فقط دو پروژهٔ قابل مشاهده وجود دارد: ARIA Web و LEADORA. پروژهٔ مستقل برای ARVAND، ARIA، ARIANA یا ARMIN MARKET در این فهرست مشاهده نشد.

- ARIA Web / production:
  - سرویس aria-web در وضعیت live-with-staged-changes است؛ آخرین deployment ثبت‌شده FAILED در 2026-11-09 است.
  - سرویس aria-web در گزارش runtime با Healthcheck failure متوقف است؛ مسیر healthcheck روی پورت برنامه پاسخ 200 نداده است.
  - یک سرویس تاریخی با نام VAYRO در وضعیت staged-create است؛ source آن مخزن آرشیوی و branch قدیمی brand/vayro-name-only است.
  - patch محیط STAGED با 7 تغییر (4 تغییر برای سرویس زنده و 3 مورد برای سرویس staged-create)؛ هیچ volume متصل نیست.
- LEADORA / production:
  - سرویس تاریخی VAYRO هنوز وجود دارد؛ آخرین deployment آن FAILED در 2026-11-09 است.
  - سرویس leadora-web در وضعیت live-with-staged-changes است؛ 6 تغییر staged دارد و deployment موفق/جدید در خروجی این ممیزی ثبت نشده است.
  - volume زنده leadora-data با ظرفیت 500MB به /data متصل است.
  - مجموع patch محیط 6 تغییر staged دارد.

### Supabase
پروژهٔ تاریخی VAYRO-CORE با شناسه wdqhdnhpgxhmmfeyxwxr هنوز ACTIVE_HEALTHY و PostgreSQL 17.11 است.

- 11 جدول public مشاهده شد؛ RLS روی هر 11 جدول فعال است.
- 0 migration ثبت‌شده وجود دارد.
- شمارش مستقیم `pg_policies` برای schema عمومی، 0 policy را نشان داد. ابزار `get_issues` در این بررسی issue ثبت نکرد؛ بااین‌حال نبود policy یعنی دسترسی مجاز به داده از مسیر RLS تعریف نشده و باید پیش از هر استفادهٔ عملیاتی تعیین تکلیف شود.
- در snapshot ممیزی، هر 11 جدول صفر ردیف داشتند؛ این فقط وضعیت شمارش فعلی است و جایگزین backup/restore proof نیست.

**تعیین تکلیف:** این سرویس‌ها و پروژه‌ها منابع تاریخی‌اند و دیگر جزو معماری هدف نیستند. تا زمان تأیید جداگانهٔ مالک، هیچ staged change اعمال، deployment انجام، سرویس rename/delete، volume حذف یا دیتابیس تغییر داده نمی‌شود. ابتدا باید مالکیت داده، export، backup مستقل، restore ایزوله و مقصد هر قابلیت اثبات شود.

## 7. گیت‌های ممنوع تا تأیید جداگانه

- هیچ merge، production deploy، migration زنده، تغییر secrets/access، DNS یا هزینه‌کرد انجام نشده است.
- هیچ مخزن، volume، فایل، داده یا سابقه‌ای حذف نشده است.
- CI موفق، وجود سند یا وجود API به‌تنهایی release readiness، backup، restore، UAT یا استقلال عملیاتی را اثبات نمی‌کند.
- هر انتقال باید PR مستقل محصولی، تست exact SHA، قرارداد API، آزمون امنیتی، جداسازی tenant و rollback داشته باشد.

## 8. گام‌های بعدی

1. ایجاد/معرفی مخزن مستقل ARVAND.
2. بازبینی و تصمیم مالک برای 167 ردیف REVIEW_REQUIRED و 23 provisional key.
3. تبدیل 310 candidate key و 583 lineage row به crosswalk مصوب، با حفظ source lineage.
4. پیاده‌سازی 92 الگوی مستقل در پنج اپ.
5. تکمیل parity حسابداری در ARIANA پیش از retire کردن legacy accounting در LEADORA.
6. اتصال Android ARMIN MARKET به backend و اجرای E2E.
7. حل dependency/branch ancestry در ARIA و استخراج تغییرات محدود از شاخه‌های بزرگ.
8. آزمون مستقل runtime، backup/restore، authz/tenant isolation، UAT و release برای هر اپ.

این سند گزارش وضعیت و کنترل مهاجرت است؛ به‌تنهایی مجوز ادغام یا انتشار نیست.
