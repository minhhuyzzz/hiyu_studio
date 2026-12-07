import { Headphones, MousePointerClick, ShieldCheck, Zap } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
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
    icon: ShieldCheck,
    title: "Bàn Giao 100% Mã Nguồn",
    desc: "Khách hàng sở hữu toàn bộ mã nguồn, dữ liệu và quyền quản trị cao nhất, không phụ thuộc nền tảng bên thứ ba.",
  },
  {
    icon: Zap,
    title: "Tải Trang Tức Thì < 0.8s",
    desc: "Mã nguồn tinh gọn không plugin thừa, giữ tốc độ mượt mà trên mọi thiết bị và kết nối di động.",
  },
  {
    icon: MousePointerClick,
    title: "Mua Hàng & Đặt Lịch 1-Chạm",
    desc: "Khách bấm gọi hoặc gửi đơn hàng trực tiếp về Zalo, Telegram, rút ngắn bước thao tác để tăng tỷ lệ chốt đơn.",
  },
  {
    icon: Headphones,
    title: "Bảo Hành 1 Năm & Hỗ Trợ 1-1",
    desc: "Kỹ sư phụ trách trực tiếp hướng dẫn quản trị, sao lưu định kỳ và xử lý kỹ thuật nhanh qua Zalo.",
  },
];

export default function CommitmentsSection({
  settings,
}: {
  settings: SiteSettings;
}) {
  return (
    <section
      className="bg-white py-14 sm:py-16 border-b border-slate-200/80"
      id="thTrustSection"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Top Industry Trust Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-slate-100">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-600 block mb-1.5">
                {settings.brandName}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight m-0 text-balance">
                Giải Pháp Website &amp; Tự Động Hóa Cho Doanh Nghiệp
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {INDUSTRIES.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-bold text-slate-700 bg-slate-100/90 border border-slate-200/70 px-3.5 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* 4 Core Studio Commitments */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-10">
          {COMMITMENTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={idx * 60}>
                <div className="h-full rounded-2xl border border-slate-200/70 bg-slate-50/40 p-5 sm:p-6 hover:border-emerald-300/80 hover:bg-white transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-black text-slate-900 mb-2 tabular-nums">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed m-0">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
