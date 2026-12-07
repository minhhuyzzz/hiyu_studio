import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getServices, getSiteSettings } from "@/lib/content";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import LeadForm from "@/components/forms/LeadForm";

const settings = getSiteSettings();

export const metadata = buildMetadata({
  title: "Liên Hệ Tư Vấn & Đặt Lịch Triển Khai Giải Pháp",
  description:
    "Liên hệ trực tiếp với Hiyu Studio qua Zalo, Telegram hoặc biểu mẫu tư vấn. Phản hồi bản phác thảo demo và báo giá chi tiết trong 15 phút.",
  path: "/lien-he",
  settings,
});

export default function ContactPage() {
  const services = getServices();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Trang Chủ", path: "/" },
          { name: "Liên Hệ", path: "/lien-he" },
        ])}
      />

      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80 pt-28 sm:pt-32 pb-16 lg:pb-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-4">
            <Phone className="w-3.5 h-3.5 text-emerald-600" />
            <span>Kết Nối Trực Tiếp 24/7</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight">
            Liên Hệ &amp; Đặt Lịch Tư Vấn Miễn Phí
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Bạn đang có ý tưởng hoặc cần nâng cấp website, tự động hóa vận hành cho cửa hàng, doanh nghiệp? Hãy gửi thông tin hoặc gọi ngay cho {settings.brandName} để nhận demo và lộ trình triển khai trong 15 phút.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Channel Info (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                <h2 className="text-xl font-black text-slate-900 mb-6">
                  Kênh Kết Nối Nhanh
                </h2>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <strong className="text-[11px] font-bold text-slate-400 uppercase block">
                        Hotline Kỹ Sư Phụ Trách:
                      </strong>
                      <a
                        href={`tel:${settings.zaloPhone}`}
                        className="text-xl font-black text-slate-900 hover:text-emerald-600 transition no-underline"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm flex-shrink-0 shadow-sm">
                      Zalo
                    </div>
                    <div>
                      <strong className="text-[11px] font-bold text-slate-400 uppercase block">
                        Chat Zalo Trực Tiếp:
                      </strong>
                      <a
                        href={settings.zaloUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-blue-600 hover:text-blue-700 transition no-underline"
                      >
                        zalo.me/{settings.zaloPhone} (Phản hồi 15p)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <strong className="text-[11px] font-bold text-slate-400 uppercase block">
                        Email Tiếp Nhận Yêu Cầu:
                      </strong>
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-sm font-bold text-amber-700 hover:text-amber-800 transition no-underline"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0 shadow-sm">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <strong className="text-[11px] font-bold text-slate-400 uppercase block">
                        Khu Vực Hoạt Động:
                      </strong>
                      <span className="text-sm font-bold text-slate-900">
                        {settings.address}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl border border-slate-800">
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <Clock className="w-5 h-5" />
                  <h3 className="text-base font-black text-white m-0">
                    Phản Hồi Nhanh Chóng Trong 15 Phút
                  </h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Mọi yêu cầu gửi qua biểu mẫu sẽ được gửi thông báo tức thì về hệ thống tiếp nhận của {settings.brandName} để xử lý và gửi bản phác thảo demo sớm nhất.
                </p>
                <a
                  href={settings.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 no-underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Mở Chat Zalo Ngay</span>
                </a>
              </div>
            </div>

            {/* Right Lead Form (7 Cols) */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                    Đang tải biểu mẫu tư vấn...
                  </div>
                }
              >
                <LeadForm
                  services={services}
                  settings={settings}
                  sourcePage="/lien-he"
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
