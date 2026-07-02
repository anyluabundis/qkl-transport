import { useTranslations } from "next-intl";

const WHY_ICONS = ["⏰", "🛡️", "💪", "📍", "📅", "📞"];

export default function WhySection() {
  const t = useTranslations("why");
  const items = t.raw("items") as { title: string; desc: string }[];

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-3 px-4 py-1.5 rounded-full"
            style={{ background: "rgba(201,162,39,0.1)", color: "#A07B1A" }}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex gap-4 p-6 rounded-xl"
              style={{ background: "#F8F7F5" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: "#6B1530" }}
              >
                {WHY_ICONS[i]}
              </div>
              <div>
                <h3 className="font-bold text-sm mb-1" style={{ color: "#0D0D0D" }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#666" }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
