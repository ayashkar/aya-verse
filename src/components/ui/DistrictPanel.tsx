"use client";

import { AnimatePresence, motion } from "framer-motion";
import { DISTRICTS, PROFILE, type SubItem } from "@/lib/content";
import { useExperience } from "@/store/useExperience";

function ContactAction({ item }: { item: SubItem }) {
  const title = item.title;
  let href = item.description ?? "#";
  if (title === "Email") href = `mailto:${PROFILE.contact.email}`;
  return (
    <a
      href={href}
      target={title === "Email" ? undefined : "_blank"}
      rel="noreferrer"
      className="mt-3 inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-accent/30"
    >
      Open {title} →
    </a>
  );
}

export default function DistrictPanel() {
  const focused = useExperience((s) => s.focusedDistrict);
  const openItem = useExperience((s) => s.openItem);
  const openPanelItem = useExperience((s) => s.openPanelItem);
  const goHome = useExperience((s) => s.goHome);

  const district = DISTRICTS.find((d) => d.id === focused) ?? null;
  const activeIndex = openItem ? Number(openItem.split(":")[1]) : null;
  const activeItem =
    district && activeIndex !== null ? district.items[activeIndex] : null;

  return (
    <AnimatePresence>
      {district && (
        <motion.aside
          key={district.id}
          className="pointer-events-auto absolute right-0 top-0 z-30 flex h-full w-full max-w-[460px] flex-col"
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 30 }}
        >
          <div className="glass-strong m-3 flex h-[calc(100%-1.5rem)] flex-col rounded-2xl">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-white/10 p-5">
              <div>
                <p className="text-[11px] tracking-[0.3em] text-highlight/70">
                  DISTRICT {district.index.toString().padStart(2, "0")}
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-grad">
                  {district.name}
                </h2>
                <p className="mt-1 text-sm text-white/60">{district.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => goHome()}
                aria-label="Close"
                className="rounded-full border border-white/15 px-3 py-1 text-white/70 transition hover:border-accent hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="scroll-area flex-1 p-5">
              <AnimatePresence mode="wait">
                {activeItem ? (
                  <motion.div
                    key={`detail-${activeIndex}`}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.3 }}
                  >
                    <button
                      type="button"
                      onClick={() => openPanelItem(null)}
                      className="mb-4 text-xs tracking-widest text-highlight/80 hover:text-white"
                    >
                      ← BACK
                    </button>
                    <h3 className="text-xl font-semibold text-white">
                      {activeItem.title}
                    </h3>
                    {activeItem.subtitle && (
                      <p className="mt-1 text-xs tracking-widest text-accent">
                        {activeItem.subtitle.toUpperCase()}
                      </p>
                    )}
                    {activeItem.description && district.id !== "contact" && (
                      <p className="mt-3 text-sm leading-relaxed text-white/75">
                        {activeItem.description}
                      </p>
                    )}

                    {activeItem.tags && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {activeItem.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-highlight/30 bg-white/5 px-3 py-1 text-xs text-highlight"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {activeItem.blocks?.map((b) => (
                      <div key={b.heading} className="mt-5">
                        <p className="text-xs font-semibold tracking-[0.2em] text-accent">
                          {b.heading.toUpperCase()}
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {b.items.map((it, i) => (
                            <li
                              key={i}
                              className="flex gap-2 text-sm leading-relaxed text-white/80"
                            >
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    {district.id === "contact" && <ContactAction item={activeItem} />}

                    {/* media placeholder */}
                    {(district.id === "fia" ||
                      district.id === "ar" ||
                      district.id === "universe") && (
                      <div className="mt-6">
                        <p className="text-xs font-semibold tracking-[0.2em] text-accent">
                          GALLERY
                        </p>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {[0, 1, 2, 3].map((i) => (
                            <div
                              key={i}
                              className="grid-faint flex aspect-video items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[10px] tracking-widest text-white/40"
                            >
                              MEDIA
                            </div>
                          ))}
                        </div>
                        <p className="mt-2 text-[11px] text-white/40">
                          Drop in screenshots & videos to replace these placeholders.
                        </p>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="list"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-sm leading-relaxed text-white/75">
                      {district.intro}
                    </p>
                    <div className="mt-5 space-y-2">
                      {district.items.map((item, i) => (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => openPanelItem(`${district.id}:${i}`)}
                          className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-accent/50 hover:bg-white/[0.07]"
                        >
                          <span>
                            <span className="block text-sm font-medium text-white">
                              {item.title}
                            </span>
                            {item.subtitle && (
                              <span className="block text-xs text-white/50">
                                {item.subtitle}
                              </span>
                            )}
                          </span>
                          <span className="text-highlight/60 transition group-hover:translate-x-1 group-hover:text-accent">
                            →
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
