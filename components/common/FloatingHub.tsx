import Link from "next/link";
import { Home, LayoutGrid, MessageCircle, Phone, Sparkles } from "lucide-react";
import type { SiteSettings } from "@/lib/content-schema";

export default function FloatingHub({ settings }: { settings: SiteSettings }) {
  return (
    <>
      {/* Desktop Floating Hub 4-in-1 */}
      <div className="hidden lg:flex fixed bottom-6 right-4 xl:right-6 flex-col gap-3 z-50">
        {/* Hotline */}
        <a
          href={`tel:${settings.zaloPhone}`}
          aria-label={`Gọi Hotline ${settings.phone}`}
          className="group relative w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition duration-300 animate-th-pulse no-underline"
        >
          <Phone className="w-4.5 h-4.5" />
          <span className="absolute right-14 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:right-15 transition duration-200 shadow-md">
            Hotline 24/7: {settings.phone}
          </span>
        </a>

        {/* Zalo */}
        <a
          href={settings.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat Zalo ${settings.phone}`}
          className="group relative w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition duration-300 font-black text-[11px] no-underline"
        >
          Zalo
          <span className="absolute right-14 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:right-15 transition duration-200 shadow-md">
            Chat Zalo Tư Vấn 1-1
          </span>
        </a>

        {/* Facebook Fanpage */}
        <a
          href={settings.facebookUrl || settings.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook Fanpage"
          className="group relative w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-lg hover:scale-110 transition duration-300 no-underline"
        >
          <svg
            className="w-4.5 h-4.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
          <span className="absolute right-14 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:right-15 transition duration-200 shadow-md">
            Fanpage {settings.brandName}
          </span>
        </a>

        {/* Bảng Giá */}
        <Link
          href="/bang-gia"
          aria-label="Xem Bảng Giá Trọn Gói"
          className="group relative w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-lg hover:scale-110 transition duration-300 hover:bg-emerald-600 no-underline"
        >
          <Sparkles className="w-4.5 h-4.5 text-emerald-400" />
          <span className="absolute right-14 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:right-15 transition duration-200 shadow-md">
            Bảng Giá Trọn Gói
          </span>
        </Link>
      </div>

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200/90 shadow-2xl py-2 px-3 safe-area-bottom lg:hidden">
        <div className="grid grid-cols-4 gap-1 text-center items-center">
          <Link
            href="/"
            className="flex flex-col items-center justify-center py-1 text-slate-700 hover:text-emerald-600 no-underline transition"
          >
            <Home className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-extrabold">Trang Chủ</span>
          </Link>

          <Link
            href="/dich-vu"
            className="flex flex-col items-center justify-center py-1 text-slate-700 hover:text-emerald-600 no-underline transition"
          >
            <LayoutGrid className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-extrabold">Dịch Vụ</span>
          </Link>

          <a
            href={settings.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1 text-emerald-600 hover:text-emerald-700 no-underline transition relative"
          >
            <span className="absolute top-0 right-4 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md mb-0.5">
              <MessageCircle className="w-3.5 h-3.5" />
            </span>
            <span className="text-[10px] font-black text-emerald-700">Chat Zalo</span>
          </a>

          <a
            href={`tel:${settings.zaloPhone}`}
            className="flex flex-col items-center justify-center py-1 text-slate-700 hover:text-emerald-600 no-underline transition"
          >
            <Phone className="w-5 h-5 mb-0.5 text-slate-700" />
            <span className="text-[10px] font-extrabold">Gọi Điện</span>
          </a>
        </div>
      </div>
    </>
  );
}
