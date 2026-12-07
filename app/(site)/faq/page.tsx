import Link from "next/link";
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

export default function FaqPageView() {
  return (
    <>
      <JsonLd
        data={[
          buildFaqJsonLd(faq),
          buildBreadcrumbJsonLd([
            { name: "Trang Chủ", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />

      <section className="border-b border-[var(--border-subtle)] bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
            Giải đáp thắc mắc
          </span>
          <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
            {faq.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {faq.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={faq.items} />

          <div className="mt-12 rounded-3xl border border-[#0F4C3A]/20 bg-[#F4F8F6] p-8 text-center">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              Vẫn Còn Câu Hỏi Riêng Cho Mô Hình Của Bạn?
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Nhắn trực tiếp qua Zalo hoặc gửi yêu cầu để kỹ thuật viên tư vấn cụ thể.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#0F4C3A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3A2C]"
              >
                Chat Zalo ({settings.phone})
              </a>
              <Link
                href="/lien-he"
                className="rounded-full border border-[var(--border-strong)] bg-white px-6 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
              >
                Gửi Form Tư Vấn
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
