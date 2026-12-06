import { motion } from "framer-motion";
import { clientConfig } from "../data/clientConfig";

export function SpecMarquee() {
  const specs = clientConfig.marqueeSpecs;

  return (
    <section
      aria-label="Especificaciones técnicas de carpintería"
      className="overflow-hidden border-b py-4"
      style={{
        backgroundColor: "var(--surface-elevated)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="flex w-max">
        <motion.div
          className="flex shrink-0 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 28,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex shrink-0 items-center">
              {specs.map((item) => (
                <div
                  key={`${loopIdx}-${item}`}
                  className="flex shrink-0 items-center gap-6 px-4 sm:gap-8 sm:px-6"
                >
                  <span
                    className="font-mono-tech whitespace-nowrap text-xs font-medium uppercase tracking-widest sm:text-sm"
                    style={{ color: "var(--ink)" }}
                  >
                    {item}
                  </span>
                  <span
                    className="h-1.5 w-1.5 shrink-0"
                    style={{ backgroundColor: "var(--accent-on-surface)" }}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
