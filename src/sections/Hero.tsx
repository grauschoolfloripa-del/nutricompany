import { ArrowRight, MessageCircle, ChevronDown } from "lucide-react";
import { waLink, stats } from "../data/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="section grain relative flex h-[100dvh] min-h-[600px] flex-col items-center justify-start overflow-hidden pt-28 sm:justify-center sm:pt-0"
    >
      {/* VÍDEO DE FUNDO — /videos/hero.mp4 é VERTICAL (9:16).
          - Mobile: object-cover preenche a tela inteira (h-[100dvh]).
          - Desktop: o vídeo vertical fica centralizado (object-contain, sem
            esticar) e as laterais do widescreen são preenchidas por uma cópia
            desfocada + gradientes, sem distorcer o vídeo. */}
      <div className="absolute inset-0">
        {/* Preenchimento ambiente desfocado — só no desktop (evita 2º decode no mobile) */}
        <video
          aria-hidden="true"
          className="absolute inset-0 hidden h-full w-full scale-125 object-cover opacity-50 blur-3xl lg:block"
          src="/videos/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        {/* Vídeo principal: cover no mobile, contain centralizado no desktop */}
        <video
          className="absolute inset-0 mx-auto h-full w-full object-cover lg:object-contain"
          src="/videos/hero.mp4"
          poster="/videos/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Gradientes laterais para fundir a moldura no widescreen (desktop) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-bg via-bg/40 to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-bg via-bg/40 to-transparent lg:block" />
      </div>

      {/* Overlays de gradiente escuro para legibilidade */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/40 to-bg" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-transparent" />
      <div className="glow-radial absolute -bottom-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 opacity-40" />

      {/* Conteúdo */}
      <div className="container-x relative z-10 text-center">
        <span className="eyebrow mx-auto justify-center animate-pulse-glow">
          <span className="h-px w-6 bg-primary" />
          Suplementos · Florianópolis / Trindade
        </span>

        <h1 className="display mx-auto mt-5 max-w-5xl text-[12vw] leading-[0.9] text-text sm:mt-6 sm:text-7xl md:text-8xl lg:text-[7.5rem]">
          Sua melhor
          <br />
          performance
          <br />
          <span className="text-primary text-glow">começa aqui</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm text-text-dim sm:mt-7 sm:text-lg">
          Suplementação de alta qualidade com marcas nacionais e importadas de
          procedência. Whey, creatina, pré-treino e muito mais — com atendimento
          que entende de treino.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row">
          <a href="#categorias" className="btn btn-primary w-full sm:w-auto">
            Ver Produtos
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost w-full sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Falar no WhatsApp
          </a>
        </div>

        {/* Stats rápidas */}
        <div className="mx-auto mt-9 grid max-w-2xl grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-4 sm:gap-4">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl px-3 py-4">
              <div className="display text-3xl text-primary">
                {s.value}
                {s.suffix ?? ""}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-wider text-text-dim">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <ChevronDown className="h-6 w-6 animate-scroll-hint text-primary" />
      </div>
    </section>
  );
}
