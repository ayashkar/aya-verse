"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/store/useExperience";
import { CENTRAL } from "@/lib/content";

const DURATION = 7; // seconds

// Easing
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * Runs the cinematic intro: the camera flies from deep within the clouds,
 * descends toward the island, then settles into the home framing — after
 * which the persistent CameraRig takes over.
 */
export default function IntroCamera() {
  const { camera } = useThree();
  const phase = useExperience((s) => s.phase);
  const finishIntro = useExperience((s) => s.finishIntro);
  const start = useRef<number | null>(null);

  const from = useRef(new THREE.Vector3(8, 70, 150));
  const to = useRef(new THREE.Vector3(...CENTRAL.home.camera));
  const lookFrom = useRef(new THREE.Vector3(0, 40, 0));
  const lookTo = useRef(new THREE.Vector3(...CENTRAL.home.lookAt));
  const look = useRef(new THREE.Vector3());

  useEffect(() => {
    if (phase === "intro") {
      start.current = null;
      camera.position.copy(from.current);
    }
  }, [phase, camera]);

  useFrame((state) => {
    if (phase !== "intro") return;
    if (start.current === null) start.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - start.current;
    const t = Math.min(elapsed / DURATION, 1);
    const e = easeInOut(t);

    camera.position.lerpVectors(from.current, to.current, e);
    // a little arc on the way down
    camera.position.y += Math.sin(e * Math.PI) * 8;

    look.current.lerpVectors(lookFrom.current, lookTo.current, e);
    camera.lookAt(look.current);

    if (t >= 1) finishIntro();
  });

  return null;
}
