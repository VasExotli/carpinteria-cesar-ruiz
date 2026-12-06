import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "../data/clientConfig";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-50 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#09090B] shadow-lg transition-transform hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
