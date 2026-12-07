import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getServices, getSiteSettings } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import LeadForm from "@/components/forms/LeadForm";

const settings = getSiteSettings();

export const metadata = buildMetadata({
  title: "Liên Hệ & Đặt Lịch Tư Vấn 15 Phút",
  description:
    "Liên hệ Hiyu Studio qua Zalo, Telegram hoặc gửi yêu cầu tư vấn thiết kế Website, Mini App đặt lịch, Dashboard lãi ròng và Bot Telegram + Google Sheets.",
  path: "/lien-he",
  settings,
});

export default function ContactPage() {
  const services = getServices();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Liên Hệ", path: "/lien-he" },
        ])}
      />

      <section className="border-b border-[var(--border-subtle)] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
              Kết nối trực tiếp
            </span>
            <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
              Liên Hệ Tư Vấn Giải Pháp Phù Hợp Trong 15 Phút
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Điền ngắn gọn nhu cầu của bạn bên dưới (tự động gửi về hệ thống Telegram & Google Sheets của Hiyu Studio) hoặc nhắn trực tiếp Zalo để được phản hồi ngay.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                Kênh Hỗ Trợ Trực Tiếp
              </h2>
              <ul className="mt-6 space-y-4 text-sm text-[var(--ink-secondary)]">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C3A]" />
                  <div>
                    <p className="text-xs text-[var(--ink-muted)]">Hotline / Zalo</p>
                    <a
                      href={settings.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-[var(--ink-primary)] hover:text-[#0F4C3A]"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C3A]" />
                  <div>
                    <p className="text-xs text-[var(--ink-muted)]">Email</p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="font-medium text-[var(--ink-primary)] hover:text-[#0F4C3A]"
                    >
                      {settings.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C3A]" />
                  <div>
                    <p className="text-xs text-[var(--ink-muted)]">Khu vực triển khai</p>
                    <p className="font-medium text-[var(--ink-primary)]">
                      {settings.address}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C3A]" />
                  <div>
                    <p className="text-xs text-[var(--ink-muted)]">Giờ làm việc</p>
                    <p className="font-medium text-[var(--ink-primary)]">
                      {settings.workingHours}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-6">
                <a
                  href={settings.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3A2C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Mở Zalo Ngay</span>
                </a>
                {settings.telegramUrl ? (
                  <a
                    href={settings.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[var(--border-strong)] bg-[#FAF9F6] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
                  >
                    Chat Telegram
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<div className="rounded-3xl bg-white p-8">Đang tải biểu mẫu...</div>}>
              <LeadForm
                services={services}
                settings={settings}
                sourcePage="/lien-he"
              />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
