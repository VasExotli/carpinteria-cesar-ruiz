import type { ThemeKey } from "./themePresets";

// ============================================================================
// CENTRALIZED CLIENT CONFIGURATION (3-Minute Re-Skin File)
// Cambia exclusivamente los valores de este archivo para adaptar la plantilla
// a cualquier carpintería metálica, cerramientos o reformas en España.
// ============================================================================

export type ServiceIconKey =
  | "layers"
  | "split"
  | "maximize"
  | "blinds"
  | "door"
  | "wrench";

export type WorkTypeOption =
  | "Ventanas"
  | "Cerramiento terraza"
  | "Mosquiteras / Persianas"
  | "Reparación";

export type PriorityOption =
  | "Aislamiento frío/ruido"
  | "Acabado Bicolor"
  | "Estándar";

export type QuantityOption =
  | "1–2 unidades"
  | "3–5 ventanas"
  | "Vivienda completa";

export interface ClientService {
  id: string;
  code: string;
  specTag: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  configuratorWorkType: WorkTypeOption;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string[];
}

export interface ClientTestimonial {
  quote: string;
  context: string;
  authorLabel: string;
  featured?: boolean;
}

export type ArchitecturalVisualKind = "hero-elevation" | "thermal-section";

export interface ClientImageSlot {
  /** Sustituye null por una ruta local (ej. "./images/taller.jpg") para mostrar foto real */
  src: string | null;
  visualKind: ArchitecturalVisualKind;
  alt: string;
  recommendedSize: string;
  unsplashQuery: string;
  label: string;
}

export interface ClientConfig {
  /** Presets disponibles: "anodized-architect" | "midnight-glazing" | "warm-reforma" */
  theme: ThemeKey;
  businessName: string;
  shortName: string;
  monogram: string;
  tagline: string;
  city: string;
  zoneLabel: string;
  foundedNote: string;
  heroHeadlineLines: string[];
  heroSubheadline: string;
  heroTrustPills: string[];
  heroImageCaption: string;
  phonePrimaryDisplay: string;
  phonePrimaryHref: string;
  phoneSecondaryDisplay: string;
  phoneSecondaryHref: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  address: string;
  openingHours: { days: string; hours: string }[];
  hoursNote: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  marqueeSpecs: string[];
  servicesSection: {
    index: string;
    title: string;
    subtitle: string;
  };
  services: ClientService[];
  configurator: {
    index: string;
    title: string;
    subtitle: string;
    workTypes: WorkTypeOption[];
    priorities: PriorityOption[];
    quantities: QuantityOption[];
  };
  processSection: {
    index: string;
    title: string;
    subtitle: string;
    differentiators: { title: string; detail: string }[];
    steps: ProcessStep[];
  };
  reviewsSummary: {
    index: string;
    /** Pon en true solo cuando se conecten reseñas verificadas con recuento real */
    showRatingBadge: boolean;
    ratingValue: string;
    reviewCount: number;
    sectionTitle: string;
    sectionSubtitle: string;
    googleMapsUrl: string;
  };
  testimonials: ClientTestimonial[];
  locationSection: {
    index: string;
    title: string;
    subtitle: string;
  };
  images: {
    hero: ClientImageSlot;
    workshop: ClientImageSlot;
  };
  legal: {
    legalEntity: string;
    nifPlaceholder: string;
    address: string;
    email: string;
  };
}

