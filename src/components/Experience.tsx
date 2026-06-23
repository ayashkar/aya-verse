"use client";

import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { AnimatePresence } from "framer-motion";
import { CENTRAL } from "@/lib/content";
import { useExperience } from "@/store/useExperience";
import Scene from "@/components/three/Scene";
import Loader from "@/components/ui/Loader";
import IntroOverlay from "@/components/ui/IntroOverlay";
import TopBar from "@/components/ui/TopBar";
import NavDock from "@/components/ui/NavDock";
import DistrictPanel from "@/components/ui/DistrictPanel";
import LiveLabOverlay from "@/components/ui/LiveLabOverlay";
import Hint from "@/components/ui/Hint";

export default function Experience() {
  const phase = useExperience((s) => s.phase);
  const startIntro = useExperience((s) => s.startIntro);
  const goHome = useExperience((s) => s.goHome);
  const setLowPower = useExperience((s) => s.setLowPower);

  // Detect low-power devices to scale down quality.
  useEffect(() => {
    const lp =
      typeof navigator !== "undefined" &&
      (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ||
        (navigator.hardwareConcurrency ?? 8) <= 4);
    setLowPower(Boolean(lp));
  }, [setLowPower]);

  // Loading -> intro orchestration.
  useEffect(() => {
    if (phase !== "loading") return;
    const t = setTimeout(() => startIntro(), 1400);
    return () => clearTimeout(t);
  }, [phase, startIntro]);

  return (
    <main className="relative h-full w-full overflow-hidden bg-abyss">
      <Canvas
        className="absolute inset-0"
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: CENTRAL.home.camera, fov: 50, near: 0.1, far: 1000 }}
        onPointerMissed={() => goHome()}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* UI layer */}
      <AnimatePresence>{phase === "loading" && <Loader key="loader" />}</AnimatePresence>
      <AnimatePresence>{phase === "intro" && <IntroOverlay key="intro" />}</AnimatePresence>

      {phase === "ready" && (
        <>
          <TopBar />
          <NavDock />
          <DistrictPanel />
          <LiveLabOverlay />
          <Hint />
        </>
      )}
    </main>
  );
}
