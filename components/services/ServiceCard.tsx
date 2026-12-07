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
import type { ServiceItem } from "@/lib/content-schema";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const cls = "w-3.5 h-3.5 text-emerald-400";
  switch (icon) {
    case "calendar":
      return <CalendarClock className={cls} />;
    case "chart":
      return <BarChart3 className={cls} />;
    case "bag":
      return <ShoppingBag className={cls} />;
    case "images":
      return <Images className={cls} />;
    case "megaphone":
      return <Megaphone className={cls} />;
    case "bot":
      return <Bot className={cls} />;
    default:
      return <Globe className={cls} />;
  }
}

export default function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="group bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-emerald-500/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      <div className="relative h-56 overflow-hidden bg-slate-100 border-b border-slate-100">
        <img
          src={service.heroImage}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          loading="lazy"
        />
        <div className="absolute top-3.5 left-3.5 bg-slate-950/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2 max-w-[85%]">
          <ServiceIcon icon={service.icon} />
          <span className="truncate">{service.eyebrow}</span>
        </div>
      </div>

      <div className="p-7 flex flex-col flex-grow bg-white">
        <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-emerald-700 transition">
          {service.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 flex-grow">
          {service.shortDesc}
        </p>

        <ul className="space-y-2.5 mb-6 text-xs font-semibold text-slate-700 list-none p-0 m-0">
          {service.deliverables.slice(0, 4).map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase block">
              {service.deliveryTime}
            </span>
            <strong className="text-sm font-black text-slate-900">
              {service.startingPrice}
            </strong>
          </div>
          <Link
            href={`/dich-vu/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-emerald-600 px-5 py-2.5 rounded-full transition no-underline shadow-sm"
          >
            <span>Chi Tiết</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
