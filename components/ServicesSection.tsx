import { useTranslations, useLocale } from "next-intl";

const SERVICE_ICONS = ["🏗️", "🌍", "🪨", "⛰️", "🛣️", "🏚️", "📦", "🚛"];

export default function ServicesSection() {
  const t = useTranslations("services");
  const locale = useLocale();

  const items = t.raw("items") as { title: string; desc: string }[];

  return (
    <section id="services" className="py-20 md:py-28" style={{ background: "#F5F5F5" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-3 px-4 py-1.5 rounded-full"
            style={{ background: "rgba(107,21,48,0.08)", color: "#6B1530" }}
          >
            {t("badge")}
          </span>
          <h2
            className="font-black tracking-tight leading-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "#0D0D0D" }}
          >
            {t("title")}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg" style={{ color: "#555" }}>
            {t("subtitle")}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 group transition-all hover:-translate-y-1"
              style={{
                borderTop: "3px solid #6B1530",
                boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
              }}
            >
              <div className="text-3xl mb-4">{SERVICE_ICONS[i]}</div>
              <h3 className="font-bold text-base mb-2" style={{ color: "#0D0D0D" }}>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#666" }}>
                {item.desc}
              </p>
              <a
                href={`/${locale}#contact`}
                className="inline-flex items-center gap-1 mt-4 text-xs font-bold tracking-wide uppercase min-h-0"
                style={{ color: "#C9A227" }}
              >
                {t("cta")} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
