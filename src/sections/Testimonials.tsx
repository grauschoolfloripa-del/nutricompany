import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "../data/site";
import { staggerContainer, fadeUp, viewportOnce } from "../lib/motion";
import SectionHeading from "../components/SectionHeading";

export default function Testimonials() {
  return (
    <section id="depoimentos" className="section relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Quem treina, recomenda"
            title={
              <>
                Nota <span className="text-primary">4,9</span> de quem
                <br />
                confia na gente
              </>
            }
          />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="glass flex items-center gap-3 rounded-full px-5 py-3"
          >
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 text-primary"
                  fill="currentColor"
                />
              ))}
            </div>
            <span className="text-sm text-text-dim">
              Avaliações Google & Facebook
            </span>
          </motion.div>
        </div>

        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              className="glass group relative flex flex-col rounded-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40"
            >
              <Quote className="h-7 w-7 text-primary/40" fill="currentColor" />
              <div className="mt-3 flex">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-primary"
                    fill="currentColor"
                  />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-text">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 border-t border-edge pt-4">
                <div className="text-sm font-bold text-text">{t.name}</div>
                <div className="text-xs text-text-dim">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
