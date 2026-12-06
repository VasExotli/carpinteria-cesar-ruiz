import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { clientConfig } from "../data/clientConfig";
import { SmartImage } from "./SmartImage";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function StickyProcess() {
  return (
    <section
      id="proceso"
      className="border-b py-16 sm:py-20 lg:py-24"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sticky Split: Compact Pinned Left Column (~540px) vs Tall Right Steps (~1100px) */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <span
              className="font-mono-tech block text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent-on-surface)" }}
            >
              {clientConfig.processSection.index} / Proceso y garantías
            </span>

            <h2
              className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--ink)" }}
            >
              {clientConfig.processSection.title}
            </h2>

            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--ink-muted)" }}
            >
              {clientConfig.processSection.subtitle}
            </p>

            {/* Workshop detail technical card */}
            <div
              className="mt-6 border p-2"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--surface-elevated)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <SmartImage
                slot={clientConfig.images.workshop}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>

          {/* Right 7 cols: Animated 01 -> 02 -> 03 steps */}
          <div className="space-y-8 lg:col-span-7">
            {clientConfig.processSection.steps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="border p-6 sm:p-8"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--surface-elevated)",
                  borderRadius: "var(--radius-card)",
                }}
              >
                <div
                  className="flex flex-wrap items-baseline justify-between gap-4 border-b pb-4"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <span
                    className="font-mono-tech text-3xl font-bold sm:text-4xl"
                    style={{ color: "var(--accent-on-surface)" }}
                  >
                    {step.number}
                  </span>
                  <span
                    className="font-mono-tech text-xs uppercase tracking-wider"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Fase {step.number} de 03
                  </span>
                </div>

                <h3
                  className="font-display mt-5 text-2xl font-bold tracking-tight"
                  style={{ color: "var(--ink)" }}
                >
                  {step.title}
                </h3>

                <p
                  className="mt-3 text-base leading-relaxed"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {step.summary}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {step.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--ink)" }}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--accent-on-surface)" }}
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* 4 Concrete Differentiators Hairline Bar */}
        <div
          className="mt-12 grid grid-cols-1 gap-px border sm:grid-cols-2 lg:grid-cols-4"
          style={{
            backgroundColor: "var(--border-hairline)",
            borderColor: "var(--border-hairline)",
          }}
        >
          {clientConfig.processSection.differentiators.map((item) => (
            <div
              key={item.title}
              className="p-5 sm:p-6"
              style={{ backgroundColor: "var(--surface-elevated)" }}
            >
              <h3
                className="font-display text-sm font-semibold"
                style={{ color: "var(--ink)" }}
              >
                {item.title}
              </h3>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: "var(--ink-muted)" }}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
