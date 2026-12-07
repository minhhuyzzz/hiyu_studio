import { getServices, getSiteSettings } from "@/lib/content";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import StickyZaloButton from "@/components/common/StickyZaloButton";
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
    <div className="flex min-h-screen flex-col">
      <JsonLd data={buildOrganizationJsonLd(settings)} />
      <SiteHeader settings={settings} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} services={services} />
      <StickyZaloButton settings={settings} />
    </div>
  );
}
