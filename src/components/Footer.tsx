import { clientConfig } from "../data/clientConfig";
import type { LegalDocType } from "./LegalModal";

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer
      className="border-t pb-24 pt-12 sm:pb-20"
      style={{
        backgroundColor: "var(--surface-contrast)",
        color: "var(--ink-contrast)",
        borderColor: "var(--border-contrast)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b pb-10 md:grid-cols-12"
          style={{ borderColor: "var(--border-contrast)" }}
        >
          <div className="md:col-span-6">
            <p className="font-display text-lg font-bold tracking-tight">
              {clientConfig.businessName}
            </p>
            <p
              className="mt-2 max-w-md text-sm leading-relaxed"
              style={{ color: "var(--ink-contrast-muted)" }}
            >
              {clientConfig.tagline}. Fabricación propia de ventanas de aluminio
              con RPT, PVC, acabados bicolor, cerramientos y mosquiteras.
            </p>
          </div>

          <div className="space-y-2 text-sm md:col-span-3">
            <p
              className="font-mono-tech text-xs uppercase tracking-wider"
              style={{ color: "var(--ink-contrast-muted)" }}
            >
              Taller
            </p>
            <p>{clientConfig.address}</p>
            <p
              className="font-mono-tech text-xs"
              style={{ color: "var(--ink-contrast-muted)" }}
            >
              {clientConfig.legal.nifPlaceholder}
            </p>
          </div>

          <div className="space-y-2 text-sm md:col-span-3">
            <p
              className="font-mono-tech text-xs uppercase tracking-wider"
              style={{ color: "var(--ink-contrast-muted)" }}
            >
              Contacto directo
            </p>
            <div>
              <a
                href={clientConfig.phonePrimaryHref}
                className="font-mono-tech inline-flex min-h-[44px] items-center underline underline-offset-4 hover:opacity-80"
              >
                Móvil: {clientConfig.phonePrimaryDisplay}
              </a>
            </div>
            <div>
              <a
                href={clientConfig.phoneSecondaryHref}
                className="font-mono-tech inline-flex min-h-[44px] items-center underline underline-offset-4 hover:opacity-80"
              >
                Fijo: {clientConfig.phoneSecondaryDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p
            className="text-xs"
            style={{ color: "var(--ink-contrast-muted)" }}
          >
            © {new Date().getFullYear()} {clientConfig.legal.legalEntity} ·{" "}
            {clientConfig.city}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:pr-36">
            <button
              type="button"
              onClick={() => onOpenLegal("aviso-legal")}
              className="min-h-[44px] text-xs underline underline-offset-4 transition-opacity hover:opacity-80"
              style={{ color: "var(--ink-contrast-muted)" }}
            >
              Aviso Legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("privacidad")}
              className="min-h-[44px] text-xs underline underline-offset-4 transition-opacity hover:opacity-80"
              style={{ color: "var(--ink-contrast-muted)" }}
            >
              Política de Privacidad
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("cookies")}
              className="min-h-[44px] text-xs underline underline-offset-4 transition-opacity hover:opacity-80"
              style={{ color: "var(--ink-contrast-muted)" }}
            >
              Política de Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
