import { SITE, NAV } from "@/data/site";
import { processSteps } from "@/data/services";
import type { Settings } from "./types";

/**
 * Yeh woh content hai jo website pe tab dikhta hai jab Supabase me koi value save na ho.
 * seed.sql isi se generate hui hai. Admin panel se jo save karoge woh isko override karega.
 */
export const DEFAULT_SETTINGS: Settings = {
  general: {
    name: SITE.name,
    phone: SITE.phone,
    whatsappNumber: SITE.whatsappNumber,
    whatsappMessage: "Hello COLD MAKE, I would like to enquire about your refrigeration and cooling solutions.",
    email: SITE.email,
    url: SITE.url,
    logo: "/images/logo.png",
    copyright: "Copyright © 2026 COLD MAKE. All Rights Reserved.",
  },
  seo: {
    title: "Cold Make | Industrial Refrigeration, Cold Storage & HVAC Solutions",
    description:
      "Cold Make provides cold storage, industrial refrigeration, commercial cooling, HVAC installation, and maintenance solutions for businesses and industries.",
    ogImage: "/images/hero.jpg",
    themeColor: "#062C30",
  },
  nav: { items: NAV.map((n) => ({ label: n.label, href: n.href })) },
  hero: {
    eyebrow: "Industrial Refrigeration · Cold Storage · HVAC",
    titleStart: "Advanced Cold Storage",
    titleHighlight: "& Cooling",
    titleEnd: "Solutions",
    text: "Reliable Industrial Refrigeration, Cold Storage & HVAC Solutions Engineered for Your Business.",
    image: "/images/hero.jpg",
    imageAlt: "Cold storage warehouse with refrigeration infrastructure",
    primaryLabel: "Explore Our Services",
    primaryHref: "/services",
    secondaryLabel: "Get a Free Consultation",
    secondaryHref: "/contact",
    callLabel: "Call us",
    badges: [
      { icon: "ThermometerSnowflake", label: "Cold Storage" },
      { icon: "ShieldCheck", label: "Installation Support" },
      { icon: "Wrench", label: "Maintenance Services" },
    ],
  },
  about_split: {
    image: "/images/about.jpg",
    imageAlt: "Insulated cold room with refrigeration unit",
    eyebrow: "About COLD MAKE",
    title: "Your Trusted Partner for Industrial Cooling Solutions",
    paragraphs: [
      "COLD MAKE focuses on refrigeration, cold storage, cooling systems and HVAC solutions for businesses and industries. From industrial cooling and commercial refrigeration to cold storage systems, we help you plan, install and maintain the right setup for your requirements.",
      "We support customized cooling requirements with installation, maintenance and dependable technical support, so your operation can keep its temperature-sensitive products and spaces under control.",
    ],
    blocks: [
      { icon: "Factory", title: "Industrial Solutions", text: "Cooling and refrigeration for industrial facilities." },
      { icon: "Store", title: "Commercial Cooling", text: "Reliable systems for commercial establishments." },
      { icon: "Cpu", title: "Technical Expertise", text: "Technical support from planning to commissioning." },
      { icon: "Wrench", title: "Maintenance Support", text: "Servicing to keep your equipment performing." },
    ],
    buttonLabel: "More About Us",
  },
  why: {
    eyebrow: "Why COLD MAKE",
    title: "Why Businesses Choose COLD MAKE",
    items: [
      { icon: "SlidersHorizontal", title: "Customized Cooling Solutions", text: "Systems planned around your space, product and operating requirements." },
      { icon: "BadgeCheck", title: "Quality Equipment", text: "We work with dependable refrigeration and cooling equipment suited to your application." },
      { icon: "HardHat", title: "Professional Installation", text: "Careful installation and commissioning by technically skilled personnel." },
      { icon: "Wrench", title: "Reliable Maintenance", text: "Preventive and corrective servicing to support consistent performance." },
      { icon: "Leaf", title: "Energy-Efficient Systems", text: "Solutions selected with energy use and running costs in mind." },
      { icon: "Headset", title: "Customer-Focused Support", text: "Clear communication and technical help when you need it." },
    ],
  },
  highlights: {
    items: [
      { icon: "SlidersHorizontal", label: "Customized Solutions" },
      { icon: "Layers", label: "Multiple Industries" },
      { icon: "HardHat", label: "Installation Support" },
      { icon: "Wrench", label: "Maintenance Services" },
    ],
  },
  cta: {
    title: "Ready to Build Your Perfect Cooling Solution?",
    text: "Let's discuss your refrigeration and cooling requirements. Get in touch with our team today.",
    primaryLabel: "Get a Free Consultation",
    callLabel: "Call Now",
  },
  process: { steps: processSteps.map((s) => ({ t: s.t, d: s.d })) },
  home: {
    servicesEyebrow: "Our Services",
    servicesTitle: "Comprehensive Cooling & Refrigeration Services",
    servicesText: "From cold rooms to industrial chillers, we cover installation, maintenance and customized refrigeration solutions.",
    servicesButton: "View All Services",
    industriesEyebrow: "Industries",
    industriesTitle: "Industries We Serve",
    industriesText: "Cooling and refrigeration support across a wide range of business sectors.",
    testimonialsEyebrow: "Testimonials",
    testimonialsTitle: "What Our Clients Say",
  },
  page_about: {
    metaTitle: "About COLD MAKE | Industrial Refrigeration & Cooling Partner",
    metaDescription:
      "Learn about COLD MAKE: a refrigeration, cold storage, HVAC and cooling solutions provider focused on customized systems, installation, maintenance and technical support.",
    eyebrow: "About Us",
    title: "About COLD MAKE",
    text: "A refrigeration, cold storage and cooling solutions provider focused on practical, well-installed systems and dependable support.",
    whatWeDoTitle: "What We Do",
    whatWeDoText:
      "COLD MAKE works across the full lifecycle of cooling and refrigeration systems: understanding your requirement, planning the right solution, installing and commissioning it, and supporting it through maintenance. Our services cover [cold storage](/services/cold-storage-solutions), [cold rooms](/services/cold-room-installation), [commercial refrigeration](/services/commercial-refrigeration), [industrial cooling](/services/industrial-cooling-systems), [HVAC](/services/hvac-installation), air conditioning, chillers and [annual maintenance contracts](/services/annual-maintenance-contracts).",
    approachTitle: "Our Approach",
    approachText:
      "Every facility and business is different. We begin by understanding what you are cooling, how your operation runs and what constraints you have. We then discuss options in clear technical language, so you can make informed decisions. Our focus is on well-matched equipment, careful installation and maintenance that keeps systems performing.",
    processEyebrow: "How We Work",
    processTitle: "From Requirement to Reliable Cooling",
    processButton: "Explore Our Services",
  },
  page_services: {
    metaTitle: "Refrigeration, Cold Storage & HVAC Services | COLD MAKE",
    metaDescription:
      "Explore COLD MAKE services: cold storage, cold room installation, commercial refrigeration, industrial cooling, HVAC, AC installation and repair, chillers and AMC.",
    eyebrow: "Our Services",
    title: "Comprehensive Cooling & Refrigeration Services",
    text: "Cold storage, refrigeration, HVAC, air conditioning and maintenance solutions for businesses and industries.",
    intro:
      "COLD MAKE offers core services covering the full life of a cooling system: planning, installation, commissioning and maintenance. Choose a service below for detailed information, typical applications and what we consider when planning your project.",
    processEyebrow: "Process",
    processTitle: "How Every Project Works",
  },
  page_industries: {
    metaTitle: "Industrial Refrigeration & Cold Storage by Industry | COLD MAKE",
    metaDescription:
      "COLD MAKE supports food processing, pharmaceutical, dairy, hospitality, restaurants, retail, cold storage, logistics and manufacturing with refrigeration and cooling solutions.",
    eyebrow: "Industries",
    title: "Refrigeration & Cold Storage Solutions by Industry",
    text: "Cooling and refrigeration support across a wide range of business sectors.",
    extra: [
      {
        h: "Cooling designed around your industry",
        p: "A dairy, a pharmacy store and a manufacturing plant all need cooling, but not the same cooling. Temperature range, humidity, product load, door openings and running hours change the choice of cold room panels, compressors, evaporators and controls.\n\nCOLD MAKE discusses cold storage, cold room installation, industrial chillers, commercial refrigeration, HVAC and annual maintenance for food processing, pharmaceutical, dairy, hospitality, retail, warehousing, logistics and manufacturing businesses.",
      },
      {
        h: "What to share for a quotation",
        p: "Tell us the product you store, quantity in tonnes or litres, required temperature, available space, power supply and site location. With these details, the right system size can be discussed accurately.",
      },
    ],
  },
  page_projects: {
    metaTitle: "Projects | Cold Storage, Industrial & HVAC Work – COLD MAKE",
    metaDescription:
      "Project categories handled by COLD MAKE: cold storage facilities, industrial refrigeration, commercial cooling, HVAC installations, warehouse cooling and refrigeration systems.",
    eyebrow: "Projects",
    title: "Our Featured Projects",
    text: "Project categories we work in. Detailed case studies can be added as your portfolio grows.",
  },
  page_gallery: {
    metaTitle: "Installation & Work Gallery | COLD MAKE",
    metaDescription:
      "Gallery of cold storage, industrial refrigeration, HVAC, cooling equipment, installation and maintenance work by COLD MAKE.",
    eyebrow: "Gallery",
    title: "Installation & Work Gallery",
    text: "Cold storage, industrial refrigeration, HVAC, cooling equipment and maintenance work.",
  },
  page_faq: {
    metaTitle: "FAQs | Refrigeration, Cold Storage & HVAC Questions – COLD MAKE",
    metaDescription:
      "Answers to common questions about COLD MAKE cold storage, industrial and commercial refrigeration, HVAC, maintenance, quotations and contact.",
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    text: "",
  },
  page_contact: {
    metaTitle: "Contact COLD MAKE | Get a Quote for Refrigeration & Cooling",
    metaDescription:
      "Contact COLD MAKE for cold storage, industrial refrigeration, HVAC and cooling solutions. Call, email or send an enquiry.",
    eyebrow: "Contact",
    title: "Let's Discuss Your Project",
    text: "Share your refrigeration and cooling requirements and our team will get back to you.",
    infoTitle: "Get In Touch",
    formTitle: "Send An Enquiry",
    formNote: "Your enquiry is sent directly to our team. We will get back to you on the phone number or email you provide.",
    successMessage: "Thank you! Your enquiry has been received. Our team will contact you shortly.",
  },
  footer: {
    description: "Industrial refrigeration, cold storage, HVAC and cooling solutions for businesses and industries.",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Industries", href: "/industries" },
      { label: "Projects", href: "/projects" },
      { label: "Gallery", href: "/gallery" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
    serviceLinks: [
      { label: "Cold Storage", href: "/services/cold-storage-solutions" },
      { label: "Cold Room Installation", href: "/services/cold-room-installation" },
      { label: "Industrial Refrigeration", href: "/services/industrial-cooling-systems" },
      { label: "Commercial Cooling", href: "/services/commercial-refrigeration" },
      { label: "HVAC Solutions", href: "/services/hvac-installation" },
      { label: "Maintenance Services", href: "/services/refrigeration-system-maintenance" },
      { label: "AMC Plans", href: "/services/annual-maintenance-contracts" },
    ],
  },
  privacy: {
    metaTitle: "Privacy Policy | Cold Make",
    title: "Privacy Policy",
    sections: [
      { h: "", p: "This policy explains what information COLD MAKE collects through this website and how it is used." },
      { h: "Enquiries", p: "When you submit the enquiry form, the details you enter (name, phone, email, company, service and message) are stored securely and are visible only to our team." },
      { h: "How we use enquiry details", p: "Details you send us are used only to respond to your enquiry and discuss your cooling and refrigeration requirements. We do not sell your information." },
      { h: "Contact", p: "Questions about this policy: {email} or {phone}." },
    ],
    note: "This is a general template. Please have it reviewed and updated to suit your business and applicable laws.",
  },
  terms: {
    metaTitle: "Terms & Conditions | Cold Make",
    title: "Terms & Conditions",
    sections: [
      { h: "", p: "By using this website you agree to these terms. The website provides general information about COLD MAKE's refrigeration, cold storage and HVAC services." },
      { h: "Information", p: "Content on this site is for general information and does not constitute a quotation or contract. Services, specifications and availability are confirmed only through a written quotation or agreement." },
      { h: "Images", p: "Illustrations on this site are representative graphics and may not depict actual projects." },
      { h: "Contact", p: "For any questions, reach us at {email} or {phone}." },
    ],
    note: "This is a general template. Please have it reviewed and updated to suit your business and applicable laws.",
  },
};
