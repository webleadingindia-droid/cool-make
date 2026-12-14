export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  offerings: string[];
  applications: string[];
  planning: string[];
  benefits: { t: string; d: string }[];
  faqs: Faq[];
};

export type Industry = {
  slug: string;
  name: string;
  title: string;
  short: string;
  icon: string;
  intro: string[];
  needs: string[];
  solutions: string[];
  metaTitle: string;
  metaDescription: string;
  temperature: string;
  planning: string;
  faqs: Faq[];
};

export type Project = { id?: string; title: string; category: string; image: string; span: string };
export type GalleryImage = { id?: string; src: string; alt: string; h: string };
export type Testimonial = { id?: string; name: string; role: string; text: string; photo: string; sample: boolean };

/* ---------- site_settings (key -> value) ---------- */
export type Link = { label: string; href: string };
export type IconText = { icon: string; title: string; text: string };

export type Settings = {
  general: {
    name: string;
    phone: string;
    whatsappNumber: string;
    whatsappMessage: string;
    email: string;
    url: string;
    logo: string;
    copyright: string;
  };
  seo: { title: string; description: string; ogImage: string; themeColor: string };
  nav: { items: Link[] };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    text: string;
    image: string;
    imageAlt: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
    callLabel: string;
    badges: { icon: string; label: string }[];
  };
  about_split: { image: string; imageAlt: string; eyebrow: string; title: string; paragraphs: string[]; blocks: IconText[]; buttonLabel: string };
  why: { eyebrow: string; title: string; items: IconText[] };
  highlights: { items: { icon: string; label: string }[] };
  cta: { title: string; text: string; primaryLabel: string; callLabel: string };
  process: { steps: { t: string; d: string }[] };
  home: {
    servicesEyebrow: string;
    servicesTitle: string;
    servicesText: string;
    servicesButton: string;
    industriesEyebrow: string;
    industriesTitle: string;
    industriesText: string;
    testimonialsEyebrow: string;
    testimonialsTitle: string;
  };
  page_about: {
    metaTitle: string; metaDescription: string; eyebrow: string; title: string; text: string;
    whatWeDoTitle: string; whatWeDoText: string; approachTitle: string; approachText: string;
    processEyebrow: string; processTitle: string; processButton: string;
  };
  page_services: {
    metaTitle: string; metaDescription: string; eyebrow: string; title: string; text: string;
    intro: string; processEyebrow: string; processTitle: string;
  };
  page_industries: {
    metaTitle: string; metaDescription: string; eyebrow: string; title: string; text: string;
    extra: { h: string; p: string }[];
  };
  page_projects: { metaTitle: string; metaDescription: string; eyebrow: string; title: string; text: string };
  page_gallery: { metaTitle: string; metaDescription: string; eyebrow: string; title: string; text: string };
  page_faq: { metaTitle: string; metaDescription: string; eyebrow: string; title: string; text: string };
  page_contact: {
    metaTitle: string; metaDescription: string; eyebrow: string; title: string; text: string;
    infoTitle: string; formTitle: string; formNote: string; successMessage: string;
  };
  footer: { description: string; quickLinks: Link[]; serviceLinks: Link[] };
  privacy: { metaTitle: string; title: string; sections: { h: string; p: string }[]; note: string };
  terms: { metaTitle: string; title: string; sections: { h: string; p: string }[]; note: string };
};

export type SettingsKey = keyof Settings;
