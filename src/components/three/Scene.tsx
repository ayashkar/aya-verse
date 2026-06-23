"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { DISTRICTS } from "@/lib/content";
import { useExperience } from "@/store/useExperience";
import Island from "./Island";
import CentralTower from "./CentralTower";
import District from "./District";
import Particles from "./Particles";
import CloudField from "./CloudField";
import CameraRig from "./CameraRig";
import IntroCamera from "./IntroCamera";
import Effects from "./Effects";

export default function Scene() {
  const phase = useExperience((s) => s.phase);
  const lowPower = useExperience((s) => s.lowPower);
  const { scene } = useThree();

  useEffect(() => {
    scene.fog = new THREE.FogExp2("#0D1B2A", 0.0055);
  }, [scene]);

  return (
    <>
      <color attach="background" args={["#0D1B2A"]} />

      {/* Lighting */}
      <ambientLight intensity={0.35} color="#90E0EF" />
      <hemisphereLight args={["#90E0EF", "#0D1B2A", 0.5]} />
      <directionalLight position={[20, 40, 20]} intensity={1.2} color="#ffffff" />
      <pointLight position={[0, 30, 0]} intensity={1.5} color="#00B4D8" distance={120} />

      <Stars radius={200} depth={60} count={lowPower ? 1500 : 4000} factor={5} saturation={0} fade speed={0.5} />

      <Island />
      <CentralTower />
      {DISTRICTS.map((d) => (
        <District key={d.id} data={d} />
      ))}

      <Particles count={lowPower ? 250 : 600} />
      {phase !== "ready" && <CloudField count={lowPower ? 18 : 40} />}

      <IntroCamera />
      <CameraRig />
      {!lowPower && <Effects />}
    </>
  );
}
