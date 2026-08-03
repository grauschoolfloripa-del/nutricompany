import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import ProductJar from "./ProductJar";

type Props = {
  accent?: string;
  hovered?: boolean;
  className?: string;
};

/**
 * Wrapper do Canvas com iluminação de estúdio (key/fill/rim) — sem HDR
 * externo, para carregar rápido e funcionar offline. É lazy-carregado
 * pelos cards de categoria; no mobile trocamos por um render estático.
 */
export default function JarCanvas({ accent, hovered, className }: Props) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0.4, 4.6], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        {/* Iluminação de estúdio */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} castShadow />
        <directionalLight position={[-5, 2, -3]} intensity={1.1} color="#23e0a4" />
        <pointLight position={[0, -3, 2]} intensity={1.4} color={accent ?? "#b8ff2e"} />
        <spotLight
          position={[0, 5, -4]}
          angle={0.5}
          penumbra={1}
          intensity={1.4}
          color="#ffffff"
        />

        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.15} floatIntensity={0.5}>
            <ProductJar accent={accent} hovered={hovered} />
          </Float>
          <ContactShadows
            position={[0, -1.7, 0]}
            opacity={0.5}
            scale={7}
            blur={2.6}
            far={3}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
