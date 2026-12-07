"use client";

import Link from "next/link";
import { CheckCircle2, ExternalLink, MessageCircle, X } from "lucide-react";
import type { SiteSettings, TemplateItem } from "@/lib/content-schema";
import VideoEmbed from "@/components/common/VideoEmbed";
import ShareButtons from "@/components/common/ShareButtons";

export default function TemplateQuickViewModal({
  template,
  settings,
  onClose,
}: {
  template: TemplateItem | null;
  settings: SiteSettings;
  onClose: () => void;
}) {
  if (!template) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết mẫu ${template.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14171A]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#B8863B]">
              {template.industryName} • {template.deliveryTime}
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--ink-primary)]">
              {template.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[#FAF9F6] text-[var(--ink-primary)] hover:border-[#0F4C3A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5">
          {template.demoVideoUrl ? (
            <VideoEmbed
              url={template.demoVideoUrl}
              title={`Video demo ${template.name}`}
            />
          ) : (
            <img
              src={template.image}
              alt={template.name}
              width={800}
              height={450}
              className="aspect-video w-full rounded-2xl border border-[var(--border-subtle)] object-cover"
            />
          )}
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          {template.desc}
        </p>

        {template.highlights.length > 0 ? (
          <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[#FAF9F6] p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]">
              Điểm nổi bật khi triển khai
            </h3>
            <ul className="mt-3 space-y-2">
              {template.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[var(--ink-primary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
          <ShareButtons
            path={`/kho-mau?category=${template.industry}`}
            title={template.name}
            compact
          />

          <div className="flex flex-wrap items-center gap-2.5">
            {template.demoUrl ? (
              <a
                href={template.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Mở Demo Live</span>
              </a>
            ) : null}
            <Link
              href={`/lien-he?template=${encodeURIComponent(template.name)}`}
              className="rounded-full border border-[#0F4C3A]/25 bg-[#F4F8F6] px-4 py-2.5 text-xs font-semibold text-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white"
            >
              Đặt triển khai mẫu này
            </Link>
            <a
              href={settings.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B3A2C]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Tư vấn Zalo 1-Click</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
