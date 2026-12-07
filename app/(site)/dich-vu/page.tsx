import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import { getServices, getSiteSettings } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import ServiceCard from "@/components/services/ServiceCard";

const settings = getSiteSettings();

export const metadata = buildMetadata({
  title: "7 Dịch Vụ Thiết Kế Website & Tự Động Hóa Doanh Nghiệp",
  description:
    "Danh mục 7 dịch vụ tại Hiyu Studio: Thiết kế Website, Mini App Đặt lịch & Tích điểm, Dashboard đối soát lãi ròng, Setup sàn TMĐT, Album ảnh số, Auto Fanpage và Bot Telegram + Google Sheets.",
  path: "/dich-vu",
  settings,
});

export default function ServicesOverviewPage() {
  const services = getServices();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Dịch Vụ", path: "/dich-vu" },
        ])}
      />

      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200/80 pt-28 sm:pt-32 pb-16 lg:pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Hệ Sinh Thái Giải Pháp Số</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            Dịch Vụ Thiết Kế Website &amp; Tự Động Hóa Vận Hành
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6">
            Mỗi dịch vụ tại {settings.brandName} được xây dựng sát với nhu cầu thực tế của chủ cửa hàng và doanh nghiệp Việt: tốc độ tải nhanh dưới 0.8s, dễ quản trị, bàn giao toàn bộ mã nguồn và tối ưu chuyển đổi.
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
            <span className="text-amber-600">Tự động hóa Zalo &amp; Telegram</span>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          {/* Bottom Link to Kho Mẫu & Tư Vấn */}
          <div className="mt-14 bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 mb-2">
                Cần Xem Giao Diện Mẫu Theo Ngành Nghề Cụ Thể?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 m-0 max-w-2xl">
                Khám phá hơn 30 giao diện mẫu chia theo từng lĩnh vực hoặc nhắn trực tiếp để nhận tư vấn gói phù hợp nhất.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Link
                href="/kho-mau"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-6 py-3.5 rounded-full shadow-md transition no-underline"
              >
                <span>Khám Phá Kho Mẫu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/bang-gia"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-6 py-3.5 rounded-full transition no-underline"
              >
                <span>Xem Bảng Giá</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
