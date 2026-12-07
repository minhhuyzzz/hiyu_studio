import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import {
  getCategories,
  getFaqPage,
  getPricingPage,
  getPublishedPosts,
  getServices,
  getSiteSettings,
  getTestimonials,
} from "@/lib/content";
import { buildFaqJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import HeroSection from "@/components/home/HeroSection";
import CommitmentsSection from "@/components/home/CommitmentsSection";
import ProjectMatrixSection from "@/components/home/ProjectMatrixSection";
import ServicesOverviewGrid from "@/components/home/ServicesOverviewGrid";
import PricingSection from "@/components/home/PricingSection";
import TestimonialsSection from "@/components/common/TestimonialsSection";
import ComparisonSection from "@/components/home/ComparisonSection";
import LeadForm from "@/components/forms/LeadForm";

const settings = getSiteSettings();

export const metadata: Metadata = buildMetadata({
  title: `${settings.brandName} — ${settings.tagline}`,
  description: settings.description,
  path: "/",
  settings,
});

export default function HomePage() {
  const services = getServices();
  const pricing = getPricingPage();
  const testimonials = getTestimonials().filter((t) => t.featured);
  const categories = getCategories();
  const categoryMap = new Map(categories.map((c) => [c.slug, c.name]));
  const latestPosts = getPublishedPosts().slice(0, 3);
  const faq = getFaqPage();

  return (
    <>
      <JsonLd data={buildFaqJsonLd(faq)} />

      {/* 1. HERO SECTION */}
      <HeroSection settings={settings} />

      {/* 2. STUDIO CORE COMMITMENTS & TRUST */}
      <CommitmentsSection settings={settings} />

      {/* 3. BRANDED MULTI-DEVICE SHOWCASE MATRIX */}
      <ProjectMatrixSection settings={settings} />

      {/* 4. 7 DỊCH VỤ TRỌNG TÂM TẠI HIYU STUDIO */}
      <ServicesOverviewGrid services={services} />

      {/* 5. BẢNG GIÁ DỊCH VỤ & TRỌN GÓI */}
      <PricingSection pricing={pricing} settings={settings} />

      {/* 6. KHÁCH HÀNG NÓI VỀ CHÚNG TÔI (INTERACTIVE SLIDER) */}
      <TestimonialsSection testimonials={testimonials} settings={settings} />

      {/* 7. BẢNG SO SÁNH CÔNG NGHỆ */}
      <ComparisonSection settings={settings} />

      {/* 8. CẨM NANG CHUYỂN ĐỔI SỐ MỚI NHẤT */}
      <section
        className="bg-white py-20 lg:py-24 border-b border-slate-200/80"
        id="thBlogSection"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-3 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Kiến Thức Chuyên Sâu</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
                Cẩm Nang Chuyển Đổi Số Mới Nhất
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xl">
                Kinh nghiệm thiết kế website tốc độ cao, tối ưu tỷ lệ chốt đơn và chiến lược SEO On-page lên Top Google.
              </p>
            </div>
            <Link
              href="/tin-tuc"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-600 hover:text-emerald-700 no-underline group bg-emerald-50/60 hover:bg-emerald-50 px-5 py-2.5 rounded-full border border-emerald-200/60 transition self-start md:self-auto"
            >
              <span>Xem Tất Cả Bài Viết</span>
              <span className="group-hover:translate-x-1 transition">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post) => {
              const catName =
                categoryMap.get(post.category) || "Chuyển Đổi Số";
              return (
                <article
                  key={post.slug}
                  className="group bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-emerald-500/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden bg-slate-100 border-b border-slate-100">
                    <Link
                      href={`/tin-tuc/${post.slug}`}
                      className="block w-full h-full"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                        loading="lazy"
                      />
                    </Link>

                    <div className="absolute top-3.5 left-3.5 pointer-events-none">
                      <span className="bg-slate-950/85 backdrop-blur-md text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                        <Sparkles className="w-3 h-3 text-emerald-400" />
                        <span>{catName}</span>
                      </span>
                    </div>

                    <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-slate-200/80 shadow-sm flex items-center gap-1 pointer-events-none">
                      <Clock className="w-3 h-3 text-emerald-600" />
                      <span>{post.readingTimeMinutes} phút đọc</span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col flex-grow bg-white">
                    <div className="text-xs text-slate-400 font-semibold mb-2.5">
                      <span>{post.publishedAt}</span>
                    </div>

                    <h3 className="text-lg font-black text-slate-900 mb-3 group-hover:text-emerald-700 transition leading-snug line-clamp-2">
                      <Link
                        href={`/tin-tuc/${post.slug}`}
                        className="no-underline text-inherit hover:text-emerald-700"
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 flex-grow line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="pt-5 border-t border-slate-100 flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-slate-950 p-1 flex items-center justify-center shadow-sm overflow-hidden">
                          <img
                            src="/images/hiyu-studio-logo.png"
                            alt={settings.brandName}
                            className="w-5 h-5 object-contain"
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-700">
                          {settings.brandName}
                        </span>
                      </div>
                      <Link
                        href={`/tin-tuc/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition no-underline"
                      >
                        <span>Đọc Bài</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. DIRECT CONSULTATION HUB */}
      <section
        className="bg-white py-20 lg:py-24 border-b border-slate-200/80"
        id="thConsultationHub"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-8 sm:p-12 lg:p-14 shadow-xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Direct Channel & Studio Info */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-3.5 py-1 rounded-full mb-4 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Trao Đổi 1-1 Cùng Kỹ Sư Phụ Trách</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mb-3">
                    Tư Vấn Giải Pháp &amp; Định Hình Giao Diện
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    Lắng nghe bài toán thực tế của bạn, đề xuất giải pháp website và tự động hóa tối ưu chi phí, tăng tỷ lệ chốt đơn. Phản hồi bản phác thảo demo trong 15 phút.
                  </p>

                  <div className="space-y-3.5 py-4 border-y border-slate-200/80 text-xs sm:text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-emerald-600 flex items-center justify-center shadow-sm flex-shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-slate-500 text-[11px] block">
                          Hotline &amp; Zalo Trực Tiếp:
                        </span>
                        <a
                          href={`tel:${settings.zaloPhone}`}
                          className="font-bold text-slate-900 hover:text-emerald-600 transition no-underline"
                        >
                          {settings.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center shadow-sm flex-shrink-0">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[11px] block">
                          Fanpage Chính Thức:
                        </span>
                        <a
                          href={settings.facebookUrl || settings.zaloUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-slate-900 hover:text-blue-600 transition no-underline"
                        >
                          {settings.brandName}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-emerald-600 flex items-center justify-center shadow-sm flex-shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-slate-500 text-[11px] block">
                          Khu Vực Phục Vụ:
                        </span>
                        <span className="font-bold text-slate-900">
                          {settings.address}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={settings.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 py-3 px-5 rounded-xl transition no-underline shadow-md shadow-emerald-600/20"
                  >
                    <span>Chat Zalo Nhận Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/kho-mau"
                    className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 py-3 px-5 rounded-xl transition no-underline shadow-sm"
                  >
                    <span>Kho Mẫu Web</span>
                  </Link>
                </div>
              </div>

              {/* Right Column Form (7 Cols) */}
              <div className="lg:col-span-7">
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
                    sourcePage="/"
                  />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ PREVIEW */}
      <section className="bg-white py-20 border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mb-3 tracking-tight">
              Câu Hỏi Thường Gặp
            </h2>
            <p className="text-sm text-slate-500">
              Những thắc mắc phổ biến của khách hàng khi làm việc với {settings.brandName}.
            </p>
          </div>

          <div className="space-y-4">
            {faq.items.slice(0, 4).map((item, idx) => (
              <div
                key={item.question}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm"
              >
                <h3 className="text-sm sm:text-base font-black text-slate-900 mb-2">
                  {idx + 1}. {item.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 px-7 py-3.5 rounded-full shadow-sm transition no-underline"
            >
              <span>Xem Toàn Bộ Câu Hỏi Thường Gặp</span>
              <ArrowRight className="w-4 h-4 text-emerald-600" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
