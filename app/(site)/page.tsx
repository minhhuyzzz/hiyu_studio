import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import {
  getCategories,
  getFeaturedTemplates,
  getPublishedPosts,
  getServices,
  getSiteSettings,
  getTestimonials,
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import HeroSection from "@/components/home/HeroSection";
import ServicesOverviewGrid from "@/components/home/ServicesOverviewGrid";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/common/TestimonialsSection";
import LeadForm from "@/components/forms/LeadForm";

const settings = getSiteSettings();

export const metadata = buildMetadata({
  title: `${settings.brandName} — ${settings.tagline}`,
  description: settings.description,
  path: "/",
  settings,
});

export default function HomePage() {
  const services = getServices();
  const featuredTemplates = getFeaturedTemplates(6);
  const testimonials = getTestimonials().slice(0, 3);
  const categories = getCategories();
  const categoryMap = new Map(categories.map((c) => [c.slug, c.name]));
  const latestPosts = getPublishedPosts().slice(0, 3);

  return (
    <>
      <HeroSection settings={settings} />

      <ServicesOverviewGrid services={services} />

      {/* Featured Templates & Automation Demos */}
      <section className="border-t border-[var(--border-subtle)] bg-white py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
                Kho mẫu & Sản phẩm demo
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                30+ Giao Diện & Hệ Thống Thực Chiến Sẵn Sàng Triển Khai
              </h2>
              <p className="mt-3 text-base text-[var(--ink-secondary)]">
                Từ 24+ mẫu website chia 6 nhóm ngành đến các demo Mini App đặt lịch, Dashboard lãi ròng và Bot Telegram + Google Sheets.
              </p>
            </div>
            <Link
              href="/kho-mau"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
            >
              <span>Xem Toàn Bộ Kho Mẫu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredTemplates.map((tpl) => (
              <article
                key={tpl.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <img
                    src={tpl.image}
                    alt={tpl.name}
                    width={800}
                    height={450}
                    loading="lazy"
                    className="aspect-video w-full border-b border-[var(--border-subtle)] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] font-semibold uppercase text-[#B8863B]">
                        {tpl.industryName}
                      </span>
                      <span className="rounded-full bg-[#0F4C3A]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F4C3A]">
                        {tpl.badge}
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-lg font-bold text-[var(--ink-primary)]">
                      {tpl.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--ink-secondary)]">
                      {tpl.desc}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tpl.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border-subtle)] bg-white px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-white px-5 py-3.5">
                  <Link
                    href={`/kho-mau?category=${tpl.industry}`}
                    className="text-xs font-semibold text-[#0F4C3A] hover:underline"
                  >
                    Xem chi tiết mẫu →
                  </Link>
                  <a
                    href={settings.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-primary)] hover:text-[#0F4C3A]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#0F4C3A]" />
                    <span>Báo giá</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection testimonials={testimonials} />

      <ProcessSection />

      {/* Latest Articles */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
                Cẩm nang thực chiến
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                Kiến Thức Tối Ưu Tốc Độ, SEO & Tự Động Hóa
              </h2>
            </div>
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:underline"
            >
              <span>Đọc tất cả bài viết</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <Link href={`/tin-tuc/${post.slug}`}>
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      width={800}
                      height={450}
                      loading="lazy"
                      className="aspect-video w-full border-b border-[var(--border-subtle)] object-cover"
                    />
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                      <span className="font-semibold text-[#B8863B]">
                        {categoryMap.get(post.category) || post.category}
                      </span>
                      <span className="font-mono-tech">
                        {post.readingTimeMinutes} phút đọc
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-lg font-bold leading-snug text-[var(--ink-primary)] hover:text-[#0F4C3A]">
                      <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--ink-secondary)]">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="border-t border-[var(--border-subtle)] px-5 py-3.5">
                  <Link
                    href={`/tin-tuc/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F4C3A] hover:underline"
                  >
                    <span>Đọc tiếp</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Form & CTA */}
      <section className="border-t border-[var(--border-subtle)] bg-[#0F4C3A] py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-emerald-200">
              Tư vấn 1-1 cùng Hiyu Studio
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
              Sẵn Sàng Số Hóa Website & Quy Trình Của Bạn?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
              Đặt lịch trao đổi 15 phút để nhận bản đề xuất giải pháp, thời gian bàn giao và báo giá trọn gói không chi phí ẩn.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0F4C3A] hover:bg-[#FAF9F6]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Zalo {settings.phone}</span>
              </a>
              <Link
                href="/kho-mau"
                className="rounded-full border border-white/35 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Xem 30+ Mẫu
              </Link>
            </div>
          </div>
          <div className="text-[var(--ink-primary)] lg:col-span-7">
            <Suspense fallback={null}>
              <LeadForm
                services={services}
                settings={settings}
                sourcePage="/"
              />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
