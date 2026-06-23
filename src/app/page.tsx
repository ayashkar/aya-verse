"use client";

import dynamic from "next/dynamic";

const Experience = dynamic(() => import("@/components/Experience"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-abyss">
      <p className="holo-title text-xl tracking-[0.35em]">AYA VERSE</p>
    </div>
  ),
});

export default function Home() {
  return <Experience />;
}
