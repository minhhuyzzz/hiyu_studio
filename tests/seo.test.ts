import { describe, expect, it } from "vitest";
import sitemap from "../app/sitemap";
import robots from "../app/robots";
import { GET as getLlmsTxt } from "../app/llms.txt/route";
import {
  getFaqPage,
  getPricingPage,
  getPublishedPosts,
  getRedirects,
  getServices,
  getSiteSettings,
} from "../lib/content";
import {
  buildArticleJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildServiceJsonLd,
} from "../lib/seo";

describe("SEO, GEO & Redirects", () => {
  it("generates complete sitemap without admin/keystatic routes", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);

    expect(urls.some((u) => u.endsWith("/gioi-thieu"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/bang-gia"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/kho-mau"))).toBe(true);
    expect(urls.some((u) => u.includes("/dich-vu/mini-app-dat-lich-tich-diem"))).toBe(true);
    expect(urls.some((u) => u.includes("/tin-tuc/bi-quyet-toi-uu-google-pagespeed-100"))).toBe(true);
    expect(urls.some((u) => u.includes("/admin") || u.includes("/keystatic"))).toBe(false);
  });

  it("blocks /admin, /keystatic, /api/ in robots.txt", () => {
    const r = robots();
    const firstRule = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect(firstRule.disallow).toEqual(["/admin", "/keystatic", "/api/"]);
    expect(r.sitemap).toContain("/sitemap.xml");
  });

  it("serves valid llms.txt listing all 7 services and published posts", async () => {
    const res = getLlmsTxt();
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toContain("Hiyu Studio");
    expect(text).toContain("7 Nhóm Dịch Vụ Cốt Lõi");
    expect(text).toContain("Dashboard Đối Soát Lãi Ròng");
    expect(text).toContain("bi-quyet-toi-uu-google-pagespeed-100");
  });

  it("builds valid JSON-LD schemas and loads 301 redirect rules", () => {
    const settings = getSiteSettings();
    const services = getServices();
    const posts = getPublishedPosts();
    const faq = getFaqPage();
    const pricing = getPricingPage();
    const redirects = getRedirects();

    expect(pricing.tiers.length).toBe(4);
    expect(pricing.comparisonRows.length).toBeGreaterThanOrEqual(5);
    expect(buildOrganizationJsonLd(settings)["@type"]).toBe("ProfessionalService");
    expect(buildServiceJsonLd(services[0], settings)["@type"]).toBe("Service");
    expect(buildArticleJsonLd(posts[0], settings)["@type"]).toBe("Article");
    expect(buildFaqJsonLd(faq).mainEntity.length).toBeGreaterThanOrEqual(8);
    expect(redirects.length).toBeGreaterThanOrEqual(5);
  });
});
