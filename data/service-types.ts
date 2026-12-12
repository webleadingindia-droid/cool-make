export type Service = {
  slug: string; title: string; short: string; icon: string; image: string;
  metaTitle: string; metaDescription: string;
  intro: string[]; offerings: string[]; applications: string[]; planning: string[];
  benefits: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
};
