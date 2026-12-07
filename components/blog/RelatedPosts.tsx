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
    <section className="mt-16 border-t border-slate-200 pt-12">
      <span className="text-xs font-black uppercase tracking-[0.16em] text-emerald-600">
        Đọc tiếp cùng chủ đề
      </span>
      <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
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
