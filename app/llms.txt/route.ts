import {
  getCategories,
  getPublishedPosts,
  getServices,
  getSiteSettings,
} from "@/lib/content";
import { getBaseSiteUrl } from "@/lib/seo";

export function GET() {
  const baseUrl = getBaseSiteUrl();
  const settings = getSiteSettings();
  const services = getServices();
  const posts = getPublishedPosts();
  const categories = getCategories();

  const lines: string[] = [
    `# ${settings.brandName} — ${settings.tagline}`,
    "",
    `> ${settings.description}`,
    "",
    `Website: ${baseUrl}`,
    `Zalo/Hotline: ${settings.phone} (${settings.zaloUrl})`,
    `Email: ${settings.email}`,
    "",
    "## Trang Chính",
    `- [Trang Chủ](${baseUrl}/)`,
    `- [Giới Thiệu Hiyu Studio](${baseUrl}/gioi-thieu)`,
    `- [Hệ Sinh Thái 7 Nhóm Dịch Vụ](${baseUrl}/dich-vu)`,
    `- [Bảng Giá Dịch Vụ Trọn Gói](${baseUrl}/bang-gia)`,
    `- [Kho 30+ Mẫu Website & Demo Giải Pháp](${baseUrl}/kho-mau)`,
    `- [Tin Tức & Cẩm Nang Chuyển Đổi Số](${baseUrl}/tin-tuc)`,
    `- [Câu Hỏi Thường Gặp (FAQ)](${baseUrl}/faq)`,
    `- [Liên Hệ Tư Vấn 15 Phút](${baseUrl}/lien-he)`,
    `- [Chính Sách Bảo Mật](${baseUrl}/chinh-sach-bao-mat)`,
    `- [Quy Định Thanh Toán & Bàn Giao](${baseUrl}/quy-dinh-thanh-toan-ban-giao)`,
    "",
    "## 7 Nhóm Dịch Vụ Cốt Lõi",
    ...services.map(
      (s) =>
        `- [${s.title}](${baseUrl}/dich-vu/${s.slug}): ${s.shortDesc} (${s.startingPrice}, triển khai ${s.deliveryTime})`
    ),
    "",
    "## Chuyên Mục Nội Dung",
    ...categories.map((c) => `- ${c.name}: ${c.description || ""}`),
    "",
    ...(posts.length > 0
      ? [
          "## Bài Viết Chuyên Sâu",
          ...posts.map(
            (p) => `- [${p.title}](${baseUrl}/tin-tuc/${p.slug}): ${p.excerpt}`
          ),
          "",
        ]
      : []),
    "## Optional",
    `- [Sitemap XML](${baseUrl}/sitemap.xml)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
