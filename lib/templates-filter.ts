import type { TemplateIndustry, TemplateItem } from "./content-schema";

export const INDUSTRY_TABS: Array<{
  id: "all" | TemplateIndustry;
  label: string;
}> = [
  { id: "all", label: "Tất cả" },
  { id: "local", label: "Địa Phương" },
  { id: "ecom", label: "Bán Hàng 1-Click" },
  { id: "education", label: "Giáo Dục" },
  { id: "realestate", label: "Bất Động Sản" },
  { id: "corporate", label: "Doanh Nghiệp" },
  { id: "media", label: "Tin Tức & Media" },
  { id: "automation", label: "Automation & Mini App" },
];

export function filterTemplates(
  templates: TemplateItem[],
  options: {
    serviceSlug?: string;
    industry?: string;
    query?: string;
  }
): TemplateItem[] {
  const serviceSlug = options.serviceSlug || "all";
  const industry = options.industry || "all";
  const normalizedQuery = (options.query || "").trim().toLowerCase();

  return templates.filter((item) => {
    if (serviceSlug !== "all" && item.serviceSlug !== serviceSlug) {
      return false;
    }
    if (industry !== "all" && item.industry !== industry) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        item.name,
        item.desc,
        item.industryName,
        item.badge,
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function countTemplatesByIndustry(
  templates: TemplateItem[],
  serviceSlug = "all"
): Record<string, number> {
  const scoped =
    serviceSlug === "all"
      ? templates
      : templates.filter((item) => item.serviceSlug === serviceSlug);

  const counts: Record<string, number> = { all: scoped.length };
  for (const tab of INDUSTRY_TABS) {
    if (tab.id !== "all") {
      counts[tab.id] = scoped.filter((item) => item.industry === tab.id).length;
    }
  }
  return counts;
}
