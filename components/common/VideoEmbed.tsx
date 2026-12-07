import { parseVideoEmbedUrl } from "@/lib/toc";

export default function VideoEmbed({
  url,
  title,
}: {
  url?: string;
  title?: string;
}) {
  if (!url) return null;
  const spec = parseVideoEmbedUrl(url);
  if (!spec) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#14171A] shadow-sm">
      <div className="aspect-video w-full">
        {spec.kind === "video" ? (
          <video
            controls
            preload="metadata"
            playsInline
            src={spec.src}
            className="h-full w-full object-cover"
          />
        ) : (
          <iframe
            src={spec.src}
            title={title || spec.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        )}
      </div>
    </div>
  );
}
