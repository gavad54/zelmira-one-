import Link from "next/link";

export const dynamic = "force-dynamic";

export default function ProductsPage() {
  return <main className="vayro-console" dir="rtl">
    <header className="console-heading">
      <span className="eyebrow">VAYRO INDEPENDENT PLATFORM</span>
      <h1>پلتفرم وایرو</h1>
      <p>وایرو تنها محصول مستقل این مخزن است. همه قابلیت‌های داخلی، از جمله دانا، تحت مالکیت و کنترل همین پلتفرم اداره می‌شوند.</p>
    </header>
    <div className="portfolio-summary">
      <strong>۱ پلتفرم مستقل</strong>
      <span>مالکیت، هویت، زیرساخت و داده مستقل</span>
      <span>دانا قابلیت داخلی است، نه محصول جداگانه</span>
    </div>
    <section className="portfolio-grid" aria-label="پلتفرم وایرو">
      <article className="portfolio-card">
        <div className="portfolio-card-top"><span>01</span><small>پلتفرم مستقل</small></div>
        <h2>VAYRO · وایرو</h2>
        <p>مدیریت مالک، هویت و دسترسی، سازمان‌ها، مجوزها، خدمات دیجیتال، زیرساخت و قابلیت‌های هوشمند.</p>
        <div className="portfolio-card-status">در حال توسعه؛ انتشار عملیاتی هنوز تأیید نشده است</div>
      </article>
    </section>
    <section className="capability-card portfolio-dana">
      <div>
        <span className="eyebrow">INTERNAL AI CAPABILITY</span>
        <h2>DANA · دانا</h2>
        <p>مرکز فرماندهی هوش مصنوعی داخلی وایرو؛ با دسترسی محدود، ثبت رویداد و کنترل انسانی برای اقدامات حساس.</p>
      </div>
      <Link className="secondary-action" href="/dana/ai-workspace">ورود به فضای دانا</Link>
    </section>
    <p className="console-footnote">این فهرست به معنی فعال بودن فروش، پرداخت یا انتشار عمومی نیست. آمادگی عملیاتی باید با آزمون و شواهد مستقل اثبات شود.</p>
  </main>;
}
