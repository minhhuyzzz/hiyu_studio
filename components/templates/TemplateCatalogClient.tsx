"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Phone, RotateCcw, Search } from "lucide-react";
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

  const activeTabLabel =
    INDUSTRY_TABS.find((t) => t.id === selectedIndustry)?.label ||
    "Tất Cả Mẫu Website";

  const resetFilters = () => {
    setSelectedService("all");
    setSelectedIndustry("all");
    setQuery("");
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT SIDEBAR FILTER (3 Cols) */}
        <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-24">
          {/* Search Box */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <label
              htmlFor="thCatalogSearchInput"
              className="text-xs font-black text-slate-900 uppercase tracking-wider block mb-2.5"
            >
              Tìm Kiếm Mẫu Web
            </label>
            <div className="relative">
              <input
                type="search"
                id="thCatalogSearchInput"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm ngành, tính năng..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 pr-10 text-xs sm:text-sm font-medium focus:border-emerald-500 focus:bg-white focus:outline-none transition"
              />
              <Search className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Service Select */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <label
              htmlFor="service-filter"
              className="text-xs font-black text-slate-900 uppercase tracking-wider block mb-2.5"
            >
              Lọc Theo Dịch Vụ
            </label>
            <select
              id="service-filter"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-slate-800 focus:border-emerald-500 focus:outline-none"
            >
              <option value="all">Tất cả 7 dịch vụ ({templates.length})</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          {/* Vertical Industry Menu */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-3.5 pb-2.5 border-b border-slate-100">
              Danh Mục Ngành Nghề
            </h2>

            <div className="space-y-1.5" role="tablist" aria-label="Danh mục ngành nghề">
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
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition cursor-pointer text-left ${
                      active
                        ? "bg-slate-950 text-white shadow-sm"
                        : "text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/60"
                    }`}
                  >
                    <span>
                      {tab.label}{" "}
                      <span
                        className={`text-[11px] ml-1 ${
                          active ? "text-slate-300" : "text-slate-400"
                        }`}
                      >
                        ({count})
                      </span>
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        active ? "bg-emerald-400" : "bg-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Agency Guarantee Box */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-emerald-400 mb-2">
              Cam Kết Vàng
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300 list-none p-0 m-0">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Bàn giao 100% mã nguồn</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Bảo hành kỹ thuật 1 năm</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Hướng dẫn quản trị 1-1</span>
              </li>
            </ul>

            <div className="pt-3 border-t border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-1">
                Cần tư vấn mẫu riêng?
              </span>
              <a
                href={`tel:${settings.zaloPhone}`}
                className="text-sm font-black text-emerald-400 hover:text-white transition flex items-center gap-1.5 no-underline"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{settings.phone}</span>
              </a>
            </div>
          </div>
        </aside>

        {/* RIGHT CATALOG GRID (9 Cols) */}
        <div className="lg:col-span-9 space-y-8">
          {/* Status Header */}
          <div className="bg-white border border-slate-200 rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <h2 className="text-base sm:text-lg font-black text-slate-900 m-0">
              {activeTabLabel} ({filtered.length})
            </h2>
            <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
              <span>Tải trang &lt; 0.8s • Bàn giao 2 - 5 ngày</span>
              {(selectedService !== "all" ||
                selectedIndustry !== "all" ||
                query.trim() !== "") && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-emerald-600 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Đặt lại</span>
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <h3 className="text-base font-black text-slate-900 mb-1">
                Không tìm thấy mẫu phù hợp
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                Vui lòng thử tìm với từ khóa khác hoặc liên hệ để được tư vấn thiết kế theo yêu cầu.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-emerald-600 hover:underline cursor-pointer"
              >
                Xem tất cả mẫu web →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((tpl, idx) => (
                <TemplateCard
                  key={tpl.slug}
                  template={tpl}
                  settings={settings}
                  onQuickView={setActiveTemplate}
                  eager={idx < 6}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <TemplateQuickViewModal
        template={activeTemplate}
        settings={settings}
        onClose={() => setActiveTemplate(null)}
      />
    </>
  );
}
