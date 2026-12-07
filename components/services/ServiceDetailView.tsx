import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Sparkles } from "lucide-react";
import type {
  ServiceItem,
  SiteSettings,
  TemplateItem,
} from "@/lib/content-schema";
import { buildZaloContextUrl } from "@/lib/content";
import TemplateCard from "@/components/templates/TemplateCard";
import VideoEmbed from "@/components/common/VideoEmbed";

export default function ServiceDetailView({
  service,
  relatedTemplates,
  settings,
  leadFormSlot,
}: {
  service: ServiceItem;
  relatedTemplates: TemplateItem[];
  settings: SiteSettings;
  leadFormSlot: React.ReactNode;
}) {
  const zaloConsultUrl = buildZaloContextUrl(
    settings.zaloUrl,
    settings.zaloPhone,
    `Tư vấn dịch vụ ${service.title}`
  );

  return (
    <div className="pb-20">
      {/* Solution Hero Header */}
      <section className="bg-white border-b border-slate-200/70 pt-28 sm:pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-slate-500 mb-4 flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="text-slate-500 hover:text-emerald-600 no-underline">
              Trang chủ
            </Link>
            <span>/</span>
            <Link href="/dich-vu" className="text-slate-500 hover:text-emerald-600 no-underline">
              Dịch vụ
            </Link>
            <span>/</span>
            <span className="text-emerald-700 font-bold">{service.title}</span>
          </nav>

          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="bg-slate-100 text-slate-700 text-xs font-extrabold px-3.5 py-1 rounded-full border border-slate-200">
              {service.eyebrow}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-3 tracking-tight">
            {service.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            {service.shortDesc}
          </p>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar Layout */}
      <section className="bg-slate-50 py-12 lg:py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* LEFT MAIN CONTENT (8 cols) */}
            <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm space-y-10">
              {/* Mockup Image Frame */}
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  className="w-full h-auto max-h-[420px] object-cover"
                />
              </div>

              {/* Highlights Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center sm:text-left">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase block">
                    Thời gian triển khai
                  </span>
                  <strong className="text-base sm:text-lg font-black text-emerald-600">
                    {service.deliveryTime}
                  </strong>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase block">
                    Chi phí tham khảo
                  </span>
                  <strong className="text-base sm:text-lg font-black text-blue-600">
                    {service.startingPrice}
                  </strong>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase block">
                    Hỗ trợ kỹ thuật
                  </span>
                  <strong className="text-base sm:text-lg font-black text-slate-900">
                    100% Mã nguồn &amp; 1-1
                  </strong>
                </div>
              </div>

              {/* Problems Solved */}
              <div>
                <h2 className="text-2xl font-black text-slate-950 mb-4 tracking-tight">
                  1. Bài Toán Thực Tế Được Giải Quyết
                </h2>
                <div className="space-y-3">
                  {service.problems.map((problem) => (
                    <div
                      key={problem}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                      <span>{problem}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Deliverables */}
              <div>
                <h2 className="text-2xl font-black text-slate-950 mb-4 tracking-tight">
                  2. Hạng Mục Bàn Giao Trọn Gói
                </h2>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <ul className="space-y-4 text-sm text-slate-800 list-none p-0 m-0">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <strong className="text-slate-900 font-bold">
                            {item}
                          </strong>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Workflow */}
              <div>
                <h2 className="text-2xl font-black text-slate-950 mb-4 tracking-tight">
                  3. Quy Trình Triển Khai
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {service.workflowSteps.map((ws) => (
                    <div
                      key={ws.step}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                    >
                      <span className="font-mono-tech text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                        Bước {ws.step}
                      </span>
                      <h3 className="mt-1.5 text-base font-black text-slate-900">
                        {ws.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 m-0">
                        {ws.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {service.demoVideoUrl ? (
                <div>
                  <h2 className="text-2xl font-black text-slate-950 mb-4 tracking-tight">
                    Video Minh Họa Hoạt Động
                  </h2>
                  <VideoEmbed
                    url={service.demoVideoUrl}
                    title={`Video giới thiệu ${service.title}`}
                  />
                </div>
              ) : null}

              {/* Related Templates */}
              {relatedTemplates.length > 0 ? (
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                        Mẫu Giao Diện &amp; Demo Tiêu Biểu
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        Các giao diện mẫu đi kèm dịch vụ {service.title}.
                      </p>
                    </div>
                    <Link
                      href={`/kho-mau?service=${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 no-underline"
                    >
                      <span>Xem tại Kho Mẫu</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    {relatedTemplates.slice(0, 6).map((tpl) => (
                      <TemplateCard
                        key={tpl.slug}
                        template={tpl}
                        settings={settings}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Service FAQ */}
              {service.faqs.length > 0 ? (
                <div>
                  <h2 className="text-2xl font-black text-slate-950 mb-4 tracking-tight">
                    Câu Hỏi Thường Gặp Về Dịch Vụ Này
                  </h2>
                  <div className="space-y-3">
                    {service.faqs.map((faq) => (
                      <details
                        key={faq.question}
                        className="group rounded-2xl border border-slate-200 bg-slate-50 p-5"
                      >
                        <summary className="cursor-pointer list-none font-bold text-slate-900 flex items-center justify-between gap-3 text-sm">
                          <span>{faq.question}</span>
                          <span className="text-emerald-600 font-black">+</span>
                        </summary>
                        <p className="mt-3 border-t border-slate-200/80 pt-3 text-xs sm:text-sm leading-relaxed text-slate-600 m-0">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* RIGHT STICKY SIDEBAR (4 cols) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-xl border border-slate-800 space-y-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 block">
                  Tư Vấn Nhanh Qua Zalo
                </span>
                <h3 className="text-xl font-black text-white m-0">
                  Nhận Demo &amp; Báo Giá Chi Tiết
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed m-0">
                  Trao đổi trực tiếp với kỹ sư của {settings.brandName} để xem bản chạy thử và lộ trình triển khai trong 15 phút.
                </p>
                <ul className="space-y-2 text-xs text-slate-300 list-none p-0 m-0">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Bàn giao 100% mã nguồn</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Bảo hành kỹ thuật 1 năm</span>
                  </li>
                </ul>
                <a
                  href={zaloConsultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 py-3.5 rounded-2xl shadow-lg transition no-underline"
                >
                  <span>Chat Zalo ({settings.phone})</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {leadFormSlot}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
