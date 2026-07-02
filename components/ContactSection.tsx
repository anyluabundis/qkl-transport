"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";

export default function ContactSection() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const services = t.raw("form.services") as string[];

  const [form, setForm] = useState({ name: "", phone: "", service: "", city: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", service: "", city: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — info */}
          <div>
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-3 px-4 py-1.5 rounded-full"
              style={{ background: "rgba(107,21,48,0.08)", color: "#6B1530" }}
            >
              {t("badge")}
            </span>
            <h2
              className="font-black tracking-tight leading-tight mb-4"
              style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "#0D0D0D" }}
            >
              {t("title")}
            </h2>
            <p className="text-base mb-10" style={{ color: "#555" }}>
              {t("subtitle")}
            </p>

            <div className="flex flex-col gap-5">
              {[
                { icon: "📞", label: t("info.phone"), href: "tel:3526771491" },
                { icon: "✉️", label: t("info.email"), href: "mailto:qkltransportllc@gmail.com" },
                { icon: "📍", label: t("info.location"), href: null },
                { icon: "🕐", label: t("info.hours"), href: null },
                { icon: "🔢", label: t("info.usdot"), href: "https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=4231324" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: "#F5F5F5" }}
                  >
                    {item.icon}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-semibold text-sm min-h-0"
                      style={{ color: "#6B1530" }}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="font-semibold text-sm" style={{ color: "#333" }}>
                      {item.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div
            className="rounded-2xl p-6 md:p-8"
            style={{ background: "#F8F7F5", border: "1px solid #eee" }}
          >
            {status === "success" ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <p className="font-bold text-lg" style={{ color: "#6B1530" }}>
                  {t("form.success")}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "#555" }}>
                    {t("form.name")} *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg text-sm border bg-white outline-none focus:ring-2"
                    style={{ borderColor: "#ddd", minHeight: "auto" }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "#555" }}>
                    {t("form.phone")} *
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg text-sm border bg-white outline-none"
                    style={{ borderColor: "#ddd", minHeight: "auto" }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "#555" }}>
                    {t("form.service")} *
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg text-sm border bg-white outline-none"
                    style={{ borderColor: "#ddd", minHeight: "auto" }}
                  >
                    <option value="">—</option>
                    {services.map((s, i) => (
                      <option key={i} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "#555" }}>
                    {t("form.city")} *
                  </label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg text-sm border bg-white outline-none"
                    style={{ borderColor: "#ddd", minHeight: "auto" }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "#555" }}>
                    {t("form.message")}
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg text-sm border bg-white outline-none resize-none"
                    style={{ borderColor: "#ddd" }}
                  />
                </div>

                {status === "error" && (
                  <p className="text-xs text-red-600 font-medium">{t("form.error")}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-4 rounded-lg font-black text-sm tracking-widest uppercase transition-all justify-center"
                  style={{
                    background: status === "sending" ? "#999" : "#6B1530",
                    color: "white",
                    cursor: status === "sending" ? "not-allowed" : "pointer",
                  }}
                >
                  {status === "sending" ? t("form.sending") : t("form.submit")}
                </button>

                <p className="text-center text-xs" style={{ color: "#aaa" }}>
                  🔒 {locale === "es" ? "Tu información está protegida y nunca se comparte." : "Your information is protected and never shared."}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
