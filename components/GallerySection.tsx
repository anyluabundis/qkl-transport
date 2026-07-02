"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";

export default function GallerySection() {
  const locale = useLocale();
  const [videoPlaying, setVideoPlaying] = useState(false);

  return (
    <section className="py-20 md:py-28" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-3 px-4 py-1.5 rounded-full"
            style={{ background: "rgba(201,162,39,0.12)", color: "#C9A227" }}
          >
            {locale === "es" ? "Nuestra Flota" : "Our Fleet"}
          </span>
          <h2
            className="font-black tracking-tight text-white"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
          >
            {locale === "es" ? "Listo Para Tu Próximo Proyecto" : "Ready For Your Next Project"}
          </h2>
          <p className="mt-3 text-sm md:text-base max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.5)" }}>
            {locale === "es"
              ? "Kenworth de 4 ejes con capacidad de 70,000 lbs — listo para tu proyecto."
              : "4-axle Kenworth with 70,000 lbs capacity — ready for your project."}
          </p>
        </div>

        {/* Grid: video left, photo right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Video */}
          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
            {!videoPlaying ? (
              <>
                <Image
                  src="/truck-1.jpg"
                  alt="QKL Transport LLC Dump Truck"
                  fill
                  style={{ objectFit: "cover", objectPosition: "center" }}
                  quality={90}
                />
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ background: "rgba(0,0,0,0.4)" }}
                >
                  <button
                    onClick={() => setVideoPlaying(true)}
                    className="flex items-center justify-center w-20 h-20 rounded-full transition-transform hover:scale-110"
                    style={{ background: "#6B1530", border: "3px solid #C9A227" }}
                    aria-label="Play video"
                  >
                    <svg className="w-8 h-8 ml-1" fill="white" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
                {/* Ver Video badge bottom-right */}
                <div
                  className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide flex items-center gap-2"
                  style={{ background: "rgba(0,0,0,0.7)", color: "#C9A227", border: "1px solid rgba(201,162,39,0.3)" }}
                >
                  <span>▶</span>
                  {locale === "es" ? "Ver Video" : "Watch Video"}
                </div>
              </>
            ) : (
              <video
                className="w-full h-full"
                style={{ objectFit: "cover" }}
                controls
                autoPlay
                playsInline
              >
                <source src="/truck-video.mov" type="video/quicktime" />
                <source src="/truck-video.mov" type="video/mp4" />
              </video>
            )}
          </div>

          {/* Photo */}
          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
            <Image
              src="/truck-2.jpg"
              alt="QKL Transport LLC Fleet"
              fill
              style={{ objectFit: "cover", objectPosition: "center 30%" }}
              quality={90}
            />
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <a
            href={`/${locale}#contact`}
            className="inline-flex justify-center px-8 py-4 rounded-lg font-black text-sm tracking-widest uppercase"
            style={{ background: "#6B1530", color: "white" }}
          >
            {locale === "es" ? "Solicitar Cotización" : "Request a Quote"}
          </a>
        </div>

      </div>
    </section>
  );
}
