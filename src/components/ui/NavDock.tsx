"use client";

import { motion } from "framer-motion";
import { DISTRICTS } from "@/lib/content";
import { useExperience } from "@/store/useExperience";

export default function NavDock() {
  const focusDistrict = useExperience((s) => s.focusDistrict);
  const goHome = useExperience((s) => s.goHome);
  const setLabOpen = useExperience((s) => s.setLabOpen);
  const focused = useExperience((s) => s.focusedDistrict);

  return (
    <motion.nav
      className="pointer-events-auto absolute bottom-4 left-1/2 z-30 w-[min(96vw,920px)] -translate-x-1/2"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="glass-strong scroll-area flex items-center gap-2 overflow-x-auto rounded-2xl px-3 py-2 shadow-glow-sm">
        <button
          type="button"
          onClick={() => goHome()}
          className={`shrink-0 rounded-xl px-4 py-2 text-xs font-medium tracking-wider transition ${
            focused === null
              ? "bg-accent/20 text-white shadow-glow-sm"
              : "text-white/70 hover:bg-white/10 hover:text-white"
          }`}
        >
          HOME
        </button>
        <span className="h-6 w-px shrink-0 bg-white/15" />
        {DISTRICTS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => focusDistrict(d.id)}
            className={`shrink-0 rounded-xl px-4 py-2 text-left text-xs font-medium tracking-wider transition ${
              focused === d.id
                ? "bg-accent/20 text-white shadow-glow-sm"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="text-[10px] text-highlight/70">
              {d.index.toString().padStart(2, "0")}
            </span>{" "}
            {d.name}
          </button>
        ))}
        <span className="h-6 w-px shrink-0 bg-white/15" />
        <button
          type="button"
          onClick={() => setLabOpen(true)}
          className="shrink-0 rounded-xl px-4 py-2 text-xs font-medium tracking-wider text-highlight transition hover:bg-white/10"
        >
          LIVE LAB
        </button>
      </div>
    </motion.nav>
  );
}
