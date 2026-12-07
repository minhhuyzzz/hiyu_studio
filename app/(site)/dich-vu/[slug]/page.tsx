import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getServiceBySlug,
  getServices,
  getSiteSettings,
  getTemplatesByService,
} from "@/lib/content";
import {
  buildBreadcrumbJsonLd,
  buildMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { Suspense } from "react";
import JsonLd from "@/components/seo/JsonLd";
import ServiceDetailView from "@/components/services/ServiceDetailView";
import LeadForm from "@/components/forms/LeadForm";

export function generateStaticParams() {
  return getServices().map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const settings = getSiteSettings();

  if (!service) {
    return { title: "Không tìm thấy dịch vụ" };
  }

  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/dich-vu/${service.slug}`,
    ogImage: service.ogImage || service.heroImage,
    settings,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const settings = getSiteSettings();
  const services = getServices();
  const relatedTemplates = getTemplatesByService(service.slug);

  return (
    <>
      <JsonLd
        data={[
          buildServiceJsonLd(service, settings),
          buildBreadcrumbJsonLd([
            { name: "Trang Chủ", path: "/" },
            { name: "Dịch Vụ", path: "/dich-vu" },
            { name: service.title, path: `/dich-vu/${service.slug}` },
          ]),
        ]}
      />
      <ServiceDetailView
        service={service}
        relatedTemplates={relatedTemplates}
        settings={settings}
        leadFormSlot={
          <Suspense fallback={null}>
            <LeadForm
              services={services}
              settings={settings}
              defaultService={service.title}
              sourcePage={`/dich-vu/${service.slug}`}
            />
          </Suspense>
        }
      />
    </>
  );
}
