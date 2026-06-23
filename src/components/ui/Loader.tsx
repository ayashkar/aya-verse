"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-abyss"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
    >
      <div className="grid-faint absolute inset-0 opacity-40" />
      <div className="relative flex flex-col items-center gap-6">
        <div className="relative h-20 w-20">
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-accent border-r-highlight" />
          <span className="absolute inset-2 animate-pulse rounded-full border border-accent/40" />
        </div>
        <div className="text-center">
          <p className="holo-title text-2xl font-semibold tracking-[0.35em]">
            AYA VERSE
          </p>
          <p className="mt-2 text-xs tracking-[0.3em] text-highlight/70">
            INITIALIZING EXPERIENCE
          </p>
        </div>
      </div>
    </motion.div>
  );
}
