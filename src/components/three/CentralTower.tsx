"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import HoloRing from "./HoloRing";

/** The massive central tower at the heart of the island. */
export default function CentralTower() {
  const topRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    if (topRef.current) topRef.current.rotation.y += dt * 0.4;
    if (coreRef.current) {
      const m = coreRef.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 1.6 + Math.sin(state.clock.elapsedTime * 1.5) * 0.5;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Base */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[6, 8, 2, 8]} />
        <meshStandardMaterial color="#1B263B" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Main shaft */}
      <mesh position={[0, 14, 0]}>
        <cylinderGeometry args={[3.2, 5, 24, 8]} />
        <meshStandardMaterial
          color="#22344f"
          metalness={0.85}
          roughness={0.25}
          emissive="#00B4D8"
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Vertical glowing light strips on the shaft */}
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 3.7, 14, Math.sin(a) * 3.7]}
            rotation={[0, -a, 0]}
          >
            <boxGeometry args={[0.18, 22, 0.4]} />
            <meshStandardMaterial
              color="#90E0EF"
              emissive="#90E0EF"
              emissiveIntensity={1.3}
            />
          </mesh>
        );
      })}

      {/* Glowing core strip */}
      <mesh ref={coreRef} position={[0, 14, 0]}>
        <cylinderGeometry args={[1.2, 1.6, 25, 16]} />
        <meshStandardMaterial
          color="#00B4D8"
          emissive="#00B4D8"
          emissiveIntensity={1.8}
          metalness={0.2}
          roughness={0.2}
        />
      </mesh>

      {/* Upper section */}
      <mesh position={[0, 28, 0]}>
        <cylinderGeometry args={[2.2, 3.2, 6, 8]} />
        <meshStandardMaterial color="#2a3f5f" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Holographic spire crown */}
      <mesh ref={topRef} position={[0, 34, 0]}>
        <icosahedronGeometry args={[2.4, 0]} />
        <meshStandardMaterial
          color="#90E0EF"
          emissive="#90E0EF"
          emissiveIntensity={1.4}
          transparent
          opacity={0.85}
          metalness={0.3}
          roughness={0.1}
          wireframe
        />
      </mesh>

      {/* Beacon light */}
      <pointLight position={[0, 36, 0]} color="#90E0EF" intensity={3} distance={60} />

      {/* Floating holo rings around the shaft */}
      <group position={[0, 8, 0]}>
        <HoloRing radius={7} color="#00B4D8" y={0} opacity={0.4} speed={0.2} />
      </group>
      <group position={[0, 20, 0]}>
        <HoloRing radius={5} color="#90E0EF" y={0} opacity={0.35} speed={-0.25} />
      </group>
    </group>
  );
}
