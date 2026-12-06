import { useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  clientConfig,
  type PriorityOption,
  type QuantityOption,
  type WorkTypeOption,
} from "./data/clientConfig";
import {
  type ColorMode,
  THEME_PRESETS,
  getResolvedTheme,
  isValidThemeKey,
  type ThemeKey,
} from "./data/themePresets";
import { PreviewBanner } from "./components/PreviewBanner";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SpecMarquee } from "./components/SpecMarquee";
import { ServicesGrid } from "./components/ServicesGrid";
import { QuoteConfigurator } from "./components/QuoteConfigurator";
import { StickyProcess } from "./components/StickyProcess";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { LocationContact } from "./components/LocationContact";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { LegalModal, type LegalDocType } from "./components/LegalModal";

export function App() {
  const [workType, setWorkType] = useState<WorkTypeOption>("Ventanas");
  const [priority, setPriority] = useState<PriorityOption>(
    "Aislamiento frío/ruido"
  );
  const [quantity, setQuantity] = useState<QuantityOption>("3–5 ventanas");
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType | null>(
    null
  );

  const activeTheme: ThemeKey = useMemo(() => {
    if (typeof window === "undefined") return clientConfig.theme;
    const paramTheme = new URLSearchParams(window.location.search).get("theme");
    return isValidThemeKey(paramTheme) ? paramTheme : clientConfig.theme;
  }, []);

  const storageKey = `theme-mode:${clientConfig.businessName}`;
  const defaultMode: ColorMode = THEME_PRESETS[activeTheme].isDark
    ? "dark"
    : "light";

  const [colorMode, setColorMode] = useState<ColorMode>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return defaultMode;
  });

  const resolvedTheme = getResolvedTheme(activeTheme, colorMode);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, colorMode);
    } catch {
      // Ignore storage access errors
    }
    const vars = resolvedTheme.style as Record<string, string>;
    if (vars["--surface"]) {
      document.body.style.backgroundColor = vars["--surface"];
    }
    if (vars["--ink"]) {
      document.body.style.color = vars["--ink"];
    }
  }, [colorMode, resolvedTheme.style, storageKey]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          ...resolvedTheme.style,
          backgroundColor: "var(--surface)",
          color: "var(--ink)",
        }}
        className={`font-body min-h-screen overflow-x-clip antialiased ${resolvedTheme.textureClass}`}
      >
        <PreviewBanner />
        <Navbar
          isDark={resolvedTheme.isDark}
          onToggleColorMode={() =>
            setColorMode((prev) => (prev === "dark" ? "light" : "dark"))
          }
        />

        <main>
          <Hero />
          <SpecMarquee />
          <ServicesGrid onSelectWorkType={setWorkType} />
          <QuoteConfigurator
            workType={workType}
            onWorkTypeChange={setWorkType}
            priority={priority}
            onPriorityChange={setPriority}
            quantity={quantity}
            onQuantityChange={setQuantity}
          />
          <StickyProcess />
          <TestimonialsSection />
          <LocationContact />
        </main>

        <Footer onOpenLegal={setActiveLegalDoc} />
        <FloatingWhatsApp />
        <LegalModal
          activeDoc={activeLegalDoc}
          onClose={() => setActiveLegalDoc(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
