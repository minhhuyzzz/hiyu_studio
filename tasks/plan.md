# Kế Hoạch Triển Khai (Implementation Plan): Website Hiyu Studio (Next.js + Keystatic + Cloudflare Workers)

## Overview

Xây dựng website chính thức cho **Hiyu Studio** tại `c:\websitehiyustudio\hiyu_studio\` (gắn remote `https://github.com/minhhuyzzz/hiyu_studio.git`), chuyển đổi từ mô hình WordPress + Laragon cũ sang kiến trúc **No-Database, Git-backed CMS** chạy trên **Cloudflare Workers**. Hệ thống giữ phong cách **Luxury Light**, mở rộng đầy đủ **7 nhóm dịch vụ chuyển đổi số & tự động hóa**, kế thừa **Kho 24+ mẫu website & demo**, **Blog SEO có Mục lục tự động (TOC) & 3 Bài viết liên quan**, trang quản trị `/admin` (Keystatic + GitHub OAuth 2FA) và luồng tiếp nhận Lead chống spam (Cloudflare Turnstile → Bot Telegram + Google Sheets + CTA Zalo 1-Click). Thư mục WordPress cũ `c:\websitehiyustudio\hiyustudio\` được giữ nguyên bên cạnh để đối chiếu trong quá trình triển khai.

---

## Architecture Decisions

1. **Không CSDL — Git-backed Content + Keystatic (`/admin` → `/keystatic`, Single-Admin):**
   - Toàn bộ cấu hình, 7 dịch vụ, 24+ mẫu demo, đánh giá khách hàng (`testimonials`), bảng Redirects 301, bài viết `.mdx` và trang giới thiệu/pháp lý lưu tại `content/`.
   - Chỉ có 1 quản trị viên duy nhất (**Single-Admin**), không cần RBAC hay Thư viện Media tập trung dạng database. Local chạy `local` mode; Production chạy `github` mode (GitHub OAuth + 2FA, quyền ghi giới hạn đúng repo `minhhuyzzz/hiyu_studio`).
   - Video demo cho Mini App/Dashboard/Bot Telegram dùng trường `demoVideoUrl` (nhúng link ngoài YouTube/Loom/MP4), không đẩy file video nặng vào Git.
2. **Build-time Content Compiler (`scripts/build-content.mjs`) thay vì đọc `fs` ở runtime:**
   - Runtime `workerd` của Cloudflare Workers không đọc được hệ thống tệp cục bộ tại runtime.
   - Bước `prebuild` dùng Zod validate toàn bộ `content/`, trích xuất tiêu đề H2/H3 cho TOC, tính thời gian đọc và sinh `src/generated/content.ts` để Next.js import tĩnh 100%.
3. **Chiến lược `vinext` trên Cloudflare Workers + Fail-Fast Spike ở Phase 1:**
   - Ưu tiên `vinext` theo chuẩn mới của Cloudflare, cấu hình `wrangler.jsonc` với `compatibility_date: "2026-12-07"`, `compatibility_flags: ["nodejs_compat"]`, `observability.enabled: true` và `observability.traces.enabled: true`.
   - Kiểm chứng tương thích giữa `vinext` và `@keystatic/next` API routes/OAuth ngay tại **Task 2 (Phase 1)**. Nếu phát hiện bất tương thích của route handler hoặc cookie signing trong `workerd`, chuyển ngay sang `@opennextjs/cloudflare` tại Phase 1 trước khi xây dựng các trang UI.
4. **Luồng Lead Song Song Chịu Lỗi (`/api/leads`) & Chống Spam Đa Lớp:**
   - Xác thực payload bằng Zod + Honeypot + Cloudflare Turnstile `siteverify`; chặn lạm dụng theo IP bằng **Cloudflare WAF Rate Limiting Rule** trên Dashboard Cloudflare (không dùng biến `Map` in-memory làm lớp chặn chính vì Workers chạy phân tán nhiều isolate).
   - Dùng `Promise.allSettled` bắn đồng thời về **Telegram Bot API** và **Google Apps Script Webhook** (kèm secret token). Chỉ cần ≥ 1 kênh thành công sẽ trả `200 OK` cho người dùng và log chi tiết structured JSON để không rớt khách.
