// Fill these in. Anything left empty stays hidden or shows its placeholder.
export const site = {
  name: "AshZen",
  tagline: "AI, data and software that move your business forward.",
  url: "https://example.com",   // your domain, used for SEO and the sitemap
  email: "business.ashzen.ai@gmail.com",
  phone: "",                    // phone / WhatsApp, e.g. "+1 555 000 0000"
  bookingUrl: "",               // Calendly, Cal.com, etc.
  newsletterAction: "",         // form URL from your email tool
  social: { LinkedIn: "", X: "", GitHub: "" },
  legal: { Privacy: "", Terms: "", Cookies: "" },
};

export const contactHref = site.bookingUrl || (site.email ? `mailto:${site.email}` : "#contact");
