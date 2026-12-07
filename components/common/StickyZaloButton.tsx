import { MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/lib/content-schema";

export default function StickyZaloButton({
  settings,
}: {
  settings: SiteSettings;
}) {
  return (
    <a
      href={settings.zaloUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat Zalo tư vấn ngay (${settings.phone})`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-[#0F4C3A] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#0B3A2C]"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
      </span>
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Zalo Tư Vấn 15 Phút</span>
      <span className="sm:hidden">Zalo</span>
    </a>
  );
}
