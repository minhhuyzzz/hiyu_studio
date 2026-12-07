import Link from "next/link";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import type { PostItem } from "@/lib/content-schema";

export default function PostCard({
  post,
  categoryName,
}: {
  post: PostItem;
  categoryName: string;
}) {
  return (
    <article className="group bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-emerald-500/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      {/* Thumbnail */}
      <div className="relative h-56 overflow-hidden bg-slate-100 border-b border-slate-100">
        <Link href={`/tin-tuc/${post.slug}`} className="block w-full h-full">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            loading="lazy"
          />
        </Link>

        <div className="absolute top-3.5 left-3.5 pointer-events-none">
          <span className="bg-slate-950/85 backdrop-blur-md text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            <span>{categoryName}</span>
          </span>
        </div>

        <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-slate-200/80 shadow-sm flex items-center gap-1 pointer-events-none">
          <Clock className="w-3 h-3 text-emerald-600" />
          <span>{post.readingTimeMinutes} phút đọc</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-grow bg-white">
        <div className="text-xs text-slate-400 font-semibold mb-2.5">
          <span>{post.publishedAt}</span>
        </div>

        <h2 className="text-lg sm:text-xl font-black text-slate-900 mb-3 group-hover:text-emerald-700 transition leading-snug line-clamp-2">
          <Link
            href={`/tin-tuc/${post.slug}`}
            className="no-underline text-inherit hover:text-emerald-700"
          >
            {post.title}
          </Link>
        </h2>

        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 flex-grow line-clamp-3">
          {post.excerpt}
        </p>

        <div className="pt-5 border-t border-slate-100 flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-slate-950 p-1 flex items-center justify-center shadow-sm overflow-hidden">
              <img
                src="/images/hiyu-studio-logo.png"
                alt="Hiyu Studio"
                className="w-5 h-5 object-contain"
              />
            </div>
            <span className="text-xs font-bold text-slate-700">
              Hiyu Studio Team
            </span>
          </div>
          <Link
            href={`/tin-tuc/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition no-underline"
          >
            <span>Đọc Bài Viết</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
