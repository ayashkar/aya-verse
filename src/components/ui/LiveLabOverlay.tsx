"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LIVE_LAB } from "@/lib/content";
import { useExperience } from "@/store/useExperience";

export default function LiveLabOverlay() {
  const labOpen = useExperience((s) => s.labOpen);
  const setLabOpen = useExperience((s) => s.setLabOpen);

  return (
    <AnimatePresence>
      {labOpen && (
        <motion.div
          className="pointer-events-auto absolute inset-0 z-40 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-abyss/70 backdrop-blur-sm"
            onClick={() => setLabOpen(false)}
          />
          <motion.div
            className="glass-strong relative w-[min(96vw,1000px)] rounded-2xl p-6 shadow-glow"
            initial={{ scale: 0.92, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] tracking-[0.3em] text-highlight/70">
                  COMMAND CENTER
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-grad">
                  Live Development Lab
                </h2>
                <p className="mt-1 max-w-xl text-sm text-white/60">
                  {LIVE_LAB.intro}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLabOpen(false)}
                aria-label="Close"
                className="rounded-full border border-white/15 px-3 py-1 text-white/70 transition hover:border-accent hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {LIVE_LAB.panels.map((p) => (
                <div
                  key={p.heading}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent animate-pulseGlow" />
                    <p className="text-xs font-semibold tracking-[0.18em] text-accent">
                      {p.heading.toUpperCase()}
                    </p>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {p.items.map((it, i) => (
                      <li key={i} className="text-sm leading-relaxed text-white/80">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
