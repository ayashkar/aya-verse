"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HoloRingProps {
  radius?: number;
  color?: string;
  speed?: number;
  y?: number;
  opacity?: number;
}

/** A slowly rotating holographic ground ring. */
export default function HoloRing({
  radius = 6,
  color = "#00B4D8",
  speed = 0.3,
  y = 0.05,
  opacity = 0.5,
}: HoloRingProps) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
      <ringGeometry args={[radius * 0.92, radius, 64]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}
