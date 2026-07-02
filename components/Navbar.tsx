"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";

const NAV_HEIGHT = 88;
const LOGO_HEIGHT = 76;

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const otherLocale = locale === "en" ? "es" : "en";
  const otherLocalePath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  const links = [
    { href: `/${locale}`,          label: t("home") },
    { href: `/${locale}#services`, label: t("services") },
    { href: `/${locale}#areas`,    label: t("serviceAreas") },
    { href: `/${locale}#about`,    label: t("about") },
    { href: `/${locale}#contact`,  label: t("contact") },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{ background: "#0D0D0D", height: `${NAV_HEIGHT}px` }}
      >
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}
        >
          {/* ── LOGO ── */}
          <Link
            href={`/${locale}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              height: `${NAV_HEIGHT}px`,
              lineHeight: 0,
            }}
          >
            <Image
              src="/logo-qkl-cropped.png"
              alt="QKL Transport LLC"
              width={626}
              height={326}
              style={{
                height: "64px",
                width: "auto",
                objectFit: "contain",
                objectPosition: "center center",
                display: "block",
              }}
              priority
            />
          </Link>

          {/* ── DESKTOP LINKS ── */}
          <div
            className="hidden md:flex"
            style={{ alignItems: "center", gap: "28px" }}
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: "rgba(255,255,255,0.75)",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.03em",
                  lineHeight: 1,
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A227")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.75)")}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* ── DESKTOP RIGHT ── */}
          <div className="hidden md:flex" style={{ alignItems: "center", gap: "10px" }}>
            <a
              href={otherLocalePath}
              style={{
                color: "#C9A227",
                border: "1px solid rgba(201,162,39,0.35)",
                borderRadius: "4px",
                padding: "6px 12px",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                textDecoration: "none",
                lineHeight: 1,
              }}
            >
              {otherLocale.toUpperCase()}
            </a>
            <a
              href="tel:3526771491"
              style={{
                background: "#6B1530",
                color: "white",
                borderRadius: "5px",
                padding: "8px 16px",
                fontSize: "11px",
                fontWeight: 900,
                letterSpacing: "0.05em",
                textDecoration: "none",
                lineHeight: 1,
              }}
            >
              📞 352-677-1491
            </a>
          </div>

          {/* ── MOBILE: CALL + HAMBURGER ── */}
          <div className="flex md:hidden" style={{ alignItems: "center", gap: "8px" }}>
            <a
              href="tel:3526771491"
              style={{
                background: "#6B1530",
                color: "white",
                borderRadius: "4px",
                padding: "7px 12px",
                fontSize: "11px",
                fontWeight: 900,
                textDecoration: "none",
                lineHeight: 1,
              }}
            >
              📞 Call
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{ color: "white", background: "none", border: "none", cursor: "pointer", padding: "6px" }}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* ── MOBILE MENU ── */}
        {isOpen && (
          <div style={{ background: "#111", borderTop: "1px solid #222" }}>
            <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: "4px" }}>
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    fontSize: "14px",
                    fontWeight: 500,
                    padding: "12px 8px",
                    borderBottom: "1px solid #222",
                    textDecoration: "none",
                    display: "block",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <div style={{ paddingTop: "12px", display: "flex", gap: "8px" }}>
                <a
                  href={otherLocalePath}
                  style={{
                    flex: 1, textAlign: "center", padding: "10px",
                    fontSize: "11px", fontWeight: 700, borderRadius: "4px",
                    border: "1px solid #C9A227", color: "#C9A227", textDecoration: "none",
                  }}
                >
                  {otherLocale === "es" ? "Español" : "English"}
                </a>
                <a
                  href={`/${locale}#contact`}
                  onClick={() => setIsOpen(false)}
                  style={{
                    flex: 1, textAlign: "center", padding: "10px",
                    fontSize: "11px", fontWeight: 900, borderRadius: "4px",
                    background: "#C9A227", color: "#0D0D0D", textDecoration: "none",
                  }}
                >
                  {t("getQuote")}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* ── STICKY MOBILE BOTTOM BAR ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
        style={{ display: "flex", borderTop: "1px solid #222", background: "#0D0D0D" }}
      >
        <a
          href="tel:3526771491"
          style={{
            flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
            padding: "14px", background: "#6B1530", color: "white",
            fontSize: "13px", fontWeight: 900, letterSpacing: "0.05em", textDecoration: "none",
          }}
        >
          📞 352-677-1491
        </a>
        <a
          href={`/${locale}#contact`}
          style={{
            flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
            padding: "14px", background: "#C9A227", color: "#0D0D0D",
            fontSize: "13px", fontWeight: 900, letterSpacing: "0.05em", textDecoration: "none",
          }}
        >
          {t("getQuote")}
        </a>
      </div>
    </>
  );
}
