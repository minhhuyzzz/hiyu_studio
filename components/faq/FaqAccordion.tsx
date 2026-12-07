"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import type { FaqPage } from "@/lib/content-schema";

export default function FaqAccordion({
  items,
  hideSearch = false,
}: {
  items: FaqPage["items"];
  hideSearch?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = useMemo(() => {
    const map = new Map<string, FaqPage["items"]>();
    const q = query.trim().toLowerCase();

    for (const item of items) {
      if (
        q &&
        !`${item.question} ${item.answer} ${item.category}`
          .toLowerCase()
          .includes(q)
      ) {
        continue;
      }
      const key = hideSearch ? "__flat__" : item.category;
      const list = map.get(key) || [];
      list.push(item);
      map.set(key, list);
    }

    return Array.from(map.entries());
  }, [items, query, hideSearch]);

  let runningIndex = 0;

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      {!hideSearch ? (
        <div className="relative max-w-xl mx-auto">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm câu hỏi (mã nguồn, tốc độ, Zalo, bảo hành...)"
            className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pl-11 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none transition"
          />
        </div>
      ) : null}

      {categories.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Không tìm thấy câu hỏi phù hợp. Hãy nhắn trực tiếp cho Hiyu Studio qua Zalo để được giải đáp ngay.
        </div>
      ) : (
        <div className="space-y-10">
          {categories.map(([catName, catItems], groupIdx) => (
            <div key={catName}>
              {!hideSearch ? (
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xs font-black tabular-nums">
                    0{groupIdx + 1}
                  </span>
                  <span>{catName}</span>
                </h2>
              ) : null}

              <div className="rounded-3xl border border-slate-200/90 bg-white shadow-sm divide-y divide-slate-200/80 overflow-hidden">
                {catItems.map((item) => {
                  const idx = runningIndex++;
                  const isOpen = openIndex === idx;
                  return (
                    <div key={item.question} className="transition-colors hover:bg-slate-50/60">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-slate-900">
                          {item.question}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          <Plus
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-45" : ""
                            }`}
                          />
                        </span>
                      </button>

                      {isOpen ? (
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm leading-relaxed text-slate-600">
                          {item.answer}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