5. **Thay thế hoàn toàn Plugin WordPress bằng Code Chuẩn Next.js & Redirect 301:**
   - Yoast SEO → Metadata API + JSON-LD + `/sitemap.xml` + `/robots.txt` + `/llms.txt` + bảng Redirects 301 (`content/settings/redirects.json`).
   - LiteSpeed Cache → SSG + Cloudflare Edge CDN.
   - WPForms + Akismet → React Form + Turnstile + Cloudflare WAF + `/api/leads`.

---

## Dependency Graph

```text
[Task 1: Repo, Next.js & Cloudflare Workers (vinext + wrangler.jsonc)]
        │
        ▼
[Task 2: Fail-Fast Spike — Keystatic /admin & /api/keystatic trên workerd]
        │
        ▼
[Task 3: Keystatic Schema (Settings, Redirects, Services, Templates, Testimonials, Posts, Pages)]
        │
        ▼
[Task 4: Build-time Content Compiler (prebuild + Zod + Content Reader)]
        │
        ▼
[Task 5: Nhập Dữ Liệu Nền (Hiyu Studio, 7 Dịch Vụ, 24+ Mẫu, Testimonials, 6 Bài SEO, FAQ)]
        │
        ├──────────────────────────────────────────────────────────┐
        ▼                                                          ▼
[Task 6: Design System Luxury Light + Shell]         [Task 13: API /api/leads + Turnstile + TG/Sheets]
        │                                                          │
        ├──► [Task 7: Trang Chủ /]                                 │
        │                                                          │
        ├──► [Task 8: /gioi-thieu, Testimonials & Trang 404]       │
        │                                                          │
        ├──► [Task 9: /dich-vu & /dich-vu/[slug] + Video Demo]     │
        │                                                          │
        ├──► [Task 10: /kho-mau (Filter Tabs + Video + Share)]     │
        │                                                          │
        ├──► [Task 11: /tin-tuc & /tin-tuc/[slug] + VideoEmbed]    │
        │        │                                                 │
        │        ▼                                                 │
        │    [Task 12: TOC Tự Động, 3 Bài Liên Quan & Share]       │
        │                                                          │
        └──────────────────────────┬───────────────────────────────┘
                                   ▼
              [Task 14: LeadForm UI + /lien-he + /faq + Legal Pages]
                                   │
                                   ▼
              [Task 15: SEO/GEO (Metadata, JSON-LD, Sitemap, llms.txt, Redirect 301)]
                                   │
                                   ▼
              [Task 16: Security Hardening, WebP Assets & Lighthouse Audit]
                                   │
                                   ▼
              [Task 17: GitHub App OAuth, CF Secrets, WAF Rule & Production Deploy]
```

---

## Task List

