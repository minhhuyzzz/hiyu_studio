import type { z } from "zod";
import {
  AboutPageSchema,
  CategorySchema,
  FaqPageSchema,
  LegalPageSchema,
  PostSchema,
  PricingComparisonRowSchema,
  PricingPageSchema,
  PricingTierSchema,
  RedirectRuleSchema,
  RedirectsFileSchema,
  ServiceFaqSchema,
  ServiceSchema,
  ServiceWorkflowStepSchema,
  SiteSettingsSchema,
  SiteStatSchema,
  TemplateIndustrySchema,
  TemplateSchema,
  TestimonialSchema,
  TocItemSchema,
} from "../scripts/content-schemas-core.mjs";

export {
  AboutPageSchema,
  CategorySchema,
  FaqPageSchema,
  LegalPageSchema,
  PostSchema,
  PricingComparisonRowSchema,
  PricingPageSchema,
  PricingTierSchema,
  RedirectRuleSchema,
  RedirectsFileSchema,
  ServiceFaqSchema,
  ServiceSchema,
  ServiceWorkflowStepSchema,
  SiteSettingsSchema,
  SiteStatSchema,
  TemplateIndustrySchema,
  TemplateSchema,
  TestimonialSchema,
  TocItemSchema,
};

export type TocItem = z.infer<typeof TocItemSchema>;
export type SiteSettings = z.infer<typeof SiteSettingsSchema>;
export type RedirectRule = z.infer<typeof RedirectRuleSchema>;
export type ServiceItem = z.infer<typeof ServiceSchema>;
export type TemplateIndustry = z.infer<typeof TemplateIndustrySchema>;
export type TemplateItem = z.infer<typeof TemplateSchema>;
export type TestimonialItem = z.infer<typeof TestimonialSchema>;
export type CategoryItem = z.infer<typeof CategorySchema>;
export type PostItem = z.infer<typeof PostSchema>;
export type AboutPage = z.infer<typeof AboutPageSchema>;
export type FaqPage = z.infer<typeof FaqPageSchema>;
export type PricingTier = z.infer<typeof PricingTierSchema>;
export type PricingComparisonRow = z.infer<typeof PricingComparisonRowSchema>;
export type PricingPage = z.infer<typeof PricingPageSchema>;
export type LegalPage = z.infer<typeof LegalPageSchema>;

export interface CompiledContentBundle {
  siteSettings: SiteSettings;
  redirects: RedirectRule[];
  services: ServiceItem[];
  templates: TemplateItem[];
  testimonials: TestimonialItem[];
  categories: CategoryItem[];
  posts: PostItem[];
  aboutPage: AboutPage;
  faqPage: FaqPage;
  pricingPage: PricingPage;
  legalPages: {
    privacy: LegalPage;
    paymentTerms: LegalPage;
  };
}
