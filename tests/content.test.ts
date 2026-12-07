import { describe, expect, it } from "vitest";
import {
  compileMarkdownWithToc,
  parseVideoEmbedUrl,
  slugifyVietnamese,
} from "../lib/toc";
import { getPublishedPosts, getRelatedPosts } from "../lib/content";
import type { PostItem } from "../lib/content-schema";

describe("slugifyVietnamese", () => {
  it("normalizes Vietnamese accents and special characters into clean anchor slugs", () => {
    expect(slugifyVietnamese("1. Bí Quyết Tối Ưu PageSpeed 100")).toBe(
      "1-bi-quyet-toi-uu-pagespeed-100"
    );
    expect(slugifyVietnamese("Đặt Lịch Hẹn & Tích Điểm")).toBe(
      "dat-lich-hen-tich-diem"
    );
  });
});

describe("compileMarkdownWithToc", () => {
  it("extracts hierarchical H2/H3 numbers, injects scroll-mt-28 IDs, and builds callouts + scroll tables", () => {
    const md = `
## Tổng quan tối ưu

Nội dung đoạn mở đầu.

### Giảm thời gian tải LCP

Chi tiết về LCP.

> [!TIP] Luôn nén ảnh WebP dưới 200KB.

## Bảng so sánh

| Chỉ số | WordPress | Next.js |
|---|---|---|
| LCP | 2.4s | 0.6s |
`;

    const result = compileMarkdownWithToc(md);
    expect(result.toc).toEqual([
      {
        id: "tong-quan-toi-uu",
        text: "Tổng quan tối ưu",
        level: 2,
        number: "1.",
      },
      {
        id: "giam-thoi-gian-tai-lcp",
        text: "Giảm thời gian tải LCP",
        level: 3,
        number: "1.1.",
      },
      {
        id: "bang-so-sanh",
        text: "Bảng so sánh",
        level: 2,
        number: "2.",
      },
    ]);
    expect(result.html).toContain('id="tong-quan-toi-uu" class="scroll-mt-28"');
    expect(result.html).toContain('class="callout callout-tip"');
    expect(result.html).toContain('class="table-scroll"');
    expect(result.readingTimeMinutes).toBeGreaterThanOrEqual(1);
  });

  it("handles duplicate heading titles uniquely and embeds safe video URLs", () => {
    const md = `
## Kết luận

Nội dung 1.

## Kết luận

::video[https://www.youtube.com/watch?v=dQw4w9WgXcQ]
`;
    const result = compileMarkdownWithToc(md);
    expect(result.toc.map((t) => t.id)).toEqual(["ket-luan", "ket-luan-2"]);
    expect(result.html).toContain("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
  });

  it("rejects unsafe video URLs", () => {
    expect(parseVideoEmbedUrl("javascript:alert(1)")).toBeNull();
    expect(parseVideoEmbedUrl("https://evil.example/script.js")).toBeNull();
    expect(parseVideoEmbedUrl("https://youtu.be/abc12345")?.kind).toBe("iframe");
  });
});

describe("getRelatedPosts & getPublishedPosts", () => {
  const samplePosts: PostItem[] = [
    {
      slug: "bai-1",
      title: "Bài 1",
      excerpt: "Tóm tắt 1",
      category: "ky-thuat",
      publishedAt: "2026-12-06",
      draft: false,
      featured: true,
      coverImage: "/images/og-default.svg",
      ogImage: "",
      focusKeyword: "seo",
      seoTitle: "Bài 1",
      seoDescription: "Mô tả 1",
      readingTimeMinutes: 4,
      toc: [],
      html: "<p>1</p>",
    },
    {
      slug: "bai-2",
      title: "Bài 2",
      excerpt: "Tóm tắt 2",
      category: "ky-thuat",
      publishedAt: "2026-12-05",
      draft: false,
      featured: false,
      coverImage: "/images/og-default.svg",
      ogImage: "",
      focusKeyword: "seo",
      seoTitle: "Bài 2",
      seoDescription: "Mô tả 2",
      readingTimeMinutes: 4,
      toc: [],
      html: "<p>2</p>",
    },
    {
      slug: "bai-3",
      title: "Bài 3",
      excerpt: "Tóm tắt 3",
      category: "ban-hang",
      publishedAt: "2026-12-04",
      draft: false,
      featured: false,
      coverImage: "/images/og-default.svg",
      ogImage: "",
      focusKeyword: "zalo",
      seoTitle: "Bài 3",
      seoDescription: "Mô tả 3",
      readingTimeMinutes: 3,
      toc: [],
      html: "<p>3</p>",
    },
    {
      slug: "bai-4",
      title: "Bài 4",
      excerpt: "Tóm tắt 4",
      category: "ban-hang",
      publishedAt: "2026-12-03",
      draft: false,
      featured: false,
      coverImage: "/images/og-default.svg",
      ogImage: "",
      focusKeyword: "zalo",
      seoTitle: "Bài 4",
      seoDescription: "Mô tả 4",
      readingTimeMinutes: 3,
      toc: [],
      html: "<p>4</p>",
    },
    {
      slug: "bai-nhap",
      title: "Bài nháp",
      excerpt: "Nháp",
      category: "ky-thuat",
      publishedAt: "2026-12-07",
      draft: true,
      featured: false,
      coverImage: "/images/og-default.svg",
      ogImage: "",
      focusKeyword: "nhap",
      seoTitle: "Nháp",
      seoDescription: "Nháp",
      readingTimeMinutes: 2,
      toc: [],
      html: "<p>Draft</p>",
    },
  ];

  it("filters out drafts and sorts newest first", () => {
    const published = getPublishedPosts(samplePosts);
    expect(published.map((p) => p.slug)).toEqual([
      "bai-1",
      "bai-2",
      "bai-3",
      "bai-4",
    ]);
  });

  it("returns up to 3 related posts prioritizing same category and excluding current post", () => {
    const related = getRelatedPosts("bai-1", 3, samplePosts);
    expect(related.length).toBe(3);
    expect(related.some((p) => p.slug === "bai-1")).toBe(false);
    expect(related.some((p) => p.slug === "bai-nhap")).toBe(false);
    expect(related[0].slug).toBe("bai-2");
  });
});
