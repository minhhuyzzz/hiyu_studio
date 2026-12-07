import { getLegalPage, getSiteSettings } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import MdxContent from "@/components/blog/MdxContent";

const settings = getSiteSettings();
const page = getLegalPage("paymentTerms");

export const metadata = buildMetadata({
  title: page.seoTitle,
  description: page.seoDescription,
  path: "/quy-dinh-thanh-toan-ban-giao",
  settings,
});

export default function PaymentTermsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: page.title, path: "/quy-dinh-thanh-toan-ban-giao" },
        ])}
      />
      <article className="py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
            Cập nhật lần cuối: {page.updatedAt}
          </span>
          <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)]">
            {page.title}
          </h1>
          <div className="mt-8 rounded-3xl border border-[var(--border-subtle)] bg-white p-6 shadow-xs sm:p-10">
            <MdxContent html={page.html} />
          </div>
        </div>
      </article>
    </>
  );
}
