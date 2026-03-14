"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type SubYachtProps = {
  accent?: string;
};

export function SubYacht({ accent = "#00E5FF" }: SubYachtProps) {
  const hullRef = useRef<THREE.Mesh>(null);
  const glassRef = useRef<THREE.Mesh>(null);

  const hullGeometry = useMemo(() => new THREE.CapsuleGeometry(1.6, 2.6, 12, 28), []);
  const deckGeometry = useMemo(() => new THREE.CylinderGeometry(0.9, 1.1, 0.9, 32), []);
  const glassGeometry = useMemo(() => new THREE.SphereGeometry(0.7, 32, 32), []);

  const hullMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0b1424",
        metalness: 0.8,
        roughness: 0.2,
        emissive: new THREE.Color(accent),
        emissiveIntensity: 0.25
      }),
    [accent]
  );

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#eaf4ff",
        roughness: 0.1,
        metalness: 0,
        transmission: 0.85,
        thickness: 1.2,
        ior: 1.3,
        transparent: true,
        opacity: 0.7,
        clearcoat: 1,
        clearcoatRoughness: 0.1
      }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (hullRef.current) {
      hullRef.current.rotation.y = t * 0.2;
      hullRef.current.rotation.x = Math.sin(t * 0.4) * 0.1;
    }
    if (glassRef.current) {
      glassRef.current.rotation.y = -t * 0.1;
    }
  });

  return (
    <group position={[0, -0.2, 0]}>
      <mesh ref={hullRef} geometry={hullGeometry} material={hullMaterial} />
      <mesh geometry={deckGeometry} position={[0, 0.9, 0]}>
        <meshStandardMaterial color="#0f1c2f" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh ref={glassRef} geometry={glassGeometry} material={glassMaterial} position={[0, 1.2, 0]} />
      <mesh position={[0, -0.3, 0]}>
        <torusGeometry args={[1.9, 0.04, 16, 64]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}
