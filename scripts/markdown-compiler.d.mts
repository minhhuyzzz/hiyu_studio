export interface VideoEmbedSpec {
  kind: "iframe" | "video";
  src: string;
  title: string;
}

export interface CompiledMarkdownResult {
  html: string;
  toc: Array<{
    id: string;
    text: string;
    level: 2 | 3;
    number: string;
  }>;
  readingTimeMinutes: number;
}

export function slugifyVietnamese(text: string): string;
export function parseVideoEmbedUrl(rawUrl: string): VideoEmbedSpec | null;
export function extractTocAndInjectHeadingIds(html: string): {
  html: string;
  toc: CompiledMarkdownResult["toc"];
};
export function compileMarkdownWithToc(
  markdownSource: string
): CompiledMarkdownResult;
