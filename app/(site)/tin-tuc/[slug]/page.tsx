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

      <article className="pb-20 pt-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/tin-tuc"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[#0F4C3A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại Tin Tức & Cẩm Nang</span>
          </Link>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
              <span className="font-mono-tech rounded-full bg-[#FBF8F1] px-3 py-1 font-semibold uppercase tracking-wider text-[#B8863B]">
                {category?.name || post.category}
              </span>
              <span className="font-mono-tech inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {post.publishedAt}
              </span>
              <span className="font-mono-tech inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTimeMinutes} phút đọc
              </span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-bold leading-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem]">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-subtle)] py-3.5">
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                Biên tập bởi{" "}
                <strong className="text-[var(--ink-primary)]">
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

          <div className="mt-7 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white">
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
          <div className="mt-12 rounded-3xl border border-[#0F4C3A]/20 bg-[#F4F8F6] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                  Cần Áp Dụng Giải Pháp Này Cho Doanh Nghiệp?
                </h2>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                  Liên hệ {settings.brandName} để được tư vấn 1-1 và xem demo thực tế phù hợp với ngành của bạn.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <a
                  href={settings.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3A2C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Tư Vấn Zalo</span>
                </a>
                <Link
                  href="/kho-mau"
                  className="rounded-full border border-[var(--border-strong)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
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
