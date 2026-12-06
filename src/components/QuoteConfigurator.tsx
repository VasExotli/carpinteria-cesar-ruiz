import { ArrowRight, Check, MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";
import {
  buildConfiguratorMessage,
  buildWhatsAppUrl,
  clientConfig,
  type PriorityOption,
  type QuantityOption,
  type WorkTypeOption,
} from "../data/clientConfig";

interface QuoteConfiguratorProps {
  workType: WorkTypeOption;
  onWorkTypeChange: (val: WorkTypeOption) => void;
  priority: PriorityOption;
  onPriorityChange: (val: PriorityOption) => void;
  quantity: QuantityOption;
  onQuantityChange: (val: QuantityOption) => void;
}

const SPRING_TAB = {
  type: "spring" as const,
  stiffness: 380,
  damping: 30,
};

export function QuoteConfigurator({
  workType,
  onWorkTypeChange,
  priority,
  onPriorityChange,
  quantity,
  onQuantityChange,
}: QuoteConfiguratorProps) {
  const previewMessage = buildConfiguratorMessage(workType, priority, quantity);
  const whatsappUrl = buildWhatsAppUrl(previewMessage);

  return (
    <section
      id="presupuesto"
      className="border-b py-16 sm:py-20 lg:py-24"
      style={{
        backgroundColor: "var(--surface-contrast)",
        color: "var(--ink-contrast)",
        borderColor: "var(--border-contrast)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span
              className="font-mono-tech block text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent-on-contrast)" }}
            >
              {clientConfig.configurator.index} / Medición y presupuesto
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {clientConfig.configurator.title}
            </h2>
          </div>
          <p
            className="text-base leading-relaxed lg:col-span-5"
            style={{ color: "var(--ink-contrast-muted)" }}
          >
            {clientConfig.configurator.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 cols: Interactive 3-Step Selector */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Work Type */}
            <div>
              <p
                className="font-mono-tech mb-3 text-xs uppercase tracking-wider"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                Paso 01 · Tipo de trabajo
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {clientConfig.configurator.workTypes.map((option) => {
                  const active = workType === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onWorkTypeChange(option)}
                      aria-pressed={active}
                      className="relative flex min-h-[48px] items-center justify-between border px-4 py-3 text-left text-sm font-medium transition-colors"
                      style={{
                        borderColor: active
                          ? "var(--accent-on-contrast)"
                          : "var(--border-contrast)",
                        backgroundColor: "var(--surface-contrast-elevated)",
                        color: "var(--ink-contrast)",
                        borderRadius: "var(--radius-btn)",
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="config-step-1"
                          transition={SPRING_TAB}
                          className="absolute inset-0 border-2 pointer-events-none"
                          style={{
                            borderColor: "var(--accent-on-contrast)",
                            borderRadius: "var(--radius-btn)",
                          }}
                        />
                      )}
                      <span className="relative z-10">{option}</span>
                      {active && (
                        <Check
                          className="relative z-10 h-4 w-4 shrink-0"
                          style={{ color: "var(--accent-on-contrast)" }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Priority */}
            <div>
              <p
                className="font-mono-tech mb-3 text-xs uppercase tracking-wider"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                Paso 02 · Prioridad técnica
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {clientConfig.configurator.priorities.map((option) => {
                  const active = priority === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onPriorityChange(option)}
                      aria-pressed={active}
                      className="relative flex min-h-[48px] items-center justify-between border px-4 py-3 text-left text-sm font-medium transition-colors"
                      style={{
                        borderColor: active
                          ? "var(--accent-on-contrast)"
                          : "var(--border-contrast)",
                        backgroundColor: "var(--surface-contrast-elevated)",
                        color: "var(--ink-contrast)",
                        borderRadius: "var(--radius-btn)",
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="config-step-2"
                          transition={SPRING_TAB}
                          className="absolute inset-0 border-2 pointer-events-none"
                          style={{
                            borderColor: "var(--accent-on-contrast)",
                            borderRadius: "var(--radius-btn)",
                          }}
                        />
                      )}
                      <span className="relative z-10">{option}</span>
                      {active && (
                        <Check
                          className="relative z-10 h-4 w-4 shrink-0"
                          style={{ color: "var(--accent-on-contrast)" }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Quantity */}
            <div>
              <p
                className="font-mono-tech mb-3 text-xs uppercase tracking-wider"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                Paso 03 · Cantidad aproximada
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {clientConfig.configurator.quantities.map((option) => {
                  const active = quantity === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onQuantityChange(option)}
                      aria-pressed={active}
                      className="relative flex min-h-[48px] items-center justify-between border px-4 py-3 text-left text-sm font-medium transition-colors"
                      style={{
                        borderColor: active
                          ? "var(--accent-on-contrast)"
                          : "var(--border-contrast)",
                        backgroundColor: "var(--surface-contrast-elevated)",
                        color: "var(--ink-contrast)",
                        borderRadius: "var(--radius-btn)",
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="config-step-3"
                          transition={SPRING_TAB}
                          className="absolute inset-0 border-2 pointer-events-none"
                          style={{
                            borderColor: "var(--accent-on-contrast)",
                            borderRadius: "var(--radius-btn)",
                          }}
                        />
                      )}
                      <span className="relative z-10">{option}</span>
                      {active && (
                        <Check
                          className="relative z-10 h-4 w-4 shrink-0"
                          style={{ color: "var(--accent-on-contrast)" }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Summary & WhatsApp CTA */}
          <div
            className="flex flex-col justify-between border p-6 sm:p-8 lg:col-span-5"
            style={{
              backgroundColor: "var(--surface-contrast-elevated)",
              borderColor: "var(--border-contrast)",
              borderRadius: "var(--radius-card)",
            }}
          >
            <div>
              <span
                className="font-mono-tech block text-xs uppercase tracking-wider"
                style={{ color: "var(--accent-on-contrast)" }}
              >
                Resumen de consulta
              </span>

              <dl
                className="mt-5 divide-y border-y text-sm"
                style={{ borderColor: "var(--border-contrast)" }}
              >
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt style={{ color: "var(--ink-contrast-muted)" }}>Trabajo</dt>
                  <dd className="font-semibold">{workType}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt style={{ color: "var(--ink-contrast-muted)" }}>
                    Prioridad
                  </dt>
                  <dd className="font-semibold">{priority}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt style={{ color: "var(--ink-contrast-muted)" }}>
                    Cantidad
                  </dt>
                  <dd className="font-semibold">{quantity}</dd>
                </div>
              </dl>

              <div
                className="mt-5 border p-4"
                style={{
                  borderColor: "var(--border-contrast)",
                  backgroundColor: "var(--surface-contrast)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <span
                  className="font-mono-tech block text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--ink-contrast-muted)" }}
                >
                  Mensaje que se abrirá en WhatsApp
                </span>
                <p className="mt-2 text-sm leading-relaxed">
                  &ldquo;{previewMessage}&rdquo;
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="group flex min-h-[48px] w-full items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold transition-colors sm:text-base"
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

              <div
                className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs"
                style={{ color: "var(--ink-contrast-muted)" }}
              >
                <span>¿Prefieres hablar directamente?</span>
                <div className="flex items-center gap-3">
                  <a
                    href={clientConfig.phonePrimaryHref}
                    className="font-mono-tech inline-flex min-h-[44px] items-center gap-1.5 font-medium underline underline-offset-4 hover:opacity-80"
                    style={{ color: "var(--ink-contrast)" }}
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {clientConfig.phonePrimaryDisplay}
                  </a>
                  <a
                    href={clientConfig.phoneSecondaryHref}
                    className="font-mono-tech inline-flex min-h-[44px] items-center font-medium underline underline-offset-4 hover:opacity-80"
                    style={{ color: "var(--ink-contrast)" }}
                  >
                    {clientConfig.phoneSecondaryDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
