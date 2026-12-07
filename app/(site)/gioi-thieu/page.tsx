import Link from "next/link";
import { ArrowRight, CheckCircle2, FileDown, MessageCircle } from "lucide-react";
import {
  getAboutPage,
  getSiteSettings,
  getTestimonials,
} from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import TestimonialsSection from "@/components/common/TestimonialsSection";

const settings = getSiteSettings();
const about = getAboutPage();

export const metadata = buildMetadata({
  title: about.seoTitle,
  description: about.seoDescription,
  path: "/gioi-thieu",
  settings,
});

export default function AboutPageView() {
  const testimonials = getTestimonials();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Giới Thiệu", path: "/gioi-thieu" },
        ])}
      />

      <section className="border-b border-[var(--border-subtle)] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
              Câu chuyện thương hiệu
            </span>
            <h1 className="font-display mt-3 text-4xl font-bold leading-tight text-[var(--ink-primary)] sm:text-5xl">
              {about.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
              {about.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/dich-vu"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B3A2C]"
              >
                <span>Khám Phá 7 Nhóm Dịch Vụ</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
              >
                <MessageCircle className="h-4 w-4 text-[#0F4C3A]" />
                <span>Trao Đổi Trực Tiếp Zalo</span>
              </a>
              {settings.brochureUrl ? (
                <a
                  href={settings.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B8863B]/40 bg-[#FBF8F1] px-5 py-3 text-sm font-semibold text-[#14171A] hover:border-[#B8863B]"
                >
                  <FileDown className="h-4 w-4 text-[#B8863B]" />
                  <span>Tải Hồ Sơ Năng Lực (PDF)</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold text-[var(--ink-primary)]">
              {about.storyHeading}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              {about.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {about.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#0F4C3A]" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection
        testimonials={testimonials}
        title="Đánh Giá Từ Khách Hàng Đã Triển Khai"
        subtitle="Sự hài lòng về tốc độ, độ ổn định và hiệu quả vận hành thực tế là thước đo cao nhất tại Hiyu Studio."
      />
    </>
  );
}
