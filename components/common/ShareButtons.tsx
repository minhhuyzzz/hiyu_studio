"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export default function ShareButtons({
  path,
  title,
  compact = false,
}: {
  path: string;
  title: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (typeof window !== "undefined") {
      return new URL(path, window.location.origin).toString();
    }
    return path;
  };

  const handleCopy = async () => {
    try {
      const url = getShareUrl();
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const handleFacebook = () => {
    const url = encodeURIComponent(getShareUrl());
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleZaloShare = async () => {
    const url = getShareUrl();
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    await handleCopy();
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {!compact ? (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          <Share2 className="h-3.5 w-3.5" />
          Chia sẻ:
        </span>
      ) : null}
      <button
        type="button"
        onClick={handleFacebook}
        className="rounded-full border border-[var(--border-subtle)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
      >
        Facebook
      </button>
      <button
        type="button"
        onClick={handleZaloShare}
        className="rounded-full border border-[var(--border-subtle)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
      >
        Zalo / Chia sẻ nhanh
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[#0F4C3A]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#0F4C3A]" />
            <span>Đã sao chép liên kết</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>Sao chép link</span>
          </>
        )}
      </button>
    </div>
  );
}
