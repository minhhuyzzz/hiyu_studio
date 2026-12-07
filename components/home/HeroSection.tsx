"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, ShieldCheck, Sparkles, Zap } from "lucide-react";
import type { SiteSettings } from "@/lib/content-schema";
import HeroWavesCanvas from "./HeroWavesCanvas";

const ROTATING_WORDS = ["Đột Phá", "Tiện Lợi", "Chuẩn SEO"];

const HERO_COLUMNS = [
  {
    id: 1,
    number: "01",
    shortLabel: "Tốc Độ",
    label: "TỐI ƯU TỐC ĐỘ",
    image: "/images/studio/service-miniapp-booking.jpg",
    alt: "Mini App Đặt Lịch & Tích Điểm Thành Viên",
    icon: "zap" as const,
  },
  {
    id: 2,
    number: "02",
    shortLabel: "Đối Soát",
    label: "ĐỐI SOÁT LÃI RÒNG",
    image: "/images/studio/service-dashboard-profit.jpg",
    alt: "Dashboard Đối Soát Lãi Ròng Cho Chủ Shop & Sàn TMĐT",
    icon: "check" as const,
  },
  {
    id: 3,
    number: "03",
    shortLabel: "Website",
    label: "THIẾT KẾ ĐỘC BẢN",
    image: "/images/studio/service-website-showcase.jpg",
    alt: "Thiết Kế Website Độc Bản Tốc Độ Cao",
    icon: "sparkles" as const,
  },
  {
    id: 4,
    number: "04",
    shortLabel: "Sàn TMĐT",
    label: "BÁN HÀNG TMĐT",
    image: "/images/studio/mockup-fashion-ecom.jpg",
    alt: "Setup Gian Hàng & Website Bán Hàng Chuẩn SEO",
    icon: "shield" as const,
  },
  {
    id: 5,
    number: "05",
    shortLabel: "Catalog",
    label: "DANH MỤC SỐ",
    image: "/images/studio/mockup-decor.jpg",
    alt: "Album Ảnh Online & Danh Mục Sản Phẩm Số",
    icon: "sparkles" as const,
  },
];

function renderColumnIcon(icon: (typeof HERO_COLUMNS)[number]["icon"]) {
  switch (icon) {
    case "zap":
      return <Zap className="w-4 h-4 text-emerald-400" />;
    case "check":
      return <Check className="w-4 h-4 text-emerald-400" />;
    case "shield":
      return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
    default:
      return <Sparkles className="w-4 h-4 text-emerald-400" />;
  }
}

export default function HeroSection({ settings }: { settings: SiteSettings }) {
  const [activeCol, setActiveCol] = useState<number>(3);
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [wordVisible, setWordVisible] = useState<boolean>(true);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setWordVisible(false);
      timeoutId = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
        setWordVisible(true);
      }, 250);
    }, 2600);

    return () => {
      clearInterval(interval);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  const currentCol =
    HERO_COLUMNS.find((col) => col.id === activeCol) ?? HERO_COLUMNS[2];

  return (
    <section className="relative bg-white text-slate-900 pt-24 sm:pt-32 lg:pt-36 pb-16 lg:pb-24 min-h-[580px] lg:min-h-[680px] flex items-center overflow-hidden border-b border-slate-200/80">
      <HeroWavesCanvas />

      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-emerald-50/90 border border-emerald-200/80 text-emerald-800 text-xs font-extrabold px-3.5 py-1.5 rounded-full mb-5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>Thiết Kế Website &amp; Tự Động Hóa Kinh Doanh</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-black tracking-tight text-slate-950 leading-[1.18] mb-4 text-balance">
              Dịch Vụ Thiết Kế Website{" "}
              <span className="inline-block whitespace-nowrap">
                <span
                  className={`inline-block font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent transition-all duration-300 transform py-1 ${
                    wordVisible
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95"
                  }`}
                >
                  {ROTATING_WORDS[wordIndex]}
                </span>
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7 max-w-lg">
              Thiết kế website tốc độ dưới 0.8s, Mini App đặt lịch, Dashboard đối soát lãi ròng và hệ thống tự động hóa bán hàng qua Zalo, Telegram &amp; Google Sheets.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-6 sm:px-7 py-3.5 rounded-full shadow-lg shadow-emerald-600/25 transition no-underline"
              >
                <span>Tư Vấn Ngay</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#thProjectMatrixSection"
                className="inline-flex items-center justify-center text-xs sm:text-sm font-bold text-slate-800 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border border-slate-300/80 px-6 py-3.5 rounded-full transition no-underline"
              >
                Khám Phá Giao Diện
              </a>
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-6">
            {/* Mobile Clean Showcase Switcher */}
            <div className="sm:hidden space-y-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-lg">
                <img
                  src={currentCol.image}
                  alt={currentCol.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-slate-950/80 backdrop-blur-md px-3.5 py-2 text-white flex items-center justify-between gap-2">
                  <span className="text-xs font-bold truncate">
                    {currentCol.alt}
                  </span>
                  <span className="text-[11px] font-black text-emerald-400 tabular-nums shrink-0">
                    {currentCol.number}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {HERO_COLUMNS.map((col) => {
                  const isActive = activeCol === col.id;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setActiveCol(col.id)}
                      aria-pressed={isActive}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                        isActive
                          ? "bg-slate-950 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                      }`}
                    >
                      {col.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop 5-Column Interactive Hover-Expanding Accordion */}
            <div className="hidden sm:flex justify-center lg:justify-end">
              <div className="th-hero-accordion">
                {HERO_COLUMNS.map((col) => {
                  const isActive = activeCol === col.id;
                  return (
                    <div
                      key={col.id}
                      onMouseEnter={() => setActiveCol(col.id)}
                      onClick={() => setActiveCol(col.id)}
                      className={`th-hero-column ${isActive ? "is-active" : ""}`}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveCol(col.id);
                        }
                      }}
                      aria-label={col.label}
                      aria-pressed={isActive}
                    >
                      {/* Collapsed State */}
                      <div className="th-column-collapsed">
                        {renderColumnIcon(col.icon)}
                        <span className="th-vertical-text text-slate-200">
                          {col.label}
                        </span>
                        <span className="text-slate-600 text-xs font-black tabular-nums">
                          {col.number}
                        </span>
                      </div>

                      {/* Expanded State */}
                      <div className="th-column-expanded w-full h-full relative overflow-hidden bg-slate-100">
                        <img
                          src={col.image}
                          alt={col.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
