"use client";

import Link from "next/link";
import { ArrowRight, Check, Eye } from "lucide-react";
import type { SiteSettings, TemplateItem } from "@/lib/content-schema";
import { buildZaloContextUrl } from "@/lib/content";

export default function TemplateCard({
  template,
  settings,
  onQuickView,
  eager = false,
}: {
  template: TemplateItem;
  settings: SiteSettings;
  onQuickView?: (template: TemplateItem) => void;
  eager?: boolean;
}) {
  const zaloHref = buildZaloContextUrl(
    settings.zaloUrl,
    settings.zaloPhone,
    `Quan tâm mẫu: ${template.name}`
  );

  return (
    <article className="group bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-emerald-500/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      {/* Thumbnail */}
      <div className="relative h-52 bg-slate-100 overflow-hidden border-b border-slate-100">
        <img
          src={template.image}
          alt={template.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          loading={eager ? "eager" : "lazy"}
        />

        <div className="absolute top-3.5 left-3.5">
          <span className="bg-emerald-50/95 text-emerald-800 border border-emerald-200 text-[11px] font-black px-3 py-1 rounded-full shadow-sm backdrop-blur-md">
            {template.industryName}
          </span>
        </div>

        <div className="absolute top-3.5 right-3.5">
          <span className="bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 rounded-full border border-slate-800 shadow-sm">
            {template.badge}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-grow bg-white">
        <span className="text-[11px] font-extrabold text-emerald-600 mb-1 block uppercase tracking-wider">
          {template.deliveryTime}
        </span>

        <h3 className="text-base font-black text-slate-900 group-hover:text-emerald-700 transition leading-snug mb-2.5">
          {template.name}
        </h3>

        <p className="text-xs text-slate-500 leading-relaxed mb-5 flex-grow line-clamp-2">
          {template.desc}
        </p>

        {/* Key Tags */}
        <div className="space-y-1.5 mb-6 pt-4 border-t border-slate-100">
          {template.tags.slice(0, 3).map((tag) => (
            <div
              key={tag}
              className="flex items-center gap-2 text-[11px] text-slate-600 font-medium"
            >
              <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
              <span>{tag}</span>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
          {onQuickView ? (
            <button
              type="button"
              onClick={() => onQuickView(template)}
              className="flex-1 text-center py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-md shadow-emerald-600/20 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Xem Nhanh</span>
            </button>
          ) : (
            <a
              href={zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-md shadow-emerald-600/20 transition no-underline flex items-center justify-center gap-1.5"
            >
              <span>Nhận Demo</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          )}

          <Link
            href={`/lien-he?template=${encodeURIComponent(template.name)}`}
            className="py-2.5 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition no-underline"
          >
            Tư Vấn
          </Link>
        </div>
      </div>
    </article>
  );
}
