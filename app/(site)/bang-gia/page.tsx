import { Suspense } from "react";
import type { Metadata } from "next";
import { Check, ShieldCheck, Sparkles } from "lucide-react";
import { getPricingPage, getServices, getSiteSettings } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import PricingSection from "@/components/home/PricingSection";
import LeadForm from "@/components/forms/LeadForm";

const settings = getSiteSettings();
const pricing = getPricingPage();

export const metadata: Metadata = buildMetadata({
  title: pricing.seoTitle,
  description: pricing.seoDescription,
  path: "/bang-gia",
  settings,
});

export default function PricingPage() {
  const services = getServices();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Bảng Giá", path: "/bang-gia" },
        ])}
      />

      {/* 1. PRICING HERO */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80 pt-28 sm:pt-32 pb-16 lg:pb-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Minh Bạch &amp; Trọn Gói 100%</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            {pricing.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6">
            {pricing.subtitle}
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 bg-white border border-slate-200/90 rounded-full px-6 py-2.5 shadow-sm text-xs font-bold text-slate-700">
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
      </section>

      {/* 2. 4-TIER PRICING GRID */}
      <PricingSection pricing={pricing} settings={settings} hideHeader />

      {/* 3. DETAILED FEATURE COMPARISON MATRIX TABLE */}
      <section className="bg-slate-50 pb-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 rounded-3xl overflow-hidden shadow-lg bg-white">
            <div className="bg-slate-950 p-6 text-white text-center sm:text-left">
              <h2 className="text-lg font-black text-white m-0">
                Bảng So Sánh Chi Tiết Tính Năng
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-extrabold uppercase text-xs">
                    <th className="py-4 px-6">Hạng Mục Tính Năng</th>
                    <th className="py-4 px-6 text-center">Basic (2.8M)</th>
                    <th className="py-4 px-6 text-center bg-emerald-50 text-emerald-800">
                      Professional (4.5M)
                    </th>
                    <th className="py-4 px-6 text-center">Enterprise (6.5M)</th>
                    <th className="py-4 px-6 text-center">Custom</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {pricing.comparisonRows.map((row) => (
                    <tr key={row.feature} className="hover:bg-slate-50/60 transition">
                      <td className="py-3.5 px-6 font-bold text-slate-900">
                        {row.feature}
                      </td>
                      <td className="py-3.5 px-6 text-center">{row.basic}</td>
                      <td className="py-3.5 px-6 text-center font-bold text-emerald-700 bg-emerald-50/50">
                        {row.professional}
                      </td>
                      <td className="py-3.5 px-6 text-center">{row.enterprise}</td>
                      <td className="py-3.5 px-6 text-center">{row.custom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DIRECT CONSULTATION FORM */}
      <section className="bg-white py-20 border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mb-2">
                Bạn Cần Tư Vấn Gói Giải Pháp Nào?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 m-0">
                Để lại thông tin, Kỹ sư phụ trách tại {settings.brandName} sẽ kết nối qua Zalo trong 15 phút.
              </p>
            </div>

            <Suspense
              fallback={
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                  Đang tải biểu mẫu tư vấn...
                </div>
              }
            >
              <LeadForm
                services={services}
                settings={settings}
                sourcePage="/bang-gia"
              />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
