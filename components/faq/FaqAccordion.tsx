"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { FaqPage } from "@/lib/content-schema";

export default function FaqAccordion({ items }: { items: FaqPage["items"] }) {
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
      const list = map.get(item.category) || [];
      list.push(item);
      map.set(item.category, list);
    }

    return Array.from(map.entries());
  }, [items, query]);

  let runningIndex = 0;

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="relative max-w-xl mx-auto">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm câu hỏi nhanh (mã nguồn, tốc độ, Zalo, Telegram, bảo hành...)"
          className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pl-11 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none transition"
        />
      </div>

      {categories.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Không tìm thấy câu hỏi phù hợp. Hãy nhắn trực tiếp cho Hiyu Studio qua Zalo để được giải đáp ngay.
        </div>
      ) : (
        <div className="space-y-10">
          {categories.map(([catName, catItems], groupIdx) => (
            <div key={catName}>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5 flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xs font-black">
                  0{groupIdx + 1}
                </span>
                <span>{catName}</span>
              </h2>

              <div className="space-y-3.5">
                {catItems.map((item) => {
                  const idx = runningIndex++;
                  const isOpen = openIndex === idx;
                  return (
                    <div
                      key={item.question}
                      className="rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-emerald-400 transition overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-slate-900">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-emerald-600 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen ? (
                        <div className="border-t border-slate-100 px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 text-xs sm:text-sm leading-relaxed text-slate-600">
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
