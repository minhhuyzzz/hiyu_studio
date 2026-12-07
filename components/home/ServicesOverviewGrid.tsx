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
} from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import SpotlightCard from "@/components/common/SpotlightCard";
import type { ServiceItem } from "@/lib/content-schema";

function ServiceGlyph({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "calendar":
      return <CalendarClock className="w-4 h-4 text-emerald-600" />;
    case "chart":
      return <BarChart3 className="w-4 h-4 text-emerald-600" />;
    case "bag":
      return <ShoppingBag className="w-4 h-4 text-emerald-600" />;
    case "images":
      return <Images className="w-4 h-4 text-emerald-600" />;
    case "megaphone":
      return <Megaphone className="w-4 h-4 text-emerald-600" />;
    case "bot":
      return <Bot className="w-4 h-4 text-emerald-600" />;
    default:
      return <Globe className="w-4 h-4 text-emerald-600" />;
  }
}

export default function ServicesOverviewGrid({
  services,
  hideHeader = false,
  surfaceClass = "bg-white py-20 lg:py-24",
}: {
  services: ServiceItem[];
  hideHeader?: boolean;
  surfaceClass?: string;
}) {
  return (
    <section
      className={`${surfaceClass} border-b border-slate-200/80`}
      id="thServices"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!hideHeader ? (
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 mb-4 tracking-tight">
                7 Dịch Vụ Trọng Tâm Tại Hiyu Studio
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Từ website tốc độ cao dưới 0.8s đến Mini App đặt lịch, Dashboard đối soát lãi ròng và tự động hóa Telegram, Fanpage.
              </p>
            </div>
          </ScrollReveal>
        ) : null}

        {/* 7 Service Cards in Zero-Void 21st.dev Asymmetric Bento Grid (Row 1: 2+1, Row 2: 1+1+1, Row 3: 1+2) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {services.map((svc, idx) => {
            const isWide =
              services.length === 7 && (idx === 0 || idx === 6);

            return (
              <ScrollReveal
                key={svc.slug}
                delay={idx * 45}
                className={isWide ? "lg:col-span-2" : "lg:col-span-1"}
              >
                <SpotlightCard className="group h-full bg-white border border-slate-200/90 rounded-3xl shadow-sm hover:shadow-xl hover:border-emerald-400/70 transition-all duration-300">
                  <div
                    className={`h-full flex ${
                      isWide ? "flex-col md:flex-row" : "flex-col"
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-slate-100 ${
                        isWide
                          ? "h-60 md:h-auto md:w-[46%] shrink-0 border-b md:border-b-0 md:border-r border-slate-100"
                          : "h-56 w-full border-b border-slate-100"
                      }`}
                    >
                      <img
                        src={svc.heroImage}
                        alt={svc.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                        loading={idx < 3 ? "eager" : "lazy"}
                      />
                    </div>

                    <div className="p-6 sm:p-7 flex flex-col flex-grow bg-white">
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-700">
                          <ServiceGlyph icon={svc.icon} />
                          <span>{svc.eyebrow}</span>
                        </div>
                        <span className="text-[11px] font-bold text-slate-400 tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-2 group-hover:text-emerald-700 transition">
                        {svc.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-5 flex-grow">
                        {svc.shortDesc}
                      </p>

                      <ul className="space-y-2 mb-6 text-xs font-semibold text-slate-700 list-none p-0 m-0">
                        {svc.deliverables.slice(0, isWide ? 4 : 3).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-emerald-600 mt-0.5 shrink-0">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
                        <span className="text-xs font-bold text-slate-500 tabular-nums">
                          {svc.deliveryTime}
                        </span>
                        <Link
                          href={`/dich-vu/${svc.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-emerald-600 px-4 sm:px-5 py-2.5 rounded-full transition no-underline shadow-sm"
                        >
                          <span>Xem Chi Tiết</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
