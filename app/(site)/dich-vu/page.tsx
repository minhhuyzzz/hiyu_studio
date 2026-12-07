import Link from "next/link";
import { getServices, getSiteSettings } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import ServiceCard from "@/components/services/ServiceCard";

const settings = getSiteSettings();

export const metadata = buildMetadata({
  title: "Hệ Sinh Thái 7 Nhóm Dịch Vụ Chuyển Đổi Số & Tự Động Hóa",
  description:
    "Khám phá trọn bộ 7 giải pháp tại Hiyu Studio: Thiết kế Website, Mini App đặt lịch, Dashboard lãi ròng, Setup sàn TMĐT, Album ảnh số, Auto Fanpage và Bot Telegram + Google Sheets.",
  path: "/dich-vu",
  settings,
});

export default function ServicesIndexPage() {
  const services = getServices();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Dịch Vụ", path: "/dich-vu" },
        ])}
      />

      <section className="border-b border-[var(--border-subtle)] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
              Hệ sinh thái giải pháp
            </span>
            <h1 className="font-display mt-3 text-4xl font-bold text-[var(--ink-primary)] sm:text-5xl">
              7 Trụ Cột Dịch Vụ Số Hóa & Tự Động Hóa Doanh Nghiệp
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Bạn có thể triển khai từng giải pháp độc lập hoặc kết nối thành một quy trình khép kín từ thu hút khách trên Website/Sàn TMĐT đến quản lý vận hành trên Telegram & Google Sheets.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          {/* Quick Orientation Table */}
          <div className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-white p-6 shadow-xs sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              Định Hướng Chọn Nhanh Giải Pháp Theo Mô Hình Kinh Doanh
            </h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[#F2F0EB] text-[var(--ink-primary)]">
                    <th className="px-4 py-3 font-semibold">Mô hình của bạn</th>
                    <th className="px-4 py-3 font-semibold">Giải pháp khuyến nghị</th>
                    <th className="px-4 py-3 font-semibold">Hiệu quả cốt lõi</th>
                    <th className="px-4 py-3 font-semibold">Khám phá</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  <tr>
                    <td className="px-4 py-3.5 font-medium">Spa, Salon, Barbershop, Nha khoa</td>
                    <td className="px-4 py-3.5">Website + Mini App Đặt Lịch & Tích Điểm</td>
                    <td className="px-4 py-3.5 text-[var(--ink-secondary)]">Khách tự đặt lịch 30s, tự động nhắc hẹn</td>
                    <td className="px-4 py-3.5">
                      <Link href="/dich-vu/mini-app-dat-lich-tich-diem" className="font-semibold text-[#0F4C3A] hover:underline">
                        Chi tiết →
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-medium">Shop bán lẻ Shopee, TikTok, Lazada</td>
                    <td className="px-4 py-3.5">Setup Sàn TMĐT + Dashboard Lãi Ròng</td>
                    <td className="px-4 py-3.5 text-[var(--ink-secondary)]">Chuẩn hóa gian hàng & biết rõ lãi ròng từng SKU</td>
                    <td className="px-4 py-3.5">
                      <Link href="/dich-vu/dashboard-doi-soat-lai-rong" className="font-semibold text-[#0F4C3A] hover:underline">
                        Chi tiết →
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-medium">Xưởng sỉ, Nội thất, Thời trang</td>
                    <td className="px-4 py-3.5">Album Ảnh Số + Landing Page 1-Click Zalo</td>
                    <td className="px-4 py-3.5 text-[var(--ink-secondary)]">Gửi 1 link chọn mã thay file PDF nặng</td>
                    <td className="px-4 py-3.5">
                      <Link href="/dich-vu/album-anh-online-danh-muc-so" className="font-semibold text-[#0F4C3A] hover:underline">
                        Chi tiết →
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-medium">Đội nhóm vận hành trên Sheets & Page</td>
                    <td className="px-4 py-3.5">Google Sheets + Bot Telegram & Auto Fanpage</td>
                    <td className="px-4 py-3.5 text-[var(--ink-secondary)]">Nhập đơn qua Bot, tự đăng bài Fanpage</td>
                    <td className="px-4 py-3.5">
                      <Link href="/dich-vu/giai-phap-google-sheets-bot-telegram" className="font-semibold text-[#0F4C3A] hover:underline">
                        Chi tiết →
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
