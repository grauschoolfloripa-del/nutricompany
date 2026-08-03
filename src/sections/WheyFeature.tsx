import { motion } from "framer-motion";
import { Dumbbell, FlaskConical, Zap, Droplets } from "lucide-react";
import { waLink } from "../data/site";
import { fadeUp, viewportOnce } from "../lib/motion";
import LazyVideo from "../components/LazyVideo";

const points = [
  {
    icon: Dumbbell,
    title: "Recuperação e hipertrofia",
    text: "Proteína de alto valor biológico que acelera a recuperação muscular e potencializa o ganho de massa magra.",
  },
  {
    icon: FlaskConical,
    title: "Concentrado",
    text: "Ótimo custo-benefício, rico em proteínas e com pequenas quantidades de carbo e gordura. Ideal para o dia a dia.",
  },
  {
    icon: Zap,
    title: "Isolado",
    text: "Alta pureza, praticamente sem lactose e gordura. Absorção rápida para quem busca definição.",
  },
  {
    icon: Droplets,
    title: "Hidrolisado",
    text: "Pré-digerido para absorção ultrarrápida no pós-treino. O topo de linha da recuperação.",
  },
];

export default function WheyFeature() {
  return (
    <section id="whey" className="section relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Coluna do vídeo — PINNED via sticky */}
          <div className="lg:sticky lg:top-24 lg:h-[calc(100svh-8rem)]">
            <div className="glass relative h-[52vh] overflow-hidden rounded-3xl lg:h-full">
              {/* VÍDEO WHEY — substitua public/videos/whey.mp4 pelo vídeo do
                  Google Flow (pote de whey girando em estúdio, cinematográfico) */}
              <LazyVideo
                src="/videos/whey.mp4"
                poster="/img/whey-poster.jpg"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-bg/20" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="eyebrow">
                  <span className="h-px w-6 bg-primary" />
                  O queridinho da recuperação
                </span>
                <h3 className="display mt-2 text-4xl text-text sm:text-5xl">
                  Whey Protein
                </h3>
              </div>
            </div>
          </div>

          {/* Coluna do texto que rola ao lado */}
          <div className="flex flex-col justify-center gap-6 lg:py-16">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="text-lg leading-relaxed text-text-dim"
            >
              O whey é a base de qualquer suplementação séria. Ele entrega os
              aminoácidos essenciais que o seu músculo precisa para{" "}
              <span className="text-text">reconstruir mais forte</span> depois de
              cada treino. Aqui você encontra os três tipos — e a gente te ajuda a
              escolher o certo para o seu momento.
            </motion.p>

            {points.map((p, i) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                transition={{ delay: i * 0.05 }}
                className="glass flex gap-4 rounded-card p-5 transition-colors hover:border-primary/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-primary ring-1 ring-edge">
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
              href={waLink("Olá! Quero ajuda para escolher o whey ideal pra mim.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-2 self-start"
            >
              Escolher meu whey
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
