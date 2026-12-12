export const VAYRO_PRODUCTS = Object.freeze([
  {
    name: "VAYRO",
    fa: "وایرو",
    detail: "پلتفرم مستقل مدیریت، هوش مصنوعی، عملیات و خدمات دیجیتال",
    tag: "پلتفرم مستقل",
    status: "در حال توسعه؛ انتشار عملیاتی تأیید نشده",
    statusClass: "planned"
  }
]);

// Historical product identities are preserved in archives and existing data,
// but are not active products or runtime dependencies of this VAYRO repository.
export const INDEPENDENT_PRODUCTS = Object.freeze([]);

export const VAYRO_CAPABILITIES = Object.freeze([
  {
    name: "DANA",
    fa: "دانا",
    detail: "مرکز فرماندهی هوش مصنوعی داخلی برای تحلیل، نظارت و هماهنگی کنترل‌شده",
    href: "/dana/ai-workspace",
    status: "قابلیت داخلی VAYRO؛ نه محصول مستقل"
  }
]);

export const ALL_PRODUCTS = VAYRO_PRODUCTS;
