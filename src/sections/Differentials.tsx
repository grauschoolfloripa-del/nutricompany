import { motion } from "framer-motion";
import { ShieldCheck, BadgeCheck, Users, Store } from "lucide-react";
import { differentials } from "../data/site";
import { staggerContainer, fadeUp, viewportOnce } from "../lib/motion";
import SectionHeading from "../components/SectionHeading";

const icons = { ShieldCheck, BadgeCheck, Users, Store } as const;

export default function Differentials() {
  return (
    <section id="diferenciais" className="section relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Por que a Nutri Company"
          title={
            <>
              Mais que loja,
              <br />
              <span className="text-primary">seu suporte de treino</span>
            </>
          }
          subtitle="Procedência, conhecimento e agilidade. Do iniciante ao atleta, você é atendido por quem vive o esporte."
        />

        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {differentials.map((d) => {
            const Icon = icons[d.icon as keyof typeof icons];
            return (
              <motion.article
                key={d.title}
                variants={fadeUp}
                className="glass group relative overflow-hidden rounded-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-glow-sm"
              >
                <div className="glow-radial pointer-events-none absolute -right-10 -top-10 h-32 w-32 opacity-0 transition-opacity duration-500 group-hover:opacity-60" />
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-2 text-primary ring-1 ring-edge transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-[#0a0a0b]">
                  <Icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-text">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-dim">
                  {d.text}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
