import { describe, expect, it } from "vitest";
import sitemap from "../app/sitemap";
import robots from "../app/robots";
import { GET as getLlmsTxt } from "../app/llms.txt/route";
import {
  getFaqPage,
  getPricingPage,
  getRedirects,
  getServices,
  getSiteSettings,
} from "../lib/content";
import {
  buildArticleJsonLd,
  buildFaqJsonLd,
  buildMetadata,
  buildOrganizationJsonLd,
  buildServiceJsonLd,
} from "../lib/seo";
import type { PostItem } from "../lib/content-schema";

const MOCK_POST: PostItem = {
  slug: "huong-dan-toi-uu-toc-do-website",
  title: "Hướng Dẫn Tối Ưu Tốc Độ Website Dưới 0.8s",
  excerpt: "Các kỹ thuật tối ưu tài nguyên và hình ảnh chuẩn Google Core Web Vitals.",
  category: "ky-thuat",
  publishedAt: "2026-12-07",
  draft: false,
  featured: true,
  coverImage: "/images/studio/service-website-showcase.jpg",
  ogImage: "/images/studio/service-website-showcase.jpg",
  focusKeyword: "toi uu toc do website",
  seoTitle: "Hướng Dẫn Tối Ưu Tốc Độ Website Dưới 0.8s",
  seoDescription: "Các kỹ thuật tối ưu tốc độ website cho doanh nghiệp.",
  readingTimeMinutes: 4,
  toc: [],
  html: "<p>Nội dung mẫu</p>",
};

describe("SEO, GEO & Redirects", () => {
  it("generates complete sitemap without admin/keystatic routes", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls.some((u) => u.endsWith("/gioi-thieu"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/bang-gia"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/kho-mau"))).toBe(true);
    expect(urls.some((u) => u.includes("/dich-vu/mini-app-dat-lich-tich-diem"))).toBe(true);
    expect(urls.some((u) => u.includes("/admin") || u.includes("/keystatic"))).toBe(false);
  });

  it("blocks /admin, /keystatic, /api/ in robots.txt", () => {
    const r = robots();
    const firstRule = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect(firstRule.disallow).toEqual(["/admin", "/keystatic", "/api/"]);
    expect(r.sitemap).toContain("/sitemap.xml");
  });

  it("serves valid llms.txt listing all 7 services cleanly", async () => {
    const res = getLlmsTxt();
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toContain("Hiyu Studio");
    expect(text).toContain("7 Nhóm Dịch Vụ Cốt Lõi");
    expect(text).toContain("Dashboard Đối Soát Lãi Ròng");
    expect(text).not.toContain("bi-quyet-toi-uu-google-pagespeed-100");
  });

  it("strips duplicate brand suffix in buildMetadata and sets absolute home title", () => {
    const settings = getSiteSettings();
    const homeMeta = buildMetadata({
      title: `${settings.brandName} — ${settings.tagline}`,
      description: settings.description,
      path: "/",
      settings,
    });
    expect(homeMeta.title).toEqual({
      absolute: `${settings.brandName} — ${settings.tagline}`,
    });

    const pricingMeta = buildMetadata({
      title: "Bảng Giá Thiết Kế Website | Hiyu Studio",
      description: "Mô tả bảng giá",
      path: "/bang-gia",
      settings,
    });
    expect(pricingMeta.title).toBe("Bảng Giá Thiết Kế Website");
  });

  it("builds valid JSON-LD schemas and loads 301 redirect rules", () => {
    const settings = getSiteSettings();
    const services = getServices();
    const faq = getFaqPage();
    const pricing = getPricingPage();
    const redirects = getRedirects();

    expect(pricing.tiers.length).toBe(4);
    expect(pricing.comparisonRows.length).toBeGreaterThanOrEqual(5);
    expect(buildOrganizationJsonLd(settings)["@type"]).toBe("ProfessionalService");
    expect(buildServiceJsonLd(services[0], settings)["@type"]).toBe("Service");
    expect(buildArticleJsonLd(MOCK_POST, settings)["@type"]).toBe("Article");
    expect(buildFaqJsonLd(faq).mainEntity.length).toBeGreaterThanOrEqual(8);
    expect(redirects.length).toBeGreaterThanOrEqual(5);
  });
});
