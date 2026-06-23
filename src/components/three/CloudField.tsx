"use client";

import { useMemo } from "react";
import * as THREE from "three";

/** Procedural soft cloud texture (no external assets). */
function useCloudTexture() {
  return useMemo(() => {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    g.addColorStop(0, "rgba(200,225,240,0.9)");
    g.addColorStop(0.4, "rgba(150,195,225,0.4)");
    g.addColorStop(1, "rgba(120,170,210,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);
}

interface CloudFieldProps {
  count?: number;
  opacity?: number;
}

/** A field of soft billboard clouds the camera flies through during the intro. */
export default function CloudField({ count = 40, opacity = 1 }: CloudFieldProps) {
  const tex = useCloudTexture();

  const clouds = useMemo(() => {
    const arr: { pos: [number, number, number]; scale: number; rot: number }[] = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        pos: [
          (Math.random() - 0.5) * 120,
          5 + Math.random() * 45,
          10 + Math.random() * 90,
        ],
        scale: 18 + Math.random() * 26,
        rot: Math.random() * Math.PI,
      });
    }
    return arr;
  }, [count]);

  return (
    <group>
      {clouds.map((c, i) => (
        <sprite key={i} position={c.pos} scale={[c.scale, c.scale, 1]}>
          <spriteMaterial
            map={tex}
            transparent
            opacity={0.55 * opacity}
            depthWrite={false}
            blending={THREE.NormalBlending}
            color="#aecbe0"
          />
        </sprite>
      ))}
    </group>
  );
}
