import { useState } from "react";
import type { ClientImageSlot } from "../data/clientConfig";
import { ArchitecturalVisualCard } from "./ArchitecturalVisualCard";

interface SmartImageProps {
  slot: ClientImageSlot;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function SmartImage({
  slot,
  aspectClassName = "aspect-[4/3]",
  className = "",
  imgClassName = "",
  priority = false,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!slot.src || hasError) {
    return (
      <div
        className={`relative w-full overflow-hidden ${className}`}
        style={{
          backgroundColor: "#121216",
          borderRadius: "var(--radius-card)",
        }}
      >
        <ArchitecturalVisualCard kind={slot.visualKind} slot={slot} />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${aspectClassName} ${className}`}
      style={{
        backgroundColor: "var(--surface-elevated)",
        borderRadius: "var(--radius-card)",
      }}
    >
      <img
        src={slot.src}
        alt={slot.alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
