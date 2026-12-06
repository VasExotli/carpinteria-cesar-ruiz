import { useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  clientConfig,
  type PriorityOption,
  type QuantityOption,
  type WorkTypeOption,
} from "./data/clientConfig";
import {
  THEME_PRESETS,
  getThemeStyle,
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

  const themePreset = THEME_PRESETS[activeTheme];
  const themeStyle = useMemo(() => getThemeStyle(activeTheme), [activeTheme]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          ...themeStyle,
          backgroundColor: "var(--surface)",
          color: "var(--ink)",
        }}
        className={`font-body min-h-screen overflow-x-clip antialiased ${themePreset.textureClass}`}
      >
        <PreviewBanner />
        <Navbar />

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
