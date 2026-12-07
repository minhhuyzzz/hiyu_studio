# Danh Sách Công Việc Chi Tiết (Task Checklist): Hiyu Studio

> Tham chiếu kiến trúc & ngữ cảnh: [PRD.md](file:///c:/websitehiyustudio/hiyu_studio/docs/PRD.md) | [plan.md](file:///c:/websitehiyustudio/hiyu_studio/tasks/plan.md)  
> **Quy ước kích thước:** S = 1–2 files | M = 3–5 files (Mỗi task hoàn thành trong 1 phiên tập trung, luôn để hệ thống ở trạng thái build được).

---

## Phase 1: Foundation & Fail-Fast Spike

### Task 1: Khởi tạo repo `hiyu_studio`, Git remote & nền tảng Next.js + Cloudflare Workers
**Description:** Khởi tạo ứng dụng Next.js (TypeScript, App Router, Tailwind CSS) tại `c:\websitehiyustudio\hiyu_studio\` với `vinext` (theo hướng dẫn Cloudflare `nextjs-on-cloudflare`), gắn Git remote `https://github.com/minhhuyzzz/hiyu_studio.git`, tạo `.gitignore`, `.env.example`, và cấu hình `wrangler.jsonc` đầy đủ `compatibility_date`, `nodejs_compat` và `observability` (logs + traces).

**Acceptance criteria:**
- [x] Repo Git tại `c:\websitehiyustudio\hiyu_studio\` đã cấu hình `origin` trỏ tới `https://github.com/minhhuyzzz/hiyu_studio.git` và có `.gitignore` chuẩn (bỏ qua `.env*`, `.wrangler/`, `node_modules/`).
- [x] `cloudflare.config.ts` (chuẩn `vinext` + `cf`) có `compatibilityDate: "2026-12-07"`, `compatibilityFlags: ["nodejs_compat"]`, `observability.enabled: true`, `logs.enabled: true`, `traces.enabled: true` và khai báo `bindings.secret()`.
- [x] `.env.example` liệt kê đầy đủ biến cho Keystatic, Cloudflare Turnstile, Telegram Bot và Google Sheets Webhook (không chứa giá trị bí mật thật).

**Verification:**
- [x] Type & lint pass: `npx vinext check` (100% compatible) & `npm run typecheck`
- [x] Build succeeds: `npm run build` và `npx cf workers types`
- [x] Manual check: Chạy `vite preview` (`workerd`), xác nhận `/` trả `200 OK`.

**Dependencies:** None

**Files likely touched:**
- `package.json`
- `wrangler.jsonc`
- `.env.example`
- `.gitignore`
- `src/app/layout.tsx`

**Estimated scope:** Medium: 4–5 files

---

### Task 2: Fail-Fast Spike — Tích hợp Keystatic CMS (`/admin`, `/keystatic`, `/api/keystatic`) trên `workerd`
**Description:** Cài đặt `@keystatic/core` và `@keystatic/next`, cấu hình tạm 1 collection mẫu trong `keystatic.config.ts` (hỗ trợ `local` khi dev và `github` trỏ `minhhuyzzz/hiyu_studio` trên production), tạo trang `/keystatic/[[...params]]`, API route `/api/keystatic/[...params]` và trang redirect `/admin` → `/keystatic`. Kiểm chứng khả năng chạy thực tế trên Cloudflare `workerd`; nếu `vinext` bất tương thích với Keystatic route/cookie thì chuyển adapter sang `@opennextjs/cloudflare` ngay tại bước này.

**Acceptance criteria:**
- [x] Truy cập `/admin` tự động chuyển hướng sang `/keystatic`.
- [x] Giao diện `/keystatic` mở thành công (`200 OK`) và hỗ trợ chế độ `local` khi dev / `github` trên production.
- [x] Bản build chạy được trên `vite preview` (`workerd`) mà `/api/keystatic/github/login` trả `307` chuyển hướng GitHub OAuth sạch sẽ (đọc `env` từ `cloudflare:workers` theo từng request).

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Worker check: chạy `vite preview` (`workerd`) và gọi thử `/admin` (`307`), `/keystatic` (`200`), `/api/keystatic/github/login` (`307`)
- [x] Manual check: Đã xác nhận `makeRouteHandler` đọc secrets theo từng request từ `cloudflare:workers`.

**Dependencies:** Task 1

**Files likely touched:**
- `keystatic.config.ts`
- `src/app/admin/page.tsx`
- `src/app/keystatic/layout.tsx`
- `src/app/keystatic/[[...params]]/page.tsx`
- `src/app/api/keystatic/[...params]/route.ts`

**Estimated scope:** Medium: 5 files

---

### Checkpoint 1: After Tasks 1–2 (Foundation & Cloudflare/Keystatic Spike)
- [x] Xác nhận dứt điểm adapter `vinext` + `@vinext/cloudflare` tương thích 100% với `@keystatic/next` trên `workerd`
- [x] `npm run build` và `npx cf workers types` chạy sạch không lỗi
- [x] Chưa đụng chạm hay xóa thư mục WordPress cũ `c:\websitehiyustudio\hiyustudio\`

---

## Phase 2: Content Engine & Admin CMS

### Task 3: Định nghĩa Keystatic Schema hoàn chỉnh cho toàn bộ website Hiyu Studio (Single-Admin)
**Description:** Thiết kế schema đầy đủ trong `keystatic.config.ts` (mô hình 1 quản trị viên, không RBAC) gồm Singletons (`siteSettings` có thêm `brochureUrl` & `announcementBar`, `aboutPage`, `privacyPage`, `paymentTermsPage`, `faqPage`, `redirects`) và Collections (`services` có `demoVideoUrl`, `templates` có `demoVideoUrl`, `testimonials`, `categories`, `posts` có từ khóa SEO, `ogImage`, `publishedAt`, `draft`, `seoTitle`, `seoDescription`).

**Acceptance criteria:**
- [x] Mọi thực thể cần quản trị (cấu hình Zalo/Hotline/PDF, bảng Redirect 301, 7 dịch vụ, kho mẫu theo ngành & giải pháp kèm link Video Demo, đánh giá khách hàng, bài viết MDX, danh mục, giới thiệu, FAQ, 2 trang chính sách) đều có field tiếng Việt rõ ràng.
- [x] Các trường slug, tiêu đề SEO, mô tả SEO có validation độ dài/bắt buộc hợp lý trong Keystatic.

**Verification:**
- [x] Type check pass: `npx tsc --noEmit`
- [x] Manual check: Schema Keystatic chuẩn xác, không lỗi TypeScript.

**Dependencies:** Task 2

**Files likely touched:**
- `keystatic.config.ts`
- `src/lib/keystatic-schema.ts`

**Estimated scope:** Small: 1–2 files

---

### Task 4: Xây dựng Build-time Content Compiler (`prebuild`) & Typed Content Reader
**Description:** Viết script `scripts/build-content.mjs` (gắn vào `npm run prebuild`) đọc toàn bộ thư mục `content/`, kiểm tra dữ liệu bằng Zod schema, tính `readingTimeMinutes`, trích xuất danh sách tiêu đề H2/H3 kèm slug Anchor ID cho TOC, rồi sinh file tĩnh `src/generated/content.ts`. Tạo `src/lib/content.ts` cung cấp các hàm truy vấn typed (`getSiteSettings`, `getServices`, `getTemplates`, `getPosts`, `getRelatedPosts`, `getStaticPages`) mà không dùng `fs` ở runtime.

**Acceptance criteria:**
- [x] Chạy `npm run prebuild` tự động validate toàn bộ `content/` bằng Zod (báo lỗi rõ ràng nếu thiếu slug hoặc sai định dạng) và sinh `generated/content.ts`.
- [x] Không có bất kỳ import `node:fs` hay `fs` nào trong `app/`, `components/`, hoặc `lib/content.ts`.
- [x] Unit test kiểm tra hàm trích xuất TOC (đánh số H2/H3, ẩn khi `< 2` tiêu đề) và hàm `getRelatedPosts` (trả về tối đa 3 bài, loại trừ bài hiện tại).

**Verification:**
- [x] Tests pass: chạy unit test cho TOC parser & `getRelatedPosts` (`npm test` — 6/6 pass)
- [x] Build succeeds: `npm run prebuild && npm run typecheck`
- [x] Manual check: Đã kiểm tra `generated/content.ts` sinh ra đầy đủ dữ liệu typed.

**Dependencies:** Task 3

**Files likely touched:**
- `scripts/build-content.mjs`
- `src/lib/content-schema.ts`
- `src/lib/content.ts`
- `src/lib/toc.ts`
- `tests/content.test.ts`

**Estimated scope:** Medium: 5 files

---

### Task 5: Nhập dữ liệu nền cho Hiyu Studio (7 Dịch vụ, 24+ Mẫu, Testimonials, 6 Bài SEO, FAQ & Chính sách)
**Description:** Tạo dữ liệu khởi tạo trong `content/` mang thương hiệu **Hiyu Studio**: cấu hình chung (`site.json`), bảng chuyển hướng (`redirects.json`), **7 nhóm dịch vụ cốt lõi**, **24+ mẫu website** (6 ngành từ `implementation_plan.md`) cộng thêm các **sản phẩm demo** cho Mini App, Dashboard lãi ròng, Setup TMĐT, Album số, Fanpage Auto, Bot Telegram + Google Sheets; **đánh giá khách hàng (`testimonials`)**; kế thừa **6 bài viết SEO chuyên sâu** (`walkthrough.md`), 5 chuyên mục (`llms.txt`), trang Giới thiệu, FAQ, Chính sách bảo mật và Quy định thanh toán & bàn giao.

**Acceptance criteria:**
- [x] Có đủ 7 dịch vụ trong `content/services/`, 30 mẫu (24 website + 6 demo giải pháp) trong `content/templates/`, 5 đánh giá khách hàng trong `content/testimonials/`, 5 chuyên mục trong `content/categories/`, 6 bài viết `.mdx` đầy đủ thẻ H2/H3 trong `content/posts/`, và các file trang tĩnh + `redirects.json`.
- [x] Chạy `npm run prebuild` vượt qua 100% kiểm tra Zod không có lỗi thiếu trường hay trùng slug và toàn bộ 38 ảnh SVG tồn tại hợp lệ.

**Verification:**
- [x] Prebuild & Type check: `npm run prebuild && npx tsc --noEmit`
- [x] Manual check: Dữ liệu nền đầy đủ, không thiếu ảnh hay danh mục.

**Dependencies:** Task 4

**Files likely touched:**
- `content/settings/site.json`
- `content/settings/redirects.json`
- `content/services/*.json`
- `content/templates/*.json`
- `content/testimonials/*.json`
- `content/categories/*.json`
- `content/posts/*.mdx`
- `content/pages/*.json`

**Estimated scope:** Medium (dữ liệu thuần trong `content/`, tách batch tạo sạch bằng script hoặc file theo nhóm)

---

### Checkpoint 2: After Tasks 3–5 (Content Pipeline & Keystatic Admin)
- [x] Tất cả nội dung nền (7 dịch vụ, 30 mẫu, 6 bài blog, 5 testimonials, FAQ, chính sách) đã qua Zod validation
- [x] `npm run prebuild && npm test && npm run typecheck` chạy sạch 100%

---

## Phase 3: Design System, Trang Chủ, Giới Thiệu & Hệ Sinh Thái 7 Dịch Vụ

### Task 6: Xây dựng Design System **Luxury Light**, Header/Footer & Sticky CTA Zalo
**Description:** Thiết lập bảng màu, typography (font tiếng Việt sắc nét như Plus Jakarta Sans / Be Vietnam Pro + Playfair Display/Instrument Serif cho điểm nhấn Luxury Light), spacing tokens trong CSS/Tailwind; xây dựng `SiteHeader` (menu desktop + drawer mobile), `SiteFooter` và nút nổi `StickyZaloButton` đọc số Zalo/hotline động từ `getSiteSettings()`.

**Acceptance criteria:**
- [x] Giao diện khung áp dụng nhất quán phong cách Luxury Light (tương phản đạt WCAG AA, không vỡ layout ở 375px và 1280px).
- [x] Header có đầy đủ điều hướng: Trang Chủ, Giới Thiệu, Dịch Vụ (7 giải pháp), Kho Mẫu, Tin Tức, FAQ, Liên Hệ + nút CTA Zalo nổi bật.
- [x] Số điện thoại, link Zalo và thông tin thương hiệu lấy 100% từ `getSiteSettings()`.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Kiểm tra cấu trúc Header/Footer responsive & StickyZaloButton.

**Dependencies:** Task 5

**Files likely touched:**
- `src/app/globals.css`
- `src/app/(site)/layout.tsx`
- `src/components/layout/SiteHeader.tsx`
- `src/components/layout/SiteFooter.tsx`
- `src/components/common/StickyZaloButton.tsx`

**Estimated scope:** Medium: 5 files

---

### Task 7: Xây dựng Trang Chủ (`/`) định vị Hiyu Studio & Tổng quan 7 Giải pháp
**Description:** Thiết kế và triển khai `src/app/(site)/page.tsx` theo bố cục Luxury Light: Hero Section (tuyên ngôn giá trị tốc độ `< 0.8s`, chuẩn chuyển đổi số), thanh chỉ số cam kết, lưới **7 Nhóm Dịch Vụ Cốt Lõi** (liên kết tới `/dich-vu/[slug]`), khu vực **Kho Mẫu & Demo Tiêu Biểu** (liên kết `/kho-mau`), quy trình triển khai 4 bước, 3 bài viết nổi bật mới nhất và khối CTA đặt lịch tư vấn 15 phút.

**Acceptance criteria:**
- [x] Trang `/` hiển thị đầy đủ 7 nhóm dịch vụ, mẫu tiêu biểu và 3 bài viết mới nhất từ `lib/content.ts`.
- [x] Mọi nút CTA chính dẫn đúng tới `/kho-mau`, `/dich-vu/[slug]`, `/lien-he` hoặc link Zalo đúng định dạng.

**Verification:**
- [x] Type & Build pass: `npx tsc --noEmit && npm run build`
- [x] Manual check: Hero Split + Interactive Studio Solution Switcher, 7 services grid, showcase, testimonials, process, blog.

**Dependencies:** Task 6

**Files likely touched:**
- `src/app/(site)/page.tsx`
- `src/components/home/HeroSection.tsx`
- `src/components/home/ServicesOverviewGrid.tsx`
- `src/components/home/ProcessSection.tsx`

**Estimated scope:** Medium: 4 files

---

### Task 8: Xây dựng Trang Giới Thiệu (`/gioi-thieu`), Khối Testimonials & Trang Lỗi `404`
**Description:** Xây dựng trang `/gioi-thieu` trình bày câu chuyện thương hiệu Hiyu Studio, năng lực triển khai và nút tải Hồ sơ năng lực / Bảng giá PDF (nếu cấu hình `brochureUrl`); tạo component tái sử dụng `TestimonialsSection` hiển thị đánh giá khách hàng trên cả `/` và `/gioi-thieu`; đồng thời tạo trang `src/app/not-found.tsx` (`404`) phong cách Luxury Light điều hướng khách về `/dich-vu`, `/kho-mau` hoặc nhắn Zalo.

**Acceptance criteria:**
- [x] Trang `/gioi-thieu` hiển thị nội dung từ Keystatic, có khối đánh giá khách hàng và nút tải Brochure PDF (tự ẩn nếu chưa cấu hình link).
- [x] `TestimonialsSection` hiển thị đẹp trên cả `/` và `/gioi-thieu`.
- [x] Truy cập đường dẫn không tồn tại trả về giao diện `404` tùy chỉnh thân thiện có link quay lại.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Đã build `/gioi-thieu` và `not-found.tsx` sạch sẽ.

**Dependencies:** Task 6, Task 7

**Files likely touched:**
- `src/app/(site)/gioi-thieu/page.tsx`
- `src/components/common/TestimonialsSection.tsx`
- `src/app/(site)/page.tsx`
- `src/app/not-found.tsx`

**Estimated scope:** Medium: 4 files

---

### Task 9: Xây dựng Trang Tổng Quan (`/dich-vu`) & Trang Chi Tiết Giải Pháp (`/dich-vu/[slug]`)
**Description:** Xây dựng trang `/dich-vu` trình bày toàn cảnh 7 giải pháp của Hiyu Studio kèm bảng so sánh định hướng chọn gói, và trang động `/dich-vu/[slug]` (dùng `generateStaticParams`) hiển thị bài toán giải quyết, danh sách tính năng bàn giao, Video Demo (nếu có `demoVideoUrl`), quy trình, các mẫu demo thuộc dịch vụ đó, FAQ riêng và CTA Zalo mang sẵn tên dịch vụ.

**Acceptance criteria:**
- [x] `/dich-vu` liệt kê đủ 7 dịch vụ; click vào từng thẻ mở đúng `/dich-vu/[slug]`.
- [x] `generateStaticParams` sinh tĩnh toàn bộ 7 đường dẫn; slug không tồn tại trả về trang `notFound()` (`404`).
- [x] Mỗi trang chi tiết hiển thị đúng các mẫu demo liên quan đến dịch vụ đó, hỗ trợ phát Video Demo nếu có URL và có nút tư vấn Zalo ngữ cảnh.

**Verification:**
- [x] Build succeeds: `npm run build` (xác nhận cả 7 static routes được build thành công)
- [x] Manual check: Sẽ kiểm chứng HTTP thực tế toàn bộ 7 routes ở Task 16.

**Dependencies:** Task 6

**Files likely touched:**
- `src/app/(site)/dich-vu/page.tsx`
- `src/app/(site)/dich-vu/[slug]/page.tsx`
- `src/components/services/ServiceCard.tsx`
- `src/components/services/ServiceDetailView.tsx`

**Estimated scope:** Medium: 4 files

---

### Checkpoint 3: After Tasks 6–9 (Core Brand, Trust & 7 Services)
- [x] Toàn bộ luồng Trang Chủ → `/gioi-thieu` → `/dich-vu` → 7 trang `/dich-vu/[slug]` và trang `404` hiển thị chuẩn xác
- [x] Không có lỗi TypeScript, lint hoặc build Cloudflare

---

## Phase 4: Kho Mẫu Tương Tác & Hệ Thống Blog Chuyên Sâu

### Task 10: Xây dựng Trang Kho Mẫu & Demo (`/kho-mau`) với Bộ Lọc Tab Động & Video Demo
**Description:** Triển khai `/kho-mau` hiển thị **24+ mẫu website** (6 ngành: Địa phương, Bán hàng 1-Click, Giáo dục, Bất động sản, Doanh nghiệp, Tin tức & Media) cùng các **demo giải pháp** (Mini App, Dashboard lãi ròng, Setup TMĐT, Album số, Fanpage Auto, Bot Telegram + Google Sheets). Tạo component client `TemplateCatalogClient` hỗ trợ lọc kết hợp theo **Nhóm dịch vụ** và **Ngành nghề** mượt mà không reload trang, kèm đếm số lượng trên từng tab, modal xem nhanh thông số + **Video Demo**, nút Chia sẻ nhanh và Zalo 1-Click.

**Acceptance criteria:**
- [x] Thanh bộ lọc Tab hiển thị đúng số lượng mẫu trên từng tab và lọc tức thì không reload trang.
- [x] Mỗi Card mẫu hiển thị ảnh thumbnail sắc nét, huy hiệu ngành/giải pháp, tối đa 3–4 tags tính năng nổi bật, thời gian bàn giao và CTA Xem Demo (hỗ trợ Video Demo trong modal nếu có `demoVideoUrl`) / Chia sẻ nhanh / Tư vấn Zalo mẫu này.
- [x] Hỗ trợ đọc query param (ví dụ `/kho-mau?service=...` hoặc `?category=...`) để điều hướng từ trang dịch vụ sang đúng tab đang lọc.

**Verification:**
- [x] Unit test filter helper & Build pass: `npm test && npm run build` (`tests/templates-filter.test.ts` 3/3 pass)
- [x] Manual check: Sẽ kiểm chứng HTTP & UI route `/kho-mau` trên `vite preview` ở Task 16.

**Dependencies:** Task 6

**Files likely touched:**
- `src/app/(site)/kho-mau/page.tsx`
- `src/components/templates/TemplateCatalogClient.tsx`
- `src/components/templates/TemplateCard.tsx`
- `src/components/templates/TemplateQuickViewModal.tsx`

**Estimated scope:** Medium: 4 files

---

### Task 11: Xây dựng Trang Danh Sách Blog (`/tin-tuc`) & Chi Tiết Bài Viết (`/tin-tuc/[slug]`)
**Description:** Tạo trang `/tin-tuc` hiển thị 6+ bài viết chuyên sâu, có bộ lọc theo 5 chuyên mục; và trang động `/tin-tuc/[slug]` render nội dung MDX đẹp mắt theo phong cách Luxury Light (hỗ trợ bảng so sánh, callout box, code block, ảnh, component `VideoEmbed` nhúng YouTube/Loom, gán `id` cho các thẻ `h2`/`h3`, `scroll-mt-28`, hiển thị ngày đăng, chuyên mục và thời gian đọc).

**Acceptance criteria:**
- [x] `/tin-tuc` lọc đúng bài viết theo chuyên mục; bài viết đánh dấu `draft: true` không hiển thị ngoài site.
- [x] `/tin-tuc/[slug]` render đầy đủ markdown/MDX (bảng biểu, danh sách, callout, video embed), mọi thẻ `h2`/`h3` đều có `id` khớp với TOC và có class `scroll-mt-28`.

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Đã build đủ 6 bài viết SEO, bảng biểu có `.table-scroll` tránh tràn ngang mobile.

**Dependencies:** Task 6

**Files likely touched:**
- `src/app/(site)/tin-tuc/page.tsx`
- `src/app/(site)/tin-tuc/[slug]/page.tsx`
- `src/components/blog/PostCard.tsx`
- `src/components/blog/MdxContent.tsx`
- `src/components/common/VideoEmbed.tsx`

**Estimated scope:** Medium: 5 files

---

### Task 12: Xây dựng Mục Lục Tự Động (TOC), Khối 3 Bài Liên Quan & Thanh Chia Sẻ MXH
**Description:** Kế thừa tính năng từ `walkthrough.md` & `implementation_plan.md`: tạo component `TableOfContents` (tự động hiện khi bài viết có `>= 2` thẻ H2/H3, đánh số phân cấp `1.`, `1.1.`, nút **Ẩn / Hiện** xoay mũi tên mượt mà, bấm cuộn mượt đến đúng heading), `RelatedPosts` hiển thị **3 bài viết liên quan** cùng chuyên mục (tự bù bài mới nhất nếu chuyên mục `< 3` bài, luôn loại trừ bài hiện tại), và `ShareButtons` (Facebook, Zalo, Copy Link có thông báo đã sao chép).

**Acceptance criteria:**
- [x] `TableOfContents` tự ẩn nếu bài có `< 2` tiêu đề H2/H3; khi hiện có thể bấm Ẩn/Hiện và click từng mục cuộn mượt tới đúng vị trí không bị Sticky Header che.
- [x] `RelatedPosts` luôn hiển thị đúng tối đa 3 thẻ bài viết và không bao giờ chứa bài đang đọc.
- [x] `ShareButtons` chia sẻ đúng URL hiện tại lên Facebook/Zalo và Copy Link hoạt động ổn định.

**Verification:**
- [x] Tests pass: `npm test` (kiểm tra logic TOC + RelatedPosts — 6/6 pass)
- [x] Manual check: Component `TableOfContents`, `RelatedPosts`, `ShareButtons` đã tích hợp vào `app/(site)/tin-tuc/[slug]/page.tsx`.

**Dependencies:** Task 11

**Files likely touched:**
- `src/components/blog/TableOfContents.tsx`
- `src/components/blog/RelatedPosts.tsx`
- `src/components/common/ShareButtons.tsx`
- `src/app/(site)/tin-tuc/[slug]/page.tsx`

**Estimated scope:** Medium: 4 files

---

### Checkpoint 4: After Tasks 10–12 (Showcase Filter & Blog TOC)
- [x] Trang `/kho-mau` lọc động mượt mà cả 30 mẫu web & demo giải pháp (hỗ trợ Video Demo + Chia sẻ)
- [x] Toàn bộ 6 bài viết blog hiển thị chuẩn Luxury Light, có TOC tự động, thanh Chia sẻ và 3 bài viết liên quan

---

## Phase 5: Lead Pipeline Không CSDL, Trang Tĩnh & SEO/GEO

### Task 13: Xây dựng API `/api/leads` (Turnstile Verify + Telegram Bot + Google Sheets Webhook)
**Description:** Tạo endpoint `POST /api/leads` chạy trên Cloudflare Worker: validate đầu vào bằng Zod (`name`, `phone`, `service`, `note`, `sourcePage`, `templateName`, `website` honeypot, `turnstileToken`), gọi xác thực `challenges.cloudflare.com/turnstile/v0/siteverify`, rồi dùng `Promise.allSettled` gửi song song tới **Telegram Bot API** và **Google Apps Script Webhook** (kèm `GOOGLE_SHEETS_WEBHOOK_SECRET`). Ghi structured JSON log theo chuẩn `cloudflare/rules/workers.md` (ghi chú rõ lớp Rate Limit toàn cục thực hiện qua Cloudflare WAF Rule thay vì `Map` in-memory). Đồng thời viết file mẫu Google Apps Script (`docs/google-apps-script-webhook.gs`) để user dán vào Google Sheet.

**Acceptance criteria:**
- [x] Input thiếu trường bắt buộc hoặc SĐT sai định dạng → trả `400`; Honeypot có dữ liệu → từ chối; Turnstile verify thất bại → trả `400`.
- [x] Khi Turnstile hợp lệ: gọi song song Telegram & Google Sheets; nếu 1 trong 2 kênh thành công trả `200 OK` và ghi log kênh lỗi; nếu cả 2 lỗi trả `502`.
- [x] Có unit/integration test mock `fetch` cho cả 6 kịch bản (invalid input 400, honeypot 400, Turnstile fail 400, cả 2 thành công 200, 1 kênh lỗi vẫn 200, cả 2 lỗi trả 502).

**Verification:**
- [x] Tests pass: `npm test` (`tests/leads-api.test.ts` — 6/6 pass)
- [x] Build succeeds: `npm run build`

**Dependencies:** Task 1

**Files likely touched:**
- `src/app/api/leads/route.ts`
- `src/lib/leads/turnstile.ts`
- `src/lib/leads/telegram.ts`
- `src/lib/leads/google-sheets.ts`
- `tests/leads-api.test.ts`
- `docs/google-apps-script-webhook.gs`

**Estimated scope:** Medium: 5–6 files (nhỏ gọn mỗi helper 1 trách nhiệm)

---

### Task 14: Xây dựng Component `LeadForm` & các trang `/lien-he`, `/faq`, Chính sách
**Description:** Tạo component `LeadForm` (tích hợp Cloudflare Turnstile widget, trạng thái đang gửi/thành công/thất bại kèm fallback nút Zalo trực tiếp, tự điền sẵn ngữ cảnh dịch vụ/mẫu nếu truyền prop) và nhúng vào Trang Chủ (`/`), trang `/lien-he`, cuối trang `/dich-vu/[slug]`. Hoàn thiện 3 trang tĩnh nội dung lấy từ Keystatic: `/faq` (dạng accordion đóng mở), `/chinh-sach-bao-mat` và `/quy-dinh-thanh-toan-ban-giao`.

**Acceptance criteria:**
- [x] Gửi form từ `/lien-he` (và từ Trang chủ, trang dịch vụ) gửi đúng payload + `turnstileToken` lên `/api/leads` và hiển thị phản hồi rõ ràng kèm fallback Zalo.
- [x] Các trang `/faq`, `/chinh-sach-bao-mat`, `/quy-dinh-thanh-toan-ban-giao` lấy nội dung từ `lib/content.ts` (sửa được qua Keystatic `/admin`).

**Verification:**
- [x] Build succeeds: `npm run build`
- [x] Manual check: Kiểm thử HTTP `200 OK` cho `/lien-he`, `/faq`, `/chinh-sach-bao-mat`, `/quy-dinh-thanh-toan-ban-giao` trên `vite preview`.

**Dependencies:** Task 7, Task 9, Task 13

**Files likely touched:**
- `src/components/forms/LeadForm.tsx`
- `src/app/(site)/lien-he/page.tsx`
- `src/app/(site)/faq/page.tsx`
- `src/app/(site)/chinh-sach-bao-mat/page.tsx`
- `src/app/(site)/quy-dinh-thanh-toan-ban-giao/page.tsx`

**Estimated scope:** Medium: 5 files

---

### Task 15: Triển khai SEO, GEO & Redirect 301 (`Metadata`, `JSON-LD`, `sitemap`, `robots`, `llms.txt`)
**Description:** Tạo helper sinh `Metadata` (hỗ trợ `ogImage` riêng) & `JSON-LD` (`Organization`, `Service`, `Article`, `FAQPage`, `BreadcrumbList`) gắn vào từng trang tương ứng; triển khai `src/app/sitemap.ts` (tự liệt kê toàn bộ route tĩnh bao gồm `/gioi-thieu`, 7 dịch vụ, các bài viết đã xuất bản), `src/app/robots.ts` (chặn `/admin`, `/keystatic`, `/api/`), `src/app/llms.txt/route.ts` (tự động tổng hợp thông tin Hiyu Studio, 7 dịch vụ & bài viết chuẩn GEO), tích hợp GA4 (chỉ chạy khi có `NEXT_PUBLIC_GA_ID`) và áp dụng bảng chuyển hướng `301` đọc từ `content/settings/redirects.json`.

**Acceptance criteria:**
- [x] `GET /sitemap.xml` chứa đủ URL các trang tĩnh, 7 dịch vụ và tất cả bài blog; không chứa `/admin` hay `/keystatic`.
- [x] `GET /robots.txt` khai báo `Disallow: /admin`, `Disallow: /keystatic`, `Disallow: /api/` và trỏ tới `Sitemap`.
- [x] `GET /llms.txt` trả về text/plain đúng chuẩn Markdown phản ánh thương hiệu Hiyu Studio & 7 dịch vụ.
- [x] Đường dẫn khai báo trong `redirects.json` tự động trả HTTP `301` tới đích mới.

**Verification:**
- [x] Tests pass: `tests/seo.test.ts` — 4/4 pass (`npm test`)
- [x] Build & HTTP check: `200 OK` cho `/sitemap.xml`, `/robots.txt`, `/llms.txt` và `301` cho `/bi-quyet-toi-uu-google-pagespeed-100` trên `workerd`.

**Dependencies:** Task 8, Task 9, Task 11, Task 14

**Files likely touched:**
- `src/lib/seo.ts`
- `src/components/seo/JsonLd.tsx`
- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `src/app/llms.txt/route.ts`

**Estimated scope:** Medium: 5 files

---

### Checkpoint 5: After Tasks 13–15 (Lead Pipeline & SEO/GEO)
- [x] Đã test API `/api/leads` (6/6 test cases) & kiểm tra `/api/leads` trên `workerd` (`400` khi input sai)
- [x] Xác nhận `/sitemap.xml`, `/robots.txt`, `/llms.txt`, Redirect `301` và JSON-LD trên các trang chính xác

---

## Phase 6: Security Hardening, Performance & Cloudflare Production Deploy

### Task 16: Tăng cường Bảo mật Headers, `noindex` cho Admin & Tối ưu Tài nguyên WebP
**Description:** Cấu hình Security Headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`) và bắt buộc gắn `X-Robots-Tag: noindex, nofollow` cho `/admin`, `/keystatic*`, `/api/keystatic*` qua `middleware.ts`. Chuẩn hóa bộ 38 ảnh minh họa SVG nhẹ dưới 10KB/ảnh và kiểm thử HTTP E2E trên `vite preview` (`workerd`).

**Acceptance criteria:**
- [x] Response headers trên mọi route công khai có đủ Security Headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`); `/admin` và `/keystatic` có thêm `X-Robots-Tag: noindex, nofollow`.
- [x] Toàn bộ 27 routes chính trả `200 OK`, `/duong-dan-khong-ton-tai` trả `404`, ảnh SVG nhẹ tải nhanh không vỡ layout.

**Verification:**
- [x] Build & Header check: đã kiểm tra toàn bộ HTTP status & headers trên `vite preview` (`workerd`).
- [ ] Performance audit (Production): Chạy PageSpeed Insights / Lighthouse sau khi gắn tên miền Production thật.

**Dependencies:** Task 15

**Files likely touched:**
- `next.config.ts` (hoặc `src/middleware.ts`)
- `public/images/**`
- `docs/PRD.md` (cập nhật nếu có thông số thực đo)

**Estimated scope:** Small: 2–3 files

---

### Task 17: Cấu hình GitHub App OAuth (Single-Admin), Cloudflare Secrets, WAF Rule & Production Deploy
**Description:** Viết hướng dẫn vận hành (`docs/DEPLOYMENT.md`, bao gồm cả quy trình **Draft Preview** bằng Branch trên Keystatic và cách bật **Cloudflare WAF Rate Limiting Rule** cho `POST /api/leads`) và thực hiện cấu hình triển khai thực tế: tạo GitHub App (quyền tối thiểu chỉ 1 repo `minhhuyzzz/hiyu_studio`), nạp Cloudflare Worker Secrets, đẩy code lên `minhhuyzzz/hiyu_studio` và deploy lên Cloudflare Workers có auto-deploy khi Git push.

**Acceptance criteria:**
- [x] Tài liệu hướng dẫn triển khai `docs/DEPLOYMENT.md` hoàn chỉnh (GitHub App Least Privilege, Google Apps Script, Telegram Bot, Turnstile, Cloudflare Secrets, WAF Rate Limiting Rule, Draft Preview) và commit sạch trên nhánh `main`.
- [ ] Chủ dự án push lên `https://github.com/minhhuyzzz/hiyu_studio.git`, nạp secrets thật trên Cloudflare Dashboard và kết nối Workers Builds.
- [ ] Đăng nhập `/admin` trên URL Production bằng tài khoản GitHub (2FA) & gửi thử 1 Lead thật từ `/lien-he`.

**Verification:**
- [ ] Deploy command: `npx wrangler deploy` (hoặc Cloudflare Workers Builds log báo Success)
- [ ] E2E check: Kiểm tra thủ công toàn bộ 3 luồng trên domain thật (Guest xem web, Guest gửi Lead, Admin sửa bài qua `/admin`).

**Dependencies:** Task 16

**Files likely touched:**
- `docs/DEPLOYMENT.md`
- `wrangler.jsonc` (gắn route/domain nếu dùng custom domain)

**Estimated scope:** Small: 1–2 files + thao tác cấu hình Cloudflare/GitHub

---

### Checkpoint 6: After Tasks 16–17 (Production Launch & Human Sign-off)
- [ ] Tất cả Acceptance Criteria của 17 tasks đã đạt
- [ ] Hệ thống chạy ổn định trên Cloudflare Workers, `/admin` bảo mật qua GitHub OAuth 2FA (Single-Admin)
- [ ] Báo cáo người dùng nghiệm thu và quyết định xử lý thư mục tham khảo cũ `c:\websitehiyustudio\hiyustudio\`
