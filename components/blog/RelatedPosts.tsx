import type { PostItem } from "@/lib/content-schema";
import PostCard from "./PostCard";

export default function RelatedPosts({
  posts,
  categoryNames,
}: {
  posts: PostItem[];
  categoryNames: Record<string, string>;
}) {
  if (posts.length === 0) return null;

  return (
    <section className="mt-16 border-t border-[var(--border-subtle)] pt-12">
      <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
        Đọc tiếp cùng chủ đề
      </span>
      <h2 className="font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
        Bài Viết Liên Quan Dành Cho Bạn
      </h2>

      <div className="mt-7 grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            post={post}
            categoryName={categoryNames[post.category] || post.category}
          />
        ))}
      </div>
    </section>
  );
}
