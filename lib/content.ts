import { GENERATED_CONTENT } from "../generated/content";
import type {
  AboutPage,
  CategoryItem,
  FaqPage,
  LegalPage,
  PostItem,
  PricingPage,
  RedirectRule,
  ServiceItem,
  SiteSettings,
  TemplateItem,
  TestimonialItem,
} from "./content-schema";

export function getSiteSettings(): SiteSettings {
  return GENERATED_CONTENT.siteSettings;
}

export function getRedirects(): RedirectRule[] {
  return GENERATED_CONTENT.redirects;
}

export function getServices(): ServiceItem[] {
  return GENERATED_CONTENT.services;
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return GENERATED_CONTENT.services.find((service) => service.slug === slug);
}

export function getTemplates(): TemplateItem[] {
  return GENERATED_CONTENT.templates;
}

export function getTemplatesByService(serviceSlug: string): TemplateItem[] {
  return GENERATED_CONTENT.templates.filter(
    (template) => template.serviceSlug === serviceSlug
  );
}

export function getFeaturedTemplates(limit = 6): TemplateItem[] {
  const featured = GENERATED_CONTENT.templates.filter((item) => item.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  const rest = GENERATED_CONTENT.templates.filter((item) => !item.featured);
  return [...featured, ...rest].slice(0, limit);
}

export function getTestimonials(): TestimonialItem[] {
  return GENERATED_CONTENT.testimonials;
}

export function getCategories(): CategoryItem[] {
  return GENERATED_CONTENT.categories;
}

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return GENERATED_CONTENT.categories.find((cat) => cat.slug === slug);
}

export function getPublishedPosts(
  allPosts: PostItem[] = GENERATED_CONTENT.posts
): PostItem[] {
  return allPosts
    .filter((post) => !post.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPostBySlug(slug: string): PostItem | undefined {
  return getPublishedPosts().find((post) => post.slug === slug);
}

/**
 * Select up to `limit` related published posts prioritizing the same category,
 * always excluding the current post.
 */
export function getRelatedPosts(
  currentSlug: string,
  limit = 3,
  allPosts: PostItem[] = GENERATED_CONTENT.posts
): PostItem[] {
  const published = getPublishedPosts(allPosts);
  const current = published.find((post) => post.slug === currentSlug);
  const others = published.filter((post) => post.slug !== currentSlug);

  if (!current) {
    return others.slice(0, limit);
  }

  const sameCategory = others.filter(
    (post) => post.category === current.category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const fallback = others.filter((post) => post.category !== current.category);
  return [...sameCategory, ...fallback].slice(0, limit);
}

export function getAboutPage(): AboutPage {
  return GENERATED_CONTENT.aboutPage;
}

export function getFaqPage(): FaqPage {
  return GENERATED_CONTENT.faqPage;
}

export function getPricingPage(): PricingPage {
  return GENERATED_CONTENT.pricingPage;
}

export function getLegalPage(key: "privacy" | "paymentTerms"): LegalPage {
  return GENERATED_CONTENT.legalPages[key];
}

export function buildZaloContextUrl(
  baseZaloUrl: string,
  phone: string,
  _contextNote?: string
): string {
  const cleanDigits = phone.replace(/\D/g, "");
  if (cleanDigits) {
    return `https://zalo.me/${cleanDigits}`;
  }
  return baseZaloUrl;
}
