import { MessageCircle } from "lucide-react";
import { waLink } from "../data/site";

/** Botão flutuante fixo de WhatsApp, sempre visível. */
export default function WhatsAppFloat() {
  return (
    <a
      href={waLink("Olá! Vim pelo site e gostaria de saber mais sobre os suplementos.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-primary px-4 py-4 font-semibold text-[#0a0a0b] shadow-[0_10px_40px_-8px_var(--primary-glow)] transition-transform duration-300 hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary opacity-20" />
      <MessageCircle className="h-6 w-6" strokeWidth={2.4} />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm transition-all duration-300 group-hover:max-w-[140px] sm:inline">
        Fale conosco
      </span>
    </a>
  );
}
