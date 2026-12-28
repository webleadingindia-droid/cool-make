export const SITE = {
  name: "COLD MAKE",
  phone: "+91 95405 41878",
  phoneHref: "tel:+919540541878",
  whatsappNumber: "919540541878",
  email: "coldmake@outlook.com",
  address: "2-A/3, Kundan Mansion, Asaf Ali Road, Turkman Gate, New Delhi – 110002",
  // TODO: replace with your real domain before deploying (used for canonical, sitemap, Open Graph)
  url: "https://www.example.com",
};
export const whatsappLink = (text = "Hello COLD MAKE, I would like to enquire about your refrigeration and cooling solutions.") =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
