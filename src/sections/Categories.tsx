import { lazy, Suspense, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { categories, waLink, type Category } from "../data/site";
import { useIsMobile } from "../lib/useIsMobile";
import SectionHeading from "../components/SectionHeading";

/**
 * Cada card revela a si mesmo ao entrar na viewport (com leve stagger por
 * índice). Antes o reveal ficava no container do grid inteiro — que no mobile
 * é ~4× mais alto que a tela, então o limite `amount: 0.3` (30% do container
 * visível) NUNCA era atingido e os cards ficavam invisíveis (tela preta) na
 * produção. Revelar por card mantém o elemento-alvo pequeno e confiável.
 */
const cardReveal: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      delay: (i % 4) * 0.06,
    },
  }),
};

// R3F carregado sob demanda (só quando um card é focado no desktop)
const JarCanvas = lazy(() => import("../components/three/JarCanvas"));

function StaticJar({ accent }: { accent: string }) {
  // Fallback leve (CSS) para mobile e enquanto o canvas 3D não monta
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        className="h-24 w-16 rounded-[14px] rounded-t-md"
        style={{
          background: "linear-gradient(160deg,#1b1c1f,#0e0f11)",
          boxShadow: `inset 0 1px 0 rgba(255,255,255,.08)`,
        }}
      >
        <div
          className="mx-auto h-4 w-[68px] -translate-y-2 rounded-md"
          style={{ background: accent, boxShadow: `0 0 20px ${accent}` }}
        />
        <div className="mx-auto mt-2 h-10 w-[52px] rounded-sm bg-[#0a0a0b] ring-1 ring-white/5" />
      </div>
    </div>
  );
}

function CategoryCard({ cat, index }: { cat: Category; index: number }) {
  const [hover, setHover] = useState(false);
  const isMobile = useIsMobile();
  const accent = cat.accent ? "#b8ff2e" : "#23e0a4";
  const mount3D = hover && !isMobile;

  return (
    <motion.article
      custom={index}
      variants={cardReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="glass group relative flex flex-col overflow-hidden rounded-card p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-glow-sm"
    >
      <div className="glow-radial pointer-events-none absolute inset-x-0 -top-16 h-40 opacity-0 transition-opacity duration-500 group-hover:opacity-50" />

      {cat.accent && (
        <span className="absolute right-4 top-4 z-10 rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary ring-1 ring-primary/30">
          Mais vendido
        </span>
      )}

      {/* Palco do pote 3D */}
      <div className="relative mx-auto h-40 w-full">
        {mount3D ? (
          <Suspense fallback={<StaticJar accent={accent} />}>
            <JarCanvas accent={accent} hovered={hover} className="h-full w-full" />
          </Suspense>
        ) : (
          <StaticJar accent={accent} />
        )}
      </div>

      <h3 className="mt-3 text-lg font-bold leading-tight text-text">
        {cat.name}
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-text-dim">
        {cat.blurb}
      </p>

      <a
        href={waLink(`Olá! Quero consultar produtos de ${cat.name}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center justify-between gap-2 rounded-full bg-surface-2 px-4 py-2.5 text-sm font-semibold text-text ring-1 ring-edge transition-all duration-300 hover:bg-primary hover:text-[#0a0a0b]"
      >
        <span className="inline-flex items-center gap-2">
          <MessageCircle className="h-4 w-4" />
          Consultar no WhatsApp
        </span>
        <ArrowUpRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5" />
      </a>
    </motion.article>
  );
}

export default function Categories() {
  return (
    <section id="categorias" className="section relative overflow-x-clip py-24 sm:py-32">
      {/* max-w-full evita que o brilho (700px) vaze a largura da tela no mobile */}
      <div className="glow-radial pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] max-w-full -translate-x-1/2 opacity-20" />
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="Categorias"
          title={
            <>
              Tudo para o seu <span className="text-primary">objetivo</span>
            </>
          }
          subtitle="Passe o mouse nos potes para vê-los em 3D. Clique para consultar preço e disponibilidade no WhatsApp."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.slug} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
