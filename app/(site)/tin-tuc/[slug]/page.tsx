import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock, MessageCircle } from "lucide-react";
import {
  getCategories,
  getCategoryBySlug,
  getPostBySlug,
  getPublishedPosts,
  getRelatedPosts,
  getSiteSettings,
} from "@/lib/content";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildMetadata,
} from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import MdxContent from "@/components/blog/MdxContent";
import TableOfContents from "@/components/blog/TableOfContents";
import RelatedPosts from "@/components/blog/RelatedPosts";
import ShareButtons from "@/components/common/ShareButtons";

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const settings = getSiteSettings();

  if (!post) {
    return { title: "Không tìm thấy bài viết" };
  }

  return buildMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/tin-tuc/${post.slug}`,
    ogImage: post.ogImage || post.coverImage,
    settings,
    type: "article",
    publishedTime: post.publishedAt,
  });
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const settings = getSiteSettings();
  const category = getCategoryBySlug(post.category);
  const related = getRelatedPosts(post.slug, 3);
  const categoryNames = Object.fromEntries(
    getCategories().map((c) => [c.slug, c.name])
  );

  return (
    <>
      <JsonLd
        data={[
          buildArticleJsonLd(post, settings),
          buildBreadcrumbJsonLd([
            { name: "Trang Chủ", path: "/" },
            { name: "Tin Tức", path: "/tin-tuc" },
            { name: post.title, path: `/tin-tuc/${post.slug}` },
          ]),
        ]}
      />

      <article className="pb-20 pt-28 sm:pt-32 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/tin-tuc"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-emerald-600 no-underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại Tin Tức &amp; Cẩm Nang</span>
          </Link>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-semibold">
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 font-extrabold uppercase tracking-wider text-emerald-800">
                {category?.name || post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-emerald-600" />
                {post.readingTimeMinutes} phút đọc
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-[2.65rem] tracking-tight">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-3.5">
              <span className="text-xs font-medium text-slate-500">
                Biên tập bởi{" "}
                <strong className="text-slate-900">
                  {settings.brandName}
                </strong>
              </span>
              <ShareButtons
                path={`/tin-tuc/${post.slug}`}
                title={post.title}
                compact
              />
            </div>
          </header>

          <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
            <img
              src={post.coverImage}
              alt={post.title}
              width={800}
              height={450}
              className="aspect-video w-full object-cover"
            />
          </div>

          <TableOfContents items={post.toc} />

          <div className="mt-6">
            <MdxContent html={post.html} />
          </div>

          {/* Post CTA Footer */}
          <div className="mt-12 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-black text-slate-950 sm:text-2xl">
                  Cần Áp Dụng Giải Pháp Này Cho Doanh Nghiệp?
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 m-0">
                  Liên hệ {settings.brandName} để được tư vấn 1-1 và xem demo phù hợp với ngành hàng của bạn.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <a
                  href={settings.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white no-underline shadow-md"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Tư Vấn Zalo</span>
                </a>
                <Link
                  href="/kho-mau"
                  className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:border-emerald-600 no-underline"
                >
                  Xem Kho Mẫu
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <ShareButtons path={`/tin-tuc/${post.slug}`} title={post.title} />
          </div>

          <RelatedPosts posts={related} categoryNames={categoryNames} />
        </div>
      </article>
    </>
  );
}
