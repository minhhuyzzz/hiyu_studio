import { describe, expect, it } from "vitest";
import { getTemplates } from "../lib/content";
import {
  countTemplatesByIndustry,
  filterTemplates,
} from "../lib/templates-filter";

describe("templates-filter", () => {
  const allTemplates = getTemplates();

  it("includes at least 24 website templates across 6 industries plus automation demos", () => {
    expect(allTemplates.length).toBeGreaterThanOrEqual(30);
    const counts = countTemplatesByIndustry(allTemplates);
    expect(counts.local).toBe(4);
    expect(counts.ecom).toBe(4);
    expect(counts.education).toBe(4);
    expect(counts.realestate).toBe(4);
    expect(counts.corporate).toBe(4);
    expect(counts.media).toBe(4);
    expect(counts.automation).toBeGreaterThanOrEqual(6);
  });

  it("filters by serviceSlug, industry, and keyword query cleanly", () => {
    const barber = filterTemplates(allTemplates, {
      industry: "local",
      query: "barber",
    });
    expect(barber.length).toBe(1);
    expect(barber[0].slug).toBe("barbershop-grooming-luxury");

    const telegramDemos = filterTemplates(allTemplates, {
      serviceSlug: "giai-phap-google-sheets-bot-telegram",
    });
    expect(telegramDemos.length).toBeGreaterThanOrEqual(1);
  });

  it("returns empty array when combined filters match nothing", () => {
    const empty = filterTemplates(allTemplates, {
      serviceSlug: "dashboard-doi-soat-lai-rong",
      industry: "realestate",
    });
    expect(empty).toEqual([]);
  });
});
