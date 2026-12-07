import { marked } from "marked";

/**
 * Strip HTML tags and decode common entities from a heading inner HTML fragment.
 */
function stripHtml(input) {
  return input
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Convert Vietnamese accented text into an ASCII URL-safe slug.
 */
export function slugifyVietnamese(text) {
  return String(text)
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-") || "muc";
}

/**
 * Resolve supported video share URLs (YouTube, Loom, MP4/WebM) into safe embed metadata.
 */
export function parseVideoEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

  if (host === "youtube.com" || host === "m.youtube.com") {
    const v = parsed.searchParams.get("v");
    if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) {
      return {
        kind: "iframe",
        src: `https://www.youtube-nocookie.com/embed/${v}`,
        title: "Video giới thiệu giải pháp Hiyu Studio",
      };
    }
    const shortsMatch = parsed.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]{6,20})/);
    if (shortsMatch) {
      return {
        kind: "iframe",
        src: `https://www.youtube-nocookie.com/embed/${shortsMatch[1]}`,
        title: "Video giới thiệu giải pháp Hiyu Studio",
      };
    }
    if (parsed.pathname.startsWith("/embed/")) {
      return {
        kind: "iframe",
        src: `https://www.youtube-nocookie.com${parsed.pathname}`,
        title: "Video giới thiệu giải pháp Hiyu Studio",
      };
    }
  }

  if (host === "youtu.be") {
    const id = parsed.pathname.replace(/^\//, "").split("/")[0];
    if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        kind: "iframe",
        src: `https://www.youtube-nocookie.com/embed/${id}`,
        title: "Video giới thiệu giải pháp Hiyu Studio",
      };
    }
  }

  if (host === "loom.com") {
    const match = parsed.pathname.match(/^\/(share|embed)\/([a-zA-Z0-9]+)/);
    if (match) {
      return {
        kind: "iframe",
        src: `https://www.loom.com/embed/${match[2]}`,
        title: "Video demo trên Loom",
      };
    }
  }

  if (/\.(mp4|webm)(\?.*)?$/i.test(parsed.pathname)) {
    return {
      kind: "video",
      src: parsed.toString(),
      title: "Video demo giải pháp",
    };
  }

  return null;
}

function escapeAttr(val) {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderVideoEmbedHtml(rawUrl) {
  const embed = parseVideoEmbedUrl(rawUrl);
  if (!embed) return "";
  if (embed.kind === "video") {
    return `\n<div class="video-embed"><video controls preload="metadata" playsinline src="${escapeAttr(embed.src)}"></video></div>\n`;
  }
  return `\n<div class="video-embed"><iframe src="${escapeAttr(embed.src)}" title="${escapeAttr(embed.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>\n`;
}

/**
 * Transform GitHub-style callout blockquotes ([!NOTE], [!TIP], [!IMPORTANT], [!WARNING]) into styled asides.
 */
function transformCallouts(html) {
  const labelMap = {
    NOTE: { title: "Ghi chú kỹ thuật", cls: "callout-note" },
    TIP: { title: "Mẹo tối ưu", cls: "callout-tip" },
    IMPORTANT: { title: "Điểm quan trọng", cls: "callout-important" },
    WARNING: { title: "Lưu ý rủi ro", cls: "callout-warning" },
  };

  return html.replace(
    /<blockquote>\s*<p>\[!(NOTE|TIP|IMPORTANT|WARNING)\]\s*([\s\S]*?)<\/blockquote>/gi,
    (_, rawType, inner) => {
      const key = String(rawType).toUpperCase();
      const cfg = labelMap[key] || labelMap.NOTE;
      return `<aside class="callout ${cfg.cls}"><p class="callout-title">${cfg.title}</p><p>${inner}</aside>`;
    }
  );
}

/**
 * Wrap HTML tables in horizontal scroll containers to prevent mobile layout overflow.
 */
function wrapTables(html) {
  return html
    .replace(/<table>/g, '<div class="table-scroll"><table>')
    .replace(/<\/table>/g, "</table></div>");
}

/**
 * Extract H2/H3 headings, inject anchor IDs + scroll margin classes, and generate numbered TOC entries.
 */
export function extractTocAndInjectHeadingIds(html) {
  const toc = [];
  const usedIds = new Map();
  let h2Counter = 0;
  let h3Counter = 0;

  const updatedHtml = html.replace(
    /<h([23])(?:\s+[^>]*)?>([\s\S]*?)<\/h\1>/gi,
    (fullMatch, levelStr, innerHtml) => {
      const level = levelStr === "2" ? 2 : 3;
      const text = stripHtml(innerHtml);
      if (!text) return fullMatch;

      let baseId = slugifyVietnamese(text);
      const count = usedIds.get(baseId) || 0;
      usedIds.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count + 1}`;

      if (level === 2) {
        h2Counter += 1;
        h3Counter = 0;
      } else {
        if (h2Counter === 0) h2Counter = 1;
        h3Counter += 1;
      }

      const number = level === 2 ? `${h2Counter}.` : `${h2Counter}.${h3Counter}.`;
      toc.push({ id, text, level, number });

      return `<h${level} id="${id}" class="scroll-mt-28">${innerHtml}</h${level}>`;
    }
  );

  return { html: updatedHtml, toc };
}

/**
 * Compile Markdown/MDX source into sanitized structural HTML, TOC items, and estimated reading time.
 */
export function compileMarkdownWithToc(markdownSource) {
  const source = String(markdownSource || "").trim();
  const preprocessed = source.replace(
    /^::video\[([^\]]+)\]\s*$/gm,
    (_, url) => renderVideoEmbedHtml(url)
  );

  const rawHtml = marked.parse(preprocessed, {
    gfm: true,
    breaks: false,
  });

  const withCallouts = transformCallouts(String(rawHtml));
  const withTables = wrapTables(withCallouts);
  const { html, toc } = extractTocAndInjectHeadingIds(withTables);

  const plainWords = stripHtml(html).split(/\s+/).filter(Boolean).length;
  const readingTimeMinutes = Math.max(1, Math.ceil(plainWords / 220));

  return {
    html,
    toc,
    readingTimeMinutes,
  };
}
