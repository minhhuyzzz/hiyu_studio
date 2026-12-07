import { Sparkles } from "lucide-react";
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
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Kiến Thức &amp; Cẩm Nang Chuyên Sâu</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            Tin Tức &amp; Cẩm Nang Chuyển Đổi Số
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Tổng hợp kinh nghiệm thiết kế website tốc độ cao, chiến lược tối ưu Google PageSpeed 100 điểm, tự động hóa đơn hàng Zalo và bí quyết tăng doanh thu online cho doanh nghiệp Việt.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14 lg:py-20 border-b border-slate-200/80 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogCatalogClient posts={posts} categories={categories} />
        </div>
      </section>
    </>
  );
}
