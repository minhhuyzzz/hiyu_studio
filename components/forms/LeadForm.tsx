"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Lock, Loader2, MessageCircle } from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/lib/content-schema";

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export default function LeadForm({
  services,
  settings,
  defaultService = "",
  defaultTemplate = "",
  sourcePage = "/",
}: {
  services: ServiceItem[];
  settings: SiteSettings;
  defaultService?: string;
  defaultTemplate?: string;
  sourcePage?: string;
}) {
  const searchParams = useSearchParams();
  const paramService = searchParams.get("service") || "";
  const paramTemplate = searchParams.get("template") || "";

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(
    defaultService || paramService || services[0]?.title || "Tư vấn tổng thể"
  );
  const [templateName, setTemplateName] = useState(
    defaultTemplate || paramTemplate
  );
  const [note, setNote] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState(
    turnstileSiteKey ? "" : "dev-bypass"
  );

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (paramService) setService(paramService);
    if (paramTemplate) setTemplateName(paramTemplate);
  }, [paramService, paramTemplate]);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current || widgetIdRef.current) {
        return;
      }
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        theme: "light",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const existingScript = document.querySelector(
      'script[src*="challenges.cloudflare.com/turnstile"]'
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = renderWidget;
      document.head.appendChild(script);
    } else {
      existingScript.addEventListener("load", renderWidget);
      return () => existingScript.removeEventListener("load", renderWidget);
    }
  }, [turnstileSiteKey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");

    if (name.trim().length < 2) {
      setStatus("error");
      setFeedback("Vui lòng nhập họ tên tối thiểu 2 ký tự.");
      return;
    }

    if (phone.trim().length < 9) {
      setStatus("error");
      setFeedback("Vui lòng nhập đúng số điện thoại hoặc số Zalo của bạn.");
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      setStatus("error");
      setFeedback("Vui lòng hoàn tất bước xác thực bảo mật phía dưới.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          service,
          note,
          sourcePage,
          templateName,
          website: honeypot,
          turnstileToken,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Không thể gửi thông tin lúc này. Bạn có thể bấm Chat Zalo để được hỗ trợ ngay."
        );
        if (turnstileSiteKey && window.turnstile && widgetIdRef.current) {
          window.turnstile.reset(widgetIdRef.current);
          setTurnstileToken("");
        }
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Đã gửi thông tin thành công! Hiyu Studio sẽ liên hệ bạn trong ít phút."
      );
      setName("");
      setPhone("");
      setNote("");
      if (turnstileSiteKey && window.turnstile && widgetIdRef.current) {
        window.turnstile.reset(widgetIdRef.current);
        setTurnstileToken("");
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Kết nối mạng bị gián đoạn. Vui lòng thử lại hoặc nhắn trực tiếp qua Zalo."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200/90 rounded-2xl p-7 sm:p-9 shadow-lg"
      noValidate
    >
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight mb-1">
          Đăng Ký Nhận Đề Xuất &amp; Demo Miễn Phí
        </h3>
        <p className="text-xs text-slate-500 m-0">
          Điền thông tin ngắn gọn, kỹ sư sẽ liên hệ gửi bản demo phù hợp với mô hình kinh doanh của bạn.
        </p>
      </div>

      {/* Honeypot field hidden from human users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="lead-name"
              className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2"
            >
              Họ và Tên của bạn *
            </label>
            <input
              id="lead-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Anh Hoàng Tuấn..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:border-emerald-500 focus:outline-none transition"
            />
          </div>

          <div>
            <label
              htmlFor="lead-phone"
              className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2"
            >
              Số điện thoại / Zalo *
            </label>
            <input
              id="lead-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0777 868 762..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:border-emerald-500 focus:outline-none transition"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="lead-service"
            className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2"
          >
            Dịch vụ bạn đang quan tâm *
          </label>
          <select
            id="lead-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:border-emerald-500 focus:outline-none transition"
          >
            {services.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="Tư vấn giải pháp tổng thể">
              Tư vấn giải pháp tổng thể (Website + Tự động hóa)
            </option>
          </select>
        </div>

        {templateName ? (
          <div>
            <label
              htmlFor="lead-template"
              className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2"
            >
              Mẫu / Demo đang tham khảo
            </label>
            <input
              id="lead-template"
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              className="w-full bg-emerald-50/70 border border-emerald-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 focus:border-emerald-500 focus:outline-none"
            />
          </div>
        ) : null}

        <div>
          <label
            htmlFor="lead-note"
            className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2"
          >
            Mô hình / Ngành nghề bạn đang kinh doanh
          </label>
          <input
            id="lead-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ví dụ: Spa thẩm mỹ, Shop thời trang, Nha khoa, Đào tạo, BĐS, Cafe..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:border-emerald-500 focus:outline-none transition"
          />
        </div>

        {turnstileSiteKey ? (
          <div>
            <div ref={turnstileRef} />
          </div>
        ) : null}

        {status === "success" ? (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-xs sm:text-sm font-semibold text-emerald-900"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>{feedback}</span>
          </div>
        ) : null}

        {status === "error" ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-4 text-xs sm:text-sm font-medium text-red-800"
          >
            <p className="m-0">{feedback}</p>
            <a
              href={settings.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 underline"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Mở Chat Zalo trực tiếp ({settings.phone})</span>
            </a>
          </div>
        ) : null}

        <div className="pt-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full text-xs sm:text-sm font-black text-white bg-emerald-600 hover:bg-emerald-500 py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-600/30 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 active:scale-[0.99]"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Đang gửi thông tin...</span>
              </>
            ) : (
              <>
                <span>
                  Gửi Yêu Cầu &amp; Nhận Demo ({settings.phone})
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          <span>Bảo mật 100% thông tin</span>
        </span>
        <span>Tư vấn hoàn toàn miễn phí</span>
      </div>
    </form>
  );
}
