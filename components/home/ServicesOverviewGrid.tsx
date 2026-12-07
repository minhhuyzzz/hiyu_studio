import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/lib/content-schema";
import ServiceCard from "@/components/services/ServiceCard";

export default function ServicesOverviewGrid({
  services,
}: {
  services: ServiceItem[];
}) {
  return (
    <section className="py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
              Hệ sinh thái 7 giải pháp
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Từ Website Chuyển Đổi Cao Đến Tự Động Hóa Vận Hành
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              Mỗi giải pháp được thiết kế may đo theo đúng bài toán thực tế của chủ shop, tiệm dịch vụ và doanh nghiệp SME tại Việt Nam.
            </p>
          </div>

          <Link
            href="/dich-vu"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0F4C3A] hover:underline"
          >
            <span>So sánh 7 nhóm dịch vụ</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
