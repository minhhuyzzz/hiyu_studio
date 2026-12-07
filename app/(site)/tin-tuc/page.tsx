import { getCategories, getPublishedPosts, getSiteSettings } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import BlogCatalogClient from "@/components/blog/BlogCatalogClient";

const settings = getSiteSettings();

export const metadata = buildMetadata({
  title: "Tin Tức & Cẩm Nang Chuyển Đổi Số, Website & SEO",
  description:
    "Tổng hợp kiến thức thiết kế website tốc độ cao, tối ưu Google PageSpeed, Mini App đặt lịch, đối soát lãi ròng sàn TMĐT và tự động hóa Telegram + Google Sheets.",
  path: "/tin-tuc",
  settings,
});

export default function BlogListingPage() {
  const posts = getPublishedPosts();
  const categories = getCategories();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Tin Tức & Cẩm Nang", path: "/tin-tuc" },
        ])}
      />

      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200/80 pt-28 sm:pt-32 pb-16 lg:pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight text-balance">
            Tin Tức &amp; Cẩm Nang Chuyển Đổi Số
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Tổng hợp kinh nghiệm thiết kế website tốc độ cao, tối ưu Google PageSpeed, tự động hóa đơn hàng Zalo và vận hành doanh nghiệp tinh gọn.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogCatalogClient posts={posts} categories={categories} />
        </div>
      </section>
    </>
  );
}
