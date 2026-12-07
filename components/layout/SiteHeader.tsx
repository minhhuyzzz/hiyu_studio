"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, X, ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/lib/content-schema";

const NAV_ITEMS = [
  { href: "/", label: "Trang Chủ" },
  { href: "/gioi-thieu", label: "Giới Thiệu" },
  { href: "/dich-vu", label: "Dịch Vụ" },
  { href: "/kho-mau", label: "Kho Mẫu" },
  { href: "/tin-tuc", label: "Tin Tức" },
  { href: "/faq", label: "FAQ" },
  { href: "/lien-he", label: "Liên Hệ" },
];

export default function SiteHeader({ settings }: { settings: SiteSettings }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/92 backdrop-blur-md">
      {settings.announcementBar?.enabled && settings.announcementBar.text ? (
        <div className="border-b border-[var(--border-subtle)] bg-[#0F4C3A] px-4 py-2 text-center text-xs font-medium text-[#FAF9F6]">
          <Link
            href={settings.announcementBar.href || "/lien-he"}
            className="inline-flex items-center gap-1.5 hover:underline"
          >
            <span>{settings.announcementBar.text}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      ) : null}

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <img
            src="/images/hiyu-studio-logo.png"
            alt={settings.brandName}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full border border-[var(--border-subtle)] bg-[#14171A] object-cover shadow-xs transition-transform group-hover:scale-105"
          />
          <div>
            <span className="font-display block text-lg font-bold tracking-tight text-[var(--ink-primary)]">
              {settings.brandName}
            </span>
            <span className="font-mono-tech block text-[10px] uppercase tracking-[0.14em] text-[#B8863B]">
              Digital & Automation
            </span>
          </div>
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[#0F4C3A]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={settings.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] shadow-xs transition-colors hover:bg-[#0B3A2C]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Zalo {settings.phone}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white text-[var(--ink-primary)] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[var(--border-subtle)] bg-white px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
            <a
              href={settings.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Tư Vấn Zalo Ngay ({settings.phone})</span>
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
