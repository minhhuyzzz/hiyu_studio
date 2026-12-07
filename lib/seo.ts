import type { Metadata } from "next";
import type {
  FaqPage,
  PostItem,
  ServiceItem,
  SiteSettings,
} from "./content-schema";

export function getBaseSiteUrl(): string {
  const fallbackUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://hiyustudio.vercel.app";
  return (process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl).replace(/\/$/, "");
}

export function buildMetadata(options: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  settings: SiteSettings;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const baseUrl = getBaseSiteUrl();
  const canonicalUrl = `${baseUrl}${options.path.startsWith("/") ? options.path : `/${options.path}`}`;
  const imageUrl = options.ogImage || options.settings.defaultOgImage;
  const brandEscaped = options.settings.brandName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const cleanTitle = options.title
    .replace(new RegExp(`\\s*[|\\-–—]\\s*${brandEscaped}\\s*$`, "i"), "")
    .trim();

  return {
    title:
      options.path === "/"
        ? { absolute: `${options.settings.brandName} — ${options.settings.tagline}` }
        : cleanTitle,
    description: options.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: options.type || "website",
      locale: "vi_VN",
      url: canonicalUrl,
      title: cleanTitle,
      description: options.description,
      siteName: options.settings.brandName,
      publishedTime: options.publishedTime,
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description: options.description,
      images: [imageUrl],
    },
  };
}

export function buildOrganizationJsonLd(settings: SiteSettings) {
  const baseUrl = getBaseSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.brandName,
    description: settings.description,
    url: baseUrl,
    logo: `${baseUrl}/images/hiyu-studio-logo.png`,
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: settings.address,
      addressCountry: "VN",
    },
    sameAs: [settings.zaloUrl, settings.telegramUrl].filter(Boolean),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  const baseUrl = getBaseSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildServiceJsonLd(service: ServiceItem, settings: SiteSettings) {
  const baseUrl = getBaseSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    url: `${baseUrl}/dich-vu/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: settings.brandName,
      url: baseUrl,
    },
    areaServed: "VN",
  };
}

export function buildArticleJsonLd(post: PostItem, settings: SiteSettings) {
  const baseUrl = getBaseSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    image: `${baseUrl}${post.ogImage || post.coverImage}`,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: settings.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: settings.brandName,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/tin-tuc/${post.slug}`,
    },
  };
}

export function buildFaqJsonLd(faq: FaqPage) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
