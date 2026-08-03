import { brands } from "../data/site";

/** Faixa/carrossel infinito de logos das marcas parceiras (placeholders). */
export default function Brands() {
  const row = [...brands, ...brands]; // duplicado p/ loop contínuo
  return (
    <section className="section relative border-y border-edge bg-surface/40 py-12">
      <div className="container-x mb-8 flex flex-col items-center gap-2 text-center">
        <span className="eyebrow">
          <span className="h-px w-6 bg-primary" />
          Marcas parceiras
        </span>
        <p className="text-sm text-text-dim">
          Trabalhamos com as principais marcas nacionais e importadas do mercado
        </p>
      </div>

      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-4">
          {row.map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="glass flex h-16 min-w-[180px] items-center justify-center rounded-xl px-8"
            >
              {/* PLACEHOLDER DE LOGO — troque pelo <img> do logo da marca */}
              <span className="display whitespace-nowrap text-xl text-text-dim/80">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
