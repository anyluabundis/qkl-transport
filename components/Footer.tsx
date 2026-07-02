import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const year = new Date().getFullYear();

  const serviceLinks = [
    "Sand", "Fill Dirt", "Gravel", "Rock & Stone",
    "Asphalt", "Construction Debris", "Aggregates",
  ];

  return (
    <footer style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Image
                src="/logo-qkl-cropped.png"
                alt="QKL Transport LLC"
                width={626}
                height={326}
                style={{ height: "56px", width: "auto", objectFit: "contain" }}
              />
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.45)" }}>
              {t("tagline")}
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="tel:3526771491"
                className="text-sm font-bold min-h-0"
                style={{ color: "#C9A227" }}
              >
                📞 352-677-1491
              </a>
              <a
                href="mailto:qkltransportllc@gmail.com"
                className="text-sm min-h-0"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                ✉️ qkltransportllc@gmail.com
              </a>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                📍 Mascotte, FL
              </span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>
              {t("services")}
            </h4>
            <ul className="flex flex-col gap-2">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href={`/${locale}#services`}
                    className="text-sm min-h-0"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>
              {t("legal")}
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: t("privacy"), href: `/${locale}/privacy-policy` },
                { label: t("terms"), href: `/${locale}/terms` },
                { label: t("accessibility"), href: `/${locale}/accessibility` },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm min-h-0"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-xs text-center sm:text-left" style={{ color: "rgba(255,255,255,0.3)" }}>
            © {year} QKL Transport LLC. {t("rights")}
          </p>
          <p className="text-xs text-center sm:text-right" style={{ color: "rgba(255,255,255,0.25)" }}>
            {t("usdot")}
          </p>
        </div>
      </div>
    </footer>
  );
}
