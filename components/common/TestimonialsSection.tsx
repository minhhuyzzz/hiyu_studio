"use client";

import { useState } from "react";
import { ArrowRight, Award } from "lucide-react";
import type { SiteSettings, TestimonialItem } from "@/lib/content-schema";

export default function TestimonialsSection({
  testimonials,
  settings,
}: {
  testimonials: TestimonialItem[];
  settings: SiteSettings;
}) {
  const [current, setCurrent] = useState(0);
  const total = testimonials.length;

  if (total === 0) return null;

  const active = testimonials[current];
  const progressPct = ((current + 1) / total) * 100;
  const formattedCounter = `0${current + 1}/0${total}`;

  return (
    <section
      className="bg-white py-20 lg:py-28 border-b border-slate-200/80 overflow-hidden"
      id="thTestimonials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight">
            Khách Hàng Nói Về Chúng Tôi
          </h2>
          <div className="w-16 h-1 bg-emerald-600 mx-auto mt-3 rounded-full" />
        </div>

        {/* Main Interactive Slider Container */}
        <div
          id="thTestimonialSlider"
          className="relative bg-slate-50/70 rounded-3xl p-6 sm:p-10 lg:p-14 border border-slate-200 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Visual Preview (7 Cols) */}
            <div className="lg:col-span-7 relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 bg-slate-100">
                <img
                  src={active.projectImage || "/images/studio/service-website-showcase.jpg"}
                  alt={active.projectName || active.company}
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition duration-700"
                />

                {/* Floating Web UI Preview Overlay */}
                <div className="absolute inset-x-6 bottom-6 sm:inset-x-10 sm:bottom-8 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-slate-200/90 text-center">
                  <span className="text-xs font-black text-emerald-800 tracking-widest uppercase block mb-1">
                    {active.projectName || active.company}
                  </span>
                  <p className="text-[11px] text-slate-600 m-0">
                    {active.projectSummary || active.serviceTag}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Quote & Client Info (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shadow-sm">
                <Award className="w-7 h-7 text-emerald-600" />
              </div>

              <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium m-0">
                “{active.quote}”
              </blockquote>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200/70 gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 border-2 border-emerald-600 flex items-center justify-center flex-shrink-0 font-black text-sm text-emerald-800">
                    {active.author
                      .split(" ")
                      .slice(-1)[0]
                      ?.slice(0, 2)
                      .toUpperCase() || "HS"}
                  </div>
                  <div className="min-w-0">
                    <strong className="block text-sm font-black text-slate-900 truncate">
                      {active.author}
                    </strong>
                    <span className="text-xs text-slate-500 font-semibold block truncate">
                      {active.role} — {active.company}
                    </span>
                    {active.metric ? (
                      <span className="inline-block mt-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        {active.metric}
                      </span>
                    ) : null}
                  </div>
                </div>

                <a
                  href={`${settings.zaloUrl}?text=${encodeURIComponent(
                    `Tôi muốn tư vấn giải pháp giống dự án ${active.company}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 font-bold text-xs shadow-md transition no-underline shrink-0"
                >
                  <span>Kết Nối</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Slider Navigation Bar */}
          <div className="mt-10 pt-6 border-t border-slate-200/80 flex items-center justify-between">
            <div className="text-sm font-black text-slate-500 tracking-wider tabular-nums">
              {formattedCounter}
            </div>

            <div className="flex-1 mx-8 h-1 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Đánh giá trước"
                onClick={() => setCurrent((prev) => (prev - 1 + total) % total)}
                className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center font-black transition cursor-pointer shadow-sm"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Đánh giá tiếp theo"
                onClick={() => setCurrent((prev) => (prev + 1) % total)}
                className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center font-black transition cursor-pointer shadow-sm"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
