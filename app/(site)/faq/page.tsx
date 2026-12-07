import Link from "next/link";
import { Sparkles } from "lucide-react";
import { getFaqPage, getSiteSettings } from "@/lib/content";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildMetadata,
} from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import FaqAccordion from "@/components/faq/FaqAccordion";

const settings = getSiteSettings();
const faq = getFaqPage();

export const metadata = buildMetadata({
  title: faq.seoTitle,
  description: faq.seoDescription,
  path: "/faq",
  settings,
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          buildFaqJsonLd(faq),
          buildBreadcrumbJsonLd([
            { name: "Trang Chủ", path: "/" },
            { name: "Câu Hỏi Thường Gặp", path: "/faq" },
          ]),
        ]}
      />

      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200/80 pt-28 sm:pt-32 pb-16 lg:pb-20 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Trung Tâm Giải Đáp Thắc Mắc</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            {faq.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {faq.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14 lg:py-20 border-b border-slate-200/80">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={faq.items} />

          <div className="mt-14 flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-7 sm:flex-row sm:items-center shadow-sm">
            <div>
              <h2 className="text-xl font-black text-slate-950">
                Vẫn Còn Câu Hỏi Riêng Cho Mô Hình Của Bạn?
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 m-0">
                Nhắn ngay cho {settings.brandName} qua Zalo hoặc gửi yêu cầu tư vấn chi tiết.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs sm:text-sm font-bold text-white no-underline shadow-md"
              >
                Nhắn Zalo {settings.phone}
              </a>
              <Link
                href="/lien-he"
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 hover:border-emerald-600 no-underline"
              >
                Trang Liên Hệ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
