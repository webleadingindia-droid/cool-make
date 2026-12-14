import type { SettingsKey } from "@/lib/types";

export type FieldDef =
  | { key: string; label: string; type: "text" | "url" | "number" | "bool"; help?: string; placeholder?: string }
  | { key: string; label: string; type: "textarea"; help?: string; rows?: number; placeholder?: string }
  | { key: string; label: string; type: "select"; options: { value: string; label: string }[]; help?: string }
  | { key: string; label: string; type: "icon" | "image" | "lines" | "paragraphs" | "slugs"; help?: string }
  | { key: string; label: string; type: "list"; fields: FieldDef[]; itemLabel?: string; help?: string };

const T = (key: string, label: string, help?: string): FieldDef => ({ key, label, type: "text", help });
const TA = (key: string, label: string, rows = 3, help?: string): FieldDef => ({ key, label, type: "textarea", rows, help });
const IMG = (key: string, label: string, help?: string): FieldDef => ({ key, label, type: "image", help });
const ICON = (key = "icon", label = "Icon"): FieldDef => ({ key, label, type: "icon" });
const BOOL = (key: string, label: string): FieldDef => ({ key, label, type: "bool" });
const LINES = (key: string, label: string, help = "Ek line = ek item"): FieldDef => ({ key, label, type: "lines", help });
const PARAS = (key: string, label: string, help = "Paragraphs ke beech me khaali line chhodo"): FieldDef => ({ key, label, type: "paragraphs", help });
const LIST = (key: string, label: string, fields: FieldDef[], itemLabel = "Item"): FieldDef => ({ key, label, type: "list", fields, itemLabel });

const seoFields = [T("metaTitle", "SEO title (Google me dikhta hai)"), TA("metaDescription", "SEO description", 2)];
const pageFields = [T("eyebrow", "Chhota label (heading ke upar)"), T("title", "Page heading"), TA("text", "Heading ke neeche text", 2)];
const links = (key: string, label: string) => LIST(key, label, [T("label", "Text"), T("href", "Link (jaise /about)")], "Link");

/* ---------------- Resources (tables) ---------------- */
export type ResourceConfig = {
  table: string;
  label: string;
  singular: string;
  description: string;
  titleKey: string;
  subtitleKey?: string;
  imageKey?: string;
  slugFrom?: string;
  required: string[];
  fields: FieldDef[];
  defaults: Record<string, unknown>;
  bulkImageKey?: string;
};

const ASPECTS = [
  { value: "aspect-[4/3]", label: "Landscape (4:3)" },
  { value: "aspect-[4/5]", label: "Portrait (4:5)" },
  { value: "aspect-square", label: "Square" },
];

