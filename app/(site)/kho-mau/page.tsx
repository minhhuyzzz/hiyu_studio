import { Suspense } from "react";
import Link from "next/link";
import { getServices, getSiteSettings, getTemplates } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import TemplateCatalogClient from "@/components/templates/TemplateCatalogClient";

const settings = getSiteSettings();

export const metadata = buildMetadata({
  title: "Kho 30+ Mẫu Website 6 Ngành & Demo Giải Pháp Automation",
  description:
    "Khám phá 24+ mẫu website thực chiến chia 6 nhóm ngành cùng các demo Mini App đặt lịch, Dashboard lãi ròng, Catalog số và Bot Telegram + Google Sheets.",
  path: "/kho-mau",
  settings,
});

export default function ShowcasePage() {
  const templates = getTemplates();
  const services = getServices();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Kho Mẫu & Demo", path: "/kho-mau" },
        ])}
      />

      <section className="border-b border-[var(--border-subtle)] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
              Kho mẫu & Demo thực chiến
            </span>
            <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
              {templates.length}+ Mẫu Website Đa Ngành & Sản Phẩm Automation
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Lọc nhanh theo nhóm giải pháp hoặc 6 ngành nghề phổ biến. Mọi mẫu đều có thể tùy biến nhận diện thương hiệu và bàn giao 100% mã nguồn trong 2 – 5 ngày.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-white p-10 text-center text-sm text-[var(--ink-muted)]">
                Đang tải bộ lọc kho mẫu...
              </div>
            }
          >
            <TemplateCatalogClient
              templates={templates}
              services={services}
              settings={settings}
            />
          </Suspense>

          {/* Custom Tailoring Banner */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#0F4C3A]/20 bg-[#F4F8F6] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                May đo theo yêu cầu riêng
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                Chưa Thấy Mẫu Đúng Nghiệp Vụ Đặc Thù Của Bạn?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Gửi cho Hiyu Studio mô tả quy trình bạn đang làm (file Google Sheets, quy trình chốt đơn Zalo hoặc bản vẽ giao diện mong muốn) — chúng tôi lên đề xuất chi tiết miễn phí.
              </p>
            </div>
            <Link
              href="/lien-he"
              className="shrink-0 rounded-full bg-[#0F4C3A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0B3A2C]"
            >
              Đặt Thiết Kế Riêng
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
