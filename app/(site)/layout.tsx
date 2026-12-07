import { getServices, getSiteSettings } from "@/lib/content";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import FloatingHub from "@/components/common/FloatingHub";
import ScrollProgressBar from "@/components/common/ScrollProgressBar";
import JsonLd from "@/components/seo/JsonLd";
import { buildOrganizationJsonLd } from "@/lib/seo";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = getSiteSettings();
  const services = getServices();

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 overflow-x-hidden">
      <ScrollProgressBar />
      <JsonLd data={buildOrganizationJsonLd(settings)} />
      <SiteHeader settings={settings} services={services} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} services={services} />
      <FloatingHub settings={settings} />
    </div>
  );
}
