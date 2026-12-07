import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
} from "lucide-react";
import type {
  ServiceItem,
  SiteSettings,
  TemplateItem,
} from "@/lib/content-schema";
import { ServiceIcon } from "./ServiceCard";
import VideoEmbed from "@/components/common/VideoEmbed";
import ShareButtons from "@/components/common/ShareButtons";

export default function ServiceDetailView({
  service,
  relatedTemplates,
  settings,
  leadFormSlot,
}: {
  service: ServiceItem;
  relatedTemplates: TemplateItem[];
  settings: SiteSettings;
  leadFormSlot?: React.ReactNode;
}) {
  return (
    <div className="pb-20 pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/dich-vu"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[#0F4C3A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Tất cả 7 nhóm dịch vụ</span>
        </Link>

        {/* Hero Detail */}
        <div className="mt-6 grid items-center gap-10 rounded-3xl border border-[var(--border-subtle)] bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F2F0EB] px-3.5 py-1.5">
              <ServiceIcon icon={service.icon} className="h-4 w-4 text-[#0F4C3A]" />
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8863B]">
                {service.eyebrow}
              </span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-bold leading-tight text-[var(--ink-primary)] sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              {service.shortDesc}
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[#FAF9F6] px-4 py-2.5">
                <p className="text-[11px] text-[var(--ink-muted)]">Thời gian triển khai</p>
                <p className="font-mono-tech mt-0.5 flex items-center gap-1.5 text-sm font-bold text-[#0F4C3A]">
                  <Clock className="h-3.5 w-3.5" />
                  {service.deliveryTime}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[#FAF9F6] px-4 py-2.5">
                <p className="text-[11px] text-[var(--ink-muted)]">Chi phí tham khảo</p>
                <p className="font-mono-tech mt-0.5 text-sm font-bold text-[var(--ink-primary)]">
                  {service.startingPrice}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B3A2C]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Tư Vấn Zalo Gói Này</span>
              </a>
              <Link
                href={`/kho-mau?service=${service.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
              >
                <span>Xem Mẫu Demo Liên Quan</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6">
              <ShareButtons path={`/dich-vu/${service.slug}`} title={service.title} />
            </div>
          </div>

          <div className="lg:col-span-5">
            {service.demoVideoUrl ? (
              <div className="space-y-2">
                <VideoEmbed url={service.demoVideoUrl} title={`Video demo ${service.title}`} />
                <p className="text-center text-xs text-[var(--ink-muted)]">
                  Video minh họa luồng vận hành thực tế của giải pháp
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#FAF9F6]">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  width={800}
                  height={450}
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>

        {/* Problems & Deliverables */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              Vấn Đề Thường Gặp Khi Chưa Tối Ưu
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.problems.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B8863B]" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#0F4C3A]/20 bg-[#F4F8F6] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              Hạng Mục Bàn Giao Từ Hiyu Studio
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-primary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Workflow Steps */}
        {service.workflowSteps.length > 0 ? (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
              Quy Trình Triển Khai Chi Tiết
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.workflowSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5"
                >
                  <span className="font-mono-tech text-lg font-bold text-[#0F4C3A]">
                    Bước {step.step}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[var(--ink-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Related Templates */}
        {relatedTemplates.length > 0 ? (
          <section className="mt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                Mẫu & Sản Phẩm Demo Thuộc Giải Pháp Này
              </h2>
              <Link
                href={`/kho-mau?service=${service.slug}`}
                className="text-sm font-semibold text-[#0F4C3A] hover:underline"
              >
                Xem tất cả ({relatedTemplates.length}) →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedTemplates.slice(0, 6).map((tpl) => (
                <article
                  key={tpl.slug}
                  className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-xs"
                >
                  <img
                    src={tpl.image}
                    alt={tpl.name}
                    width={800}
                    height={450}
                    loading="lazy"
                    className="aspect-video w-full border-b border-[var(--border-subtle)] object-cover"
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
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {/* Service FAQs */}
        {service.faqs.length > 0 ? (
          <section className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              Câu Hỏi Thường Gặp Về Dịch Vụ Này
            </h2>
            <div className="mt-5 space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                >
                  <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Lead Form Slot or Default CTA */}
        <section className="mt-12">
          {leadFormSlot || (
            <div className="rounded-3xl border border-[#0F4C3A]/20 bg-[#0F4C3A] p-8 text-white sm:p-10">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Nhận Đề Xuất Triển Khai Cho {service.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
                Để lại thông tin hoặc nhắn trực tiếp Zalo để được tư vấn đúng phạm vi và thời gian bàn giao.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/lien-he?service=${encodeURIComponent(service.title)}`}
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0F4C3A] hover:bg-[#FAF9F6]"
                >
                  Gửi Yêu Cầu Tư Vấn
                </Link>
                <a
                  href={settings.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Chat Zalo ({settings.phone})
                </a>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
