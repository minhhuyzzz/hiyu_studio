import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import type { SiteSettings } from "@/lib/content-schema";

const SHOWCASE_TILES = [
  {
    image: "/images/studio/service-website-showcase.jpg",
    alt: "Thiết kế Website doanh nghiệp đa thiết bị",
    eyebrow: "Website Doanh Nghiệp",
    eyebrowColor: "text-emerald-400",
    title: "Giao diện độc bản hiển thị sắc nét trên máy tính & di động",
    btnColor: "bg-emerald-600 hover:bg-emerald-500",
    zaloText: "Tôi muốn xem demo website doanh nghiệp tốc độ cao",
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
    image: "/images/studio/service-dashboard-profit.jpg",
    alt: "Dự án Dashboard Đối Soát Lãi Ròng TMĐT",
    eyebrow: "Dashboard TMĐT",
    eyebrowColor: "text-emerald-400",
    title: "Đối soát lãi ròng, phí sàn & công nợ theo thời gian thực",
    btnColor: "bg-emerald-600 hover:bg-emerald-500",
    zaloText: "Tôi muốn xem demo Dashboard đối soát lãi ròng sàn TMĐT",
  },
  {
    image: "/images/studio/mockup-fashion-ecom.jpg",
    alt: "Dự án Thời Trang & Bán Hàng Trực Tuyến",
    eyebrow: "Thời Trang & Bán Hàng",
    eyebrowColor: "text-rose-400",
    title: "Trải nghiệm chọn size mượt mà & gửi thẳng đơn về Zalo",
    btnColor: "bg-rose-600 hover:bg-rose-500",
    zaloText: "Tôi muốn xem demo website bán hàng thời trang",
  },
  {
    image: "/images/studio/mockup-real-estate.jpg",
    alt: "Dự án Bất Động Sản Skyline",
    eyebrow: "Bất Động Sản",
    eyebrowColor: "text-amber-400",
    title: "Mặt bằng phân lô trực quan & Brochure trực tuyến",
    btnColor: "bg-amber-600 hover:bg-amber-500",
    zaloText: "Tôi muốn xem demo website bất động sản",
  },
  {
    image: "/images/studio/mockup-decor.jpg",
    alt: "Dự án Nội Thất & Danh Mục Sản Phẩm Số",
    eyebrow: "Nội Thất & Showroom",
    eyebrowColor: "text-emerald-400",
    title: "Album ảnh độ phân giải cao & bảng thông số dự án",
    btnColor: "bg-emerald-600 hover:bg-emerald-500",
    zaloText: "Tôi muốn xem demo website nội thất showroom",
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
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight">
              Giao Diện Theo Từng Ngành Hàng
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Mỗi sản phẩm tại {settings.brandName} được thiết kế riêng cho hành vi tìm kiếm và mua hàng trên máy tính lẫn điện thoại.
            </p>
          </div>
        </ScrollReveal>

        {/* 3x2 Showcase Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SHOWCASE_TILES.map((tile, idx) => (
            <ScrollReveal key={tile.alt} delay={idx * 50}>
              <div className="th-matrix-card group h-80 sm:h-96 shadow-sm">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  className="th-matrix-img"
                  loading={idx < 3 ? "eager" : "lazy"}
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
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={120}>
          <div className="text-center mt-14">
            <a
              href={settings.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-8 py-4 rounded-full shadow-xl shadow-emerald-600/25 transition no-underline"
            >
              <span>Nhận Đề Xuất Giao Diện Theo Ngành</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
