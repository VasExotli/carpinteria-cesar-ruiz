import { useRef } from "react";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { clientConfig, buildWhatsAppUrl } from "../data/clientConfig";
import { SmartImage } from "./SmartImage";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative border-b py-12 sm:py-16 lg:py-20"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Editorial Typography + Conversion CTAs */}
          <div className="lg:col-span-7">
            <div
              className="mb-6 flex flex-col gap-1 border-b pb-4 font-mono-tech text-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2"
              style={{
                borderColor: "var(--border-hairline)",
                color: "var(--ink-muted)",
              }}
            >
              <span>{clientConfig.zoneLabel}</span>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span>{clientConfig.foundedNote}</span>
            </div>

            {/* Masked line-by-line headline reveal (unified single-ink color) */}
            <h1
              className="font-display text-3xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.35rem]"
              style={{ color: "var(--ink)" }}
            >
              {clientConfig.heroHeadlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.1,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--ink-muted)" }}
            >
              {clientConfig.heroSubheadline}
            </motion.p>

            {/* Hairline trust pills */}
            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: EDITORIAL_EASE }}
              className="mt-6 flex flex-wrap gap-2.5"
            >
              {clientConfig.heroTrustPills.map((pill) => (
                <li
                  key={pill}
                  className="font-mono-tech inline-flex items-center gap-2 border px-3 py-1.5 text-xs"
                  style={{
                    borderColor: "var(--border-hairline)",
                    backgroundColor: "var(--surface-elevated)",
                    color: "var(--ink)",
                    borderRadius: "var(--radius-btn)",
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0"
                    style={{ backgroundColor: "var(--accent-on-surface)" }}
                    aria-hidden="true"
                  />
                  {pill}
                </li>
              ))}
            </motion.ul>

            {/* Dual Conversion CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <motion.a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold transition-colors sm:text-base"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Solicitar medición por WhatsApp</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href={clientConfig.phonePrimaryHref}
                whileTap={{ scale: 0.97 }}
                className="font-mono-tech inline-flex min-h-[48px] items-center justify-center gap-2.5 border px-6 py-3 text-sm font-medium transition-colors"
                style={{
                  borderColor: "var(--ink)",
                  backgroundColor: "var(--surface-elevated)",
                  color: "var(--ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <Phone
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--accent-on-surface)" }}
                  aria-hidden="true"
                />
                <span>Llamar {clientConfig.phonePrimaryDisplay}</span>
              </motion.a>
            </motion.div>

            {/* Workshop Telemetry Strip */}
            <div
              className="mt-10 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-3"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <div>
                <p
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Taller propio
                </p>
                <p
                  className="mt-1 text-sm font-medium"
                  style={{ color: "var(--ink)" }}
                >
                  C. Azalea, 24 · Nave 4
                </p>
              </div>
              <div>
                <p
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Teléfono fijo taller
                </p>
                <a
                  href={clientConfig.phoneSecondaryHref}
                  className="font-mono-tech mt-1 inline-block text-sm font-medium underline decoration-1 underline-offset-4 hover:opacity-75"
                  style={{ color: "var(--ink)" }}
                >
                  {clientConfig.phoneSecondaryDisplay}
                </a>
              </div>
              <div>
                <p
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Horario de atención
                </p>
                <p
                  className="font-mono-tech mt-1 text-sm"
                  style={{ color: "var(--ink)" }}
                >
                  L–J 08:30–15:30 · V 08:30–14:00
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Architectural Showcase with Scroll Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div
              className="border p-2.5 sm:p-3"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--surface-elevated)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div className="relative overflow-hidden bg-[#121216] lg:min-h-[470px]">
                <motion.div
                  style={{ y: imageParallaxY }}
                  className="h-full w-full"
                >
                  <SmartImage
                    slot={clientConfig.images.hero}
                    aspectClassName="aspect-[4/3] lg:h-full"
                    className="h-full"
                    priority
                  />
                </motion.div>
              </div>

              {/* Sleek anodized technical spec bar */}
              <div
                className="mt-2.5 flex items-center justify-between gap-3 px-3.5 py-3"
                style={{
                  backgroundColor: "var(--surface-contrast)",
                  color: "var(--ink-contrast)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <span className="font-mono-tech text-[11px] tracking-wider">
                  {clientConfig.heroImageCaption}
                </span>
                <a
                  href="#presupuesto"
                  className="font-mono-tech shrink-0 text-[11px] font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                  style={{ color: "var(--accent-on-contrast)" }}
                >
                  Configurar →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