export const RESOURCES: Record<string, ResourceConfig> = {
  services: {
    table: "services", label: "Services", singular: "service", titleKey: "title", subtitleKey: "slug", imageKey: "image", slugFrom: "title",
    description: "Har service ka apna page banta hai (/services/slug). Naya add karoge to page, sitemap aur enquiry dropdown me apne aap aa jayega.",
    required: ["title"],
    defaults: { slug: "", title: "", short: "", icon: "Snowflake", image: "", meta_title: "", meta_description: "", intro: [], offerings: [], applications: [], planning: [], benefits: [], faqs: [], is_published: true },
    fields: [
      T("title", "Service ka naam"),
      T("slug", "URL slug", "khaali chhodo to title se ban jayega. Baad me badalne se purana link toot jayega."),
      TA("short", "Chhota description (card par dikhta hai)", 3),
      ICON(), IMG("image", "Service image"), BOOL("is_published", "Website par dikhao"),
      T("meta_title", "SEO title"), TA("meta_description", "SEO description", 2),
      PARAS("intro", "Intro paragraphs"),
      LINES("offerings", "What We Offer"),
      LINES("applications", "Typical Applications"),
      LINES("planning", "What We Consider While Planning"),
      LIST("benefits", "Key Benefits", [T("t", "Title"), TA("d", "Description", 2)], "Benefit"),
      LIST("faqs", "FAQs", [T("q", "Question"), TA("a", "Answer", 3)], "FAQ"),
    ],
  },
  industries: {
    table: "industries", label: "Industries", singular: "industry", titleKey: "name", subtitleKey: "slug", slugFrom: "name",
    description: "Har industry ka apna page (/industries/slug).",
    required: ["name"],
    defaults: { slug: "", name: "", title: "", short: "", icon: "Factory", intro: [], needs: [], solutions: [], meta_title: "", meta_description: "", temperature: "", planning: "", faqs: [], is_published: true },
    fields: [
      T("name", "Industry ka naam"),
      T("slug", "URL slug", "khaali chhodo to naam se ban jayega."),
      T("title", "Page heading (lamba title)"),
      TA("short", "Chhota description (card par)", 2),
      ICON(), BOOL("is_published", "Website par dikhao"),
      T("meta_title", "SEO title"), TA("meta_description", "SEO description", 2),
      PARAS("intro", "Intro paragraphs"),
      LINES("needs", "Typical Requirements"),
      { key: "solutions", label: "Relevant Services", type: "slugs", help: "Is industry ke liye kaun si services dikhani hain" },
      TA("temperature", "Recommended Temperature Ranges", 4),
      TA("planning", "How to Plan Your Cooling System", 4),
      LIST("faqs", "FAQs", [T("q", "Question"), TA("a", "Answer", 3)], "FAQ"),
    ],
  },
  projects: {
    table: "projects", label: "Projects", singular: "project", titleKey: "title", subtitleKey: "category", imageKey: "image",
    description: "Projects page ke tiles. Category ke hisaab se filter buttons apne aap ban jate hain.",
    required: ["title", "category"],
    defaults: { title: "", category: "Cold Storage", image: "", span: "", is_published: true },
    fields: [
      T("title", "Project title"), T("category", "Category", "jaise Cold Storage, Industrial, Commercial, HVAC - nayi category likhoge to filter me add ho jayegi"),
      IMG("image", "Image"),
      { key: "span", label: "Tile size (All view me)", type: "select", options: [
        { value: "", label: "Normal" }, { value: "sm:col-span-2", label: "Wide" }, { value: "sm:col-span-2 sm:row-span-2", label: "Big (wide + tall)" }] },
      BOOL("is_published", "Website par dikhao"),
    ],
  },
  gallery_images: {
    table: "gallery_images", label: "Gallery", singular: "photo", titleKey: "alt", subtitleKey: "aspect", imageKey: "src", bulkImageKey: "src",
    description: "Gallery page ki photos. Ek saath kai photos upload kar sakte ho.",
    required: ["src"],
    defaults: { src: "", alt: "", aspect: "aspect-[4/3]", is_published: true },
    fields: [IMG("src", "Photo"), T("alt", "Photo ka description (SEO + accessibility)"), { key: "aspect", label: "Shape", type: "select", options: ASPECTS }, BOOL("is_published", "Website par dikhao")],
  },
  faqs: {
    table: "faqs", label: "FAQs", singular: "FAQ", titleKey: "q",
    description: "FAQ page ke sawaal-jawaab.",
    required: ["q", "a"],
    defaults: { q: "", a: "", is_published: true },
    fields: [T("q", "Question"), TA("a", "Answer", 4), BOOL("is_published", "Website par dikhao")],
  },
  testimonials: {
    table: "testimonials", label: "Testimonials", singular: "testimonial", titleKey: "name", subtitleKey: "role", imageKey: "photo",
    description: "Home page par client reviews. Sirf asli reviews daalo; sample wale par 'Sample content' badge dikhta hai. Koi review published na ho to section chhup jata hai.",
    required: ["name", "text"],
    defaults: { name: "", role: "", text: "", photo: "", is_sample: false, is_published: true },
    fields: [T("name", "Client ka naam"), T("role", "Company / designation"), TA("text", "Review", 4), IMG("photo", "Photo (optional)"), BOOL("is_sample", "Yeh sample content hai (badge dikhao)"), BOOL("is_published", "Website par dikhao")],
  },
};

