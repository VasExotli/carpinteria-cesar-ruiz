import { useEffect } from "react";
import { X } from "lucide-react";
import { clientConfig } from "../data/clientConfig";

export type LegalDocType = "aviso-legal" | "privacidad" | "cookies";

interface LegalModalProps {
  activeDoc: LegalDocType | null;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const titles: Record<LegalDocType, string> = {
    "aviso-legal": "Aviso Legal (LSSI-CE)",
    privacidad: "Política de Privacidad (RGPD / LOPDGDD)",
    cookies: "Política de Cookies",
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto border p-6 shadow-2xl sm:p-8"
        style={{
          backgroundColor: "var(--surface-elevated)",
          borderColor: "var(--border-hairline)",
          color: "var(--ink)",
          borderRadius: "var(--radius-card)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-start justify-between gap-4 border-b pb-4"
          style={{ borderColor: "var(--border-hairline)" }}
        >
          <h2 id="legal-modal-title" className="font-display text-xl font-bold">
            {titles[activeDoc]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana legal"
            className="flex h-10 w-10 shrink-0 items-center justify-center border"
            style={{
              borderColor: "var(--border-hairline)",
              borderRadius: "var(--radius-btn)",
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className="mt-5 space-y-4 text-sm leading-relaxed"
          style={{ color: "var(--ink-muted)" }}
        >
          {activeDoc === "aviso-legal" && (
            <>
              <p>
                En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de
                julio, de Servicios de la Sociedad de la Información y de
                Comercio Electrónico (LSSI-CE), se informa que este sitio web
                corresponde a{" "}
                <strong style={{ color: "var(--ink)" }}>
                  {clientConfig.legal.legalEntity}
                </strong>
                .
              </p>
              <p>
                <strong style={{ color: "var(--ink)" }}>Domicilio:</strong>{" "}
                {clientConfig.legal.address}.
                <br />
                <strong style={{ color: "var(--ink)" }}>NIF/CIF:</strong>{" "}
                {clientConfig.legal.nifPlaceholder}.
                <br />
                <strong style={{ color: "var(--ink)" }}>Teléfono:</strong>{" "}
                {clientConfig.phonePrimaryDisplay} /{" "}
                {clientConfig.phoneSecondaryDisplay}.
                <br />
                <strong style={{ color: "var(--ink)" }}>Correo:</strong>{" "}
                {clientConfig.legal.email}.
              </p>
            </>
          )}

          {activeDoc === "privacidad" && (
            <>
              <p>
                De acuerdo con el Reglamento (UE) 2016/679 (RGPD) y la Ley
                Orgánica 3/2018 (LOPDGDD), los datos facilitados voluntariamente
                a través de contacto telefónico o WhatsApp serán tratados por{" "}
                <strong style={{ color: "var(--ink)" }}>
                  {clientConfig.legal.legalEntity}
                </strong>{" "}
                únicamente para atender solicitudes de medición técnica,
                presupuestos e información comercial sobre carpintería de aluminio
                y PVC.
              </p>
              <p>
                Puedes ejercer tus derechos de acceso, rectificación, supresión
                y oposición escribiendo a {clientConfig.legal.email} o en{" "}
                {clientConfig.legal.address}.
              </p>
            </>
          )}

          {activeDoc === "cookies" && (
            <>
              <p>
                Esta página web no utiliza cookies publicitarias ni perfiles de
                seguimiento comercial propios. Únicamente pueden cargarse
                recursos técnicos esenciales o el mapa integrado de Google Maps
                en la sección de ubicación cuando el navegador solicita dicho
                marco.
              </p>
              <p>
                Puedes configurar o bloquear el uso de cookies en cualquier
                momento desde los ajustes de tu navegador habitual.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
