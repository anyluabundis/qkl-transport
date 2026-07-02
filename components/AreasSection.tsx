import { useTranslations, useLocale } from "next-intl";

export default function AreasSection() {
  const t = useTranslations("areas");
  const locale = useLocale();
  const cities = t.raw("cities") as string[];

  return (
    <section id="areas" className="py-20 md:py-28" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-3 px-4 py-1.5 rounded-full"
            style={{ background: "rgba(201,162,39,0.12)", color: "#C9A227" }}
          >
            {t("badge")}
          </span>
          <h2
            className="font-black tracking-tight leading-tight text-white"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
          >
            {t("title")}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg" style={{ color: "rgba(255,255,255,0.55)" }}>
            {t("subtitle")}
          </p>
        </div>

        {/* Cities grid */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {cities.map((city, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full text-sm font-medium"
              style={{
                background: city === "Mascotte" ? "#6B1530" : "rgba(255,255,255,0.05)",
                color: city === "Mascotte" ? "#C9A227" : "rgba(255,255,255,0.75)",
                border: city === "Mascotte" ? "1px solid #6B1530" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {city === "Mascotte" ? `📍 ${city}` : city}
            </span>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm mb-8" style={{ color: "rgba(255,255,255,0.4)" }}>
          {t("note")}
        </p>

        {/* CTA */}
        <div className="text-center">
          <a
            href={`/${locale}#contact`}
            className="inline-flex justify-center px-8 py-4 rounded-lg font-black text-sm tracking-widest uppercase"
            style={{ background: "#6B1530", color: "white" }}
          >
            {t("cta")}
          </a>
        </div>
      </div>
    </section>
  );
}
