"use client";

import { Eye, MessageCircle, PlayCircle } from "lucide-react";
import type { SiteSettings, TemplateItem } from "@/lib/content-schema";

export default function TemplateCard({
  template,
  settings,
  onInspect,
}: {
  template: TemplateItem;
  settings: SiteSettings;
  onInspect: (item: TemplateItem) => void;
}) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0F4C3A]/35 hover:shadow-md">
      <div>
        <div className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#FAF9F6]">
          <img
            src={template.image}
            alt={template.name}
            width={800}
            height={450}
            loading="lazy"
            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0F4C3A] shadow-xs backdrop-blur-xs">
            {template.badge}
          </span>
          {template.demoVideoUrl ? (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#14171A]/85 px-2.5 py-1 text-[11px] font-medium text-white">
              <PlayCircle className="h-3.5 w-3.5 text-emerald-300" />
              <span>Video Demo</span>
            </span>
          ) : null}
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#B8863B]">
              {template.industryName}
            </span>
            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
              {template.deliveryTime}
            </span>
          </div>

          <h3 className="font-display mt-2 text-lg font-bold leading-snug text-[var(--ink-primary)]">
            {template.name}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {template.desc}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {template.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--border-subtle)] bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[#FAF9F6]/70 px-5 py-3.5">
        <button
          type="button"
          onClick={() => onInspect(template)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] hover:underline"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Xem chi tiết</span>
        </button>

        <a
          href={settings.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0F4C3A] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B3A2C]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Báo giá Zalo</span>
        </a>
      </div>
    </article>
  );
}
