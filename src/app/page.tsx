import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="خانه وایرو">
          <Image className="brand-mark" src="/vayro-mark.svg" alt="" width={46} height={46} priority />
          <span><strong>وایرو</strong><small>VAYRO</small></span>
        </Link>
        <nav className="home-auth-nav" aria-label="حساب کاربری">
          <Link href="/login">ورود</Link>
          <Link href="/register">ساخت حساب</Link>
        </nav>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="status-dot" /> پلتفرم مستقل فناوری وایرو</div>
        <h1>یک پلتفرم هوشمند،<br /><span>برای مدیریت بهتر.</span></h1>
        <p className="hero-copy">
          وایرو یک پلتفرم مستقل برای ارائه خدمات دیجیتال، مدیریت سازمان‌ها و دسترسی کنترل‌شده به قابلیت‌های هوشمند است.
          داده‌ها، هویت کاربران و زیرساخت وایرو در مرزهای مستقل خود مدیریت می‌شوند.
        </p>
        <div className="hero-actions">
          <Link className="primary-action" href="/products">آشنایی با پلتفرم <span aria-hidden="true">←</span></Link>
          <Link className="secondary-action" href="/dana/ai-workspace">فضای هوشمند دانا</Link>
          <Link className="secondary-action" href="/growth">راهکارهای رشد کسب‌وکار</Link>
        </div>
        <div className="orb orb-one" aria-hidden="true" />
        <div className="orb orb-two" aria-hidden="true" />
      </section>

      <section className="section" id="products">
        <div className="section-heading">
          <div><span className="eyebrow">INDEPENDENT PLATFORM</span><h2>VAYRO · پلتفرم مستقل</h2></div>
          <p>یک هویت محصولی، یک مرز مالکیت و یک چرخه عملیاتی مستقل.</p>
        </div>
        <div className="product-grid">
          <article className="product-card">
            <span className="product-tag">پلتفرم مستقل</span>
            <span className="product-status planned">در حال توسعه و اعتبارسنجی</span>
            <h3>VAYRO</h3>
            <strong className="product-fa">وایرو</strong>
            <p>هویت، مدیریت مالک، سازمان‌ها، مجوزها، خدمات دیجیتال، زیرساخت و کنترل هوشمند در یک پلتفرم مستقل.</p>
            <span className="card-foot">محصول مستقل وایرو <span aria-hidden="true">✦</span></span>
          </article>
        </div>
      </section>

      <section className="section capability-section" aria-labelledby="dana-capability-title">
        <div className="capability-card">
          <div>
            <span className="eyebrow">INTERNAL AI COMMAND CENTER</span>
            <h2 id="dana-capability-title">DANA · مرکز فرماندهی هوش مصنوعی</h2>
            <p>دانا قابلیت داخلی وایرو برای تحلیل، پایش و هماهنگی کنترل‌شده است؛ محصول مستقل، پایگاه داده یا هویت جداگانه ندارد. هر اقدام حساس به مجوز و تأیید لازم وابسته است.</p>
          </div>
          <Link className="secondary-action" href="/dana/ai-workspace">ورود به فضای هوشمند دانا</Link>
        </div>
      </section>

      <section className="vision" id="vision">
        <span className="eyebrow">VAYRO INTELLIGENCE</span>
        <h2>فناوری در خدمت تصمیم بهتر.</h2>
        <p>وایرو با حفظ مالکیت، امنیت و استقلال داده‌ها، خدمات دیجیتال و قابلیت‌های هوشمند را در یک تجربه منسجم ارائه می‌کند.</p>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} VAYRO</span>
        <span>INDEPENDENT. SECURE. AUDITABLE.</span>
      </footer>
    </main>
  );
}
