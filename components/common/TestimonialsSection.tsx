import { Quote } from "lucide-react";
import type { TestimonialItem } from "@/lib/content-schema";

export default function TestimonialsSection({
  testimonials,
  title = "Khách hàng nói gì sau khi triển khai?",
  subtitle = "Những kết quả thực tế từ các chủ shop, spa, xưởng sản xuất và doanh nghiệp đồng hành cùng Hiyu Studio.",
}: {
  testimonials: TestimonialItem[];
  title?: string;
  subtitle?: string;
}) {
  if (testimonials.length === 0) return null;

  return (
    <section className="border-t border-[var(--border-subtle)] bg-[#F2F0EB]/65 py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
            Minh chứng thực chiến
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            {subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#0F4C3A]/10 px-3 py-1 text-xs font-semibold text-[#0F4C3A]">
                    {item.metric}
                  </span>
                  <Quote className="h-5 w-5 text-[#B8863B]/60" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-primary)]">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-sm font-bold text-[var(--ink-primary)]">
                  {item.author}
                </p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {item.role} • {item.company}
                </p>
                <p className="font-mono-tech mt-1 text-[11px] text-[#B8863B]">
                  {item.serviceTag}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
