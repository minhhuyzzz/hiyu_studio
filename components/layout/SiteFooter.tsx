import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/lib/content-schema";

export default function SiteFooter({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[#F2F0EB]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/hiyu-studio-logo.png"
                alt={settings.brandName}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full border border-[var(--border-subtle)] bg-[#14171A] object-cover shadow-xs"
              />
              <div>
                <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
                  {settings.brandName}
                </p>
                <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#B8863B]">
                  Luxury Light & Automation
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {settings.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#0F4C3A]/25 bg-white px-4 py-1.5 text-xs font-semibold text-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white"
              >
                Chat Zalo
              </a>
              {settings.telegramUrl ? (
                <a
                  href={settings.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[var(--border-strong)] bg-white px-4 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
                >
                  Telegram
                </a>
              ) : null}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--ink-primary)]">
              7 Nhóm Giải Pháp
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/dich-vu/${service.slug}`}
                    className="transition-colors hover:text-[#0F4C3A]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--ink-primary)]">
              Khám Phá & Chính Sách
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-secondary)]">
              <li>
                <Link href="/gioi-thieu" className="hover:text-[#0F4C3A]">
                  Giới Thiệu Hiyu Studio
                </Link>
              </li>
              <li>
                <Link href="/kho-mau" className="hover:text-[#0F4C3A]">
                  Kho 30+ Mẫu & Demo
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-[#0F4C3A]">
                  Tin Tức & Cẩm Nang SEO
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#0F4C3A]">
                  Câu Hỏi Thường Gặp (FAQ)
                </Link>
              </li>
              <li>
                <Link href="/chinh-sach-bao-mat" className="hover:text-[#0F4C3A]">
                  Chính Sách Bảo Mật
                </Link>
              </li>
              <li>
                <Link
                  href="/quy-dinh-thanh-toan-ban-giao"
                  className="hover:text-[#0F4C3A]"
                >
                  Quy Định Thanh Toán & Bàn Giao
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--ink-primary)]">
              Liên Hệ Tư Vấn
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--ink-secondary)]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                <a href={`tel:${settings.zaloPhone}`} className="font-medium text-[var(--ink-primary)] hover:text-[#0F4C3A]">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#0F4C3A]">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                <span>{settings.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-strong)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {settings.brandName}. Thiết kế chuẩn Luxury Light trên hạ tầng Cloudflare Workers.
          </p>
          <p className="font-mono-tech">No-DB Edge Architecture • Bàn giao 100% mã nguồn</p>
        </div>
      </div>
    </footer>
  );
}
