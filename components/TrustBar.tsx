import { useTranslations } from "next-intl";

export default function TrustBar() {
  const t = useTranslations("trustBar");

  const items = [
    { label: t("usdot"), value: "4231324" },
    { label: t("capacity"), value: t("capacityVal") },
    { label: t("axles"), value: t("axlesVal") },
    { label: t("phone"), value: t("phoneVal") },
    { label: t("location"), value: t("locationVal") },
  ];

  return (
    <div style={{ background: "#6B1530" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 divide-x divide-white/10">
          {items.map((item, i) => (
            <div key={i} className="py-4 px-4 text-center">
              <div
                className="text-xs uppercase tracking-widest"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                {item.label}
              </div>
              <div
                className="font-bold text-sm mt-1"
                style={{ color: "#C9A227" }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
