import type {
  ArchitecturalVisualKind,
  ClientImageSlot,
} from "../data/clientConfig";

interface ArchitecturalVisualCardProps {
  kind: ArchitecturalVisualKind;
  slot: ClientImageSlot;
  className?: string;
}

export function ArchitecturalVisualCard({
  kind,
  slot,
  className = "",
}: ArchitecturalVisualCardProps) {
  if (kind === "thermal-section") {
    return (
      <div
        role="img"
        aria-label={slot.alt}
        className={`relative flex h-full w-full flex-col justify-between bg-[#121216] p-4 text-[#F4F4F5] sm:p-5 ${className}`}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-zinc-400 sm:text-[11px]">
            {slot.label}
          </span>
          <span
            className="font-mono-tech text-[10px] uppercase tracking-wider"
            style={{ color: "var(--accent-on-contrast)" }}
          >
            CORTIZO / SCHÜCO SPEC
          </span>
        </div>

        {/* Precision RPT & Bicolor Horizontal Cross-Section SVG */}
        <div className="my-auto py-3">
          <svg
            viewBox="0 0 460 220"
            className="h-auto w-full"
            fill="none"
            aria-hidden="true"
          >
            {/* Architectural dimension guide */}
            <line
              x1="36"
              y1="26"
              x2="424"
              y2="26"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
            />
            <line
              x1="36"
              y1="20"
              x2="36"
              y2="32"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1"
            />
            <line
              x1="424"
              y1="20"
              x2="424"
              y2="32"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1"
            />
            <text
              x="230"
              y="18"
              textAnchor="middle"
              fill="#A1A1AA"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="1.1"
            >
              SECCIÓN PERFIL RPT · DOBLE ACABADO BICOLOR
            </text>

            {/* Exterior aluminum shell (community facade tone) */}
            <path
              d="M36 56 H162 V90 H136 V152 H162 V172 H36 V56 Z"
              fill="#27272A"
              stroke="#71717A"
              strokeWidth="1.5"
            />
            <rect
              x="48"
              y="70"
              width="40"
              height="88"
              fill="#18181B"
              stroke="#3F3F46"
            />

            {/* Polyamide Thermal Break Bar (RPT) */}
            <rect
              x="162"
              y="64"
              width="36"
              height="100"
              fill="rgba(245, 158, 11, 0.16)"
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
            <line
              x1="180"
              y1="64"
              x2="180"
              y2="164"
              stroke="#F59E0B"
              strokeWidth="1"
              strokeDasharray="4 3"
            />

            {/* Interior aluminum shell (interior home finish) */}
            <path
              d="M198 56 H338 V172 H198 V152 H224 V90 H198 V56 Z"
              fill="#3F3F46"
              stroke="#E4E4E7"
              strokeWidth="1.5"
            />
            <rect
              x="284"
              y="70"
              width="40"
              height="88"
              fill="#18181B"
              stroke="#71717A"
            />

            {/* Double Glazing Unit (Glass + Argon Chamber + Low-E Glass) */}
            <rect
              x="338"
              y="74"
              width="14"
              height="80"
              fill="rgba(56, 189, 248, 0.25)"
              stroke="#7DD3FC"
              strokeWidth="1"
            />
            <rect
              x="352"
              y="74"
              width="58"
              height="80"
              fill="rgba(255, 255, 255, 0.04)"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <rect
              x="410"
              y="74"
              width="14"
              height="80"
              fill="rgba(56, 189, 248, 0.25)"
              stroke="#7DD3FC"
              strokeWidth="1"
            />

            {/* Well-spaced callout labels */}
            <text
              x="36"
              y="198"
              textAnchor="start"
              fill="#A1A1AA"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              EXT. COMUNIDAD
            </text>
            <text
              x="180"
              y="198"
              textAnchor="middle"
              fill="#F59E0B"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              POLIAMIDA RPT
            </text>
            <text
              x="278"
              y="198"
              textAnchor="middle"
              fill="#F4F4F5"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              INTERIOR
            </text>
            <text
              x="381"
              y="198"
              textAnchor="middle"
              fill="#7DD3FC"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              VIDRIO CÁMARA
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3 font-mono-tech text-[10px]">
          <div>
            <span className="block text-zinc-400">AISLAMIENTO</span>
            <span className="mt-0.5 block font-semibold text-zinc-100">
              Puente térmico RPT
            </span>
          </div>
          <div>
            <span className="block text-zinc-400">ACABADO</span>
            <span className="mt-0.5 block font-semibold text-zinc-100">
              +200 tonos RAL
            </span>
          </div>
          <div>
            <span className="block text-zinc-400">TALLER</span>
            <span className="mt-0.5 block font-semibold text-zinc-100">
              Nave 4 · Valladolid
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={slot.alt}
      className={`relative flex h-full w-full flex-col justify-between bg-[#121216] p-4 text-[#F4F4F5] sm:p-6 ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      {/* Top technical header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-widest text-zinc-400 sm:text-[11px]">
          {slot.label}
        </span>
        <span
          className="font-mono-tech text-[10px] font-medium uppercase tracking-wider"
          style={{ color: "var(--accent-on-contrast)" }}
        >
          FABRICACIÓN A MEDIDA
        </span>
      </div>

      {/* Architectural Window & Terrace Glazing Elevation SVG */}
      <div className="my-auto flex items-center justify-center py-4">
        <svg
          viewBox="0 0 380 280"
          className="h-auto w-full max-w-[340px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Top width dimension */}
          <line
            x1="40"
            y1="22"
            x2="340"
            y2="22"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1"
          />
          <line x1="40" y1="17" x2="40" y2="27" stroke="rgba(255,255,255,0.35)" />
          <line x1="340" y1="17" x2="340" y2="27" stroke="rgba(255,255,255,0.35)" />
          <text
            x="190"
            y="15"
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="1.2"
          >
            ALZADO CARPINTERÍA RPT · A MEDIDA
          </text>

          {/* Left height dimension */}
          <line
            x1="22"
            y1="40"
            x2="22"
            y2="246"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1"
          />
          <line x1="17" y1="40" x2="27" y2="40" stroke="rgba(255,255,255,0.35)" />
          <line x1="17" y1="246" x2="27" y2="246" stroke="rgba(255,255,255,0.35)" />

          {/* Outer anodized frame */}
          <rect
            x="40"
            y="40"
            width="300"
            height="206"
            fill="#18181B"
            stroke="#E4E4E7"
            strokeWidth="2"
          />
          {/* Inner frame rebate */}
          <rect
            x="50"
            y="50"
            width="280"
            height="186"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
          />

          {/* Central vertical mullion */}
          <rect
            x="186"
            y="50"
            width="8"
            height="186"
            fill="#27272A"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1"
          />

          {/* Left sash: Tilt-and-turn glass pane */}
          <rect
            x="56"
            y="56"
            width="124"
            height="174"
            fill="rgba(56, 189, 248, 0.08)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.2"
          />
          {/* Diagonal glass sheen */}
          <line
            x1="70"
            y1="92"
            x2="112"
            y2="64"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
          />
          <line
            x1="78"
            y1="104"
            x2="128"
            y2="70"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />
          {/* Dashed opening lines (Oscilobatiente) */}
          <polyline
            points="56,56 180,143 56,230"
            stroke="#F59E0B"
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.7"
          />
          <polyline
            points="56,230 118,56 180,230"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          {/* Minimalist handle */}
          <rect x="171" y="131" width="4" height="24" rx="1" fill="#F4F4F5" />

          {/* Right sash: Fixed + lower transom */}
          <rect
            x="200"
            y="56"
            width="124"
            height="118"
            fill="rgba(56, 189, 248, 0.08)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.2"
          />
          <rect
            x="200"
            y="182"
            width="124"
            height="48"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1"
          />
          <line
            x1="214"
            y1="88"
            x2="254"
            y2="64"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
          />

          {/* Bottom sill detail */}
          <rect
            x="34"
            y="246"
            width="312"
            height="8"
            fill="#27272A"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
          />
          <text
            x="190"
            y="270"
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
          >
            HOJA OSCILOBATIENTE · VIDRIO CÁMARA · ESTANQUEIDAD
          </text>
        </svg>
      </div>

      {/* Bottom 3-Column Technical Readout Strip */}
      <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3 font-mono-tech text-[10px] sm:text-[11px]">
        <div>
          <span className="block text-zinc-400">PERFIL</span>
          <span className="mt-0.5 block font-semibold text-zinc-100">
            Aluminio RPT / PVC
          </span>
        </div>
        <div>
          <span className="block text-zinc-400">VIDRIO</span>
          <span className="mt-0.5 block font-semibold text-zinc-100">
            Doble / Triple cámara
          </span>
        </div>
        <div>
          <span className="block text-zinc-400">ACABADO</span>
          <span className="mt-0.5 block font-semibold text-zinc-100">
            Monocolor o Bicolor
          </span>
        </div>
      </div>
    </div>
  );
}
