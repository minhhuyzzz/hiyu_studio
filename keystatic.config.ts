import { config } from "@keystatic/core";
import {
  aboutPageSingleton,
  categoriesCollection,
  faqPageSingleton,
  paymentTermsPageSingleton,
  postsCollection,
  pricingPageSingleton,
  privacyPageSingleton,
  redirectsSingleton,
  servicesCollection,
  siteSettingsSingleton,
  templatesCollection,
  testimonialsCollection,
} from "./lib/keystatic-schema";

const isProdGithubMode =
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_KEYSTATIC_MODE !== "local";

export default config({
  ui: {
    brand: {
      name: "Hiyu Studio CMS",
    },
    navigation: {
      "Cấu hình & Điều hướng": ["siteSettings", "redirects"],
      "Nội dung Kinh doanh": ["services", "templates", "testimonials"],
      "Blog & SEO": ["posts", "categories"],
      "Trang Thông tin": [
        "aboutPage",
        "pricingPage",
        "faqPage",
        "privacyPage",
        "paymentTermsPage",
      ],
    },
  },
  storage: isProdGithubMode
    ? {
        kind: "github",
        repo: {
          owner:
            process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_OWNER || "minhhuyzzz",
          name:
            process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO || "hiyu_studio",
        },
      }
    : {
        kind: "local",
      },
  singletons: {
    siteSettings: siteSettingsSingleton,
    redirects: redirectsSingleton,
    aboutPage: aboutPageSingleton,
    pricingPage: pricingPageSingleton,
    faqPage: faqPageSingleton,
    privacyPage: privacyPageSingleton,
    paymentTermsPage: paymentTermsPageSingleton,
  },
  collections: {
    services: servicesCollection,
    templates: templatesCollection,
    testimonials: testimonialsCollection,
    categories: categoriesCollection,
    posts: postsCollection,
  },
});
