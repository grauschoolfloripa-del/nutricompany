import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Props = {
  /** Cor de destaque da tampa/rótulo (hex). */
  accent?: string;
  /** Velocidade base de rotação. */
  spin?: number;
  hovered?: boolean;
};

/**
 * Pote de suplemento estilizado, gerado por geometria procedural
 * (sem GLTF externo). Gira lentamente e acelera no hover.
 */
export default function ProductJar({
  accent = "#b8ff2e",
  spin = 0.35,
  hovered = false,
}: Props) {
  const group = useRef<THREE.Group>(null);

  // Materiais memoizados
  const mats = useMemo(() => {
    return {
      body: new THREE.MeshStandardMaterial({
        color: "#111214",
        metalness: 0.35,
        roughness: 0.35,
      }),
      lid: new THREE.MeshStandardMaterial({
        color: accent,
        metalness: 0.5,
        roughness: 0.25,
        emissive: new THREE.Color(accent),
        emissiveIntensity: 0.25,
      }),
      label: new THREE.MeshStandardMaterial({
        color: "#0a0a0b",
        metalness: 0.2,
        roughness: 0.5,
      }),
      ring: new THREE.MeshStandardMaterial({
        color: accent,
        emissive: new THREE.Color(accent),
        emissiveIntensity: 0.9,
        metalness: 0.6,
        roughness: 0.2,
      }),
    };
  }, [accent]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const target = hovered ? spin * 3.2 : spin;
    group.current.rotation.y += delta * target;
    // leve balanço
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      hovered ? 0.08 : 0,
      0.08
    );
  });

  return (
    <group ref={group} rotation={[0.1, 0, 0]}>
      {/* Corpo */}
      <mesh material={mats.body} castShadow>
        <cylinderGeometry args={[0.95, 0.95, 2.1, 64]} />
      </mesh>

      {/* Rótulo (banda escura) */}
      <mesh material={mats.label} position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.962, 0.962, 1.15, 64, 1, true]} />
      </mesh>

      {/* Anéis neon do rótulo */}
      <mesh material={mats.ring} position={[0, 0.53, 0]}>
        <torusGeometry args={[0.965, 0.012, 12, 80]} />
      </mesh>
      <mesh material={mats.ring} position={[0, -0.63, 0]}>
        <torusGeometry args={[0.965, 0.012, 12, 80]} />
      </mesh>

      {/* Tampa */}
      <mesh material={mats.lid} position={[0, 1.16, 0]} castShadow>
        <cylinderGeometry args={[1.0, 1.0, 0.32, 64]} />
      </mesh>
      {/* Nervuras da tampa */}
      <mesh material={mats.lid} position={[0, 1.34, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.06, 64]} />
      </mesh>
    </group>
  );
}
