"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/lib/content-schema";

export default function SiteHeader({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      setIsScrolled(window.scrollY > 12);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [mobileOpen]);

  const isServiceActive = pathname.startsWith("/dich-vu");

  return (
    <>
      <header
        id="thSmartHeader"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-xs py-2.5 sm:py-3"
            : "bg-white/65 backdrop-blur-md border-b border-transparent py-3 sm:py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between flex-nowrap gap-3">
          {/* Brand Logo Lockup */}
          <Link
            href="/"
            className="flex items-center gap-2.5 no-underline group whitespace-nowrap flex-shrink-0"
          >
            <img
              src="/images/hiyu-studio-logo.png"
              alt={settings.brandName}
              width={40}
              height={40}
              className="h-9 sm:h-10 w-auto rounded-lg object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col justify-center leading-none">
              <span className="font-black text-xl sm:text-2xl tracking-tight text-slate-950 leading-[1.05]">
                HIYU
              </span>
              <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] text-slate-500 group-hover:text-slate-800 transition-colors mt-1 whitespace-nowrap">
                STUDIO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (Strictly 1 Line, Zero Duplicate Links) */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-5 xl:gap-7 whitespace-nowrap flex-nowrap flex-shrink-0"
          >
            <Link
              href="/"
              className={`text-xs xl:text-sm font-bold transition no-underline whitespace-nowrap ${
                pathname === "/"
                  ? "text-emerald-600"
                  : "text-slate-800 hover:text-emerald-600"
              }`}
            >
              Trang Chủ
            </Link>

            {/* Dropdown: Dịch Vụ */}
            <div className="relative group">
              <Link
                href="/dich-vu"
                className={`flex items-center gap-1 text-xs xl:text-sm font-bold transition no-underline py-2 whitespace-nowrap ${
                  isServiceActive
                    ? "text-emerald-600"
                    : "text-slate-800 group-hover:text-emerald-600"
                }`}
              >
                <span>Dịch Vụ</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-slate-400 group-hover:text-emerald-600" />
              </Link>

              <div className="absolute top-full -left-4 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl p-2.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 z-50">
                <div className="space-y-1">
                  {services.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/dich-vu/${svc.slug}`}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-emerald-50 text-xs font-bold text-slate-800 hover:text-emerald-700 transition no-underline whitespace-normal leading-snug"
                    >
                      {svc.title}
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 mt-1.5 pt-1.5">
                    <Link
                      href="/dich-vu"
                      className="block px-3.5 py-2 rounded-xl text-center text-xs font-black text-emerald-600 hover:bg-emerald-50 transition no-underline"
                    >
                      Xem Tất Cả Dịch Vụ →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/bang-gia"
              className={`text-xs xl:text-sm font-bold transition no-underline whitespace-nowrap ${
                pathname === "/bang-gia"
                  ? "text-emerald-600"
                  : "text-slate-800 hover:text-emerald-600"
              }`}
            >
              Bảng Giá
            </Link>

            <Link
              href="/kho-mau"
              className={`text-xs xl:text-sm font-bold transition no-underline whitespace-nowrap ${
                pathname === "/kho-mau"
                  ? "text-emerald-600"
                  : "text-slate-800 hover:text-emerald-600"
              }`}
            >
              Kho Mẫu
            </Link>

            <Link
              href="/tin-tuc"
              className={`text-xs xl:text-sm font-bold transition no-underline whitespace-nowrap ${
                pathname.startsWith("/tin-tuc")
                  ? "text-emerald-600"
                  : "text-slate-800 hover:text-emerald-600"
              }`}
            >
              Bài Viết
            </Link>

            <Link
              href="/gioi-thieu"
              className={`text-xs xl:text-sm font-bold transition no-underline whitespace-nowrap ${
                pathname === "/gioi-thieu"
                  ? "text-emerald-600"
                  : "text-slate-800 hover:text-emerald-600"
              }`}
            >
              Về Chúng Tôi
            </Link>
          </nav>

          {/* Right Action CTAs & Hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 whitespace-nowrap">
            <Link
              href="/lien-he"
              className={`hidden md:inline-flex items-center gap-1.5 text-xs font-bold border px-4 py-2 rounded-full transition no-underline whitespace-nowrap shadow-xs ${
                pathname === "/lien-he"
                  ? "bg-slate-900 text-white border-slate-900"
                  : "text-slate-800 bg-slate-100/90 hover:bg-slate-200 border-slate-200/90"
              }`}
            >
              <Mail className="w-3.5 h-3.5 text-emerald-600" />
              <span>Liên Hệ</span>
            </Link>

            <a
              href={settings.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-md shadow-emerald-600/20 hover:shadow-lg transition no-underline whitespace-nowrap"
            >
              <span>Tư Vấn Ngay</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-900 focus:outline-none transition active:scale-95 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Sliding Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl border-l border-slate-200 transform transition-transform duration-300 ease-in-out flex flex-col lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <Link href="/" className="no-underline flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
            <img
              src="/images/hiyu-studio-logo.png"
              alt={settings.brandName}
              className="h-9 w-auto rounded-lg object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-black text-xl tracking-tight text-slate-950">HIYU</span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-slate-500 mt-0.5">
                STUDIO
              </span>
            </div>
          </Link>

          <button
            type="button"
            aria-label="Đóng menu"
            onClick={() => setMobileOpen(false)}
            className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-slate-950 flex items-center justify-center shadow-sm active:scale-90 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-2">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition no-underline"
          >
            <span>Trang Chủ</span>
            <span className="text-slate-400">→</span>
          </Link>

          {/* Expandable Services Submenu */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/50 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-slate-900 focus:outline-none cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <span>Dịch Vụ Của Hiyu Studio</span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                  {services.length}
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileServicesOpen ? (
              <div className="px-3 pb-3 space-y-1 border-t border-slate-200/60 pt-2 bg-white">
                {services.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/dich-vu/${svc.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition no-underline"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    <span>{svc.title}</span>
                  </Link>
                ))}
                <Link
                  href="/dich-vu"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 text-center text-xs font-black text-emerald-600 hover:bg-emerald-50 rounded-xl transition no-underline mt-1 bg-emerald-50/50"
                >
                  Xem Tất Cả Dịch Vụ →
                </Link>
              </div>
            ) : null}
          </div>

          <Link
            href="/bang-gia"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition no-underline"
          >
            <span>Bảng Giá Trọn Gói</span>
            <span className="text-slate-400">→</span>
          </Link>

          <Link
            href="/kho-mau"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition no-underline"
          >
            <span>Kho Mẫu Website</span>
            <span className="text-slate-400">→</span>
          </Link>

          <Link
            href="/tin-tuc"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition no-underline"
          >
            <span>Bài Viết &amp; Cẩm Nang</span>
            <span className="text-slate-400">→</span>
          </Link>

          <Link
            href="/faq"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition no-underline"
          >
            <span>Câu Hỏi Thường Gặp (FAQ)</span>
            <span className="text-slate-400">→</span>
          </Link>

          <Link
            href="/gioi-thieu"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition no-underline"
          >
            <span>Về Chúng Tôi</span>
            <span className="text-slate-400">→</span>
          </Link>

          <Link
            href="/lien-he"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition no-underline"
          >
            <span>Liên Hệ Trực Tiếp</span>
            <span className="text-slate-400">→</span>
          </Link>
        </div>

        <div className="p-5 border-t border-slate-100 bg-slate-50/70 space-y-2.5">
          <a
            href={settings.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 py-3.5 rounded-2xl shadow-lg shadow-emerald-600/30 transition no-underline"
          >
            <span>Tư Vấn Trực Tiếp Qua Zalo</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={`tel:${settings.zaloPhone}`}
            className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 py-3 rounded-2xl transition no-underline"
          >
            <Phone className="w-4 h-4 text-emerald-600" />
            <span>Hotline: {settings.phone}</span>
          </a>
        </div>
      </div>
    </>
  );
}
