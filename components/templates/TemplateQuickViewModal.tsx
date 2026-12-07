"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, MessageCircle, X } from "lucide-react";
import type { SiteSettings, TemplateItem } from "@/lib/content-schema";
import { buildZaloContextUrl } from "@/lib/content";
import VideoEmbed from "@/components/common/VideoEmbed";

export default function TemplateQuickViewModal({
  template,
  settings,
  onClose,
}: {
  template: TemplateItem | null;
  settings: SiteSettings;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!template) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [template, onClose]);

  if (!template) return null;

  const zaloHref = buildZaloContextUrl(
    settings.zaloUrl,
    settings.zaloPhone,
    `Tư vấn triển khai mẫu: ${template.name}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="template-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-md">
          <div>
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              {template.industryName} • {template.deliveryTime}
            </span>
            <h2
              id="template-modal-title"
              className="mt-0.5 text-xl font-black text-slate-950"
            >
              {template.name}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Đóng cửa sổ"
            onClick={onClose}
            className="rounded-full border border-slate-200 p-2 text-slate-500 hover:border-slate-400 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <img
              src={template.image}
              alt={template.name}
              className="aspect-video w-full object-cover"
            />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {template.desc}
          </p>

          {template.highlights.length > 0 ? (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-sm font-black text-slate-900">
                Điểm nổi bật tích hợp sẵn trong mẫu này
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700 list-none p-0 m-0">
                {template.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {template.demoVideoUrl ? (
            <div className="mt-6">
              <h3 className="text-sm font-black text-slate-900 mb-3">
                Video xem trước quy trình
              </h3>
              <VideoEmbed
                url={template.demoVideoUrl}
                title={`Demo ${template.name}`}
              />
            </div>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5">
            <a
              href={zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-500 no-underline shadow-md"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Triển Khai Mẫu Này Qua Zalo</span>
            </a>

            <Link
              href={`/lien-he?template=${encodeURIComponent(template.name)}`}
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-emerald-600 no-underline"
            >
              Gửi Yêu Cầu Tùy Biến
            </Link>

            {template.demoUrl ? (
              <a
                href={template.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline ml-auto"
              >
                <span>Mở Link Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
