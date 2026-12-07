import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { PostItem } from "@/lib/content-schema";

export default function PostCard({
  post,
  categoryName,
}: {
  post: PostItem;
  categoryName: string;
}) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0F4C3A]/35 hover:shadow-md">
      <div>
        <Link href={`/tin-tuc/${post.slug}`} className="block overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            width={800}
            height={450}
            loading="lazy"
            className="aspect-video w-full border-b border-[var(--border-subtle)] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#B8863B]">
              {categoryName}
            </span>
            <div className="flex items-center gap-3 font-mono-tech text-[11px]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {post.readingTimeMinutes} phút
              </span>
            </div>
          </div>

          <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-[var(--ink-primary)] group-hover:text-[#0F4C3A]">
            <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)] bg-[#FAF9F6]/60 px-5 py-3.5">
        <Link
          href={`/tin-tuc/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] hover:underline"
        >
          <span>Đọc Tiếp</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