> Chi tiết **Acceptance criteria**, **Verification**, **Files likely touched** và **Estimated scope** của từng task được ghi đầy đủ trong [todo.md](file:///c:/websitehiyustudio/hiyu_studio/tasks/todo.md).

### Phase 1: Foundation & Fail-Fast Spike
- [x] **Task 1:** Khởi tạo repo `hiyu_studio`, gắn remote `minhhuyzzz/hiyu_studio` & dựng nền Next.js + Cloudflare Workers (`vinext`, `cloudflare.config.ts` với `nodejs_compat` & `observability`, cấu trúc `app/`, `components/`, `lib/`, `generated/`)
- [x] **Task 2:** Fail-Fast Spike — Tích hợp Keystatic CMS (`/keystatic`, `/admin`, `/api/keystatic`) và kiểm chứng chạy trên Cloudflare `workerd` (chốt giữ `vinext` + `@keystatic/next`, đọc secrets từ `cloudflare:workers` `env` theo từng request + khai báo `bindings.secret()` trong `cloudflare.config.ts`)

### Checkpoint 1: Foundation & Cloudflare/Keystatic Spike
- [x] `npm run build` và chạy thử `vite preview` (`workerd`) không lỗi runtime
- [x] Truy cập `/admin` chuyển hướng đúng về `/keystatic` (`307`) và `/api/keystatic/github/login` chuyển hướng OAuth (`307`) hợp lệ
- [x] Đã chạy `npx cf workers types` đồng bộ kiểu TypeScript Cloudflare

### Phase 2: Content Engine & Admin CMS
- [x] **Task 3:** Định nghĩa Keystatic Schema hoàn chỉnh (`siteSettings`, `redirects`, `services`, `templates`, `testimonials`, `categories`, `posts`, `aboutPage`, `legalPages`, `faq`)
- [x] **Task 4:** Xây dựng Build-time Content Compiler (`scripts/build-content.mjs`) & Typed Content Reader (`src/lib/content.ts`) không dùng `fs` ở runtime
- [x] **Task 5:** Nhập bộ dữ liệu nền cho Hiyu Studio (cấu hình chung, bảng redirects, 7 nhóm dịch vụ, 24+ mẫu website & demo giải pháp, đánh giá khách hàng, nội dung `/gioi-thieu`, 6 bài viết SEO từ `walkthrough.md`, FAQ & 2 trang chính sách)

### Checkpoint 2: Content Pipeline & Keystatic Admin
- [x] Tạo/sửa thử 1 mục trong Keystatic `/keystatic` ở localhost và chạy `npm run prebuild` thành công
- [x] `generated/content.ts` được sinh sạch, không còn bất kỳ lệnh `fs` nào trong `app/` hay `components/` (`npm test` 6/6 pass, `tsc --noEmit` 0 lỗi)

### Phase 3: Design System, Trang Chủ, Giới Thiệu & Hệ Sinh Thái 7 Dịch Vụ
- [x] **Task 6:** Xây dựng Design System **Luxury Light** (Tailwind tokens, typography, Header/Footer responsive, Sticky CTA Zalo 1-Click)
- [x] **Task 7:** Xây dựng Trang Chủ (`/`) giới thiệu Hiyu Studio, tổng quan 7 nhóm giải pháp, showcase tiêu biểu & khu vực bài viết mới
- [x] **Task 8:** Xây dựng Trang Giới Thiệu (`/gioi-thieu`), Khối Đánh Giá Khách Hàng (`TestimonialsSection` hiển thị trên `/` & `/gioi-thieu`), nút tải Hồ sơ năng lực PDF & Trang lỗi `404` tùy chỉnh (`app/not-found.tsx`)
- [x] **Task 9:** Xây dựng Trang Tổng Quan (`/dich-vu`) & Trang Chi Tiết từng dịch vụ (`/dich-vu/[slug]`) cho cả 7 nhóm giải pháp (hỗ trợ Video Demo nếu có)

### Checkpoint 3: Core Brand, Trust & 7 Services
- [x] Kiểm tra các trang `/`, `/gioi-thieu`, `/dich-vu`, 7 đường dẫn `/dich-vu/[slug]` và trang `404`
- [x] Build sản phẩm cho Cloudflare Workers không lỗi TypeScript/CSS (`tsc --noEmit` & `vite build` pass)

### Phase 4: Kho Mẫu Tương Tác & Hệ Thống Blog Chuyên Sâu
- [x] **Task 10:** Xây dựng Trang Kho Mẫu & Demo (`/kho-mau`) với bộ lọc Tab động theo Giải pháp & 6 Ngành nghề, xem Video Demo trong modal, nút Chia sẻ nhanh & Zalo 1-Click
- [x] **Task 11:** Xây dựng Trang Danh sách Blog (`/tin-tuc`), lọc theo chuyên mục & trang Chi tiết Bài viết (`/tin-tuc/[slug]`) hỗ trợ nhúng Video trong MDX
- [x] **Task 12:** Xây dựng Mục lục Tự động TOC (đánh số H2/H3, Ẩn/Hiện, smooth scroll `scroll-mt-28`), Khối 3 Bài viết Liên quan cùng chuyên mục & Thanh Chia sẻ Mạng xã hội (`ShareButtons`)

### Checkpoint 4: Showcase Filter & Blog TOC
- [x] Bộ lọc `/kho-mau` chuyển tab mượt không reload trang, đếm đúng số lượng 30 mẫu & demo, xem được Video Demo (`tests/templates-filter.test.ts` pass)
- [x] Cả 6 bài viết blog hiển thị đúng TOC tự động, thanh Chia sẻ và 3 bài viết liên quan (loại trừ bài đang đọc)

### Phase 5: Lead Pipeline Không CSDL, Trang Tĩnh & SEO/GEO
- [x] **Task 13:** Xây dựng API `/api/leads` (Zod validation, Honeypot, Cloudflare Turnstile server-side verify, gửi song song Telegram Bot + Google Sheets Webhook + structured logging, phối hợp Cloudflare WAF Rate Limit)
- [x] **Task 14:** Xây dựng Component Form Tư vấn & các trang `/lien-he`, `/faq`, `/chinh-sach-bao-mat`, `/quy-dinh-thanh-toan-ban-giao`
- [x] **Task 15:** Triển khai SEO, GEO & Redirect 301 (Metadata API, `ogImage`, JSON-LD `Organization`/`Service`/`Article`/`FAQPage`/`BreadcrumbList`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, Redirects 301 từ `redirects.json`, GA4 optional)

### Checkpoint 5: Lead Pipeline & SEO/GEO
- [x] Đã test unit/integration `/api/leads` (6/6 kịch bản) và SEO/GEO (`tests/seo.test.ts` 4/4 pass)
- [x] Kiểm tra `/sitemap.xml`, `/robots.txt`, `/llms.txt` trả về `200 OK` đúng nội dung Hiyu Studio

### Phase 6: Security Hardening, Performance & Cloudflare Production Deploy
- [x] **Task 16:** Tăng cường Bảo mật & Hiệu năng (Security Headers, `X-Robots-Tag: noindex` cho `/admin` & `/keystatic`, 38 SVG mockup gọn nhẹ, kiểm thử E2E HTTP toàn bộ 27+ routes trên `vite preview` `workerd`)
- [ ] **Task 17:** Thiết lập GitHub App OAuth (Single-Admin 2FA) cho Keystatic, nạp Cloudflare Secrets, bật Cloudflare WAF Rate Limiting Rule cho `/api/leads`, kết nối Cloudflare Workers Git CI/CD trên `minhhuyzzz/hiyu_studio` & kiểm thử End-to-End bản Production *(đã hoàn tất `docs/DEPLOYMENT.md` & Git commit nội bộ; chờ chủ dự án nạp credentials thật & push)*

### Checkpoint 6: Production Launch & Human Sign-off
- [x] Toàn bộ 19/19 unit test, `tsc --noEmit`, `vite build` và kiểm thử HTTP/Headers/Redirect 301 trên `workerd` đạt 100%
- [ ] Chủ dự án nạp secrets GitHub App / Turnstile / Telegram / Sheets theo `docs/DEPLOYMENT.md`, deploy live & nghiệm thu trước khi xử lý thư mục WordPress cũ `hiyustudio/`

---

## Parallelization Opportunities

- **Phải chạy tuần tự:** Phase 1 (Task 1 → Task 2) và Phase 2 (Task 3 → Task 4 → Task 5) vì mọi trang đều phụ thuộc vào runtime adapter và cấu trúc dữ liệu `src/generated/content.ts`.
- **Có thể làm song song sau Checkpoint 2:**
  - Luồng UI Brand & Showcase: `Task 6` → (`Task 7`, `Task 8`, `Task 9`, `Task 10`, `Task 11` → `Task 12`) có thể tách nhánh song song theo từng vertical slice.
  - Luồng Backend Lead API: `Task 13` (API `/api/leads`) độc lập hoàn toàn với giao diện blog/kho mẫu, có thể thực hiện song song với Phase 3 & Phase 4 trước khi ghép vào `Task 14`.
- **Chốt hạ tuần tự:** `Task 15` → `Task 16` → `Task 17`.

---

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| `@keystatic/next` API route hoặc cookie signing gặp lỗi trên `vinext` (`workerd`) | High | Cô lập kiểm chứng ngay tại **Task 2 (Fail-Fast Spike)**; nếu lỗi runtime `workerd`, chuyển ngay sang `@opennextjs/cloudflare` ở Phase 1. |
| Gọi `fs` trong lúc đọc MDX/JSON làm crash Worker trên Cloudflare | High | Tuyệt đối không dùng `fs` trong `src/`; toàn bộ dữ liệu đọc qua `scripts/build-content.mjs` ở bước `prebuild` và import tĩnh. |
| Ảnh mockup của 24+ mẫu & 7 dịch vụ làm nặng dung lượng bundle hoặc Git repo | Med | Dùng định dạng WebP tối ưu (`< 200KB`/ảnh), lazy-load ảnh dưới fold; thiết kế URL ảnh linh hoạt để dễ chuyển sang Cloudflare R2 ở Phase 2. |
| Quá nhiều người spam form tư vấn làm đầy Google Sheet hoặc flood Telegram | Med | Kết hợp Cloudflare Turnstile (verify phía server) + Honeypot + **Cloudflare WAF Rate Limiting Rule** tại edge + kiểm tra `GOOGLE_SHEETS_WEBHOOK_SECRET` trên Apps Script. |
| Thời gian rebuild Cloudflare khi sửa bài từ Keystatic bị chậm hoặc lỗi build | Low | Bước `prebuild` validate Zod sớm ngay lúc build; nếu nội dung lỗi, GitHub/Cloudflare báo fail build mà không đè hỏng bản production đang chạy. |

---

## Open Questions

Trước khi bước vào Phase 5 & Phase 6 (cấu hình thực tế & deploy), chủ dự án cần cung cấp các thông tin vận hành sau (trong quá trình code Phase 1–4 sẽ dùng giá trị cấu hình mẫu trong `site.json` & `.env.example`):
1. **Thông tin liên hệ chính thức của Hiyu Studio:** Số điện thoại / link Zalo chính thức (tài liệu cũ đang ghi `0777 868 762` — giữ nguyên hay đổi mới?), Email nhận thông báo, Địa chỉ/Khu vực hoạt động.
2. **Tên miền (Domain) Production:** Tên miền dự kiến trỏ về Cloudflare Workers (ví dụ `hiyustudio.vn` / `hiyustudio.com`) để cấu hình Callback URL cho GitHub App OAuth của Keystatic và `NEXT_PUBLIC_SITE_URL`.
3. **Kênh tiếp nhận Lead:** `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` và link **Google Sheet** đích để cài đoạn mã Google Apps Script Web App.
4. **Tài nguyên hình ảnh & Logo:** Bạn có muốn copy logo hoặc ảnh từ máy cũ sang `hiyu_studio/public/images/` hay để AI tạo mới bộ ảnh mockup đồng bộ phong cách **Luxury Light** cho 7 dịch vụ & 24+ mẫu?
5. **Quyền truy cập repo `minhhuyzzz/hiyu_studio`:** Repo hiện đang trống hay đã có sẵn file nào (README, license) để khi gắn remote tránh xung đột lịch sử commit?
