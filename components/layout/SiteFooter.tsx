import Link from "next/link";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/lib/content-schema";

export default function SiteFooter({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#090a0f] text-white pt-20 pb-28 lg:pb-12 mt-0 border-t border-slate-800/80 overflow-hidden">
      {/* Ambient Background Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute -bottom-20 right-0 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16 items-start">
          {/* Col 1: Thông tin liên hệ */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-4">
              Thông tin liên hệ
            </h3>

            <ul className="space-y-3.5 text-sm text-slate-300 list-none p-0 m-0 font-normal">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex-shrink-0 text-emerald-400">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {settings.address}
                </span>
              </li>

              <li className="flex items-center gap-3 flex-wrap">
                <span className="flex-shrink-0 text-emerald-400">
                  <Phone className="w-4 h-4" />
                </span>
                <a
                  href={`tel:${settings.zaloPhone}`}
                  className="text-white font-bold text-sm sm:text-base hover:text-emerald-400 transition no-underline"
                >
                  {settings.phone}
                </a>
                <span className="text-[11px] bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-2 py-0.5 rounded-full font-semibold">
                  Hotline &amp; Zalo
                </span>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex-shrink-0 text-emerald-400">
                  <Mail className="w-4 h-4" />
                </span>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-slate-300 hover:text-white transition no-underline text-xs sm:text-sm"
                >
                  {settings.email}
                </a>
              </li>
            </ul>

            {/* 5 Social Icon Buttons Row */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={settings.facebookUrl || settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white text-slate-950 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-sm"
                title="Facebook"
                aria-label="Facebook Hiyu Studio"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white text-blue-600 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-sm"
                title="Zalo"
                aria-label="Zalo Hiyu Studio"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.03 2 11c0 2.87 1.5 5.43 3.86 7.03-.17.98-.77 2.84-.88 3.24-.14.52.2.58.46.41.35-.23 2.65-1.8 3.52-2.42.98.24 2.01.37 3.04.37 5.52 0 10-4.03 10-9s-4.48-9-10-9zm-4 11.5v-1.2l3.2-4.3H8V6.8h5.2v1.2L10 12.3h3.2v1.2H8zm8.2 0h-1.6V6.8h1.6v6.7z" />
                </svg>
              </a>

              <a
                href={settings.tiktokUrl || settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white text-slate-950 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-sm"
                title="TikTok"
                aria-label="TikTok Hiyu Studio"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>

              <a
                href={settings.instagramUrl || settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white text-slate-950 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-sm"
                title="Instagram"
                aria-label="Instagram Hiyu Studio"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href={settings.threadsUrl || settings.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white text-slate-950 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-sm"
                title="Threads"
                aria-label="Threads Hiyu Studio"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12a7 7 0 1 0-4 6.32c-1.5 0-2.5-.8-2.5-2.32 0-2.2 2-3 4-3v-1a4.5 4.5 0 0 0-9 0v3.5a6.5 6.5 0 0 0 13 0V12" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Về Chúng Tôi */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-4">
              Về Chúng Tôi
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400 list-none p-0 m-0">
              <li>
                <Link
                  href="/gioi-thieu"
                  className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline"
                >
                  Về chúng tôi
                </Link>
              </li>
              <li>
                <Link
                  href="/dich-vu"
                  className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline"
                >
                  Tất cả dịch vụ
                </Link>
              </li>
              <li>
                <Link
                  href="/kho-mau"
                  className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline"
                >
                  Kho mẫu website
                </Link>
              </li>
              <li>
                <Link
                  href="/bang-gia"
                  className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline"
                >
                  Bảng giá trọn gói
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline"
                >
                  Câu hỏi thường gặp (FAQ)
                </Link>
              </li>
              <li>
                <Link
                  href="/tin-tuc"
                  className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline"
                >
                  Tin tức &amp; Cẩm nang
                </Link>
              </li>
              <li>
                <Link
                  href="/lien-he"
                  className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline"
                >
                  Liên hệ tư vấn
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Dịch Vụ Tại Hiyu Studio */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-4">
              Dịch Vụ Trọng Tâm
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400 list-none p-0 m-0">
              {services.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/dich-vu/${svc.slug}`}
                    className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Chính Sách & Cam Kết */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-4">
              Chính Sách &amp; Cam Kết
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400 list-none p-0 m-0">
              <li className="flex items-center gap-2 text-slate-300">
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>100% Mã nguồn riêng (Không khóa code)</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Bảo hành kỹ thuật 1 năm đồng hành</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Tốc độ tải nhanh &lt; 0.8s (Xanh 95-100)</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Hướng dẫn quản trị 1-1 trên điện thoại</span>
              </li>
              <li className="pt-1">
                <Link
                  href="/chinh-sach-bao-mat"
                  className="text-emerald-400 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline font-medium"
                >
                  Chính sách bảo mật thông tin →
                </Link>
              </li>
              <li>
                <Link
                  href="/quy-dinh-thanh-toan-ban-giao"
                  className="text-emerald-400 hover:text-white hover:translate-x-1 inline-block transition duration-200 no-underline font-medium"
                >
                  Quy định thanh toán &amp; bàn giao →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Grand Studio Watermark & Flowing Curves */}
        <div className="relative pt-12 pb-8 border-t border-slate-800/80 text-center overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
            <svg
              className="w-full max-w-4xl h-auto"
              viewBox="0 0 1000 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 100 C 200 0, 400 200, 600 50 C 800 -50, 900 150, 1000 100"
                stroke="url(#hiyuEmeraldWave1)"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M0 130 C 250 30, 450 180, 650 80 C 850 0, 950 170, 1000 130"
                stroke="url(#hiyuEmeraldWave2)"
                strokeWidth="1.5"
                fill="none"
              />
              <defs>
                <linearGradient id="hiyuEmeraldWave1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#34D399" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="hiyuEmeraldWave2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F97316" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#10B981" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-center my-4 group">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 no-underline scale-105"
            >
              <img
                src="/images/hiyu-studio-logo.png"
                alt={settings.brandName}
                className="h-11 sm:h-12 w-auto rounded-xl object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col justify-center leading-none text-left">
                <span className="font-black text-2xl sm:text-3xl tracking-tight text-white leading-[1.05]">
                  HIYU
                </span>
                <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-slate-400 mt-1 whitespace-nowrap">
                  STUDIO
                </span>
              </div>
            </Link>
          </div>

          <p className="relative z-10 text-xs text-slate-400 max-w-xl mx-auto mb-2">
            Đơn vị thiết kế website tốc độ cao dưới 0.8 giây, Mini App đặt lịch, Dashboard đối soát lãi ròng và giải pháp tự động hóa bán hàng cho doanh nghiệp Việt Nam.
          </p>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-slate-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="m-0 text-center sm:text-left">
            © {year} <strong>{settings.brandName}</strong>. Mọi quyền được bảo lưu. Bàn giao 100% quyền sở hữu mã nguồn.
          </p>
          <div className="flex items-center gap-4 text-slate-400 justify-center sm:justify-end flex-wrap">
            <span>
              Hotline:{" "}
              <a
                href={`tel:${settings.zaloPhone}`}
                className="text-slate-300 font-bold hover:text-white no-underline"
              >
                {settings.phone}
              </a>
            </span>
            <span>•</span>
            <span>
              Email:{" "}
              <a
                href={`mailto:${settings.email}`}
                className="text-slate-300 font-bold hover:text-white no-underline"
              >
                {settings.email}
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
