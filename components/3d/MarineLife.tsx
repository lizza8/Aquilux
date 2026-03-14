"use client";

import { useEffect, useMemo, useRef } from "react";
import { InstancedMesh } from "three";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type MarineLifeProps = {
  count?: number;
};

export function MarineLife({ count = 24 }: MarineLifeProps) {
  const meshRef = useRef<InstancedMesh>(null);
  const [positions, speeds] = useMemo(() => {
    const pos: THREE.Vector3[] = [];
    const vel: number[] = [];
    for (let i = 0; i < count; i += 1) {
      pos.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.2) * 4,
          (Math.random() - 0.5) * 4
        )
      );
      vel.push(0.2 + Math.random() * 0.5);
    }
    return [pos, vel];
  }, [count]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i += 1) {
      const position = positions[i];
      dummy.position.set(position.x, position.y, position.z);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      dummy.scale.setScalar(0.12 + Math.random() * 0.2);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, positions]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i += 1) {
      const position = positions[i];
      position.x += Math.sin(clock.elapsedTime * speeds[i]) * 0.0008;
      position.y += Math.cos(clock.elapsedTime * speeds[i]) * 0.0006;
      position.z += Math.sin(clock.elapsedTime * speeds[i] * 0.5) * 0.0007;
      dummy.position.set(position.x, position.y, position.z);
      dummy.rotation.y = clock.elapsedTime * speeds[i];
      dummy.scale.setScalar(0.12 + (i % 5) * 0.04);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <coneGeometry args={[0.2, 0.6, 12]} />
      <meshStandardMaterial color="#8fe9ff" emissive="#1ea7ff" emissiveIntensity={0.4} />
    </instancedMesh>
  );
}
