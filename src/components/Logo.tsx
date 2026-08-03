import { Zap } from "lucide-react";
import { site } from "../data/site";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label={site.name}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-[#0a0a0b] shadow-glow-sm transition-transform duration-300 group-hover:scale-105">
        <Zap className="h-5 w-5" strokeWidth={2.6} fill="currentColor" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="display block text-xl tracking-tight text-text">
            NUTRI<span className="text-primary">COMPANY</span>
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-text-dim">
            Nutrição Esportiva
          </span>
        </span>
      )}
    </a>
  );
}
