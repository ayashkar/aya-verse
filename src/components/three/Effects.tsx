"use client";

import { EffectComposer, Bloom, Vignette, SMAA } from "@react-three/postprocessing";
import { useExperience } from "@/store/useExperience";

/** Post-processing stack: bloom for holographic glow + a subtle vignette. */
export default function Effects() {
  const lowPower = useExperience((s) => s.lowPower);
  if (lowPower) return null;
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.9}
        luminanceThreshold={0.25}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.25} darkness={0.85} />
      <SMAA />
    </EffectComposer>
  );
}
