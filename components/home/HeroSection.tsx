"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Globe,
  MessageCircle,
} from "lucide-react";
import type { SiteSettings } from "@/lib/content-schema";

const SOLUTION_TABS = [
  {
    id: "web",
    label: "Website < 0.8s",
    icon: Globe,
    badge: "No-DB Edge Architecture",
    headline: "Website Luxury Light + Mua 1-Click Zalo",
    metrics: [
      { k: "LCP Mobile", v: "0.6s" },
      { k: "PageSpeed", v: "99/100" },
      { k: "Hosting/tháng", v: "0đ" },
    ],
    bullets: [
      "Tải tức thì trên Cloudflare Edge, không nặng CSDL WordPress",
      "Khách bấm 1 chạm gửi kèm đúng mã mẫu sang Zalo tư vấn",
      "Quản trị bài viết & mẫu qua /admin (GitHub OAuth 2FA)",
    ],
    ctaHref: "/dich-vu/thiet-ke-website-landing-page",
  },
  {
    id: "dashboard",
    label: "Dashboard Lãi Ròng",
    icon: BarChart3,
    badge: "Shopee • TikTok • Lazada",
    headline: "Đối Soát Lãi Ròng Từng SKU & Chi Phí Sàn",
    metrics: [
      { k: "Doanh thu gộp", v: "428.5tr" },
      { k: "Phí sàn + Ads", v: "-114.2tr" },
      { k: "Lãi ròng thật", v: "+96.4tr" },
    ],
    bullets: [
      "Bóc tách tự động phí cố định, Freeship Extra, đơn hoàn hủy",
      "Phát hiện ngay SKU đang gánh lỗ để điều chỉnh ngân sách Ads",
      "Gộp số liệu đa sàn + đơn ngoài Zalo trên 1 bảng duy nhất",
    ],
    ctaHref: "/dich-vu/dashboard-doi-soat-lai-rong",
  },
  {
    id: "telegram",
    label: "Bot Telegram + Sheets",
    icon: Bot,
    badge: "Tự Động Hóa Vận Hành",
    headline: "Nhập Đơn, Nhắc Lịch & Báo Cáo Qua Telegram",
    metrics: [
      { k: "Thời gian nhập", v: "10 giây" },
      { k: "Báo cáo tối", v: "21:00" },
      { k: "Đồng bộ Sheets", v: "Real-time" },
    ],
    bullets: [
      "Nhân viên gửi đơn/thu chi qua Bot Telegram, không lộ file tổng",
      "Tự động ghi sạch vào Google Sheets & gửi cảnh báo tồn kho",
      "Tối ưu Apps Script giúp file Google Sheets mượt không còn giật lag",
    ],
    ctaHref: "/dich-vu/giai-phap-google-sheets-bot-telegram",
  },
] as const;

export default function HeroSection({ settings }: { settings: SiteSettings }) {
  const [activeTab, setActiveTab] = useState<(typeof SOLUTION_TABS)[number]["id"]>("web");
  const current =
    SOLUTION_TABS.find((tab) => tab.id === activeTab) || SOLUTION_TABS[0];

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-22 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Thesis */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B8863B]/35 bg-[#FBF8F1] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#0F4C3A]" />
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8863B]">
                Hiyu Studio • Giải Pháp Số Toàn Diện
              </span>
            </div>

            <h1 className="font-display mt-6 text-4xl font-bold leading-[1.14] tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-[3.35rem]">
              Website Tốc Độ Cao & Hệ Thống Tự Động Hóa Cho Doanh Nghiệp Tinh Gọn
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Không chỉ thiết kế website chuẩn Luxury Light dưới 0.8s, chúng tôi xây dựng trọn hệ sinh thái từ{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                Mini App đặt lịch, Dashboard đối soát lãi ròng, Setup sàn TMĐT
              </strong>{" "}
              đến{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                Auto Fanpage & Bot Telegram + Google Sheets
              </strong>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/kho-mau"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0B3A2C]"
              >
                <span>Khám Phá 30+ Mẫu & Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
              >
                <MessageCircle className="h-4 w-4 text-[#0F4C3A]" />
                <span>Tư Vấn Zalo 1-Click</span>
              </a>
            </div>

            {settings.stats.length > 0 ? (
              <dl className="mt-10 grid grid-cols-2 gap-5 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-4">
                {settings.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono-tech text-2xl font-bold text-[#0F4C3A]">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-[var(--ink-secondary)]">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          {/* Right Signature Element: Interactive Studio Solution Switcher */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-white p-5 shadow-md sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Studio Solution Switcher
                </span>
                <span className="font-mono-tech rounded-full bg-[#F2F0EB] px-3 py-1 text-[11px] font-medium text-[#0F4C3A]">
                  {current.badge}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Chuyển đổi xem giải pháp mẫu"
                className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[#F2F0EB] p-1.5"
              >
                {SOLUTION_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-white text-[#0F4C3A] shadow-xs"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                  {current.headline}
                </h2>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  {current.metrics.map((m) => (
                    <div
                      key={m.k}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[#FAF9F6] p-3.5"
                    >
                      <p className="text-[11px] text-[var(--ink-muted)]">
                        {m.k}
                      </p>
                      <p className="font-mono-tech mt-1 text-base font-bold text-[#0F4C3A] sm:text-lg">
                        {m.v}
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2.5">
                  {current.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <Link
                    href={current.ctaHref}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:underline"
                  >
                    <span>Xem chi tiết giải pháp này</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/lien-he"
                    className="text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  >
                    Nhận tư vấn 15 phút →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
