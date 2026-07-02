import { useTranslations, useLocale } from "next-intl";

export default function CtaSection() {
  const t = useTranslations("cta");
  const locale = useLocale();

  return (
    <section className="py-16 md:py-20" style={{ background: "#6B1530" }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="font-black tracking-tight text-white mb-4"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
        >
          {t("title")}
        </h2>
        <p className="text-base md:text-lg mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>
          {t("subtitle")}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`/${locale}#contact`}
            className="justify-center px-8 py-4 rounded-lg font-black text-sm tracking-widest uppercase"
            style={{ background: "#C9A227", color: "#0D0D0D" }}
          >
            {t("btn1")}
          </a>
          <a
            href="tel:3526771491"
            className="justify-center px-8 py-4 rounded-lg font-black text-sm tracking-widest uppercase border-2"
            style={{ color: "white", borderColor: "rgba(255,255,255,0.5)" }}
          >
            📞 {t("btn2")}
          </a>
        </div>
      </div>
    </section>
  );
}
