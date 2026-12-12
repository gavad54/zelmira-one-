import Link from "next/link";
import "./growth.css";

const steps = [
  { number: "01", title: "شناخت مخاطب", detail: "تعریف گروه هدف، نیاز واقعی، زبان و منطقه فعالیت" },
  { number: "02", title: "ساخت صفحه اختصاصی", detail: "تولید محتوای متناسب با خدمت و کانال ارتباطی" },
  { number: "03", title: "بازبینی و انتشار", detail: "تأیید انسانی، کنترل ادعاها و انتشار نسخه تأییدشده" },
  { number: "04", title: "اندازه‌گیری نتیجه", detail: "تحلیل سرنخ معتبر، تبدیل، هزینه و کیفیت تجربه" }
];

export default function GrowthPage() {
  return (
    <main className="page-shell growth-page">
      <header className="topbar">
        <Link className="brand" href="/"><span className="brand-mark">V</span><span><strong>وایرو</strong><small>VAYRO</small></span></Link>
        <Link className="secondary-action" href="/">بازگشت به خانه</Link>
      </header>
      <section className="growth-hero">
        <span className="eyebrow">VAYRO · GROWTH WORKSPACE</span>
        <h1>رشد هوشمند،<br /><span>با سنجش واقعی.</span></h1>
        <p>ابزارهای داخلی وایرو برای معرفی خدمات، جذب سرنخ باکیفیت و سنجش شفاف نتیجه کمپین‌ها؛ با کنترل انسانی و بدون وعده درآمد تضمینی.</p>
        <div className="growth-labels"><span>AI-assisted content</span><span>Human approval</span><span>Conversion analytics</span></div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">VAYRO GROWTH WORKFLOW</span><h2>از شناخت مخاطب تا بهبود تبدیل</h2></div></div>
        <div className="growth-steps">
          {steps.map((step) => <article className="growth-step" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.detail}</p></article>)}
        </div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">VERIFIED REFERRALS</span><h2>معرفی مشتری بر پایه فروش واقعی</h2></div></div>
        <p className="growth-disclaimer">هر برنامه معرفی فقط پس از تعریف قرارداد، قیمت‌گذاری شفاف، ثبت فروش واقعی، کنترل تقلب و بررسی حقوقی فعال می‌شود. دعوت افراد یا ساخت حساب به‌تنهایی درآمد ایجاد نمی‌کند. هیچ پاداش یا درآمد تضمین‌شده‌ای وعده داده نمی‌شود.</p>
        <div className="program-grid">
          <article className="product-card"><h3>VAYRO</h3><p><strong>رویداد واجد شرایط:</strong> خرید معتبر اشتراک یا خدمت وایرو پس از فعال‌سازی تجاری.</p><p>پرداخت پاداش تنها بر اساس فروش تأییدشده و پس از تصویب سیاست رسمی انجام می‌شود.</p></article>
        </div>
      </section>
      <footer className="footer"><span>© {new Date().getFullYear()} VAYRO</span><span>DESIGNED FOR TRUSTED GROWTH</span></footer>
    </main>
  );
}
