import { useState } from "react";
import { Menu, Moon, Phone, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { clientConfig, buildWhatsAppUrl } from "../data/clientConfig";

const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#presupuesto", label: "Presupuesto" },
  { href: "#proceso", label: "Proceso" },
  { href: "#ubicacion", label: "Ubicación" },
];

interface NavbarProps {
  isDark: boolean;
  onToggleColorMode: () => void;
}

export function Navbar({ isDark, onToggleColorMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: "color-mix(in srgb, var(--surface) 88%, transparent)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a
          href="#inicio"
          className="flex min-h-[44px] min-w-0 items-center gap-3 focus:outline-none"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center border"
            style={{
              borderColor: "var(--ink)",
              backgroundColor: "var(--surface-elevated)",
              borderRadius: "var(--radius-btn)",
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              style={{ color: "var(--ink)" }}
            >
              <rect x="3" y="3" width="18" height="18" />
              <line x1="12" y1="3" x2="12" y2="21" />
              <line x1="3" y1="15" x2="21" y2="15" />
            </svg>
          </span>
          <div className="min-w-0">
            <span
              className="font-display block truncate text-sm font-semibold tracking-tight sm:text-base"
              style={{ color: "var(--ink)" }}
            >
              {clientConfig.businessName}
            </span>
            <span
              className="font-mono-tech block truncate text-[11px]"
              style={{ color: "var(--ink-muted)" }}
            >
              Valladolid · Nave 4
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: "var(--ink)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-4 md:flex">
            <a
              href={clientConfig.phonePrimaryHref}
              className="font-mono-tech inline-flex min-h-[44px] items-center gap-2 text-xs font-medium transition-opacity hover:opacity-75"
              style={{ color: "var(--ink)" }}
            >
              <Phone
                className="h-3.5 w-3.5"
                style={{ color: "var(--accent-on-surface)" }}
                aria-hidden="true"
              />
              {clientConfig.phonePrimaryDisplay}
            </a>
            <motion.a
              href="#presupuesto"
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-[44px] items-center justify-center px-4 text-sm font-semibold transition-colors"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
                borderRadius: "var(--radius-btn)",
              }}
            >
              Presupuesto gratis
            </motion.a>
          </div>

          <button
            type="button"
            onClick={onToggleColorMode}
            aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            title={isDark ? "Modo claro" : "Modo oscuro"}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border cursor-pointer transition-opacity hover:opacity-80"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--surface-elevated)",
              color: "var(--ink)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border md:hidden"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--surface-elevated)",
              color: "var(--ink)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-t px-4 py-4 md:hidden"
            style={{
              backgroundColor: "var(--surface-elevated)",
              borderColor: "var(--border-hairline)",
            }}
          >
            <nav
              aria-label="Menú móvil"
              className="flex flex-col divide-y"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between py-2 text-base font-medium"
                  style={{
                    color: "var(--ink)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <span>{link.label}</span>
                  <span
                    className="font-mono-tech text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    →
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-1 gap-2.5">
              <a
                href={clientConfig.phonePrimaryHref}
                className="font-mono-tech flex min-h-[44px] items-center justify-center gap-2 border px-4 text-sm font-medium"
                style={{
                  borderColor: "var(--border-hairline)",
                  color: "var(--ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Móvil: {clientConfig.phonePrimaryDisplay}
              </a>
              <a
                href={clientConfig.phoneSecondaryHref}
                className="font-mono-tech flex min-h-[44px] items-center justify-center gap-2 border px-4 text-sm font-medium"
                style={{
                  borderColor: "var(--border-hairline)",
                  color: "var(--ink-muted)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Fijo taller: {clientConfig.phoneSecondaryDisplay}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center px-4 text-sm font-semibold"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                Pedir medición por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
