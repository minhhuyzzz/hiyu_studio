import { z } from "zod";

export const TocItemSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  level: z.union([z.literal(2), z.literal(3)]),
  number: z.string().min(1),
});

export const SiteStatSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
});

export const SiteSettingsSchema = z.object({
  brandName: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  phone: z.string().min(1),
  zaloPhone: z.string().min(1),
  zaloUrl: z.string().url(),
  telegramUrl: z.string().optional().default(""),
  facebookUrl: z.string().optional().default(""),
  tiktokUrl: z.string().optional().default(""),
  instagramUrl: z.string().optional().default(""),
  threadsUrl: z.string().optional().default(""),
  email: z.string().email(),
  address: z.string().min(1),
  workingHours: z.string().min(1),
  brochureUrl: z.string().optional().default(""),
  defaultOgImage: z.string().min(1).default("/images/og-default.svg"),
  announcementBar: z
    .object({
      enabled: z.boolean().default(false),
      text: z.string().optional().default(""),
      href: z.string().optional().default(""),
    })
    .default({ enabled: false, text: "", href: "" }),
  stats: z.array(SiteStatSchema).default([]),
});

export const RedirectRuleSchema = z.object({
  source: z.string().startsWith("/"),
  destination: z.string().min(1),
  permanent: z.boolean().default(true),
});

export const RedirectsFileSchema = z.object({
  rules: z.array(RedirectRuleSchema).default([]),
});

export const ServiceWorkflowStepSchema = z.object({
  step: z.string().min(1),
  title: z.string().min(1),
  detail: z.string().min(1),
});

export const ServiceFaqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const ServiceSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  order: z.number().int().nonnegative(),
  eyebrow: z.string().min(1),
  shortDesc: z.string().min(1),
  icon: z.enum([
    "globe",
    "calendar",
    "chart",
    "bag",
    "images",
    "megaphone",
    "bot",
  ]),
  deliveryTime: z.string().min(1),
  startingPrice: z.string().min(1),
  featured: z.boolean().default(true),
  heroImage: z.string().min(1),
  demoVideoUrl: z.string().optional().default(""),
  ogImage: z.string().optional().default(""),
  seoTitle: z.string().min(1),
  seoDescription: z.string().min(1),
  problems: z.array(z.string().min(1)).default([]),
  deliverables: z.array(z.string().min(1)).default([]),
  workflowSteps: z.array(ServiceWorkflowStepSchema).default([]),
  faqs: z.array(ServiceFaqSchema).default([]),
});

export const TemplateIndustrySchema = z.enum([
  "local",
  "ecom",
  "education",
  "realestate",
  "corporate",
  "media",
  "automation",
]);

export const TemplateSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  serviceSlug: z.string().min(1),
  industry: TemplateIndustrySchema,
  industryName: z.string().min(1),
  badge: z.string().min(1),
  desc: z.string().min(1),
  image: z.string().min(1),
  demoUrl: z.string().optional().default(""),
  demoVideoUrl: z.string().optional().default(""),
  deliveryTime: z.string().default("2 - 3 ngày"),
  featured: z.boolean().default(false),
  tags: z.array(z.string().min(1)).default([]),
  highlights: z.array(z.string().min(1)).default([]),
});

export const TestimonialSchema = z.object({
  slug: z.string().min(1),
  author: z.string().min(1),
  role: z.string().min(1),
  company: z.string().min(1),
  serviceTag: z.string().min(1),
  metric: z.string().min(1),
  quote: z.string().min(1),
  projectImage: z.string().optional().default(""),
  projectName: z.string().optional().default(""),
  projectSummary: z.string().optional().default(""),
  featured: z.boolean().default(true),
});

export const CategorySchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional().default(""),
});

export const PostSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  category: z.string().min(1),
  publishedAt: z.string().min(1),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  coverImage: z.string().min(1),
  ogImage: z.string().optional().default(""),
  focusKeyword: z.string().min(1),
  seoTitle: z.string().min(1),
  seoDescription: z.string().min(1),
  readingTimeMinutes: z.number().int().positive(),
  toc: z.array(TocItemSchema).default([]),
  html: z.string().min(1),
});

export const AboutPageSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  storyHeading: z.string().min(1),
  storyParagraphs: z.array(z.string().min(1)).default([]),
  pillars: z
    .array(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
      })
    )
    .default([]),
  seoTitle: z.string().min(1),
  seoDescription: z.string().min(1),
});

export const FaqPageSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  seoTitle: z.string().min(1),
  seoDescription: z.string().min(1),
  items: z
    .array(
      z.object({
        category: z.string().min(1),
        question: z.string().min(1),
        answer: z.string().min(1),
      })
    )
    .default([]),
});

export const PricingTierSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(1),
  price: z.string().min(1),
  unit: z.string().optional().default(""),
  subtitle: z.string().min(1),
  description: z.string().min(1),
  features: z.array(z.string().min(1)).default([]),
  ctaLabel: z.string().min(1),
  zaloMessage: z.string().min(1),
  highlighted: z.boolean().default(false),
  darkCard: z.boolean().default(false),
  badge: z.string().optional().default(""),
});

export const PricingComparisonRowSchema = z.object({
  feature: z.string().min(1),
  basic: z.string().min(1),
  professional: z.string().min(1),
  enterprise: z.string().min(1),
  custom: z.string().min(1),
});

export const PricingPageSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().min(1),
  seoTitle: z.string().min(1),
  seoDescription: z.string().min(1),
  assuranceItems: z.array(z.string().min(1)).default([]),
  tiers: z.array(PricingTierSchema).default([]),
  comparisonRows: z.array(PricingComparisonRowSchema).default([]),
});

export const LegalPageSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  updatedAt: z.string().min(1),
  seoTitle: z.string().min(1),
  seoDescription: z.string().min(1),
  html: z.string().min(1),
});
