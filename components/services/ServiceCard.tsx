import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CalendarCheck,
  Globe,
  Images,
  Megaphone,
  ShoppingBag,
} from "lucide-react";
import type { ServiceItem } from "@/lib/content-schema";

export function ServiceIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: ServiceItem["icon"];
  className?: string;
}) {
  switch (icon) {
    case "calendar":
      return <CalendarCheck className={className} />;
    case "chart":
      return <BarChart3 className={className} />;
    case "bag":
      return <ShoppingBag className={className} />;
    case "images":
      return <Images className={className} />;
    case "megaphone":
      return <Megaphone className={className} />;
    case "bot":
      return <Bot className={className} />;
    case "globe":
    default:
      return <Globe className={className} />;
  }
}

export default function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0F4C3A]/35 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0F4C3A]/15 bg-[#0F4C3A]/8 text-[#0F4C3A]">
            <ServiceIcon icon={service.icon} />
          </div>
          <span className="font-mono-tech rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-medium text-[var(--ink-secondary)]">
            {service.deliveryTime}
          </span>
        </div>

        <p className="font-mono-tech mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8863B]">
          {service.eyebrow}
        </p>
        <h3 className="font-display mt-1.5 text-xl font-bold leading-snug text-[var(--ink-primary)] group-hover:text-[#0F4C3A]">
          <Link href={`/dich-vu/${service.slug}`}>{service.title}</Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {service.shortDesc}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
        <span className="text-xs font-semibold text-[var(--ink-primary)]">
          {service.startingPrice}
        </span>
        <Link
          href={`/dich-vu/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] transition-transform group-hover:translate-x-0.5"
        >
          <span>Xem giải pháp</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
