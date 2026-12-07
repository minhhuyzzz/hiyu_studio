import { ArrowRight, Sparkles } from "lucide-react";
import type { SiteSettings } from "@/lib/content-schema";

const SHOWCASE_TILES = [
  {
    image: "/images/studio/showcase-food-brand.jpg",
    alt: "Dự án Ẩm Thực Nhà Hàng Sen Việt",
    eyebrow: "Ngành Ẩm Thực & F&B",
    eyebrowColor: "text-amber-400",
    title: "Giao diện hiện đại cho chuỗi nhà hàng & Menu QR",
    btnColor: "bg-amber-600 hover:bg-amber-500",
    zaloText: "Tôi muốn xem demo website ẩm thực nhà hàng",
  },
  {
    image: "/images/studio/mockup-clinic-care.jpg",
    alt: "Dự án Y Tế Nha Khoa Care Clinic",
    eyebrow: "Y Tế & Nha Khoa",
    eyebrowColor: "text-cyan-400",
    title: "Hệ thống đặt lịch khám tự động & Hồ sơ bác sĩ",
    btnColor: "bg-cyan-600 hover:bg-cyan-500",
    zaloText: "Tôi muốn xem demo website y tế phòng khám",
  },
  {
    image: "/images/studio/showcase-agro-green.jpg",
    alt: "Dự án Kho Lạnh Nông Sản Phú Sĩ",
    eyebrow: "Nông Sản & Kho Lạnh",
    eyebrowColor: "text-emerald-400",
    title: "Hệ sinh thái xuất nhập khẩu & Giới thiệu kho vận",
    btnColor: "bg-emerald-600 hover:bg-emerald-500",
    zaloText: "Tôi muốn xem demo website nông sản kho lạnh",
  },
  {
    image: "/images/studio/showcase-tech-blue.jpg",
    alt: "Dự án Công Nghệ & Dashboard Lãi Ròng",
    eyebrow: "Công Nghệ & Dashboard TMĐT",
    eyebrowColor: "text-blue-400",
    title: "Cổng thông tin doanh nghiệp & Đối soát lãi ròng sàn TMĐT",
    btnColor: "bg-blue-600 hover:bg-blue-500",
    zaloText: "Tôi muốn xem demo website công nghệ và Dashboard",
  },
  {
    image: "/images/studio/mockup-real-estate.jpg",
    alt: "Dự án Bất Động Sản Skyline",
    eyebrow: "Bất Động Sản Cao Cấp",
    eyebrowColor: "text-amber-400",
    title: "Mặt bằng phân lô 360 độ & Brochure trực tuyến",
    btnColor: "bg-amber-600 hover:bg-amber-500",
    zaloText: "Tôi muốn xem demo website bất động sản",
  },
  {
    image: "/images/studio/mockup-fashion-ecom.jpg",
    alt: "Dự án Thời Trang & Setup Sàn TMĐT",
    eyebrow: "Thời Trang & Bán Hàng",
    eyebrowColor: "text-rose-400",
    title: "Bán hàng chuyên nghiệp & gửi thẳng đơn về Zalo",
    btnColor: "bg-rose-600 hover:bg-rose-500",
    zaloText: "Tôi muốn xem demo website bán hàng thời trang",
  },
];

export default function ProjectMatrixSection({
  settings,
}: {
  settings: SiteSettings;
}) {
  return (
    <section
      className="bg-slate-50 py-20 lg:py-28 text-slate-900 border-b border-slate-200/80"
      id="thProjectMatrixSection"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Không Gian Trưng Bày Đa Thiết Bị</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            Dự Án
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Chiêm ngưỡng các giao diện đa nền tảng (màn hình máy tính, laptop &amp; điện thoại) được {settings.brandName} thiết kế riêng cho từng ngành hàng.
          </p>
        </div>

        {/* 3x2 Showcase Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SHOWCASE_TILES.map((tile) => (
            <div key={tile.alt} className="th-matrix-card group h-80 sm:h-96 shadow-sm">
              <img
                src={tile.image}
                alt={tile.alt}
                className="th-matrix-img"
                loading="lazy"
              />
              <div className="th-matrix-overlay absolute inset-0 z-10 bg-slate-950/80 backdrop-blur-sm opacity-0 flex flex-col items-center justify-center p-6 text-center">
                <span
                  className={`text-xs font-bold uppercase tracking-widest mb-2 ${tile.eyebrowColor}`}
                >
                  {tile.eyebrow}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white mb-4 max-w-xs">
                  {tile.title}
                </h3>
                <a
                  href={`${settings.zaloUrl}?text=${encodeURIComponent(tile.zaloText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-xs font-bold text-white px-6 py-3 rounded-full transition shadow-lg no-underline ${tile.btnColor}`}
                >
                  <span>Trải Nghiệm Ngay</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href={settings.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-8 py-4 rounded-full shadow-xl shadow-emerald-600/30 transition no-underline"
          >
            <span>Nhận Đề Xuất Thiết Kế Theo Đúng Ngành Của Bạn</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
