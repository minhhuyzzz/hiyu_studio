"use client";

import { useMemo, useState } from "react";
import type { CategoryItem, PostItem } from "@/lib/content-schema";
import PostCard from "./PostCard";

export default function BlogCatalogClient({
  posts,
  categories,
}: {
  posts: PostItem[];
  categories: CategoryItem[];
}) {
  const [activeCat, setActiveCat] = useState("all");

  const categoryNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of categories) {
      map[c.slug] = c.name;
    }
    return map;
  }, [categories]);

  const filteredPosts = useMemo(() => {
    if (activeCat === "all") return posts;
    return posts.filter((p) => p.category === activeCat);
  }, [posts, activeCat]);

  return (
    <>
      <div
        role="tablist"
        aria-label="Lọc bài viết theo chuyên mục"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCat === "all"}
          onClick={() => setActiveCat("all")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            activeCat === "all"
              ? "bg-[#0F4C3A] text-white"
              : "border border-[var(--border-subtle)] bg-white text-[var(--ink-secondary)] hover:border-[#0F4C3A]"
          }`}
        >
          <span>Tất cả</span>
          <span className="font-mono-tech text-[10px] opacity-80">
            ({posts.length})
          </span>
        </button>

        {categories.map((cat) => {
          const count = posts.filter((p) => p.category === cat.slug).length;
          const active = activeCat === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCat(cat.slug)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#0F4C3A] text-white"
                  : "border border-[var(--border-subtle)] bg-white text-[var(--ink-secondary)] hover:border-[#0F4C3A]"
              }`}
            >
              <span>{cat.name}</span>
              <span className="font-mono-tech text-[10px] opacity-80">
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <PostCard
            key={post.slug}
            post={post}
            categoryName={categoryNameMap[post.category] || post.category}
          />
        ))}
      </div>
    </>
  );
}