/* ---------------- Site settings (site_settings rows) ---------------- */
export type SettingsSection = { label: string; group: "Site" | "Home page" | "Pages"; description: string; fields: FieldDef[] };

export const SETTINGS_SECTIONS: Partial<Record<SettingsKey, SettingsSection>> = {
  general: {
    label: "Business info", group: "Site", description: "Phone, email, WhatsApp, logo, website URL. Poori site me yahin se use hota hai.",
    fields: [
      T("name", "Business name"), T("phone", "Phone (display)", "jaise +91 95405 41878"), T("whatsappNumber", "WhatsApp number", "country code ke sath, sirf digits: 919540541878"),
      TA("whatsappMessage", "WhatsApp default message", 2), T("email", "Email (enquiry isi par dikhega)"),
      T("url", "Website URL", "jaise https://www.coldmake.in - SEO/sitemap ke liye zaroori"),
      IMG("logo", "Logo"), T("copyright", "Footer copyright line"),
    ],
  },
  seo: {
    label: "Home SEO", group: "Site", description: "Home page ka Google title/description aur social share image.",
    fields: [T("title", "SEO title"), TA("description", "SEO description", 3), IMG("ogImage", "Social share image"), T("themeColor", "Browser theme color", "jaise #062C30")],
  },
  nav: { label: "Menu (navbar)", group: "Site", description: "Top menu ke links.", fields: [links("items", "Menu links")] },
  footer: {
    label: "Footer", group: "Site", description: "Footer ka text aur links.",
    fields: [TA("description", "Footer description", 3), links("quickLinks", "Quick Links"), links("serviceLinks", "Services links")],
  },
  hero: {
    label: "Hero (top banner)", group: "Home page", description: "Home page ka sabse upar wala banner.",
    fields: [
      T("eyebrow", "Chhota label"), T("titleStart", "Heading - shuruaat"), T("titleHighlight", "Heading - highlight (colored)"), T("titleEnd", "Heading - end"),
      TA("text", "Paragraph", 3), IMG("image", "Hero image"), T("imageAlt", "Image description"),
      T("primaryLabel", "Button 1 text"), T("primaryHref", "Button 1 link"), T("secondaryLabel", "Button 2 text"), T("secondaryHref", "Button 2 link"), T("callLabel", "'Call us' label"),
      LIST("badges", "Image ke upar floating badges (3)", [ICON(), T("label", "Text")], "Badge"),
    ],
  },
  about_split: {
    label: "About section", group: "Home page", description: "Home aur About page par dikhne wala 'About' section.",
    fields: [
      IMG("image", "Image"), T("imageAlt", "Image description"), T("eyebrow", "Chhota label"), T("title", "Heading"),
      PARAS("paragraphs", "Paragraphs"), LIST("blocks", "4 feature boxes", [ICON(), T("title", "Title"), TA("text", "Text", 2)], "Box"), T("buttonLabel", "Button text"),
    ],
  },
  why: {
    label: "Why choose us", group: "Home page", description: "'Why Businesses Choose' section.",
    fields: [T("eyebrow", "Chhota label"), T("title", "Heading"), LIST("items", "Cards", [ICON(), T("title", "Title"), TA("text", "Text", 2)], "Card")],
  },
  highlights: {
    label: "Highlights strip", group: "Home page", description: "Green strip jisme 4 highlights dikhte hain.",
    fields: [LIST("items", "Highlights", [ICON(), T("label", "Text")], "Highlight")],
  },
  home: {
    label: "Section headings", group: "Home page", description: "Home page ke Services / Industries / Testimonials sections ke headings.",
    fields: [
      T("servicesEyebrow", "Services - label"), T("servicesTitle", "Services - heading"), TA("servicesText", "Services - text", 2), T("servicesButton", "Services - button"),
      T("industriesEyebrow", "Industries - label"), T("industriesTitle", "Industries - heading"), TA("industriesText", "Industries - text", 2),
      T("testimonialsEyebrow", "Testimonials - label"), T("testimonialsTitle", "Testimonials - heading"),
    ],
  },
  cta: {
    label: "Call-to-action banner", group: "Home page", description: "Har page ke neeche wala 'Ready to build...' banner.",
    fields: [T("title", "Heading"), TA("text", "Text", 2), T("primaryLabel", "Button text"), T("callLabel", "Call button text")],
  },
  process: {
    label: "Work process steps", group: "Home page", description: "'How every project works' ke steps (About, Services aur service pages par).",
    fields: [LIST("steps", "Steps", [T("t", "Title"), TA("d", "Description", 2)], "Step")],
  },
  page_about: {
    label: "About page", group: "Pages", description: "About Us page. Text me link: [text](/services/slug)",
    fields: [
      ...seoFields, ...pageFields,
      T("whatWeDoTitle", "'What we do' heading"), TA("whatWeDoText", "'What we do' text", 6, "Paragraphs ke beech khaali line. Link: [text](/services/slug)"),
      T("approachTitle", "'Approach' heading"), TA("approachText", "'Approach' text", 5, "Paragraphs ke beech khaali line"),
      T("processEyebrow", "Process label"), T("processTitle", "Process heading"), T("processButton", "Process button"),
    ],
  },
  page_services: { label: "Services page", group: "Pages", description: "Services listing page.", fields: [...seoFields, ...pageFields, TA("intro", "Intro paragraph", 3), T("processEyebrow", "Process label"), T("processTitle", "Process heading")] },
  page_industries: {
    label: "Industries page", group: "Pages", description: "Industries listing page.",
    fields: [...seoFields, ...pageFields, LIST("extra", "Neeche ke text blocks", [T("h", "Heading"), { key: "p", label: "Text (paragraphs ke beech khaali line)", type: "textarea", rows: 5 }], "Block")],
  },
  page_projects: { label: "Projects page", group: "Pages", description: "Projects page ka heading aur SEO.", fields: [...seoFields, ...pageFields] },
  page_gallery: { label: "Gallery page", group: "Pages", description: "Gallery page ka heading aur SEO.", fields: [...seoFields, ...pageFields] },
  page_faq: { label: "FAQ page", group: "Pages", description: "FAQ page ka heading aur SEO.", fields: [...seoFields, ...pageFields] },
  page_contact: {
    label: "Contact page", group: "Pages", description: "Contact page ka text aur form messages.",
    fields: [...seoFields, ...pageFields, T("infoTitle", "Left box heading"), T("formTitle", "Form heading"), TA("formNote", "Form ke neeche note", 2), TA("successMessage", "Enquiry bhejne ke baad ka message", 2)],
  },
  privacy: {
    label: "Privacy Policy", group: "Pages", description: "Text me {email} aur {phone} likhoge to apne aap contact link ban jayega.",
    fields: [T("metaTitle", "SEO title"), T("title", "Page heading"), LIST("sections", "Sections", [T("h", "Heading (optional)"), { key: "p", label: "Text", type: "textarea", rows: 4 }], "Section"), TA("note", "Neeche chhota note", 2)],
  },
  terms: {
    label: "Terms & Conditions", group: "Pages", description: "Text me {email} aur {phone} likhoge to apne aap contact link ban jayega.",
    fields: [T("metaTitle", "SEO title"), T("title", "Page heading"), LIST("sections", "Sections", [T("h", "Heading (optional)"), { key: "p", label: "Text", type: "textarea", rows: 4 }], "Section"), TA("note", "Neeche chhota note", 2)],
  },
};
