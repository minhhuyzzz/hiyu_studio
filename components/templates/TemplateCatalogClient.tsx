"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search } from "lucide-react";
import type {
  ServiceItem,
  SiteSettings,
  TemplateItem,
} from "@/lib/content-schema";
import {
  INDUSTRY_TABS,
  countTemplatesByIndustry,
  filterTemplates,
} from "@/lib/templates-filter";
import TemplateCard from "./TemplateCard";
import TemplateQuickViewModal from "./TemplateQuickViewModal";

export default function TemplateCatalogClient({
  templates,
  services,
  settings,
}: {
  templates: TemplateItem[];
  services: ServiceItem[];
  settings: SiteSettings;
}) {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "all";
  const initialCategory = searchParams.get("category") || "all";

  const [selectedService, setSelectedService] = useState(initialService);
  const [selectedIndustry, setSelectedIndustry] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [activeTemplate, setActiveTemplate] = useState<TemplateItem | null>(
    null
  );

  const industryCounts = useMemo(
    () => countTemplatesByIndustry(templates, selectedService),
    [templates, selectedService]
  );

  const filtered = useMemo(
    () =>
      filterTemplates(templates, {
        serviceSlug: selectedService,
        industry: selectedIndustry,
        query,
      }),
    [templates, selectedService, selectedIndustry, query]
  );

  const resetFilters = () => {
    setSelectedService("all");
    setSelectedIndustry("all");
    setQuery("");
  };

  return (
    <>
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Service filter select */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label
              htmlFor="service-filter"
              className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]"
            >
              Nhóm giải pháp:
            </label>
            <select
              id="service-filter"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[#FAF9F6] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] focus:border-[#0F4C3A] focus:outline-none"
            >
              <option value="all">Tất cả 7 nhóm giải pháp ({templates.length})</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          {/* Search box */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm ngành, tính năng (Zalo, Sheets, Spa...)"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[#FAF9F6] py-2 pl-10 pr-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Industry pill tabs */}
        <div
          role="tablist"
          aria-label="Lọc kho mẫu theo ngành nghề"
          className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-5"
        >
          {INDUSTRY_TABS.map((tab) => {
            const count = industryCounts[tab.id] ?? 0;
            const active = selectedIndustry === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIndustry(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#0F4C3A] text-white shadow-xs"
                    : "border border-[var(--border-subtle)] bg-[#FAF9F6] text-[var(--ink-secondary)] hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono-tech rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-white text-[var(--ink-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-sm text-[var(--ink-secondary)]">
        <p>
          Đang hiển thị{" "}
          <strong className="font-semibold text-[var(--ink-primary)]">
            {filtered.length}
          </strong>{" "}
          mẫu phù hợp
        </p>
        {(selectedService !== "all" || selectedIndustry !== "all" || query) ? (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Đặt lại bộ lọc</span>
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-[var(--border-strong)] bg-white p-12 text-center">
          <p className="font-display text-xl font-bold text-[var(--ink-primary)]">
            Không tìm thấy mẫu khớp với bộ lọc hiện tại
          </p>
          <p className="mt-2 text-sm text-[var(--ink-secondary)]">
            Thử chọn lại &ldquo;Tất cả&rdquo; hoặc nhắn trực tiếp Zalo để Hiyu Studio may đo riêng theo ngành của bạn.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B3A2C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Xem toàn bộ {templates.length} mẫu</span>
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <TemplateCard
              key={item.slug}
              template={item}
              settings={settings}
              onInspect={setActiveTemplate}
            />
          ))}
        </div>
      )}

      <TemplateQuickViewModal
        template={activeTemplate}
        settings={settings}
        onClose={() => setActiveTemplate(null)}
      />
    </>
  );
}
