import {
  getCategories,
  getPublishedPosts,
  getSiteSettings,
} from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import BlogCatalogClient from "@/components/blog/BlogCatalogClient";

const settings = getSiteSettings();

export const metadata = buildMetadata({
  title: "Tin Tức & Cẩm Nang Chuyển Đổi Số, SEO & Tự Động Hóa",
  description:
    "Tổng hợp bài viết chuyên sâu về tối ưu tốc độ website dưới 0.8s, Mua 1-Click Zalo, số hóa đặt lịch Spa/Salon, SEO On-Page và tự động hóa Google Sheets + Bot Telegram.",
  path: "/tin-tuc",
  settings,
});

export default function BlogIndexPage() {
  const posts = getPublishedPosts();
  const categories = getCategories();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Tin Tức", path: "/tin-tuc" },
        ])}
      />

      <section className="border-b border-[var(--border-subtle)] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
              Cẩm nang Hiyu Studio
            </span>
            <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
              Kiến Thức Chuyển Đổi Số, Tối Ưu Tốc Độ & Bán Hàng
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Chia sẻ kinh nghiệm kỹ thuật thực chiến giúp chủ doanh nghiệp xây dựng hạ tầng web nhẹ, chuẩn SEO/GEO và vận hành tinh gọn.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogCatalogClient posts={posts} categories={categories} />
        </div>
      </section>
    </>
  );
}
