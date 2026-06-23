"use client";

import { Html } from "@react-three/drei";
import type { District as DistrictData } from "@/lib/content";
import { useExperience } from "@/store/useExperience";
import Structure from "./Structure";
import HoloRing from "./HoloRing";

interface DistrictProps {
  data: DistrictData;
}

type Vec3 = [number, number, number];

/** Local (district-space) layout of sub-structures, per district type. */
function layout(id: string, count: number): Vec3[] {
  const out: Vec3[] = [];
  if (id === "contact") {
    // cards arranged vertically up the tall tower
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      out.push([Math.cos(angle) * 4.5, 8 + i * 4.5, Math.sin(angle) * 4.5]);
    }
    return out;
  }
  if (id === "universe") {
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const r = 6 + (i % 2) * 2.5;
      out.push([Math.cos(angle) * r, 2 + (i % 3) * 2.2, Math.sin(angle) * r]);
    }
    return out;
  }
  // default: ring on the ground
  const r = count <= 4 ? 5 : 6.5;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.PI / 6;
    out.push([Math.cos(angle) * r, 0, Math.sin(angle) * r]);
  }
  return out;
}

function ItemMesh({ id, index, color }: { id: string; index: number; color: string }) {
  const emissive = color;
  switch (id) {
    case "identity":
      // pillars
      return (
        <>
          <mesh position={[0, 3, 0]}>
            <cylinderGeometry args={[0.6, 0.7, 6, 6]} />
            <meshStandardMaterial color="#22344f" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 3, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 6.2, 12]} />
            <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0, 6.4, 0]}>
            <octahedronGeometry args={[0.7, 0]} />
            <meshStandardMaterial color="#90E0EF" emissive="#90E0EF" emissiveIntensity={0.6} />
          </mesh>
        </>
      );
    case "skills": {
      const h = 5 + (index % 3) * 2.5;
      return (
        <>
          <mesh position={[0, h / 2, 0]}>
            <boxGeometry args={[2.4, h, 2.4]} />
            <meshStandardMaterial color="#1B263B" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, h / 2, 1.21]}>
            <planeGeometry args={[1.8, h * 0.8]} />
            <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0, h + 0.4, 0]}>
            <boxGeometry args={[1, 0.8, 1]} />
            <meshStandardMaterial color="#90E0EF" emissive="#90E0EF" emissiveIntensity={0.5} />
          </mesh>
        </>
      );
    }
    case "fia": {
      const h = 12 + (index % 2) * 5;
      return (
        <>
          <mesh position={[0, h / 2, 0]}>
            <boxGeometry args={[3, h, 3]} />
            <meshStandardMaterial color="#22344f" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh position={[0, h / 2, 1.52]}>
            <planeGeometry args={[2.2, h * 0.85]} />
            <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[0, h + 0.6, 0]}>
            <coneGeometry args={[1.6, 2, 4]} />
            <meshStandardMaterial color="#90E0EF" emissive="#90E0EF" emissiveIntensity={0.6} />
          </mesh>
        </>
      );
    }
    case "ar":
      return (
        <>
          <mesh position={[0, 1.4, 0]}>
            <cylinderGeometry args={[2, 2.2, 2.8, 16]} />
            <meshStandardMaterial color="#dfe9f2" metalness={0.6} roughness={0.2} />
          </mesh>
          <mesh position={[0, 3, 0]}>
            <sphereGeometry args={[2, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#cfe6f5"
              metalness={0.3}
              roughness={0.05}
              transparent
              opacity={0.55}
            />
          </mesh>
          <mesh position={[0, 3.2, 0]}>
            <icosahedronGeometry args={[0.9, 0]} />
            <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.7} wireframe />
          </mesh>
        </>
      );
    case "universe":
      return (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[2.2, 2.2, 0.4, 6]} />
            <meshStandardMaterial color="#1B263B" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2, 2.3, 6]} />
            <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <dodecahedronGeometry args={[0.9, 0]} />
            <meshStandardMaterial color="#90E0EF" emissive="#90E0EF" emissiveIntensity={0.6} />
          </mesh>
        </>
      );
    case "contact":
      return (
        <mesh>
          <boxGeometry args={[3, 1.8, 0.2]} />
          <meshStandardMaterial
            color="#1B263B"
            emissive={emissive}
            emissiveIntensity={0.5}
            metalness={0.4}
            roughness={0.3}
            transparent
            opacity={0.92}
          />
        </mesh>
      );
    default:
      return (
        <mesh>
          <boxGeometry args={[2, 4, 2]} />
          <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.4} />
        </mesh>
      );
  }
}

export default function District({ data }: DistrictProps) {
  const focusDistrict = useExperience((s) => s.focusDistrict);
  const openPanelItem = useExperience((s) => s.openPanelItem);
  const focusedDistrict = useExperience((s) => s.focusedDistrict);
  const isFocused = focusedDistrict === data.id;

  const positions = layout(data.id, data.items.length);

  // Contact tower core (the tallest structure)
  const contactCore = data.id === "contact";

  return (
    <group position={data.position}>
      {/* District ground glow */}
      <HoloRing radius={data.id === "fia" || data.id === "universe" ? 11 : 9} color={data.color} opacity={0.3} speed={0.15} />

      {contactCore && (
        <mesh position={[0, 18, 0]} onClick={(e) => { e.stopPropagation(); focusDistrict(data.id); }}>
          <cylinderGeometry args={[2, 3, 36, 8]} />
          <meshStandardMaterial color="#22344f" metalness={0.9} roughness={0.2} emissive={data.color} emissiveIntensity={0.25} />
        </mesh>
      )}

      {/* District label (hidden once focused) */}
      {!isFocused && (
        <Html position={[0, contactCore ? 40 : 10, 0]} center distanceFactor={42} pointerEvents="none">
          <div className="select-none whitespace-nowrap rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] font-medium tracking-[0.2em] text-highlight backdrop-blur-md">
            {data.index.toString().padStart(2, "0")} · {data.name.toUpperCase()}
          </div>
        </Html>
      )}

      {data.items.map((item, i) => {
        const itemId = `${data.id}:${i}`;
        return (
          <Structure
            key={itemId}
            id={itemId}
            position={positions[i]}
            color={data.color}
            onClick={() => {
              if (!isFocused) focusDistrict(data.id);
              else openPanelItem(itemId);
            }}
          >
            <ItemMesh id={data.id} index={i} color={data.color} />
          </Structure>
        );
      })}
    </group>
  );
}
