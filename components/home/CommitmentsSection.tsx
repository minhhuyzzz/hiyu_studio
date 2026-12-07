import type { SiteSettings } from "@/lib/content-schema";

const INDUSTRIES = [
  "Ẩm Thực & F&B",
  "Thời Trang & Bán Hàng",
  "Spa & Y Tế",
  "Giáo Dục & Khóa Học",
  "Bất Động Sản",
];

const COMMITMENTS = [
  {
    code: "01 / SỞ HỮU",
    title: "Bàn Giao 100% Mã Nguồn",
    desc: "Bạn sở hữu toàn bộ dữ liệu, mã nguồn và quyền quản trị cao nhất, không bị khóa phụ thuộc vào nền tảng bên thứ ba.",
  },
  {
    code: "02 / HIỆU NĂNG",
    title: "Tải Trang Tức Thì < 0.8s",
    desc: "Mã nguồn thuần tinh gọn, không cài cắm plugin thừa gây nặng máy chủ, mang lại trải nghiệm mượt mà trên di động.",
  },
  {
    code: "03 / CHUYỂN ĐỔI",
    title: "Mua Hàng & Đặt Lịch 1-Chạm",
    desc: "Khách hàng bấm gọi hoặc gửi đơn hàng trực tiếp về Zalo / Telegram của bạn, thao tác nhanh gọn giúp tăng tỷ lệ chốt đơn.",
  },
  {
    code: "04 / ĐỒNG HÀNH",
    title: "Bảo Hành 1 Năm & Hỗ Trợ 1-1",
    desc: "Kỹ sư phụ trách trực tiếp hướng dẫn sử dụng, sao lưu dữ liệu và hỗ trợ xử lý kỹ thuật nhanh chóng qua Zalo.",
  },
];

export default function CommitmentsSection({
  settings,
}: {
  settings: SiteSettings;
}) {
  return (
    <section
      className="bg-white py-14 border-b border-slate-200/80"
      id="thTrustSection"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Industry Trust Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-slate-100">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600 block mb-1">
              {settings.brandName}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight m-0">
              Giải Pháp Website &amp; Tự Động Hóa Cho Doanh Nghiệp và Cá Nhân
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {INDUSTRIES.map((tag) => (
              <span
                key={tag}
                className="text-xs font-bold text-slate-700 bg-slate-100 px-3.5 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 4 Core Studio Commitments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
          {COMMITMENTS.map((item) => (
            <div key={item.code}>
              <div className="text-xs font-black text-slate-400 mb-2">
                {item.code}
              </div>
              <h3 className="text-base font-black text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed m-0">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
