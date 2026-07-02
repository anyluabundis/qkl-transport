"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";

export default function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pb-24 md:pb-0 overflow-hidden"
      style={{ paddingTop: "88px" }}
    >
      {/* Background truck photo */}
      <div className="absolute inset-0">
        <Image
          src="/truck-hero-v2.jpg"
          alt="QKL Transport LLC Dump Truck"
          fill
          style={{ objectFit: "cover", objectPosition: "50% 20%" }}
          priority
          quality={85}
        />
        {/* Dark overlay for readability */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(105deg, rgba(10,0,5,0.92) 0%, rgba(30,5,15,0.80) 50%, rgba(10,0,5,0.60) 100%)" }}
        />
      </div>

      {/* Gold vertical accent line */}
      <div
        className="absolute top-0 right-0 w-px h-full opacity-20 hidden md:block"
        style={{ background: "linear-gradient(to bottom, transparent, #C9A227, transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-3 mb-8 px-5 py-3 rounded-full" style={{ background: "rgba(201,162,39,0.12)", border: "1px solid rgba(201,162,39,0.3)" }}>
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: "#C9A227" }} />
            <span className="text-sm font-bold tracking-widest uppercase" style={{ color: "#C9A227" }}>
              {t("badge")}
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-black leading-none tracking-tight mb-6"
            style={{ fontSize: "clamp(3rem, 10vw, 6.5rem)", color: "white" }}
          >
            {t("title1")}{" "}
            <span style={{ color: "#C9A227" }}>{t("title2")}</span>
            <br />
            <span className="text-white">{t("title3")}</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-base md:text-xl leading-relaxed mb-8 max-w-xl"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            {t("subtitle")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-12">
            <a
              href={`/${locale}#contact`}
              className="justify-center text-center px-8 py-4 rounded-lg font-black text-sm tracking-widest uppercase transition-all"
              style={{ background: "#6B1530", color: "white" }}
            >
              {t("cta1")}
            </a>
            <a
              href="tel:3526771491"
              className="justify-center text-center px-8 py-4 rounded-lg font-black text-sm tracking-widest uppercase border-2 transition-all"
              style={{ color: "#C9A227", borderColor: "#C9A227", background: "transparent" }}
            >
              📞 {t("cta2")}
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