export const clientConfig: ClientConfig = {
  theme: "anodized-architect",
  businessName: "Carpintería de Aluminio César Ruiz",
  shortName: "César Ruiz",
  monogram: "CR",
  tagline: "Fabricación, instalación y reparación a medida en Valladolid",
  city: "Valladolid",
  zoneLabel: "Calle Azalea, 24 · Nave 4 · Polígono San Cristóbal",
  foundedNote: "Más de 40 años de oficio en Valladolid",
  heroHeadlineLines: [
    "Carpintería de aluminio a medida en Valladolid:",
    "aislamiento real y fabricación propia",
  ],
  heroSubheadline:
    "Fabricamos e instalamos ventanas de aluminio con Rotura de Puente Térmico, PVC, acabados bicolor, cerramientos de terraza y mosquiteras desde nuestro taller en Nave 4 (Calle Azalea, 24) para viviendas y comunidades de Valladolid.",
  heroTrustPills: [
    "Fabricación propia en Nave 4",
    "Ventanas Bicolor",
    "Medición y presupuesto sin compromiso",
  ],
  heroImageCaption: "SERIE RPT · DOBLE Y TRIPLE VIDRIO · ACABADO BICOLOR",
  phonePrimaryDisplay: "+34 679 46 23 90",
  phonePrimaryHref: "tel:+34679462390",
  phoneSecondaryDisplay: "983 21 25 57",
  phoneSecondaryHref: "tel:+34983212557",
  whatsappNumber: "34679462390",
  whatsappDefaultMessage:
    "Hola, me gustaría solicitar medición y presupuesto sin compromiso para carpintería de aluminio en Valladolid.",
  address: "Calle Azalea, 24, Nave 4, 47012 Valladolid",
  openingHours: [
    { days: "Lunes a jueves", hours: "08:30 – 15:30" },
    { days: "Viernes", hours: "08:30 – 14:00" },
    { days: "Sábados y domingos", hours: "Cerrado" },
  ],
  hoursNote: "Desplazamiento a domicilio para toma de medidas con cita previa.",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Carpinteria+de+Aluminio+Cesar+Ruiz+Calle+Azalea+24+Valladolid",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Calle+Azalea+24+47012+Valladolid+Espa%C3%B1a&t=&z=16&ie=UTF8&iwloc=&output=embed",
  marqueeSpecs: [
    "Rotura de Puente Térmico",
    "Doble y Triple Acristalamiento",
    "Ventanas Bicolor",
    "Mosquiteras a Medida",
    "Fabricación Propia en Valladolid",
    "Presupuesto Sin Compromiso",
  ],
  servicesSection: {
    index: "01",
    title: "Soluciones de carpintería fabricadas a medida",
    subtitle:
      "Trabajamos cada hueco al milímetro en nuestro taller de Valladolid para reducir pérdidas térmicas, frenar el ruido exterior y respetar la estética de tu comunidad.",
  },
  services: [
    {
      id: "ventanas-rpt-pvc",
      code: "01",
      specTag: "ALUMINIO RPT / PVC",
      title: "Ventanas de aluminio y PVC",
      description:
        "Perfiles con Rotura de Puente Térmico, hojas oscilobatientes o correderas y vidrios bajo emisivos para aislar del frío y el ruido de Valladolid.",
      icon: "layers",
      configuratorWorkType: "Ventanas",
    },
    {
      id: "ventanas-bicolor",
      code: "02",
      specTag: "DOBLE ACABADO",
      title: "Ventanas Bicolor",
      description:
        "Un tono exterior que respeta la fachada de tu comunidad de vecinos y otro interior acorde a la decoración y madera de tu vivienda.",
      icon: "split",
      configuratorWorkType: "Ventanas",
    },
    {
      id: "cerramientos",
      code: "03",
      specTag: "TERRAZAS Y GALERÍAS",
      title: "Cerramientos de terrazas, porches y galerías",
      description:
        "Gana metros útiles todo el año con estructuras estancas, perfiles minimalistas y acristalamiento adaptado a orientación y viento.",
      icon: "maximize",
      configuratorWorkType: "Cerramiento terraza",
    },
    {
      id: "mosquiteras-persianas",
      code: "04",
      specTag: "CONFORT Y PROTECCIÓN",
      title: "Mosquiteras a medida y persianas térmicas",
      description:
        "Mosquiteras enrollables, correderas o plisadas y lamas de aluminio térmico con cajón aislado para evitar filtraciones de aire.",
      icon: "blinds",
      configuratorWorkType: "Mosquiteras / Persianas",
    },
    {
      id: "puertas-mamparas-cierres",
      code: "05",
      specTag: "ACCESO Y BAÑO",
      title: "Puertas de aluminio, mamparas y cierres metálicos",
      description:
        "Puertas de portal, accesos a locales, mamparas de baño a medida y cierres resistentes diseñados para uso diario intensivo.",
      icon: "door",
      configuratorWorkType: "Cerramiento terraza",
    },
    {
      id: "reparacion-mantenimiento",
      code: "06",
      specTag: "SERVICIO TÉCNICO",
      title: "Reparación, ajustes y mantenimiento de carpintería",
      description:
        "Regulación de bisagras, cambio de rodamientos en correderas, sustitución de juntas, manillas y reparación de persianas atascadas.",
      icon: "wrench",
      configuratorWorkType: "Reparación",
    },
  ],
  configurator: {
    index: "02",
    title: "Configura tu solicitud de medición por WhatsApp",
    subtitle:
      "Elige el tipo de trabajo, tu prioridad técnica y el volumen aproximado. Generamos el mensaje listo para enviarlo directo al taller.",
    workTypes: [
      "Ventanas",
      "Cerramiento terraza",
      "Mosquiteras / Persianas",
      "Reparación",
    ],
    priorities: ["Aislamiento frío/ruido", "Acabado Bicolor", "Estándar"],
    quantities: ["1–2 unidades", "3–5 ventanas", "Vivienda completa"],
  },
  processSection: {
    index: "03",
    title: "De nuestro taller a tu vivienda",
    subtitle:
      "Sin intermediarios ni medidas estándar: cortamos, ensamblamos y regulamos cada carpintería en Nave 4 antes de acudir a tu domicilio.",
    differentiators: [
      {
        title: "Fabricación propia en Nave 4",
        detail:
          "Taller propio en Calle Azalea, 24 (Polígono San Cristóbal) con control directo de cortes, escuadras y sellados.",
      },
      {
        title: "Asesoramiento real sin comerciales",
        detail:
          "Te atiende directamente un profesional del oficio que evalúa cámara de aire, cajón de persiana y orientación.",
      },
      {
        title: "Especialistas en acabado Bicolor",
        detail:
          "Más de 200 acabados RAL e imitación madera para combinar fachada comunitaria e interior de vivienda.",
      },
      {
        title: "Más de 40 años en Valladolid",
        detail:
          "Trayectoria desde 1978 instalando y reparando carpintería de aluminio y PVC en toda la ciudad y alfoz.",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Medición técnica en domicilio",
        summary:
          "Visitamos tu piso o chalet en Valladolid sin compromiso para medir cada hueco, revisar desplomes y comprobar el estado de persianas y alféizares.",
        details: [
          "Valoración de aislamiento térmico y acústico según orientación",
          "Confirmación de color exterior de comunidad y acabado interior",
          "Presupuesto cerrado y detallado por escrito",
        ],
      },
      {
        number: "02",
        title: "Fabricación propia a medida",
        summary:
          "Mecanizamos y montamos tus ventanas, cerramientos o mosquiteras en nuestro taller de Calle Azalea, 24 con perfiles de aluminio RPT o PVC.",
        details: [
          "Corte de precisión y ensamblaje de marcos y hojas",
          "Acristalamiento doble o triple con cámara y bajo emisivo",
          "Ajuste previo de herrajes oscilobatientes y rodamientos",
        ],
      },
      {
        number: "03",
        title: "Instalación limpia y garantizada",
        summary:
          "Retiramos la carpintería antigua protegiendo suelos y mobiliario, sellamos perimetralmente para evitar puentes térmicos y ajustamos cada cierre.",
        details: [
          "Sellado con espuma aislante y silicona neutra exterior",
          "Regulación fina de cierres y comprobación de estanqueidad",
          "Retirada de restos y explicación de mantenimiento",
        ],
      },
    ],
  },
  reviewsSummary: {
    index: "04",
    showRatingBadge: false,
    ratingValue: "",
    reviewCount: 0,
    sectionTitle: "Trabajos avalados por nuestros clientes en Valladolid",
    sectionSubtitle:
      "Opiniones reales centradas en lo que importa tras la instalación: ajuste preciso, reducción de ruido y remate limpio.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Carpinteria+de+Aluminio+Cesar+Ruiz+Calle+Azalea+24+Valladolid",
  },
  testimonials: [
    {
      quote:
        "Instalación de ventanas y mosquiteras a medida con acabado impecable",
      context: "Ventanas y mosquiteras a medida · Valladolid",
      authorLabel: "Cliente en Valladolid",
      featured: true,
    },
    {
      quote:
        "Muy buena atención desde la medición hasta el remate final. Se nota de inmediato el cambio en aislamiento acústico frente al ruido de la calle.",
      context: "Sustitución de ventanas con doble acristalamiento",
      authorLabel: "Cliente en Valladolid",
    },
    {
      quote:
        "Materiales de primera calidad y cumplimiento exacto con el color exterior de la comunidad manteniendo el interior en blanco.",
      context: "Carpintería de aluminio Bicolor con RPT",
      authorLabel: "Cliente en Valladolid",
    },
  ],
  locationSection: {
    index: "05",
    title: "Taller y atención directa en Valladolid",
    subtitle:
      "Atendemos en nuestra nave del Polígono San Cristóbal y nos desplazamos a domicilio por toda la capital y provincia.",
  },
  images: {
    hero: {
      // Para mostrar fotografía real del cliente, asigna aquí "./images/tu-foto.jpg"
      src: "./images/cerramiento-terraza.jpg",
      visualKind: "hero-elevation",
      alt: "Cerramiento de terraza y porche en aluminio blanco a medida instalado en Valladolid",
      recommendedSize: "1200 × 900 px (4:3)",
      unsplashQuery: "modern architectural black aluminum frame window living room daylight",
      label: "Cerramiento de terraza · Aluminio a medida",
    },
    workshop: {
      // Para mostrar fotografía real del taller o perfil, asigna aquí "./images/tu-perfil.jpg"
      src: "./images/ventanas-persianas.jpg",
      visualKind: "thermal-section",
      alt: "Ventanas de aluminio blanco con persianas térmicas y mosquiteras instaladas a medida en vivienda",
      recommendedSize: "1200 × 900 px (4:3)",
      unsplashQuery: "aluminum window profile cross section architectural hardware",
      label: "Ventanas RPT · Persianas y mosquiteras",
    },
  },
  legal: {
    legalEntity: "Carpintería de Aluminio César Ruiz",
    nifPlaceholder: "Pendiente de NIF/CIF",
    address: "Calle Azalea, 24, Nave 4, 47012 Valladolid",
    email: "carpinteriaruizfuente@gmail.com",
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? clientConfig.whatsappDefaultMessage;
  return `https://wa.me/${clientConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildConfiguratorMessage(
  workType: WorkTypeOption,
  priority: PriorityOption,
  quantity: QuantityOption
): string {
  return `Hola, me gustaría solicitar medición y presupuesto sin compromiso en Valladolid. Trabajo: ${workType}. Prioridad: ${priority}. Cantidad aproximada: ${quantity}.`;
}
