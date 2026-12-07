const STEPS = [
  {
    number: "01",
    title: "Tư Vấn Ngắn Gọn 15 Phút",
    description:
      "Lắng nghe mô hình kinh doanh, xác định đúng điểm nghẽn (cần web bán hàng, đặt lịch, đối soát lãi ròng hay tối ưu Google Sheets + Telegram).",
  },
  {
    number: "02",
    title: "Chốt Phạm Vi & Giao Diện Mẫu",
    description:
      "Chọn trực tiếp mẫu từ kho 30+ mẫu demo hoặc phác thảo luồng tự động hóa phù hợp nhất với báo giá minh bạch ngay từ đầu.",
  },
  {
    number: "03",
    title: "Triển Khai & Kiểm Thử Thực Tế",
    description:
      "Lập trình mã nguồn sạch, đo tốc độ dưới 0.8s, test luồng gửi thông báo Telegram/Sheets và kiểm tra hiển thị trên mọi thiết bị.",
  },
  {
    number: "04",
    title: "Bàn Giao 100% & Bảo Hành 12 Tháng",
    description:
      "Chuyển giao toàn bộ mã nguồn GitHub, tài khoản quản trị /admin và hướng dẫn sử dụng chi tiết để bạn hoàn toàn làm chủ hệ thống.",
  },
];

export default function ProcessSection() {
  return (
    <section className="border-t border-[var(--border-subtle)] bg-white py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#B8863B]">
            Quy trình minh bạch
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            4 Bước Bàn Giao Nhanh Gọn Trong 2 – 5 Ngày
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6"
            >
              <span className="font-mono-tech text-2xl font-bold text-[#0F4C3A]">
                {step.number}
              </span>
              <h3 className="font-display mt-4 text-lg font-bold text-[var(--ink-primary)]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
