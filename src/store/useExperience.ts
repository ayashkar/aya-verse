import { create } from "zustand";
import type { Vec3 } from "@/lib/content";
import { CENTRAL, DISTRICTS } from "@/lib/content";

export type Phase = "loading" | "intro" | "ready";

interface CameraTarget {
  position: Vec3;
  lookAt: Vec3;
}

interface ExperienceState {
  phase: Phase;
  /** id of the district currently focused, or null for home view. */
  focusedDistrict: string | null;
  /** id of the open detail panel item, or null. */
  openItem: string | null;
  /** whether the Live Development Lab overlay is open. */
  labOpen: boolean;
  /** id of the hovered 3D structure, for cursor + glow feedback. */
  hovered: string | null;
  /** quality tier driven by device capability. */
  lowPower: boolean;
  cameraTarget: CameraTarget;

  setPhase: (p: Phase) => void;
  startIntro: () => void;
  finishIntro: () => void;
  focusDistrict: (id: string) => void;
  goHome: () => void;
  openPanelItem: (id: string | null) => void;
  setLabOpen: (open: boolean) => void;
  setHovered: (id: string | null) => void;
  setLowPower: (v: boolean) => void;
}

export const useExperience = create<ExperienceState>((set) => ({
  phase: "loading",
  focusedDistrict: null,
  openItem: null,
  labOpen: false,
  hovered: null,
  lowPower: false,
  cameraTarget: { position: CENTRAL.home.camera, lookAt: CENTRAL.home.lookAt },

  setPhase: (p) => set({ phase: p }),
  startIntro: () => set({ phase: "intro" }),
  finishIntro: () => set({ phase: "ready" }),
  focusDistrict: (id) => {
    const d = DISTRICTS.find((x) => x.id === id);
    if (!d) return;
    set({
      focusedDistrict: id,
      openItem: null,
      labOpen: false,
      cameraTarget: { position: d.camera, lookAt: d.lookAt },
    });
  },
  goHome: () =>
    set({
      focusedDistrict: null,
      openItem: null,
      labOpen: false,
      cameraTarget: { position: CENTRAL.home.camera, lookAt: CENTRAL.home.lookAt },
    }),
  openPanelItem: (id) => set({ openItem: id }),
  setLabOpen: (open) => set({ labOpen: open }),
  setHovered: (id) => set({ hovered: id }),
  setLowPower: (v) => set({ lowPower: v }),
}));
