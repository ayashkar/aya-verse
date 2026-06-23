"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/lib/content";
import { useExperience } from "@/store/useExperience";

export default function IntroOverlay() {
  const finishIntro = useExperience((s) => s.finishIntro);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* cinematic letterbox bars */}
      <motion.div
        className="absolute left-0 right-0 top-0 bg-black"
        initial={{ height: "50%" }}
        animate={{ height: "8%" }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 right-0 bg-black"
        initial={{ height: "50%" }}
        animate={{ height: "8%" }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />

      <div className="relative text-center">
        <motion.h1
          className="holo-title text-5xl font-bold tracking-[0.25em] sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, y: 30, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.25em" }}
          transition={{ delay: 1.6, duration: 1.6, ease: "easeOut" }}
        >
          {PROFILE.name}
        </motion.h1>

        <motion.div
          className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm tracking-[0.3em] text-highlight sm:text-base"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 1.2 }}
        >
          {PROFILE.roles.map((r, i) => (
            <span key={r} className="flex items-center gap-3">
              {i > 0 && <span className="text-accent">•</span>}
              {r.toUpperCase()}
            </span>
          ))}
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="pointer-events-auto absolute bottom-[12%] rounded-full border border-white/20 bg-white/5 px-6 py-2 text-xs tracking-[0.3em] text-white/80 backdrop-blur-md transition hover:border-accent hover:text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6, duration: 1 }}
        onClick={() => finishIntro()}
      >
        ENTER AYA VERSE
      </motion.button>
    </motion.div>
  );
}
