import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import type { PricingPage, SiteSettings } from "@/lib/content-schema";

export default function PricingSection({
  pricing,
  settings,
  hideHeader = false,
}: {
  pricing: PricingPage;
  settings: SiteSettings;
  hideHeader?: boolean;
}) {
  return (
    <section
      className="bg-slate-50 py-20 lg:py-28 border-b border-slate-200/80"
      id="thPricing"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!hideHeader ? (
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-3 tracking-tight">
              Bảng Giá Dịch Vụ &amp; Trọn Gói
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-6">
              Chọn gói giải pháp phù hợp nhất với mục tiêu phát triển kinh doanh của bạn.
            </p>

            {/* Value Assurance Pill */}
            <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-white border border-slate-200/90 rounded-full px-5 py-2 shadow-sm text-xs font-bold text-slate-700">
              {pricing.assuranceItems.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  {idx === 0 ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : idx === 1 ? (
                    <ShieldCheck className="w-4 h-4 text-cyan-600" />
                  ) : null}
                  <span
                    className={
                      idx === 0
                        ? "text-emerald-600"
                        : idx === 1
                        ? "text-cyan-600"
                        : "text-amber-600"
                    }
                  >
                    {item}
                  </span>
                  {idx < pricing.assuranceItems.length - 1 ? (
                    <span className="text-slate-300 ml-2 hidden sm:inline">|</span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {/* 4-Card Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-12">
          {pricing.tiers.map((tier) => {
            const zaloHref = `${settings.zaloUrl}?text=${encodeURIComponent(
              tier.zaloMessage
            )}`;

            if (tier.darkCard) {
              return (
                <div
                  key={tier.code}
                  className="bg-slate-900 text-white border border-slate-700 rounded-3xl p-6 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col"
                >
                  <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest block mb-1">
                    {tier.code}
                  </span>
                  <h3 className="text-xl font-black text-white mb-3">
                    {tier.name}
                  </h3>

                  <div className="mb-4">
                    <div className="text-2xl sm:text-3xl font-black text-white">
                      {tier.price}
                      {tier.unit ? (
                        <span className="text-xs font-bold text-slate-400 ml-1">
                          {tier.unit}
                        </span>
                      ) : null}
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {tier.subtitle}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                    {tier.description}
                  </p>

                  <ul className="space-y-3 text-xs text-slate-300 mb-8 flex-grow list-none p-0 m-0">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={zaloHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 py-3.5 rounded-2xl transition no-underline mt-auto shadow-md"
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            }

            if (tier.highlighted) {
              return (
                <div
                  key={tier.code}
                  className="bg-white border-2 border-emerald-500 rounded-3xl p-6 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col relative lg:-translate-y-2"
                >
                  <div className="flex items-center justify-between mb-1 gap-2">
                    <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest">
                      {tier.code}
                    </span>
                    {tier.badge ? (
                      <span className="bg-emerald-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase whitespace-nowrap">
                        {tier.badge}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-3">
                    {tier.name}
                  </h3>

                  <div className="mb-4">
                    <div className="text-2xl sm:text-3xl font-black text-emerald-600">
                      {tier.price}{" "}
                      {tier.unit ? (
                        <span className="text-xs font-bold text-slate-400">
                          {tier.unit}
                        </span>
                      ) : null}
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {tier.subtitle}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                    {tier.description}
                  </p>

                  <ul className="space-y-3 text-xs text-slate-700 mb-8 flex-grow list-none p-0 m-0">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={zaloHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 py-3.5 rounded-2xl shadow-md transition no-underline mt-auto"
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            }

            return (
              <div
                key={tier.code}
                className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest block mb-1">
                  {tier.code}
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-3">
                  {tier.name}
                </h3>

                <div className="mb-4">
                  <div className="text-2xl sm:text-3xl font-black text-slate-900">
                    {tier.price}{" "}
                    {tier.unit ? (
                      <span className="text-xs font-bold text-slate-400">
                        {tier.unit}
                      </span>
                    ) : null}
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {tier.subtitle}
                  </span>
                </div>

                <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                  {tier.description}
                </p>

                <ul className="space-y-3 text-xs text-slate-700 mb-8 flex-grow list-none p-0 m-0">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-slate-900 bg-slate-100 hover:bg-slate-200 py-3.5 rounded-2xl transition no-underline mt-auto"
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Consultation Action Bar */}
        <div className="text-center">
          <a
            href={`${settings.zaloUrl}?text=${encodeURIComponent(
              "Tôi muốn nhận tư vấn chi tiết về các gói dịch vụ thiết kế website của Hiyu Studio"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-8 py-4 rounded-full shadow-lg shadow-emerald-600/30 hover:shadow-xl transition no-underline"
          >
            <span>
              Nhận Tư Vấn Gói Giải Pháp Phù Hợp (Zalo: {settings.phone})
            </span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
