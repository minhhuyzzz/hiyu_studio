"use client";

import { useState } from "react";
import { ChevronDown, ListTree } from "lucide-react";
import type { TocItem } from "@/lib/content-schema";

export default function TableOfContents({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(true);

  if (items.length < 2) {
    return null;
  }

  return (
    <nav
      aria-label="Mục lục nội dung bài viết"
      className="my-7 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ListTree className="h-4 w-4 text-emerald-700" />
          <span className="text-sm font-black text-slate-900">
            Mục Lục Nội Dung Bài Viết
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-800 hover:border-emerald-500 cursor-pointer"
        >
          <span>{open ? "Ẩn" : "Hiện"}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {open ? (
        <ol className="mt-4 space-y-2 border-t border-emerald-200/80 pt-4 text-sm list-none p-0 m-0">
          {items.map((item) => (
            <li
              key={item.id}
              className={item.level === 3 ? "pl-5 text-[13px]" : "font-bold"}
            >
              <a
                href={`#${item.id}`}
                className="inline-flex items-baseline gap-2 text-slate-700 transition-colors hover:text-emerald-700 no-underline"
              >
                <span className="font-mono-tech text-xs font-bold text-emerald-700">
                  {item.number}
                </span>
                <span>{item.text}</span>
              </a>
            </li>
          ))}
        </ol>
      ) : null}
    </nav>
  );
}
