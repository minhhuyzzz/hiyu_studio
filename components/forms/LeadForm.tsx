"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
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

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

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
      className="rounded-3xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="mb-6">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8863B]">
          Phản hồi nhanh trong 15 phút
        </span>
        <h3 className="font-display mt-1.5 text-2xl font-bold text-[var(--ink-primary)]">
          Đặt Lịch Tư Vấn & Nhận Đề Xuất Giải Pháp
        </h3>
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="lead-name"
            className="block text-xs font-semibold text-[var(--ink-primary)]"
          >
            Họ và tên <span className="text-red-600">*</span>
          </label>
          <input
            id="lead-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ví dụ: Nguyễn Minh Huy"
            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lead-phone"
            className="block text-xs font-semibold text-[var(--ink-primary)]"
          >
            Số điện thoại / Zalo <span className="text-red-600">*</span>
          </label>
          <input
            id="lead-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Ví dụ: 0777 868 762"
            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="lead-service"
          className="block text-xs font-semibold text-[var(--ink-primary)]"
        >
          Nhóm dịch vụ quan tâm <span className="text-red-600">*</span>
        </label>
        <select
          id="lead-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
        >
          {services.map((item) => (
            <option key={item.slug} value={item.title}>
              {item.title}
            </option>
          ))}
          <option value="Tư vấn giải pháp tổng thể">
            Tư vấn giải pháp tổng thể (Website + Automation)
          </option>
        </select>
      </div>

      {templateName ? (
        <div className="mt-4">
          <label
            htmlFor="lead-template"
            className="block text-xs font-semibold text-[var(--ink-primary)]"
          >
            Mẫu / Demo đang tham khảo
          </label>
          <input
            id="lead-template"
            type="text"
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[#F4F8F6] px-4 py-2 text-sm font-medium text-[#0F4C3A] focus:border-[#0F4C3A] focus:outline-none"
          />
        </div>
      ) : null}

      <div className="mt-4">
        <label
          htmlFor="lead-note"
          className="block text-xs font-semibold text-[var(--ink-primary)]"
        >
          Mô tả ngắn nhu cầu của bạn
        </label>
        <textarea
          id="lead-note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Ví dụ: Mình kinh doanh spa 2 chi nhánh, cần web kèm đặt lịch & nhắc hẹn qua Telegram..."
          className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
        />
      </div>

      {turnstileSiteKey ? (
        <div className="mt-4">
          <div ref={turnstileRef} />
        </div>
      ) : (
        <p className="font-mono-tech mt-3 text-[11px] text-[var(--ink-muted)]">
          Chế độ kiểm thử nội bộ (sẽ kích hoạt Cloudflare Turnstile khi gắn Site Key).
        </p>
      )}

      {status === "success" ? (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <span>{feedback}</span>
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <p>{feedback}</p>
          <a
            href={settings.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F4C3A] underline"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Mở Chat Zalo trực tiếp ({settings.phone})</span>
          </a>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B3A2C] disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Đang gửi...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Gửi Yêu Cầu Tư Vấn</span>
            </>
          )}
        </button>

        <a
          href={settings.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:border-[#0F4C3A]"
        >
          <MessageCircle className="h-4 w-4 text-[#0F4C3A]" />
          <span>Hoặc Nhắn Zalo Ngay</span>
        </a>
      </div>
    </form>
  );
}
