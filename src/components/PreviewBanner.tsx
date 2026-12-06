import { useState } from "react";
import { X } from "lucide-react";
import { clientConfig } from "../data/clientConfig";

export function PreviewBanner() {
  const [showPreviewBanner, setShowPreviewBanner] = useState(true);

  if (!showPreviewBanner) return null;

  return (
    <div className="relative z-50 bg-slate-900 px-4 py-2 text-xs text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 pr-8">
        <span className="text-center leading-snug">
          Propuesta de diseño web preparada para{" "}
          <strong className="font-semibold">{clientConfig.businessName}</strong>{" "}
          · Vista previa interactiva
        </span>
      </div>
      <button
        type="button"
        onClick={() => setShowPreviewBanner(false)}
        aria-label="Cerrar aviso de vista previa"
        className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
