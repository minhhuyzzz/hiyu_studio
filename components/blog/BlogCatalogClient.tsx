"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { CategoryItem, PostItem } from "@/lib/content-schema";
import PostCard from "./PostCard";

export default function BlogCatalogClient({
  posts,
  categories,
}: {
  posts: PostItem[];
  categories: CategoryItem[];
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");

  const categoryMap = useMemo(() => {
    const m: Record<string, string> = {};
    for (const c of categories) m[c.slug] = c.name;
    return m;
  }, [categories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== "all" && post.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return `${post.title} ${post.excerpt} ${post.focusKeyword}`
        .toLowerCase()
        .includes(q);
    });
  }, [posts, selectedCategory, query]);

  return (
    <div>
      {/* Filter Pills & Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
        <div
          role="tablist"
          aria-label="Lọc bài viết theo chuyên mục"
          className="flex items-center gap-2.5 overflow-x-auto pb-2 md:pb-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`px-5 py-2.5 rounded-full text-xs font-black transition cursor-pointer flex-shrink-0 ${
              selectedCategory === "all"
                ? "bg-slate-950 text-white shadow-sm"
                : "bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200 shadow-sm"
            }`}
          >
            Tất Cả Bài Viết
          </button>

          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition cursor-pointer flex-shrink-0 ${
                  active
                    ? "bg-slate-950 text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200 shadow-sm"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72 flex-shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài viết SEO, Zalo, PageSpeed..."
            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none shadow-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-xl mx-auto">
          <p className="text-slate-600 m-0 text-sm">
            Chưa có bài viết nào phù hợp với từ khóa bạn tìm.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((post) => (
            <PostCard
              key={post.slug}
              post={post}
              categoryName={categoryMap[post.category] || post.category}
            />
          ))}
        </div>
      )}
    </div>
  );
}
