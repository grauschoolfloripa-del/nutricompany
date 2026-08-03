import { motion } from "framer-motion";
import { Flame, Activity, Layers, TrendingUp } from "lucide-react";
import { waLink } from "../data/site";
import { fadeUp, viewportOnce } from "../lib/motion";
import LazyVideo from "../components/LazyVideo";
import Particles from "../components/Particles";

const points = [
  {
    icon: TrendingUp,
    title: "Força e potência",
    text: "Aumenta a disponibilidade de ATP: mais repetições, mais carga, mais evolução a cada semana.",
  },
  {
    icon: Layers,
    title: "Volume muscular",
    text: "Puxa água para dentro da célula, deixando o músculo mais cheio e favorecendo a hipertrofia.",
  },
  {
    icon: Activity,
    title: "Monohidratada / Creapure",
    text: "A forma mais estudada e eficaz do mundo. Sem necessidade de saturação — 3 a 5g por dia.",
  },
  {
    icon: Flame,
    title: "Para todo esporte",
    text: "Musculação, crossfit, corrida e explosão. Um dos poucos suplementos com eficácia comprovada.",
  },
];

export default function CreatineFeature() {
  return (
    <section
      id="creatina"
      className="section relative overflow-hidden py-24 sm:py-32"
    >
      {/* Fundo de partículas reativas ao scroll */}
      <Particles color="#23e0a4" count={80} className="opacity-60" />
      <div className="glow-radial pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] opacity-25" />

      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Texto (esquerda no desktop — espelhado em relação ao Whey) */}
          <div className="order-2 flex flex-col justify-center gap-6 lg:order-1 lg:py-16">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
            >
              <span className="eyebrow" style={{ color: "#23e0a4" }}>
                <span className="h-px w-6" style={{ background: "#23e0a4" }} />
                O suplemento mais estudado do planeta
              </span>
              <h3 className="display mt-3 text-4xl text-text sm:text-5xl">
                Creatina que{" "}
                <span style={{ color: "#23e0a4" }}>rende resultado</span>
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-text-dim">
                Se você treina pesado e quer ganhar força, a creatina é
                inegociável. Simples, segura e com resultado comprovado por
                milhares de estudos.
              </p>
            </motion.div>

            {points.map((p, i) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                transition={{ delay: i * 0.05 }}
                className="glass flex gap-4 rounded-card p-5"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-2 ring-1 ring-edge"
                  style={{ color: "#23e0a4" }}
                >
                  <p.icon className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-bold text-text">{p.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-text-dim">
                    {p.text}
                  </p>
                </div>
              </motion.div>
            ))}

            <motion.a
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              href={waLink("Olá! Quero comprar creatina. Qual vocês recomendam?")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-2 self-start"
              style={{ background: "#23e0a4", color: "#0a0a0b" }}
            >
              Quero minha creatina
            </motion.a>
          </div>

          {/* Vídeo — PINNED via sticky (2ª seção com pin) */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-24 lg:h-[calc(100svh-8rem)]">
            <div className="glass relative h-[52vh] overflow-hidden rounded-3xl lg:h-full">
              {/* VÍDEO CREATINA — substitua public/videos/creatina.mp4 pelo vídeo
                  do Google Flow (pó de creatina explodindo, câmera cinematográfica) */}
              <LazyVideo
                src="/videos/creatina.mp4"
                poster="/img/creatina-poster.jpg"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-bg/20" />
              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="display text-4xl text-text sm:text-5xl">
                  Creatina
                </h3>
                <p className="mt-1 text-sm text-text-dim">
                  Força · Potência · Volume
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
