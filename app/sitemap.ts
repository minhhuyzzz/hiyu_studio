import type { MetadataRoute } from "next";
import { getPublishedPosts, getServices } from "@/lib/content";
import { getBaseSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseSiteUrl();
  const services = getServices();
  const posts = getPublishedPosts();

  const staticRoutes = [
    "",
    "/gioi-thieu",
    "/dich-vu",
    "/bang-gia",
    "/kho-mau",
    "/tin-tuc",
    "/faq",
    "/lien-he",
    "/chinh-sach-bao-mat",
    "/quy-dinh-thanh-toan-ban-giao",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    changeFrequency: route === "" || route === "/tin-tuc" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  for (const service of services) {
    entries.push({
      url: `${baseUrl}/dich-vu/${service.slug}`,
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  for (const post of posts) {
    entries.push({
      url: `${baseUrl}/tin-tuc/${post.slug}`,
      lastModified: post.publishedAt,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  return entries;
}
