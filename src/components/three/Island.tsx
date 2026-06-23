"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** The floating futuristic island base with a tapered underside. */
export default function Island() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.6;
    }
  });

  return (
    <group ref={group}>
      {/* Top platform */}
      <mesh receiveShadow position={[0, -0.5, 0]}>
        <cylinderGeometry args={[52, 52, 1.4, 64]} />
        <meshStandardMaterial
          color="#16263a"
          metalness={0.6}
          roughness={0.35}
        />
      </mesh>

      {/* Glowing rim */}
      <mesh position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[51, 52.6, 96]} />
        <meshBasicMaterial
          color="#00B4D8"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner deck */}
      <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[51, 64]} />
        <meshStandardMaterial
          color="#0f1f30"
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>

      {/* Tapered underside rock */}
      <mesh position={[0, -9, 0]}>
        <coneGeometry args={[46, 18, 48, 1, false]} />
        <meshStandardMaterial color="#0a1622" metalness={0.3} roughness={0.85} />
      </mesh>
      <mesh position={[0, -20, 0]}>
        <coneGeometry args={[22, 16, 32, 1, false]} />
        <meshStandardMaterial color="#081019" metalness={0.2} roughness={0.95} />
      </mesh>
    </group>
  );
}
