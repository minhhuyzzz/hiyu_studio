import Link from "next/link";
import { ArrowLeft, Compass, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/content";

export default function NotFoundPage() {
  const settings = getSiteSettings();

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[var(--bg-canvas)] px-4 py-16">
      <div className="max-w-lg rounded-3xl border border-[var(--border-subtle)] bg-white p-8 text-center shadow-sm sm:p-10">
        <span className="font-mono-tech inline-flex items-center gap-2 rounded-full bg-[#F2F0EB] px-3.5 py-1 text-xs font-semibold text-[#B8863B]">
          404 • KHÔNG TÌM THẤY TRANG
        </span>
        <h1 className="font-display mt-5 text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
          Đường Dẫn Này Không Còn Tồn Tại
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          Trang bạn đang tìm có thể đã được chuyển sang địa chỉ mới hoặc không tồn tại. Bạn có thể quay về trang chủ hoặc khám phá nhanh kho mẫu & dịch vụ của {settings.brandName}.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B3A2C]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Về Trang Chủ</span>
          </Link>
          <Link
            href="/kho-mau"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
          >
            <Compass className="h-4 w-4 text-[#0F4C3A]" />
            <span>Xem Kho Mẫu</span>
          </Link>
          <a
            href={settings.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[#FAF9F6] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
          >
            <MessageCircle className="h-4 w-4 text-[#0F4C3A]" />
            <span>Nhắn Zalo</span>
          </a>
        </div>
      </div>
    </div>
  );
}
