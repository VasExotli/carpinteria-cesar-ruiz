import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { buildWhatsAppUrl, clientConfig } from "../data/clientConfig";

export function LocationContact() {
  return (
    <section id="ubicacion" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span
              className="font-mono-tech block text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent-on-surface)" }}
            >
              {clientConfig.locationSection.index} / Ubicación y contacto
            </span>
            <h2
              className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--ink)" }}
            >
              {clientConfig.locationSection.title}
            </h2>
          </div>
          <p
            className="text-base leading-relaxed lg:col-span-5"
            style={{ color: "var(--ink-muted)" }}
          >
            {clientConfig.locationSection.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 5 cols: Address, Hours, Phones, WhatsApp */}
          <div
            className="flex flex-col justify-between border p-6 sm:p-8 lg:col-span-5"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--surface-elevated)",
              borderRadius: "var(--radius-card)",
            }}
          >
            <div className="space-y-6">
              {/* Address */}
              <div>
                <div className="flex items-center gap-2">
                  <MapPin
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent-on-surface)" }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Dirección del taller
                  </span>
                </div>
                <p
                  className="mt-2 text-base font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  {clientConfig.address}
                </p>
                <a
                  href={clientConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech mt-1.5 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium underline underline-offset-4 hover:opacity-75"
                  style={{ color: "var(--accent-on-surface)" }}
                >
                  <span>Cómo llegar en Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Opening Hours */}
              <div
                className="border-t pt-5"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <div className="flex items-center gap-2">
                  <Clock
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent-on-surface)" }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Horario
                  </span>
                </div>
                <dl className="mt-3 space-y-2 text-sm">
                  {clientConfig.openingHours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between gap-4"
                    >
                      <dt style={{ color: "var(--ink-muted)" }}>{row.days}</dt>
                      <dd
                        className="font-mono-tech font-medium"
                        style={{ color: "var(--ink)" }}
                      >
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p
                  className="mt-3 text-xs leading-relaxed"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {clientConfig.hoursNote}
                </p>
              </div>

              {/* Direct Phones */}
              <div
                className="border-t pt-5"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <span
                  className="font-mono-tech block text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Teléfonos directos
                </span>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={clientConfig.phonePrimaryHref}
                    className="font-mono-tech flex min-h-[44px] items-center gap-2 border px-3.5 py-2 text-sm font-medium transition-opacity hover:opacity-75"
                    style={{
                      borderColor: "var(--border-hairline)",
                      color: "var(--ink)",
                      borderRadius: "var(--radius-btn)",
                    }}
                  >
                    <Phone
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--accent-on-surface)" }}
                      aria-hidden="true"
                    />
                    <span>{clientConfig.phonePrimaryDisplay}</span>
                  </a>

                  <a
                    href={clientConfig.phoneSecondaryHref}
                    className="font-mono-tech flex min-h-[44px] items-center gap-2 border px-3.5 py-2 text-sm font-medium transition-opacity hover:opacity-75"
                    style={{
                      borderColor: "var(--border-hairline)",
                      color: "var(--ink)",
                      borderRadius: "var(--radius-btn)",
                    }}
                  >
                    <Phone
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--accent-on-surface)" }}
                      aria-hidden="true"
                    />
                    <span>{clientConfig.phoneSecondaryDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <motion.a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Escribir por WhatsApp</span>
              </motion.a>
            </div>
          </div>

          {/* Right 7 cols: Responsive Lazy Google Maps Embed */}
          <div
            className="overflow-hidden border p-2 lg:col-span-7"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--surface-elevated)",
              borderRadius: "var(--radius-card)",
            }}
          >
            {/* Replace src with client's exact Google Maps embed URL if customized */}
            <iframe
              title={`Mapa de ubicación de ${clientConfig.businessName} en ${clientConfig.address}`}
              src={clientConfig.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] min-h-[320px] h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
