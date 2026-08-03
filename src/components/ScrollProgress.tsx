import { motion, useScroll, useSpring } from "framer-motion";

/** Barra de progresso de scroll fixa no topo. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, var(--primary), var(--secondary))",
        boxShadow: "0 0 18px var(--primary-glow)",
      }}
      aria-hidden="true"
    />
  );
}
