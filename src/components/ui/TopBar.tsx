"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/lib/content";
import { useExperience } from "@/store/useExperience";

export default function TopBar() {
  const goHome = useExperience((s) => s.goHome);
  return (
    <motion.div
      className="pointer-events-none absolute left-0 right-0 top-0 z-30 flex items-center justify-between px-5 py-4 sm:px-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <button
        type="button"
        onClick={() => goHome()}
        className="pointer-events-auto flex items-center gap-3"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-accent shadow-glow-sm">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulseGlow" />
        </span>
        <span className="text-left">
          <span className="block text-sm font-semibold tracking-[0.3em] text-white">
            AYA VERSE
          </span>
          <span className="block text-[10px] tracking-[0.25em] text-highlight/70">
            INTERACTIVE 3D EXPERIENCE
          </span>
        </span>
      </button>

      <div className="hidden text-right sm:block">
        <span className="block text-xs tracking-[0.25em] text-white/80">
          {PROFILE.roles.join("  ·  ")}
        </span>
        <span className="block text-[10px] tracking-[0.2em] text-highlight/60">
          {PROFILE.location}
        </span>
      </div>
    </motion.div>
  );
}
