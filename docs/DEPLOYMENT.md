# Hướng Dẫn Triển Khai Production — Hiyu Studio (Cloudflare Workers + Keystatic)

Tài liệu này hướng dẫn từng bước để đưa website **Hiyu Studio** (`c:\websitehiyustudio\hiyu_studio\`) lên tên miền chính thức trên **Cloudflare Workers**, kích hoạt quản trị `/admin` bảo mật qua **GitHub OAuth 2FA (Single-Admin)** và hoàn tất luồng tiếp nhận khách hàng **Turnstile → Bot Telegram + Google Sheets**.

---

## 1. Đẩy Mã Nguồn Lên GitHub (`minhhuyzzz/hiyu_studio`)

Tại thư mục `c:\websitehiyustudio\hiyu_studio\`:

```powershell
git status
git push -u origin main
```

> [!NOTE] Nếu repository trên GitHub trước đó đã có sẵn file `README.md`, hãy chạy `git pull --rebase origin main` trước khi push.

---

## 2. Tạo GitHub App Cho Trang Quản Trị `/admin` (Single-Admin + 2FA)

1. Bật **Xác thực 2 bước (2FA)** trên tài khoản GitHub chủ sở hữu `minhhuyzzz`.
2. Vào **GitHub → Settings → Developer settings → GitHub Apps → New GitHub App**:
   - **GitHub App name:** `Hiyu Studio CMS` (hoặc tên duy nhất tùy chọn).
   - **Homepage URL:** `https://<TEN_MIEN_CUA_BAN>` (ví dụ `https://hiyustudio.com`).
   - **Callback URL:** `https://<TEN_MIEN_CUA_BAN>/api/keystatic/github/oauth/callback`
   - **Request user authorization (OAuth) during installation:** Bật (`Checked`).
   - **Expire user authorization tokens:** Bật (`Checked`).
   - **Webhook:** Tắt (`Unchecked`).
   - **Repository permissions:**
     - `Contents`: **Read & Write**
     - `Metadata`: **Read-only**
     - (Không cấp thêm bất kỳ quyền nào khác — nguyên tắc Least Privilege).
   - **Where can this GitHub App be installed?:** `Only on this account`.
3. Sau khi tạo xong:
   - Lưu lại **Client ID** (`KEYSTATIC_GITHUB_CLIENT_ID`).
   - Bấm **Generate a new client secret** và lưu lại (`KEYSTATIC_GITHUB_CLIENT_SECRET`).
   - Vào tab **Install App** → cài đặt App này vào **duy nhất 1 repository**: `minhhuyzzz/hiyu_studio`.
4. Tạo chuỗi `KEYSTATIC_SECRET` ngẫu nhiên ≥ 32 ký tự:
   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

---

## 3. Cài Đặt Google Sheets CRM Webhook

1. Tạo một bảng tính **Google Sheet** mới (đặt tên tab đầu tiên là `Leads`).
2. Vào **Tiện ích mở rộng (Extensions) → Apps Script**, dán toàn bộ mã nguồn từ file [google-apps-script-webhook.gs](file:///c:/websitehiyustudio/hiyu_studio/docs/google-apps-script-webhook.gs).
3. Vào **Cài đặt dự án (Project Settings) → Thuộc tính tập lệnh (Script Properties)** → Thêm:
   - Property: `WEBHOOK_SECRET`
   - Value: Một chuỗi bí mật ngẫu nhiên (dùng giống hệt với `GOOGLE_SHEETS_WEBHOOK_SECRET`).
4. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**:
   - Loại: **Ứng dụng web (Web app)**
   - Thực thi dưới dạng: **Tôi (Me)**
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**
5. Sao chép **Web app URL** (`https://script.google.com/macros/s/.../exec`) làm `GOOGLE_SHEETS_WEBHOOK_URL`.

---

## 4. Tạo Bot Telegram Nhận Lead Tức Thì

1. Nhắn cho `@BotFather` trên Telegram lệnh `/newbot`, đặt tên bot và lưu lại **Bot Token** (`TELEGRAM_BOT_TOKEN`).
2. Tạo nhóm Telegram nhận thông báo khách hàng (hoặc chat trực tiếp với bot), thêm bot vào nhóm và gửi 1 tin nhắn bất kỳ.
3. Lấy `TELEGRAM_CHAT_ID` bằng cách truy cập:
   `https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/getUpdates` (lấy giá trị `chat.id`, nhóm thường bắt đầu bằng `-100...`).

---

## 5. Tạo Cloudflare Turnstile (Chống Spam Form)

1. Vào **Cloudflare Dashboard → Turnstile → Add widget**.
2. Nhập tên miền website của bạn (ví dụ `hiyustudio.com`, và có thể thêm `localhost` khi test).
3. Chọn chế độ **Managed**.
4. Lưu lại:
   - **Site Key** → `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
   - **Secret Key** → `TURNSTILE_SECRET_KEY`

---

## 6. Triển Khai Lên Cloudflare Workers & Nạp Secrets

### 6.1 Kết nối Cloudflare Workers Git Builds (Khuyên dùng)
1. Vào **Cloudflare Dashboard → Workers & Pages → Create → Import a repository**.
2. Chọn `minhhuyzzz/hiyu_studio`, nhánh `main`.
3. Lệnh build: `npm run build` (tự động chạy `prebuild` biên dịch `content/` trước khi chạy `vite build`).
4. Vào **Worker → Settings → Variables and Secrets**, thêm đủ:
   - **Biến Plaintext / Build:**
     - `NEXT_PUBLIC_SITE_URL` = `https://<TEN_MIEN_CUA_BAN>`
     - `NEXT_PUBLIC_KEYSTATIC_GITHUB_OWNER` = `minhhuyzzz`
     - `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO` = `hiyu_studio`
     - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` = `<Turnstile Site Key>`
     - `NEXT_PUBLIC_GA_ID` = `<Mã G-... nếu dùng Google Analytics>`
   - **Secrets (mã hóa):**
     - `KEYSTATIC_GITHUB_CLIENT_ID`
     - `KEYSTATIC_GITHUB_CLIENT_SECRET`
     - `KEYSTATIC_SECRET`
     - `TURNSTILE_SECRET_KEY`
     - `TELEGRAM_BOT_TOKEN`
     - `TELEGRAM_CHAT_ID`
     - `GOOGLE_SHEETS_WEBHOOK_URL`
     - `GOOGLE_SHEETS_WEBHOOK_SECRET`

> [!TIP] Nếu bạn thay đổi bindings trong `cloudflare.config.ts`, luôn chạy lại `npm run types` (`cf workers types`) để cập nhật kiểu TypeScript.

### 6.2 Bật Cloudflare WAF Rate Limiting Rule (Chống Spam Tầng Biên)
1. Trong **Cloudflare Dashboard** của tên miền → **Security → WAF → Rate limiting rules → Create rule**.
2. Điều kiện khớp:
   - `URI Path` equals `/api/leads` **AND** `Request Method` equals `POST`
3. Ngưỡng khuyến nghị: tối đa **5 requests / 60 giây** theo **IP**, hành động: **Block** (hoặc **Managed Challenge**) trong 10 phút.

---

## 7. Quy Trình Soạn Bài & Xem Trước Bản Nháp (Draft Preview)

- **Chỉnh sửa trực tiếp:** Truy cập `https://<TEN_MIEN_CUA_BAN>/admin` → đăng nhập GitHub (2FA) → sửa bài viết, dịch vụ, mẫu hoặc số Zalo → bấm **Save** → Cloudflare tự build bản mới trong `< 90 giây`.
- **Xem trước bài nháp (Draft Preview):** Trong giao diện `/keystatic`, bấm chọn menu nhánh (`main`) ở góc trái trên → tạo nhánh mới (ví dụ `draft/bai-viet-moi`) → lưu bài viết. Cloudflare Workers Builds sẽ sinh một **Preview URL** riêng để kiểm tra giao diện hoàn chỉnh trước khi gộp (Merge Pull Request) vào `main`.
