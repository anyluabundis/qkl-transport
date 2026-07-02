import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, service, city, message, locale } = body;

    if (!name || !phone || !service || !city) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const subject =
      locale === "es"
        ? `Nueva solicitud de cotización — ${service} en ${city}`
        : `New Quote Request — ${service} in ${city}`;

    const text = `
Name / Nombre: ${name}
Phone / Teléfono: ${phone}
Service / Servicio: ${service}
City / Ciudad: ${city}
Message / Mensaje: ${message || "—"}
Language / Idioma: ${locale === "es" ? "Español" : "English"}
    `.trim();

    const mailtoLink = `mailto:qkltransportllc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

    console.log("Contact form submission:", { name, phone, service, city });

    return NextResponse.json({ ok: true, mailtoLink });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
