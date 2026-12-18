export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  audience: string;
  problem: string;
  inputs: string[];
  workflow: string[];
  deliverables: string[];
  boundaries: string[];
  qualityControls: string[];
  scenarios: { title: string; description: string }[];
  faq: ServiceFaq[];
  related: string[];
  tasks: string[];
};

export type BlogPost = { slug: string; title: string; description: string; category: string; publishedAt: string; readTime: string; image?: string; thumbnail?: string; sections: { heading: string; paragraphs: string[] }[]; faq: { q: string; a: string }[]; internalService: string; internalSibling: string; source: { label: string; url: string }; markdownPath?: string };
export type ResearchPost = { slug: string; title: string; summary: string; cluster: string; publishedAt: string; image?: string; thumbnail?: string; finding: string; methodology?: string[]; findings?: string[]; sections?: { heading: string; paragraphs: string[] }[]; sources: { label: string; publisher?: string; url: string; checkedAt?: string }[] };
export type SiteConfig = {
  name: string; domain: string; siteId: string; niche: string; audience: string; design: string;
  eyebrow: string; hero: string; heroAccent: string; heroBody: string; manifesto: string;
  primary: string; secondary: string; accent: string; canvas: string; ink: string;
  displayFont: string; bodyFont: string; heroImage: string; heroAlt: string;
  services: Service[]; categories: string[]; principles: string[]; sources: { label: string; url: string }[];
};
