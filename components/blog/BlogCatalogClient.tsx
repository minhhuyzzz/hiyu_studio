"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, FileText, Search } from "lucide-react";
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

  if (posts.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 text-center border border-slate-200/90 max-w-2xl mx-auto shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <FileText className="w-6 h-6" />
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-950 mb-2">
          Chuyên Mục Bài Viết Đang Được Cập Nhật
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed mb-6 max-w-lg mx-auto">
          Hiyu Studio đang hoàn thiện các bài hướng dẫn chuyên sâu mới từ thực tế triển khai. Các bài viết xuất bản từ trình quản trị nội dung sẽ hiển thị trực tiếp tại đây.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/dich-vu"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-6 py-3 rounded-full shadow-md transition no-underline"
          >
            <span>Khám Phá 7 Dịch Vụ</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/kho-mau"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-6 py-3 rounded-full transition no-underline"
          >
            <span>Xem Kho Giao Diện Mẫu</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Filter Pills & Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-10">
        <div
          role="tablist"
          aria-label="Lọc bài viết theo chuyên mục"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-full text-xs font-black transition cursor-pointer ${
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
                className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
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

        <div className="relative w-full lg:w-64 flex-shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài viết..."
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
