import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CalendarClock,
  Check,
  Globe,
  Images,
  Megaphone,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { ServiceItem } from "@/lib/content-schema";

function ServiceGlyph({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "calendar":
      return <CalendarClock className="w-3.5 h-3.5 text-emerald-400" />;
    case "chart":
      return <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />;
    case "bag":
      return <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />;
    case "images":
      return <Images className="w-3.5 h-3.5 text-emerald-400" />;
    case "megaphone":
      return <Megaphone className="w-3.5 h-3.5 text-emerald-400" />;
    case "bot":
      return <Bot className="w-3.5 h-3.5 text-emerald-400" />;
    default:
      return <Globe className="w-3.5 h-3.5 text-emerald-400" />;
  }
}

export default function ServicesOverviewGrid({
  services,
}: {
  services: ServiceItem[];
}) {
  return (
    <section
      className="bg-white py-20 border-b border-slate-200/80"
      id="thServices"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Hệ Sinh Thái Giải Pháp Số</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 mb-4 tracking-tight">
            7 Dịch Vụ Trọng Tâm Tại Hiyu Studio
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Thiết kế sát hành vi người dùng Việt Nam: từ website tốc độ cao dưới 0.8s đến Mini App đặt lịch, Dashboard đối soát lãi ròng và tự động hóa Telegram, Fanpage.
          </p>
        </div>

        {/* 7 Service Cards in TailPress Card Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc) => (
            <div
              key={svc.slug}
              className="group bg-slate-50/50 border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-emerald-500/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-60 overflow-hidden bg-slate-100 border-b border-slate-100">
                <img
                  src={svc.heroImage}
                  alt={svc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3.5 left-3.5 bg-slate-950/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2 max-w-[85%]">
                  <ServiceGlyph icon={svc.icon} />
                  <span className="truncate">{svc.eyebrow}</span>
                </div>
              </div>

              <div className="p-7 flex flex-col flex-grow bg-white">
                <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-emerald-700 transition">
                  {svc.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 flex-grow">
                  {svc.shortDesc}
                </p>

                <ul className="space-y-2.5 mb-6 text-xs font-semibold text-slate-700 list-none p-0 m-0">
                  {svc.deliverables.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-emerald-600 mt-0.5 flex-shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
                  <span className="text-xs font-bold text-slate-500">
                    {svc.deliveryTime}
                  </span>
                  <Link
                    href={`/dich-vu/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-emerald-600 px-5 py-2.5 rounded-full transition no-underline shadow-sm"
                  >
                    <span>Khám Phá Giải Pháp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
