import Link from "next/link";
import { ArrowRight, Check, Phone, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { getAboutPage, getSiteSettings } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

const settings = getSiteSettings();
const about = getAboutPage();

export const metadata = buildMetadata({
  title: about.seoTitle,
  description: about.seoDescription,
  path: "/gioi-thieu",
  settings,
});

const MOODBOARD_GALLERY = [
  {
    image: "/images/studio/mockup-fashion-ecom.jpg",
    title: "Website Thời Trang & Bán Hàng 1-Click",
    tag: "Thương Mại Điện Tử",
  },
  {
    image: "/images/studio/mockup-clinic-care.jpg",
    title: "Phòng Khám Nha Khoa & Spa Đặt Lịch",
    tag: "Dịch Vụ Địa Phương",
  },
  {
    image: "/images/studio/about-creative-team.jpg",
    title: "Doanh Nghiệp Kiến Trúc & Hồ Sơ Năng Lực",
    tag: "Doanh Nghiệp B2B",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Giới Thiệu", path: "/gioi-thieu" },
        ])}
      />

      {/* 1. STUDIO HERO */}
      <section className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200/80 pt-28 sm:pt-32 pb-16 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-2 rounded-full shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="tracking-wide uppercase">
                  {settings.brandName} • Thiết Kế Website &amp; Tự Động Hóa
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-slate-950 tracking-tight leading-[1.12]">
                Nơi Thẩm Mỹ Đẳng Cấp Gặp Gỡ{" "}
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">
                  Kỹ Thuật Siêu Tốc
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                {about.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/dich-vu"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-emerald-600 px-8 py-4 rounded-full shadow-xl transition-all duration-300 no-underline hover:-translate-y-0.5"
                >
                  <span>Khám Phá 7 Dịch Vụ</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={settings.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-7 py-4 rounded-full shadow-sm transition no-underline"
                >
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>Tư Vấn Trực Tiếp Zalo</span>
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-1.5 text-slate-800">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>100% Mã nguồn riêng</span>
                </span>
                <span className="flex items-center gap-1.5 text-slate-800">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Bảo hành kỹ thuật 1 năm</span>
                </span>
                <span className="flex items-center gap-1.5 text-slate-800">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Bàn giao sau 2 - 4 ngày</span>
                </span>
              </div>
            </div>

            {/* Right Hero Workspace Showcase Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white group">
                <img
                  src="/images/studio/about-studio-workspace.jpg"
                  alt="Không gian làm việc Hiyu Studio"
                  className="w-full h-auto object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[11px] uppercase font-black tracking-widest text-emerald-400 block mb-1">
                    {settings.brandName} Studio Lab
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-white mb-1">
                    Không Gian Thiết Kế &amp; Lập Trình Độc Bản
                  </h2>
                  <p className="text-xs text-slate-300 m-0">
                    Từng dòng mã và bố cục đều được chăm chút tỉ mỉ, ưu tiên trải nghiệm người dùng.
                  </p>
                </div>
              </div>

              {/* Floating Metric Bubble */}
              <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-4 shadow-xl hidden sm:flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 font-black text-base shadow-md">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500">
                    Core Web Vitals
                  </div>
                  <div className="text-base font-black text-slate-950">
                    &lt; 0.8s Tốc Độ Tải
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HIGH-IMPACT STATISTICS BAR */}
      <section className="bg-slate-900 text-white py-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            {settings.stats.map((stat, idx) => (
              <div key={stat.label} className="pt-4 md:pt-0">
                <div
                  className={`text-3xl sm:text-4xl lg:text-5xl font-black mb-1 ${
                    idx % 2 === 1 ? "text-emerald-400" : "text-white"
                  }`}
                >
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BRAND MANIFESTO & 3 CORE PILLARS */}
      <section className="bg-white py-20 lg:py-28 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-3">
              <span>Triết Lý Làm Sản Phẩm</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight mb-4">
              {about.storyHeading}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed text-left sm:text-center">
              {about.storyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {about.pillars.map((pillar, idx) => {
              const Icon =
                idx === 0 ? Sparkles : idx === 1 ? Zap : ShieldCheck;
              return (
                <div
                  key={pillar.title}
                  className="bg-slate-50 border border-slate-200/90 rounded-3xl p-8 sm:p-10 hover:border-emerald-500 hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 text-emerald-600 flex items-center justify-center mb-6 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-black text-emerald-600 uppercase tracking-wider mb-2">
                    0{idx + 1} / GIÁ TRỊ CỐT LÕI
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-emerald-700 transition">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CREATIVE SHOWCASE GALLERY */}
      <section className="bg-slate-50 py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-3">
                <span>Dự Án Thực Tế</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Không Gian Sáng Tạo &amp; Tác Phẩm Tiêu Biểu
              </h2>
            </div>
            <Link
              href="/kho-mau"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 hover:text-emerald-600 transition no-underline"
            >
              <span>Xem Tất Cả Mẫu Website</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOODBOARD_GALLERY.map((item) => (
              <div
                key={item.title}
                className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500 bg-slate-200 h-72"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 block mb-1">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-bold text-white m-0">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
