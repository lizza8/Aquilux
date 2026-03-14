"use client";

import { useMemo, useRef } from "react";
import { Mesh } from "three";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type PodModelProps = {
  accentColor?: string;
};

export function PodModel({ accentColor = "#00F5FF" }: PodModelProps) {
  const podRef = useRef<Mesh>(null);

  const geometry = useMemo(() => new THREE.CapsuleGeometry(1.2, 1.8, 12, 24), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#10121f",
        metalness: 0.65,
        roughness: 0.2,
        emissive: new THREE.Color(accentColor),
        emissiveIntensity: 0.3
      }),
    [accentColor]
  );

  useFrame(({ clock }) => {
    if (!podRef.current) return;
    podRef.current.rotation.y = clock.elapsedTime * 0.2;
    podRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.4) * 0.12;
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh ref={podRef} geometry={geometry} material={material} />
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[1.4, 0.05, 12, 64]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color="#0b0c15" metalness={0.8} roughness={0.1} />
      </mesh>
    </group>
  );
}
