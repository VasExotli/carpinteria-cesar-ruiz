import {
  ArrowRight,
  Blinds,
  DoorOpen,
  Layers,
  Maximize2,
  SplitSquareHorizontal,
  Wrench,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  clientConfig,
  type ServiceIconKey,
  type WorkTypeOption,
} from "../data/clientConfig";

interface ServicesGridProps {
  onSelectWorkType: (workType: WorkTypeOption) => void;
}

const ICON_MAP: Record<ServiceIconKey, typeof Layers> = {
  layers: Layers,
  split: SplitSquareHorizontal,
  maximize: Maximize2,
  blinds: Blinds,
  door: DoorOpen,
  wrench: Wrench,
};

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ServicesGrid({ onSelectWorkType }: ServicesGridProps) {
  const handleConfigureService = (workType: WorkTypeOption) => {
    onSelectWorkType(workType);
    const el = document.getElementById("presupuesto");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="servicios"
      className="border-b py-16 sm:py-20 lg:py-24"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span
              className="font-mono-tech block text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent-on-surface)" }}
            >
              {clientConfig.servicesSection.index} / Servicios
            </span>
            <h2
              className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--ink)" }}
            >
              {clientConfig.servicesSection.title}
            </h2>
          </div>
          <p
            className="text-base leading-relaxed lg:col-span-5"
            style={{ color: "var(--ink-muted)" }}
          >
            {clientConfig.servicesSection.subtitle}
          </p>
        </div>

        {/* 1px Architectural Hairline Grid */}
        <div
          className="mt-12 grid grid-cols-1 gap-px border sm:grid-cols-2 lg:grid-cols-3"
          style={{
            backgroundColor: "var(--border-hairline)",
            borderColor: "var(--border-hairline)",
          }}
        >
          {clientConfig.services.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="flex flex-col justify-between p-6 sm:p-8"
                style={{ backgroundColor: "var(--surface-elevated)" }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="font-mono-tech text-xs font-medium"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {service.code} · {service.specTag}
                    </span>
                    <Icon
                      className="h-5 w-5 shrink-0"
                      style={{ color: "var(--accent-on-surface)" }}
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className="font-display mt-6 text-xl font-semibold leading-snug tracking-tight"
                    style={{ color: "var(--ink)" }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="mt-3 text-base leading-relaxed"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {service.description}
                  </p>
                </div>

                <div
                  className="mt-8 border-t pt-4"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      handleConfigureService(service.configuratorWorkType)
                    }
                    className="group font-mono-tech inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-75"
                    style={{ color: "var(--ink)" }}
                  >
                    <span>Configurar presupuesto</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: "var(--accent-on-surface)" }}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
