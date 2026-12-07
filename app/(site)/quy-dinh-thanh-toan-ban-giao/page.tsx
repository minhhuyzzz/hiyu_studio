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
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80 pt-28 sm:pt-32 pb-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono-tech text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-600">
            Cập nhật: {page.updatedAt}
          </span>
          <h1 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl tracking-tight">
            {page.title}
          </h1>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
            <MdxContent html={page.html} />
          </div>
        </div>
      </section>
    </>
  );
}
