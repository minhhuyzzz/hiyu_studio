# Tài Liệu Đặc Tả Yêu Cầu Sản Phẩm (PRD) — Hiyu Studio

> **Phiên bản:** 1.1 (Cập nhật mô hình Single-Admin & kết quả rà soát CMS)  
> **Ngày lập:** 07/12/2026  
> **Thương hiệu:** Hiyu Studio (chuyển đổi & nâng cấp từ tài liệu T&H Ecom Studio cũ)  
> **Kho mã nguồn (GitHub):** `https://github.com/minhhuyzzz/hiyu_studio.git`  
> **Thư mục dự án mới:** `c:\websitehiyustudio\hiyu_studio\`  
> **Nền tảng mục tiêu:** Next.js (App Router, TypeScript, Tailwind CSS) + Keystatic CMS + Cloudflare Workers (`vinext` / fallback `@opennextjs/cloudflare`)

---

## 1. Tổng Quan Sản Phẩm & Định Vị Hiyu Studio

### 1.1 Bối cảnh chuyển đổi
Website hiện tại đang vận hành trên nền WordPress + Laragon (`c:\websitehiyustudio\hiyustudio\`) với các trang tĩnh, blog SEO và kho mẫu dịch vụ. Mô hình WordPress truyền thống đòi hỏi bảo trì PHP/MySQL, nhiều plugin chồng chéo (Yoast SEO, LiteSpeed Cache, WPForms, Classic Editor, Akismet...), tăng nguy cơ lỗ hổng bảo mật ở `/wp-admin`, `xmlrpc.php`, `wp-login.php` và phụ thuộc hạ tầng hosting truyền thống.

Dự án mới xây dựng website chính thức cho **Hiyu Studio** trên kiến trúc **No-Database (Không CSDL), Git-backed Content**, giữ lại tinh hoa thẩm mỹ **Luxury Light**, cấu trúc nội dung SEO/GEO từ tài liệu cũ (`walkthrough.md`, `llms.txt`, `implementation_plan.md`) và mở rộng từ "dịch vụ thiết kế web" thành **Studio Giải Pháp Chuyển Đổi Số & Tự Động Hóa Toàn Diện** cho cá nhân, hộ kinh doanh, shop bán lẻ và doanh nghiệp SME.

### 1.2 Tuyên ngôn giá trị cốt lõi
- **Không CSDL — An toàn & Siêu nhẹ:** Toàn bộ bài viết, dịch vụ, mẫu demo và cấu hình hiển thị được lưu thành file `.mdx` / `.json` có kiểm soát phiên bản trong Git, biên dịch tĩnh tại thời điểm build (`prebuild`).
- **Quản trị trực quan như CMS truyền thống:** Cung cấp trang quản trị `/admin` (Keystatic) xác thực qua **GitHub OAuth (2FA)**, cho phép sửa nội dung, đăng bài SEO và thêm mẫu demo ngay trên trình duyệt mà không cần SQL Server.
- **Tốc độ biên (Edge Performance):** Triển khai trên **Cloudflare Workers** giúp tối ưu độ trễ toàn cầu và không giới hạn băng thông.
- **Tự động hóa phễu khách hàng:** Mọi yêu cầu tư vấn từ website được xác thực chống bot bằng Cloudflare Turnstile, sau đó bắn thông báo tức thì về **Bot Telegram** và tự động ghi vào **Google Sheets** quản lý lead.

---

## 2. Mục Tiêu & Chỉ Số Thành Công (KPIs)

| Hạng mục | Chỉ tiêu mục tiêu | Cách đo lường & Kiểm chứng |
|---|---|---|
| **Hiệu năng (LCP)** | `< 0.8s` trên kết nối băng thông chuẩn; Lighthouse Performance `≥ 95` | Chrome DevTools / PageSpeed Insights trên bản deploy Cloudflare Workers |
| **Chuẩn SEO & Khả năng đọc** | Lighthouse SEO `≥ 95`; 100% trang có Canonical, OG, JSON-LD hợp lệ | Kiểm tra Schema Validator & Lighthouse SEO Audit |
| **Chi phí hạ tầng khởi điểm** | `0đ / tháng` cho hosting, CDN, SSL, chống spam và CMS (gói Free Cloudflare Workers, GitHub, Turnstile, Telegram Bot, Apps Script) | Đối soát cấu hình dịch vụ không phát sinh DB trả phí |
| **Thời gian xuất bản nội dung** | `< 90 giây` từ lúc bấm **Save/Publish** trên `/admin` đến khi thay đổi hiển thị trên domain chính | Đo thời gian GitHub commit → Cloudflare CI/CD build & deploy hoàn tất |
| **Bảo mật bề mặt tấn công** | `0` lỗ hổng SQL Injection, `0` endpoint WordPress mặc định (`/wp-admin`, `/xmlrpc.php`), `100%` route `/admin` & `/keystatic` gắn `noindex` và xác thực GitHub OAuth | Security header check & kiểm thử truy cập trái phép |
| **Độ tin cậy tiếp nhận Lead** | `≥ 99%` form hợp lệ gửi thành công tới ít nhất 1 kênh (Telegram hoặc Google Sheets) nhờ xử lý song song độc lập | Integration test `/api/leads` với kịch bản lỗi một phần |

---

## 3. Chân Dung Người Dùng (Personas)

### 3.1 Khách hàng mục tiêu (End Users)
1. **Chủ kinh doanh dịch vụ địa phương (Spa, Salon, Barbershop, Nha khoa, Cafe/Bistro):** Cần website uy tín, album dịch vụ rõ ràng, và **Mini App đặt lịch hẹn & tích điểm** kết nối Zalo/Telegram để giảm rớt khách.
2. **Nhà bán lẻ & Chủ shop TMĐT (Thời trang, Mỹ phẩm, Nông sản OCOP, Decor):** Cần landing page bán hàng 1-Click gửi Zalo, **Setup sàn TMĐT**, **Dashboard đối soát lãi ròng** (trừ phí sàn, hoàn hàng, quảng cáo) và **Album ảnh / Danh mục số** gửi nhanh cho khách sỉ/lẻ.
3. **Doanh nghiệp SME & Đội ngũ Marketing/Vận hành:** Cần **Quản lý & đăng bài viết Fanpage tự động**, chuẩn hóa quy trình trên **Google Sheets (Dashboard báo cáo tự động)** kết hợp **Mini App Bot Telegram** cập nhật số liệu real-time.

### 3.2 Quản trị viên nội bộ (Single-Admin — Chủ Hiyu Studio)
- **Vai trò:** Chủ studio là **quản trị viên duy nhất** trực tiếp vận hành website (không cần hệ thống phân quyền đa vai trò RBAC).
- **Mức độ phù hợp của CMS:** Vì chỉ có 1 người quản trị và không dùng CSDL, mô hình **Keystatic + GitHub OAuth (2FA)** khớp 100% nhu cầu với chi phí `0đ/tháng`.
- **Nhu cầu:** Vào `/admin` đăng bài blog mới (có điền từ khóa SEO, mô tả meta, ảnh đại diện, `ogImage`, chuyên mục, ngày xuất bản), cập nhật giá/mô tả 7 dịch vụ, bổ sung mẫu mới kèm link Video Demo vào `/kho-mau`, cập nhật đánh giá khách hàng (`testimonials`), đổi SĐT/Zalo/link Hồ sơ năng lực PDF hay cấu hình Redirect 301 mà không cần mở VS Code hay gõ lệnh Git.

---

## 4. Hệ Sinh Thái 7 Nhóm Dịch Vụ Cốt Lõi

Hiyu Studio cung cấp 7 trụ cột giải pháp (quản lý động trong Keystatic Collection `services` để dễ bật/tắt, đổi thứ tự, thêm case study):

| STT | Slug đề xuất | Tên nhóm dịch vụ | Bài toán khách hàng & Đầu ra bàn giao |
|---|---|---|---|
| 1 | `thiet-ke-website-landing-page` | **Thiết Kế Website & Landing Page** | Website chuẩn Luxury Light, tốc độ `< 0.8s`, chuẩn SEO On-Page, tích hợp Mua 1-Click Zalo; đi kèm **Kho 24+ mẫu theo 6 ngành** (Địa phương, Bán hàng 1-Click, Giáo dục, Bất động sản, Doanh nghiệp, Tin tức & Media). |
| 2 | `mini-app-dat-lich-tich-diem` | **Mini App Đặt Lịch & Tích Điểm** | Dành cho Spa, Salon, Barbershop, Nha khoa: khách đặt lịch chọn thợ/giờ, tích điểm thành viên, tự động nhắc lịch qua Zalo/Telegram, giảm tỷ lệ khách quên hẹn. |
| 3 | `dashboard-doi-soat-lai-rong` | **Dashboard Đối Soát Lãi Ròng** | Tổng hợp doanh thu thực nhận sau phí sàn, phí ship, giá vốn, chi phí ads và tỷ lệ hoàn/hủy; trực quan hóa lợi nhuận ròng theo ngày/tháng/SKU. |
| 4 | `setup-san-thuong-mai-dien-tu` | **Setup Sàn Thương Mại Điện Tử** | Chuẩn hóa gian hàng Shopee, TikTok Shop, Lazada: thiết kế khung ảnh sản phẩm, cấu trúc mô tả chuẩn SEO sàn, cài đặt voucher/combo phễu và quy trình xử lý đơn. |
| 5 | `album-anh-online-danh-muc-so` | **Album Ảnh Online & Danh Mục Số** | Digital Catalog / Lookbook tương tác mượt trên mobile giúp studio, xưởng sản xuất, bất động sản gửi 1 link duy nhất cho khách xem mẫu, chọn mã và nhắn Zalo chốt đơn. |
| 6 | `quan-ly-dang-bai-fanpage-tu-dong` | **Quản Lý & Đăng Bài Fanpage Tự Động** | Hệ thống lên lịch, tự động hóa quy trình soạn thảo, tái sử dụng nội dung và xuất bản bài viết lên Fanpage/kênh xã hội theo lịch cố định, tiết kiệm nhân sự vận hành. |
| 7 | `giai-phap-google-sheets-bot-telegram` | **Giải Pháp Google Sheets & Mini App Bot Telegram** | Xử lý triệt để các bài toán Google Sheets phức tạp (công thức chậm, phân quyền, đồng bộ đa chi nhánh), xây dựng Dashboard Sheets và **Mini App / Bot Telegram** nhập liệu – báo cáo doanh thu – cảnh báo tồn kho ngay trên điện thoại. |

---

## 5. Kiến Trúc Thông Tin & Danh Sách Routes

| Route | Loại Render | Mục đích & Nội dung chính |
|---|---|---|
| `/` | Static (SSG) | **Trang Chủ:** Hero định vị Hiyu Studio, Cam kết hiệu năng & bàn giao, Grid 7 Nhóm Giải Pháp, Showcase mẫu tiêu biểu, Đánh giá khách hàng, Quy trình làm việc, Bài viết mới & Form tư vấn nhanh. |
| `/gioi-thieu` | Static (SSG) | **Giới Thiệu Hiyu Studio:** Câu chuyện thương hiệu, năng lực triển khai, đánh giá khách hàng (`testimonials`) và nút tải Hồ sơ năng lực / Bảng giá PDF (nếu cấu hình). |
| `/dich-vu` | Static (SSG) | **Tổng Quan Hệ Sinh Thái Dịch Vụ:** Trình bày chi tiết 7 nhóm giải pháp, bảng so sánh gói triển khai, nút xem chi tiết hoặc nhận tư vấn từng giải pháp. |
| `/dich-vu/[slug]` | Static (SSG) | **Chi Tiết Giải Pháp:** Bài toán giải quyết, tính năng cốt lõi, video demo (nếu có), quy trình bàn giao, sản phẩm demo liên quan, FAQ riêng của dịch vụ và CTA Zalo/Form đặt riêng ngữ cảnh dịch vụ đó. |
| `/kho-mau` | Static (SSG) + Client Filter | **Kho Mẫu Website & Sản Phẩm Demo:** Kế thừa 24+ mẫu website (6 ngành: Địa phương, Bán hàng 1-Click, Giáo dục, Bất động sản, Doanh nghiệp, Tin tức & Media) + các mẫu demo Dashboard/Mini App/Catalog; lọc mượt không reload trang theo **Nhóm dịch vụ** và **Ngành nghề**, hỗ trợ xem **Video Demo** (YouTube/Loom/MP4 link), nút chia sẻ nhanh & CTA Zalo 1-Click. |
| `/tin-tuc` | Static (SSG) + Filter | **Blog & Cẩm Nang Chuyển Đổi Số:** Danh sách bài viết (kế thừa bộ 6 bài viết SEO từ `walkthrough.md`), lọc theo chuyên mục (`Kỹ Thuật & Tối Ưu`, `Tăng Trưởng Bán Hàng`, `Xu Hướng & Công Nghệ`, `Chiến Lược & Đầu Tư`, `SEO & Marketing`). |
| `/tin-tuc/[slug]` | Static (SSG) | **Chi Tiết Bài Viết:** Bố cục đọc chuẩn Luxury Light, thời gian đọc ước tính, **Mục lục tự động (TOC)** đánh số H2/H3 có nút Ẩn/Hiện & smooth scroll (`scroll-mt-28`), hộp Callout, bảng so sánh, hỗ trợ nhúng **Video** trong MDX, thanh **Chia sẻ Mạng xã hội** (Facebook, Zalo, Copy Link) và khối **3 Bài Viết Liên Quan** cùng chuyên mục. |
| `/faq` | Static (SSG) | **Câu Hỏi Thường Gặp:** Nhóm câu hỏi về quy trình may đo, bàn giao mã nguồn, bảo hành, chi phí vận hành không CSDL; xuất kèm JSON-LD `FAQPage`. |
| `/lien-he` | Static (SSG) | **Liên Hệ & Đặt Lịch Tư Vấn 15 Phút:** Form tư vấn đầy đủ (chọn dịch vụ, họ tên, SĐT/Zalo, mô tả nhu cầu, Cloudflare Turnstile) + thông tin Zalo/Telegram/Giờ làm việc. |
| `/chinh-sach-bao-mat` | Static (SSG) | **Chính Sách Bảo Mật Thông Tin:** Quản lý nội dung từ Keystatic Singleton. |
| `/quy-dinh-thanh-toan-ban-giao` | Static (SSG) | **Quy Định Thanh Toán & Bàn Giao:** Quản lý nội dung từ Keystatic Singleton. |
| `not-found` (`404`) | Static | **Trang Lỗi 404 Tùy Chỉnh:** Giao diện Luxury Light thân thiện khi sai đường dẫn, điều hướng khách quay lại `/dich-vu`, `/kho-mau` hoặc nhắn Zalo trực tiếp. |
| `/admin` | Redirect | Chuyển hướng nội bộ (`redirect`) sang `/keystatic` để quen thuộc với thói quen gõ `/admin`. |
| `/keystatic` & `/keystatic/[[...params]]` | Dynamic / Client | **Giao diện Quản trị CMS Keystatic** (đăng nhập GitHub OAuth trên Production, mở trực tiếp trên Local). |
| `/api/keystatic/[...params]` | Edge/Worker API | API xử lý phiên OAuth GitHub và đọc/ghi commit qua GitHub API cho Keystatic. |
| `/api/leads` | Edge/Worker API | Tiếp nhận form tư vấn: validate Zod, kiểm tra Honeypot, xác thực Turnstile (kèm Cloudflare WAF Rate Limiting) và gửi song song Bot Telegram + Google Sheets. |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Static / Route | Khai báo chỉ mục cho Googlebot và các AI Search Engine (GEO), chặn index `/admin`, `/keystatic`, `/api/*`. |

---

## 6. Kiến Trúc Không CSDL & Mô Hình Bảo Mật Trang Admin `/admin`

### 6.1 Vì sao không dùng CSDL mà vẫn có Admin đầy đủ?
Thay vì lưu bài viết vào MySQL/PostgreSQL, toàn bộ dữ liệu của Hiyu Studio nằm trong thư mục `content/` của repository GitHub `minhhuyzzz/hiyu_studio`:
- `content/settings/site.json`: Tên thương hiệu, slogan, số Zalo, Telegram, email, `brochureUrl` (link PDF hồ sơ năng lực/bảng giá), SEO mặc định.
- `content/settings/redirects.json`: Bảng ánh xạ chuyển hướng `301` phục vụ bảo toàn SEO khi đổi slug hoặc map URL cũ từ WordPress.
- `content/services/*.json` hoặc `.mdx`: 7 nhóm dịch vụ cốt lõi (có hỗ trợ trường `demoVideoUrl` link ngoài).
- `content/templates/*.json`: Danh sách 24+ mẫu website & demo giải pháp (có hỗ trợ trường `demoVideoUrl` link ngoài).
- `content/testimonials/*.json`: Đánh giá & phản hồi thực tế của khách hàng (hiển thị trên `/` và `/gioi-thieu`).
- `content/posts/*.mdx`: Nội dung bài viết blog chuẩn MDX + frontmatter SEO (`publishedAt`, `draft`, `ogImage`, `seoTitle`, `seoDescription`).
- `content/categories/*.json`: Danh mục bài viết.
- `content/pages/*.json`: Nội dung Giới thiệu (`/gioi-thieu`), FAQ, Chính sách bảo mật, Quy định thanh toán & bàn giao.

### 6.2 Cơ chế biên dịch nội dung tương thích Cloudflare Workers (`workerd`)
Runtime `workerd` của Cloudflare Workers không có hệ thống tệp POSIX (`fs.readFileSync`) ở runtime production. Vì vậy hệ thống bắt buộc áp dụng mô hình **Build-time Content Compiler**:
1. Trước lệnh `next build` / `vinext build`, script `scripts/build-content.mjs` (`npm run prebuild`) đọc toàn bộ thư mục `content/`, kiểm tra hợp lệ bằng **Zod**, phân tích heading H2/H3 cho TOC, tính thời gian đọc và xuất ra file TypeScript tĩnh `src/generated/content.ts` (hoặc JSON import tĩnh).
2. Mọi trang (`/` , `/dich-vu`, `/kho-mau`, `/tin-tuc`...) chỉ import dữ liệu từ `src/lib/content.ts` (đọc từ `src/generated/content.ts`) — **tuyệt đối không gọi `fs` trong code trang web**.

### 6.3 Mô hình 6 Lớp Bảo Mật Trang Admin `/admin` (Không CSDL)

| Lớp | Cơ chế bảo vệ | Ý nghĩa thực tế |
|---|---|---|
| **Lớp 1: Xác thực ủy quyền GitHub OAuth + 2FA** | Ở chế độ Production (`github` mode), Keystatic không dùng mật khẩu tự chế mà chuyển hướng sang GitHub OAuth App. Chỉ tài khoản GitHub có quyền `Write` vào repo `minhhuyzzz/hiyu_studio` mới lưu được thay đổi; tài khoản phải bật **Xác thực 2 bước (2FA)** trên GitHub. | Loại bỏ hoàn toàn rủi ro lộ/dò mật khẩu admin, credential stuffing hoặc quên vá lỗ hổng auth tự viết. |
| **Lớp 2: Nguyên tắc Tối thiểu Quyền (Least Privilege)** | Tạo riêng một **GitHub App** chỉ cấp quyền `Contents: Read & Write` và `Metadata: Read` duy nhất trên 1 repository `minhhuyzzz/hiyu_studio` (không cấp quyền toàn bộ tài khoản GitHub). | Nếu token phiên bị ảnh hưởng, phạm vi tác động bị cô lập trong đúng 1 repo website. |
| **Lớp 3: Secrets & Cookie ký mã hóa phía Server** | `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` lưu bằng **Cloudflare Worker Secrets** (không commit vào Git). Keystatic ký cookie bằng `KEYSTATIC_SECRET` dạng `HttpOnly`, `Secure`, `SameSite=Lax`. | Ngăn XSS đọc token và chống giả mạo phiên đăng nhập. |
| **Lớp 4: Triệt tiêu bề mặt tấn công truyền thống** | Không có MySQL/Postgres nên **miễn dịch 100% SQL Injection**. Không tồn tại `/wp-login.php`, `/wp-admin`, `/xmlrpc.php`, hay plugin PHP lỗi thời. | Hacker quét lỗ hổng WordPress tự động sẽ nhận `404` ngay từ edge Cloudflare. |
| **Lớp 5: Nhật ký kiểm toán & Hoàn tác tức thì (Git Audit)** | Mọi thao tác tạo/sửa/xóa trong `/admin` đều tạo thành một Git Commit ghi rõ **ai sửa, sửa dòng nào, lúc nào**. Có thể dùng Git Branch/PR để duyệt bài hoặc `git revert` trong 10 giây nếu sửa nhầm. | An toàn dữ liệu vượt trội so với việc sửa đè trực tiếp trong database WordPress. |
| **Lớp 6: Ẩn chỉ mục & Security Headers** | Route `/admin`, `/keystatic*`, `/api/keystatic*` gắn header `X-Robots-Tag: noindex, nofollow`, cấm bot trong `robots.txt`; toàn site áp dụng `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`. | Trang quản trị không bị lộ trên kết quả tìm kiếm Google và chống clickjacking. |

### 6.4 Sơ đồ luồng xuất bản nội dung (Admin → GitHub → Cloudflare)

```mermaid
flowchart LR
    A["Quản trị viên mở /admin"] -->|"Chuyển hướng"| B["/keystatic (Keystatic UI)"]
    B -->|"Chưa đăng nhập (Prod)"| C["GitHub OAuth + 2FA"]
    C -->|"Xác thực quyền Write repo"| D["Phiên làm việc Cookie HttpOnly"]
    B -->|"Đã xác thực (hoặc Local Mode)"| E["Soạn thảo Bài viết / Dịch vụ / Mẫu"]
    E -->|"Bấm Save / Publish"| F["/api/keystatic tạo Commit lên minhhuyzzz/hiyu_studio"]
    F -->|"Git Push Event"| G["Cloudflare Workers Builds Trigger"]
    G -->|"Chạy prebuild content compiler + build"| H["Triển khai bản mới ra Edge (< 90s)"]
```

### 6.5 Quy trình Xem trước bài nháp (Draft Preview) & Quy ước Media
- **Xem trước bài nháp (Draft Preview):**
  - *Ở localhost:* Mở trực tiếp trên trình duyệt trong khi đánh dấu `draft: true` ở frontmatter.
  - *Trên Production:* Trong Keystatic chọn tạo **Branch** mới (ví dụ `draft/ten-bai`), lưu bài viết lên nhánh đó để Cloudflare Workers Builds tạo **Preview URL** riêng kiểm tra hoàn chỉnh giao diện trước khi gộp (Merge) vào `main`.
- **Quy ước quản lý Media & Video:** Keystatic upload ảnh gắn theo từng bài/mục (không có Thư viện Media tập trung dạng database như WordPress). Ảnh cần được nén sang WebP (`< 200KB`/ảnh) trước khi tải lên; video demo không commit file MP4 nặng vào Git mà nhúng qua trường `demoVideoUrl` (YouTube, Loom hoặc link CDN ngoài).
- **Single-Admin & Hẹn giờ đăng (tùy chọn):** Không bật phân quyền đa vai trò RBAC. Trường `publishedAt` dùng để sắp xếp và hiển thị ngày đăng; nếu sau này cần tự động xuất bản theo lịch hẹn giờ, có thể bổ sung 1 workflow GitHub Actions Cron chạy hằng ngày để rebuild site.

---

## 7. Luồng Tiếp Nhận Khách Hàng (Lead Pipeline) & Chống Spam

### 7.1 Yêu cầu dữ liệu Form Tư Vấn
- **Trường bắt buộc:** Họ và tên (`name`, 2–80 ký tự), Số điện thoại / Zalo (`phone`, kiểm tra định dạng SĐT Việt Nam), Nhóm dịch vụ quan tâm (`service`, chọn từ 7 dịch vụ hoặc "Tư vấn tổng thể").
- **Trường tùy chọn:** Ghi chú nhu cầu (`note`, tối đa 1000 ký tự), Ngữ cảnh nguồn (`sourcePage`, `templateName` tự động gắn khi khách bấm từ một mẫu hoặc trang dịch vụ cụ thể).
- **Trường ẩn chống bot:** `website` (Honeypot — nếu có giá trị thì từ chối ngầm hoặc trả lỗi), `turnstileToken` (Cloudflare Turnstile).

### 7.2 Bảo vệ chống Spam & Độ tin cậy gửi dữ liệu
1. **Cloudflare Turnstile (Lớp chính):** Render widget xác thực trên form; server `/api/leads` gọi `https://challenges.cloudflare.com/turnstile/v0/siteverify` kèm `TURNSTILE_SECRET_KEY` trước khi xử lý bất kỳ tác vụ gửi tin nào.
2. **Cloudflare WAF Rate Limiting Rule + Honeypot:** Do Cloudflare Workers chạy phân tán trên nhiều isolate độc lập, biến `Map` in-memory trong code Worker không đủ chặn spam toàn cục. Do đó hệ thống dùng **Cloudflare WAF Rate Limiting Rule** cấu hình trực tiếp trên Dashboard Cloudflare cho `POST /api/leads` (chặn theo IP tại edge), kết hợp trường ẩn **Honeypot** (`website` phải rỗng).
3. **Gửi song song chịu lỗi (`Promise.allSettled`):**
   - **Kênh 1 — Bot Telegram:** Gọi Telegram Bot API `sendMessage` (định dạng rõ ràng: Họ tên, SĐT/Zalo bấm gọi ngay, Dịch vụ, Nguồn trang/Mẫu, Ghi chú, Thời gian theo múi giờ `+07:00`).
   - **Kênh 2 — Google Sheets:** Gọi `POST` tới Google Apps Script Web App URL kèm `GOOGLE_SHEETS_WEBHOOK_SECRET` trong body/header để ghi 1 dòng mới vào trang tính CRM Lead (Timestamp, Name, Phone, Service, Source, Note, Status="Mới").
   - **Quy tắc phản hồi:** Chỉ cần ít nhất **1 trong 2 kênh** thành công → trả `200 OK` cho khách hàng (tránh khách tưởng lỗi rồi bấm gửi lại nhiều lần) và ghi structured JSON log chi tiết kênh lỗi vào Cloudflare Workers Logs/Traces để admin kiểm tra. Nếu cả 2 kênh cùng lỗi → trả `502` kèm nút chuyển nhanh sang **Chat Zalo trực tiếp** để không mất khách.

### 7.3 CTA Zalo 1-Click theo ngữ cảnh
Trên Header, nút nổi góc phải, từng Card Mẫu trong `/kho-mau` và từng trang `/dich-vu/[slug]`, luôn có nút **Tư Vấn Zalo Ngay** mở link `https://zalo.me/<SĐT>` (hoặc copy sẵn mẫu câu hỏi theo tên mẫu/dịch vụ để khách nhắn ngay).

### 7.4 Sơ đồ tuần tự xử lý Lead

```mermaid
sequenceDiagram
    actor User as Khách hàng
    participant UI as Form Tư Vấn (Client)
    participant API as /api/leads (CF Worker)
    participant CF as Cloudflare Turnstile Verify
    participant TG as Telegram Bot API
    participant GS as Google Sheets Webhook

    User->>UI: Nhập thông tin + Hoàn tất Turnstile + Gửi
    UI->>API: POST /api/leads (JSON + turnstileToken)
    API->>API: Validate Zod + Kiểm tra Honeypot
    API->>CF: POST siteverify (Secret Key + Token)
    alt Token không hợp lệ
        CF-->>API: success: false
        API-->>UI: 400 Bad Request (Vui lòng xác thực lại)
    else Token hợp lệ
        CF-->>API: success: true
        par Gửi song song
            API->>TG: POST sendMessage (Tin nhắn Lead mới)
            API->>GS: POST Apps Script Webhook + Secret
        end
        alt Ít nhất 1 kênh thành công
            API-->>UI: 200 OK (Đã nhận yêu cầu, liên hệ trong 15 phút)
        else Cả 2 kênh đều lỗi
            API-->>UI: 502 Error + Gợi ý mở Zalo trực tiếp
        end
    end
```

---

## 8. Bảng Thay Thế Plugin WordPress & Tiêu Chuẩn SEO / GEO

### 8.1 Đối chiếu thay thế các plugin WordPress cũ
Từ danh sách plugin phát hiện trong `hiyustudio/wp-content/plugins` và `thecomstudio` ở tài liệu cũ:

| Plugin WordPress cũ | Giải pháp thay thế trong kiến trúc Next.js mới | Lợi ích |
|---|---|---|
| **Yoast SEO** (`wordpress-seo`) | Next.js **Metadata API** (`generateMetadata`) + JSON-LD Helper + `/sitemap.xml` + `/robots.txt` + `/llms.txt` + phân tích từ khóa/độ dài meta ngay trong Keystatic fields | Không tốn phí bản quyền, kiểm soát 100% thẻ HTML đầu ra |
| **LiteSpeed Cache** (`litespeed-cache`) | Static Site Generation (SSG) + Cloudflare Edge CDN + tối ưu ảnh WebP/AVIF | Không cần cấu hình cache phức tạp, tránh lỗi cache trang admin |
| **WPForms Lite** (`wpforms-lite`) | React Hook/Form + Zod + `/api/leads` → Bot Telegram + Google Sheets | Đẹp đồng bộ Luxury Light, không chèn CSS/JS thừa |
| **Akismet** (`akismet`) | **Cloudflare Turnstile** + Honeypot + Rate Limit | Chống spam miễn phí, bảo mật dữ liệu tốt hơn |
| **Google Site Kit / Insert Headers & Footers** | Tích hợp trực tiếp Google Analytics 4 / GTM (chỉ load khi có `NEXT_PUBLIC_GA_ID` cấu hình) | Không làm nặng main thread |
| **Classic Editor / Astra Sites / Blocksy** | Bộ **Component Luxury Light** may đo bằng Tailwind CSS + Keystatic MDX Editor | Sạch sẽ, không rác shortcode hay inline CSS |

### 8.2 Tiêu chuẩn SEO On-Page & GEO (Generative Engine Optimization)
- **Thẻ Metadata chuẩn:** Mọi trang công khai đều có `title`, `description`, `alternates.canonical`, `openGraph`, `twitter` card riêng biệt.
- **Dữ liệu có cấu trúc (JSON-LD):**
  - Toàn site: `Organization` / `ProfessionalService` (Hiyu Studio).
  - `/dich-vu/[slug]`: `Service` + `BreadcrumbList`.
  - `/tin-tuc/[slug]`: `Article` + `BreadcrumbList`.
  - `/faq`: `FAQPage`.
- **Tối ưu AI Search (`/llms.txt`):** Kế thừa và nâng cấp từ [llms.txt](file:///c:/websitehiyustudio/hiyustudio/llms.txt) cũ — tự động tổng hợp từ dữ liệu đã build để liệt kê tóm tắt Hiyu Studio, 7 nhóm dịch vụ, các bài viết chuyên sâu và link sitemap cho các LLM đọc chính xác.
- **Social Sharing & OpenGraph:** Gắn thanh **Chia sẻ nhanh (Facebook, Zalo, Copy Link)** trên `/tin-tuc/[slug]` và `/kho-mau`, hỗ trợ cấu hình ảnh `ogImage` riêng cho từng bài viết/dịch vụ trong Keystatic.
- **Quản lý Redirects 301:** Đọc bảng ánh xạ từ `content/settings/redirects.json` để xử lý chuyển hướng `301` tại `next.config.ts` / middleware, bảo toàn SEO nếu đổi đường dẫn hoặc ánh xạ URL cũ từ WordPress.
- **Trải nghiệm đọc Blog (kế thừa từ `walkthrough.md` & `implementation_plan.md`):**
  - **Mục lục tự động (TOC):** Tự động sinh từ thẻ `<h2>` và `<h3>` khi bài viết có `≥ 2` tiêu đề; đánh số phân cấp (`1.`, `1.1`, `1.2`...); nút **Ẩn / Hiện** mượt mà; cuộn mượt `scroll-mt-28` để không bị Sticky Header che khuất.
  - **Bài viết liên quan:** Tự động lấy **3 bài viết** cùng chuyên mục (bù bằng bài mới nhất nếu chuyên mục chưa đủ 3 bài), loại trừ bài hiện tại.

---

## 9. Kiến Trúc Kỹ Thuật, Cấu Trúc Thư Mục & Biến Môi Trường

### 9.1 Stack công nghệ & Quy ước triển khai Cloudflare
- **Framework:** Next.js (App Router, React 19 / TypeScript strict).
- **Styling:** Tailwind CSS v4 (hoặc v3 ổn định theo template `vinext`) với bộ Design Tokens **Luxury Light** (nền trắng ngà/kem tinh tế, chữ charcoal độ tương phản cao chuẩn WCAG AA, điểm nhấn vàng đồng/hổ phách hoặc xanh ngọc trầm sang trọng, bo góc và đổ bóng tinh gọn).
- **CMS:** `@keystatic/core` + `@keystatic/next`.
- **Runtime & Adapter Cloudflare:**
  - Ưu tiên **`vinext`** (theo hướng dẫn chính thức `cloudflare/skills/nextjs-on-cloudflare`) chạy trên `workerd`.
  - **Fail-Fast Spike bắt buộc ở Phase 1:** Kiểm thử `@keystatic/next` API routes và OAuth callback trên `vinext` (`wrangler dev`). Nếu phát hiện bất tương thích của `vinext` với Keystatic handler mà không xử lý gọn được trong Phase 1, chuyển sang `@opennextjs/cloudflare` ngay tại Phase 1 để đảm bảo tiến độ toàn dự án.
- **Cấu hình `wrangler.jsonc` chuẩn (theo `cloudflare/rules/workers.md`):**
  - `compatibility_date`: `"2026-12-07"`
  - `compatibility_flags`: `["nodejs_compat"]`
  - `observability`: `{ "enabled": true, "traces": { "enabled": true } }` (structured JSON logging cho `/api/leads` và `/api/keystatic`).
  - Chạy `npx wrangler types` mỗi khi thêm/sửa bindings.
- **Quy ước ngôn ngữ (kế thừa quy tắc dự án):**
  - Giao diện người dùng, tài liệu `.md` (`PRD.md`, `plan.md`, `todo.md`): **Tiếng Việt**.
  - Tên file, biến, hàm, type, component và comment trong code: **Tiếng Anh**.

### 9.2 Cấu trúc thư mục dự án đề xuất (`c:\websitehiyustudio\hiyu_studio\`)

```text
hiyu_studio/
├── content/                      # Kho dữ liệu không CSDL (Keystatic quản lý)
│   ├── settings/
│   │   ├── site.json             # Cấu hình thương hiệu, Zalo, Telegram, brochureUrl, SEO mặc định
│   │   └── redirects.json        # Bảng chuyển hướng 301 SEO
│   ├── services/                 # 7 nhóm dịch vụ cốt lõi (.json / .mdx)
│   ├── templates/                # 24+ mẫu website & sản phẩm demo
│   ├── testimonials/             # Phản hồi & đánh giá khách hàng
│   ├── categories/               # Danh mục blog
│   ├── posts/                    # Bài viết chuyên sâu (.mdx)
│   └── pages/                    # Giới thiệu, FAQ, Chính sách bảo mật, Quy định thanh toán
├── docs/
│   └── PRD.md                    # Tài liệu này
├── tasks/
│   ├── plan.md                   # Kế hoạch kiến trúc & phân phase
│   └── todo.md                   # Checklist task chi tiết
├── public/
│   └── images/                   # Ảnh mẫu web, dịch vụ, bài viết (chuẩn WebP)
├── scripts/
│   └── build-content.mjs         # Prebuild compiler: validate Zod + sinh src/generated/content.ts
├── src/
│   ├── app/
│   │   ├── (site)/               # Layout công khai (Header, Footer, Sticky Zalo)
│   │   │   ├── page.tsx          # /
│   │   │   ├── gioi-thieu/       # /gioi-thieu
│   │   │   ├── dich-vu/          # /dich-vu & /dich-vu/[slug]
│   │   │   ├── kho-mau/          # /kho-mau
│   │   │   ├── tin-tuc/          # /tin-tuc & /tin-tuc/[slug]
│   │   │   ├── faq/              # /faq
│   │   │   ├── lien-he/          # /lien-he
│   │   │   ├── chinh-sach-bao-mat/
│   │   │   └── quy-dinh-thanh-toan-ban-giao/
│   │   ├── not-found.tsx         # Trang lỗi 404 tùy chỉnh
│   │   ├── admin/page.tsx        # Redirect -> /keystatic
│   │   ├── keystatic/            # Trang quản trị Keystatic UI
│   │   ├── api/
│   │   │   ├── keystatic/[...params]/route.ts
│   │   │   └── leads/route.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── llms.txt/route.ts
│   ├── components/               # UI components (Luxury Light, TOC, Filter, LeadForm)
│   ├── generated/                # Đầu ra của build-content.mjs (gitignored hoặc committed)
│   └── lib/                      # Content reader, SEO/JSON-LD helpers, Lead clients, Turnstile
├── keystatic.config.ts           # Định nghĩa schema CMS & chế độ local/github
├── wrangler.jsonc                # Cấu hình Cloudflare Workers
├── .env.example                  # Mẫu biến môi trường (không chứa secret thật)
└── package.json
```

### 9.3 Danh sách Biến Môi Trường (`.env.example` & Cloudflare Secrets)

| Tên biến | Loại | Phạm vi | Mô tả |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public | Client & Server | URL chính thức của website (vd: `https://hiyustudio.com`) |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_OWNER` | Public | Client & Server | Chủ repo GitHub: `minhhuyzzz` |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO` | Public | Client & Server | Tên repo GitHub: `hiyu_studio` |
| `KEYSTATIC_GITHUB_CLIENT_ID` | Secret | Server (Worker) | Client ID của GitHub App dùng cho Keystatic |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | Secret | Server (Worker) | Client Secret của GitHub App |
| `KEYSTATIC_SECRET` | Secret | Server (Worker) | Chuỗi ngẫu nhiên ≥ 32 ký tự để ký cookie phiên `/keystatic` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public | Client | Site Key widget Cloudflare Turnstile |
| `TURNSTILE_SECRET_KEY` | Secret | Server (Worker) | Secret Key xác thực token Turnstile phía server |
| `TELEGRAM_BOT_TOKEN` | Secret | Server (Worker) | Token Bot Telegram nhận thông báo lead |
| `TELEGRAM_CHAT_ID` | Secret | Server (Worker) | Chat ID / Group ID nhận thông báo lead |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Secret | Server (Worker) | URL Google Apps Script Web App ghi lead |
| `GOOGLE_SHEETS_WEBHOOK_SECRET` | Secret | Server (Worker) | Mã bí mật xác thực request từ Worker tới Apps Script |
| `NEXT_PUBLIC_GA_ID` | Public (Tùy chọn) | Client | Mã đo lường Google Analytics 4 (nếu sử dụng) |

---

## 10. Phạm Vi Ngoài Mục Tiêu (Non-Goals), Rủi Ro & Lộ Trình Giai Đoạn 2

### 10.1 Ngoài mục tiêu (Non-Goals) cho bản MVP
- Không xây dựng hệ thống đăng nhập khách hàng, giỏ hàng thanh toán trực tuyến qua cổng ngân hàng/VNPay hay quản lý đơn hàng phức tạp (khách chốt qua Form Tư vấn & Zalo 1-Click).
- Không xây dựng hệ thống phân quyền đa người dùng (RBAC) hoặc Thư viện Media tập trung dạng database vì hệ thống chỉ có 1 quản trị viên duy nhất (Single-Admin).
- Không triển khai đa ngôn ngữ (chỉ Tiếng Việt trong MVP).
- Không kết nối CSDL ngoài (Supabase, MySQL, D1) cho nội dung CMS.
- Không tự động xóa thư mục `c:\websitehiyustudio\hiyustudio\` khi chưa hoàn tất đối chiếu nội dung và chưa có xác nhận của chủ dự án.

### 10.2 Rủi ro kỹ thuật & Phương án giảm thiểu

| Rủi ro | Mức độ | Biện pháp giảm thiểu |
|---|---|---|
| `@keystatic/next` gặp lỗi route/cookie trên `vinext` | **Cao** | Thực hiện **Fail-Fast Spike ngay ở Task 2 (Phase 1)** để test thực tế trên `wrangler dev`. Nếu vướng bất tương thích, chuyển ngay sang `@opennextjs/cloudflare` trước khi viết các trang nội dung. |
| Runtime `workerd` không hỗ trợ `fs` đọc thư mục `content/` | **Cao** | Dùng bước `prebuild` (`scripts/build-content.mjs`) biên dịch toàn bộ `content/` thành file TS/JSON tĩnh import thẳng vào bundle. |
| Upload quá nhiều ảnh lớn làm nặng Git repo | **Trung bình** | Quy chuẩn nén ảnh WebP (`< 200KB`/ảnh mẫu) trước khi commit; nếu về sau vượt quá vài trăm ảnh sẽ mở rộng lưu ảnh trên Cloudflare R2 (Phase 2). |
| Độ trễ rebuild 30–90 giây sau khi bấm Save trên `/admin` | **Trung bình** | Hiển thị hướng dẫn rõ quy trình cho admin (chỉ cần chỉnh sửa gom trong 1 lần save); cấu hình GitHub Webhook + Cloudflare Workers Builds tự động hoàn toàn. |
| Lộ URL Apps Script dẫn tới spam vào Google Sheet | **Trung bình** | Giữ `GOOGLE_SHEETS_WEBHOOK_URL` ở server Worker (không lộ ra client) và bắt buộc đối chiếu `GOOGLE_SHEETS_WEBHOOK_SECRET` trong mã Apps Script trước khi `appendRow`. |

### 10.3 Lộ trình Giai đoạn 2 (Mở rộng sau MVP)
1. **Bảng tính báo giá tương tác:** Khách tick chọn các module (Web + Mini App + Bot Telegram + Dashboard) để ước lượng chi phí & thời gian triển khai rồi đẩy thẳng báo giá về Telegram/Zalo.
2. **Song ngữ Việt / Anh (i18n):** Thêm bản tiếng Anh cho các dịch vụ phục vụ khách hàng quốc tế.
3. **Cloudflare R2 Media Storage:** Lưu trữ thư viện ảnh dung lượng lớn tách khỏi Git repository.
4. **Live Demo Sandbox:** Nhúng bản xem thử tương tác trực tiếp (interactive preview) cho các mẫu Dashboard Google Sheets & Mini App đặt lịch ngay trong `/kho-mau`.
