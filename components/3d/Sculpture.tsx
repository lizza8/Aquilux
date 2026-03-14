"use client";

import { Mesh, Vector3 } from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";

type SculptureProps = {
  accent: string;
  secondary: string;
  feed: { x: number; y: number; pulse: number };
  heartbeat: number;
  mobileMode?: boolean;
  quality: number;
};

export default function Sculpture({
  accent,
  secondary,
  feed,
  heartbeat,
  mobileMode,
  quality,
}: SculptureProps) {
  const meshRef = useRef<Mesh>(null);
  const glowRef = useRef<Mesh>(null);
  const { viewport } = useThree();

  const baseScale = useMemo(() => new Vector3(1.2, 1.2, 1.2), []);

  useFrame((state, delta) => {
    if (!meshRef.current || !glowRef.current) return;
    if (quality < 0.8 && Math.floor(state.clock.elapsedTime * 10) % 2 !== 0) {
      return;
    }

    const time = state.clock.elapsedTime;
    const pointer = state.pointer;
    const x = mobileMode ? feed.x : pointer.x;
    const y = mobileMode ? feed.y : pointer.y;

    const pulse =
      Math.sin(time * (mobileMode ? 1.4 : 2.2)) * 0.15 +
      heartbeat * 0.6 +
      feed.pulse * 0.3;

    meshRef.current.rotation.x = time * 0.2 + y * 0.5;
    meshRef.current.rotation.y = time * 0.3 + x * 0.6;
    meshRef.current.position.y = Math.sin(time) * 0.1 + y * 0.2;

    glowRef.current.scale.setScalar(baseScale.x + pulse);
    glowRef.current.position.z = Math.sin(time * 0.5) * 0.2;

    const material = meshRef.current.material as any;
    material.emissiveIntensity = 0.6 + pulse * 1.8;
  });

  return (
    <group scale={viewport.width < 6 ? 0.9 : 1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.2, 3]} />
        <meshPhysicalMaterial
          color="#0a0a0f"
          roughness={0.25}
          metalness={0.7}
          emissive={accent}
          emissiveIntensity={0.6}
          clearcoat={1}
          transmission={0.7}
          thickness={0.6}
        />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.4, 64, 64]} />
        <meshStandardMaterial
          color={accent}
          emissive={secondary}
          emissiveIntensity={1.2}
          transparent
          opacity={0.2}
        />
      </mesh>
      <Sparkles
        count={mobileMode ? 22 : 48}
        scale={3}
        size={mobileMode ? 2 : 3}
        speed={0.4}
        color={accent}
      />
    </group>
  );
}
