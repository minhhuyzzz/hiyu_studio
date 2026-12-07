import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-20 text-center">
      <span className="font-mono-tech rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
        404 • Không tìm thấy trang
      </span>
      <h1 className="mt-4 text-3xl font-black text-slate-950 sm:text-5xl tracking-tight">
        Đường Dẫn Này Không Tồn Tại
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600 sm:text-base">
        Trang bạn đang tìm có thể đã được chuyển sang đường dẫn mới hoặc không còn tồn tại.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 px-6 py-3 text-sm font-bold text-white shadow-lg no-underline"
        >
          <span>Về Trang Chủ</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/dich-vu"
          className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:border-emerald-600 no-underline"
        >
          Xem 7 Dịch Vụ
        </Link>
      </div>
    </div>
  );
}
