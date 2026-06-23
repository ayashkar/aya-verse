"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useExperience } from "@/store/useExperience";

export default function Hint() {
  const focused = useExperience((s) => s.focusedDistrict);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && focused === null && (
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[18%] z-20 -translate-x-1/2 text-center"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <p className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs tracking-[0.25em] text-white/70 backdrop-blur-md">
            CLICK A DISTRICT OR USE THE NAVIGATION DOCK
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
