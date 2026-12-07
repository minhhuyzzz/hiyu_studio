import { Suspense } from "react";
import Link from "next/link";
import { Check, ShieldCheck, Sparkles } from "lucide-react";
import { getServices, getSiteSettings, getTemplates } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import TemplateCatalogClient from "@/components/templates/TemplateCatalogClient";

const settings = getSiteSettings();

export const metadata = buildMetadata({
  title: "Kho Mẫu Website & Demo Tự Động Hóa Đa Ngành",
  description:
    "Khám phá thư viện mẫu website chia theo 7 danh mục ngành & tự động hóa: Mini App đặt lịch, Dashboard lãi ròng, Catalog số và Bot Telegram + Google Sheets.",
  path: "/kho-mau",
  settings,
});

export default function ShowcasePage() {
  const templates = getTemplates();
  const services = getServices();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Kho Mẫu & Demo", path: "/kho-mau" },
        ])}
      />

      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200/80 pt-28 sm:pt-32 pb-14 lg:pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Thư Viện Mẫu Website &amp; Demo</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight text-balance">
            Kho {templates.length}+ Mẫu Website &amp; Giải Pháp Số
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6">
            Lọc nhanh theo 7 dịch vụ hoặc 7 danh mục ngành &amp; tự động hóa tại Việt Nam. Mọi mẫu đều tùy chỉnh theo thương hiệu riêng và bàn giao 100% mã nguồn trong 2 – 5 ngày.
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 bg-white border border-slate-200/90 rounded-full px-6 py-2.5 shadow-sm text-xs font-bold text-slate-700">
            <span className="inline-flex items-center gap-1.5 text-emerald-600">
              <Check className="w-4 h-4" />
              <span>100% Mã nguồn riêng</span>
            </span>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5 text-cyan-600">
              <ShieldCheck className="w-4 h-4" />
              <span>Chuẩn SEO Google</span>
            </span>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <span className="text-amber-600">Bán Hàng &amp; Đặt Lịch Zalo 24/7</span>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                Đang tải bộ lọc kho mẫu...
              </div>
            }
          >
            <TemplateCatalogClient
              templates={templates}
              services={services}
              settings={settings}
            />
          </Suspense>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-600">
                Thiết kế theo yêu cầu riêng
              </span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Chưa Thấy Mẫu Đúng Nghiệp Vụ Đặc Thù Của Bạn?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base m-0">
                Gửi cho {settings.brandName} mô tả quy trình bạn đang làm (file Google Sheets, luồng chốt đơn Zalo hoặc giao diện mong muốn) — chúng tôi lên đề xuất chi tiết miễn phí.
              </p>
            </div>
            <Link
              href="/lien-he"
              className="shrink-0 rounded-full bg-emerald-600 hover:bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-md transition no-underline"
            >
              Đặt Thiết Kế Riêng
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
