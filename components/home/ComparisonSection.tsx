import { Check, Sparkles } from "lucide-react";
import type { SiteSettings } from "@/lib/content-schema";

const ROWS = [
  {
    criterion: "Tốc Độ Tải Trang",
    sub: "Điểm Google PageSpeed",
    legacy:
      "3 - 6 giây. Điểm PageSpeed 35 - 50, cài hàng chục plugin thừa làm chậm web.",
    studioLead: "< 0.8 giây.",
    studioDetail:
      "Đạt 95 - 100 điểm xanh, mã nguồn tinh gọn chạy trực tiếp trên hạ tầng đám mây tốc độ cao.",
  },
  {
    criterion: "Chốt Đơn & Đặt Lịch",
    sub: "Tối ưu tỷ lệ chuyển đổi",
    legacy:
      "Bắt buộc đăng ký tài khoản, form thanh toán rườm rà làm rơi rụng 60% khách mua.",
    studioLead: "Mua Hàng & Đặt Lịch 1-Chạm.",
    studioDetail:
      "Đơn hàng và thông tin gửi tức thì về Zalo, Telegram và Google Sheets.",
  },
  {
    criterion: "Trải Nghiệm Di Động",
    sub: "Thao tác trên Smartphone",
    legacy:
      "Vỡ khung, chữ nhỏ khó đọc, thanh menu phức tạp, giật lag trên mạng 4G.",
    studioLead: "100% Tối Ưu Di Động.",
    studioDetail:
      "Nút bấm vừa vặn ngón tay, tối ưu cho thói quen lướt điện thoại của người Việt.",
  },
  {
    criterion: "Quyền Sở Hữu Mã Nguồn",
    sub: "Quyền kiểm soát dữ liệu",
    legacy:
      "Không bàn giao mã nguồn gốc, bị khóa phụ thuộc và phải trả phí duy trì đắt đỏ mỗi năm.",
    studioLead: "Bàn Giao 100% Mã Nguồn.",
    studioDetail:
      "Bạn sở hữu tài sản số vĩnh viễn trên kho GitHub riêng, toàn quyền chủ động.",
  },
  {
    criterion: "Bảo Hành & Hỗ Trợ Kỹ Thuật",
    sub: "Đồng hành sau bàn giao",
    legacy:
      "Đùn đẩy trách nhiệm, chờ đợi hỗ trợ qua ticket chậm trễ từ 3 - 7 ngày làm việc.",
    studioLead: "Bảo Hành 1 Năm & Hỗ Trợ 1-1.",
    studioDetail:
      "Kỹ sư trực tiếp hướng dẫn quản trị và xử lý sự cố nhanh chóng qua Zalo.",
  },
];

export default function ComparisonSection({
  settings,
}: {
  settings: SiteSettings;
}) {
  return (
    <section
      className="bg-slate-50 py-20 lg:py-24 border-b border-slate-200/80"
      id="thComparisonSection"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>So Sánh Công Nghệ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mb-3 tracking-tight">
            Vì Sao Website Của {settings.brandName} Khác Biệt?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Bảng so sánh chi tiết giữa website cài theme mua sẵn đại trà và giải pháp thiết kế tối ưu chuyển đổi của chúng tôi.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/80">
                  <th className="py-5 px-6 sm:px-8 text-xs font-black text-slate-400 uppercase tracking-wider w-1/3">
                    Tiêu Chí Kỹ Thuật &amp; Vận Hành
                  </th>
                  <th className="py-5 px-6 sm:px-8 text-xs font-black text-slate-500 uppercase tracking-wider w-1/3 bg-slate-100/50">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-slate-400" />
                      <span>Website Đại Trà / Mua Sẵn</span>
                    </div>
                  </th>
                  <th className="py-5 px-6 sm:px-8 text-xs font-black text-emerald-800 uppercase tracking-wider w-1/3 bg-emerald-50/80 border-l border-emerald-200/60">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="font-extrabold">{settings.brandName}</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {ROWS.map((row) => (
                  <tr key={row.criterion} className="hover:bg-slate-50/50 transition">
                    <td className="py-5 px-6 sm:px-8 font-black text-slate-900">
                      <div>{row.criterion}</div>
                      <span className="text-[11px] font-normal text-slate-400">
                        {row.sub}
                      </span>
                    </td>
                    <td className="py-5 px-6 sm:px-8 text-slate-500 bg-slate-50/30">
                      <div className="flex items-start gap-2">
                        <span className="text-rose-500 font-bold">✕</span>
                        <span>{row.legacy}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 sm:px-8 text-slate-900 bg-emerald-50/30 font-medium border-l border-emerald-100">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-emerald-700">
                            {row.studioLead}
                          </strong>{" "}
                          {row.studioDetail}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
