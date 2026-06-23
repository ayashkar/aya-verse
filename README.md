# AYA VERSE — Interactive 3D Developer Experience

A premium, cinematic 3D portfolio for **Aya Shipli** — AR Developer, Game Developer, and Software Engineer. Instead of a traditional CV, the experience is a futuristic floating island: a massive central tower surrounded by six districts you navigate with smooth, point-to-point cinematic camera moves.

## Tech stack

- **Next.js 14** (App Router) · **TypeScript** · **Tailwind CSS**
- **Three.js** · **React Three Fiber** · **Drei**
- **@react-three/postprocessing** (Bloom / Vignette / SMAA)
- **GSAP-style tweening** + **Framer Motion** for UI
- **Zustand** for experience state

## Experience structure

- **Intro sequence** — fade from black, fly through clouds, reveal the floating island & central tower, holographic `AYA SHIPLI` title, then the navigation UI appears.
- **6 districts** — Identity Hub, Skills District, FIA Experience District, AR Innovation Center, Project Universe, Contact Tower.
- **Live Development Lab** — a command-center overlay showing current focus & activity.
- **Cinematic camera** — no FPS/WASD; click a district (in 3D or via the nav dock) and the camera flies there. Click empty space to return home.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Editing content

All copy, district structure, skills, projects, and contact links live in
[`src/lib/content.ts`](src/lib/content.ts). Update that one file to change what
the experience shows — no 3D/UI code changes required.

- Contact links (LinkedIn, GitHub, Email, CV) → `PROFILE.contact`.
- Replace the CV at `public/aya-shipli-cv.pdf`.
- Gallery tiles in FIA / AR / Project Universe panels are placeholders ready for
  real screenshots and videos.

## Project layout

```
src/
  app/                # Next.js app router (layout, page, globals)
  components/
    Experience.tsx    # Canvas + UI orchestration
    three/            # 3D scene: island, tower, districts, camera, effects
    ui/               # Glassmorphism overlays (intro, nav, panels, lab)
  lib/content.ts      # All content/data
  store/useExperience.ts  # Zustand state (phase, focus, camera target)
```

## Performance

- 3D bundle is lazy-loaded (`next/dynamic`, `ssr: false`).
- Low-power devices (mobile / low core count) automatically drop post-processing,
  reduce particle/star counts, and lighten the scene.
- Geometry is procedural (no heavy model downloads).
