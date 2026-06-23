"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useExperience } from "@/store/useExperience";

/**
 * Cinematic point-to-point camera. Smoothly damps the camera toward the
 * active target (home or a focused district) and applies a subtle idle drift
 * + pointer parallax for a premium feel. No FPS / WASD controls.
 */
export default function CameraRig() {
  const { camera } = useThree();
  const target = useExperience((s) => s.cameraTarget);
  const phase = useExperience((s) => s.phase);
  const focused = useExperience((s) => s.focusedDistrict);

  const lookAt = useRef(new THREE.Vector3(...target.lookAt));
  const tmp = useRef(new THREE.Vector3());

  useFrame((state, dt) => {
    if (phase !== "ready") return;

    const damp = 1 - Math.pow(0.0009, dt); // frame-rate independent damping

    // idle drift (only at home view)
    const t = state.clock.elapsedTime;
    const drift = focused ? 0 : 1;
    const px = state.pointer.x * (focused ? 1.5 : 3);
    const py = state.pointer.y * (focused ? 1 : 2);

    tmp.current.set(
      target.position[0] + Math.sin(t * 0.08) * 2 * drift + px,
      target.position[1] + Math.cos(t * 0.1) * 1.2 * drift + py,
      target.position[2]
    );
    camera.position.lerp(tmp.current, damp);

    lookAt.current.lerp(new THREE.Vector3(...target.lookAt), damp);
    camera.lookAt(lookAt.current);
  });

  return null;
}
