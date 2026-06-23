"use client";

import { useRef, useState, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/store/useExperience";

interface StructureProps {
  id: string;
  position: [number, number, number];
  color: string;
  onClick: () => void;
  children: ReactNode;
  emissiveBase?: number;
}

/**
 * A clickable, hover-reactive structure. Wraps geometry children and animates
 * emissive intensity + scale on hover.
 */
export default function Structure({
  id,
  position,
  color,
  onClick,
  children,
  emissiveBase = 0.4,
}: StructureProps) {
  const group = useRef<THREE.Group>(null);
  const [local, setLocal] = useState(false);
  const setHovered = useExperience((s) => s.setHovered);

  useFrame(() => {
    if (!group.current) return;
    const target = local ? 1.08 : 1;
    group.current.scale.lerp(new THREE.Vector3(target, target, target), 0.12);
    group.current.traverse((o) => {
      const mesh = o as THREE.Mesh;
      const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (mat && mat.emissive) {
        const tgt = local ? 1.6 : emissiveBase;
        mat.emissiveIntensity += (tgt - mat.emissiveIntensity) * 0.12;
      }
    });
  });

  return (
    <group
      ref={group}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setLocal(true);
        setHovered(id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setLocal(false);
        setHovered(null);
        document.body.style.cursor = "auto";
      }}
    >
      {children}
      {/* invisible color carrier so children can read intent if needed */}
      <group userData={{ color }} />
    </group>
  );
}
