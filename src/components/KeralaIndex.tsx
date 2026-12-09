import React, { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring } from "motion/react";
import type { TouristSpot } from "../data/keralaSpots";
import { LAST_STOP_COOKIE, readConsent, writeCookie } from "../utils/cookies";
import SpotVignette from "./SpotVignette";

interface Props {
  spots: TouristSpot[];
}

export default function KeralaIndex({ spots }: Props) {
  const [view, setView] = useState<"index" | "gallery">("index");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [tab, setTab] = useState<"highlights" | "transit">("highlights");

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 360, damping: 32 });
  const smoothY = useSpring(pointerY, { stiffness: 360, damping: 32 });
  const smoothTiltX = useSpring(tiltX, { stiffness: 260, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 260, damping: 24 });

  const hoveredSpot = spots.find((s) => s.id === hoveredId) ?? null;
  const openSpot = openIndex !== null ? spots[openIndex] ?? null : null;

  const openModal = (idx: number) => {
    setOpenIndex(idx);
    setTab("highlights");
    const consent = readConsent();
    if (consent?.preferences) {
      writeCookie(LAST_STOP_COOKIE, spots[idx].id, 30);
    }
  };

  useEffect(() => {
    spots.forEach((s) => {
      const img = new Image();
      img.src = `/art/${s.id}.webp`;
    });
  }, [spots]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      else if (e.key === "ArrowRight") setOpenIndex((i) => (i === null ? 0 : (i + 1) % spots.length));
      else if (e.key === "ArrowLeft")
        setOpenIndex((i) => (i === null ? 0 : (i - 1 + spots.length) % spots.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, spots.length]);

  const onStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const x = Math.min(e.clientX + 28, window.innerWidth - 360);
    const y = Math.max(76, Math.min(e.clientY - 140, window.innerHeight - 330));
    pointerX.set(x);
    pointerY.set(y);
    const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
    const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    tiltY.set(nx * 8);
    tiltX.set(-ny * 6);
  };

  const onSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="kindex-wrap" onMouseMove={onStageMove} onMouseLeave={() => setHoveredId(null)}>
        <div className="index-mode-bar">
          <span className="mono accent">I. FIVE ESSENTIAL COORDINATES</span>
          <div className="view-switch" role="tablist" aria-label="Display mode">
            <button
              type="button"
              role="tab"
              aria-selected={view === "index"}
              onClick={() => setView("index")}
              className={`dtab ${view === "index" ? "is-active" : ""}`}
            >
              Index
            </button>
            <span className="mono" aria-hidden="true">/</span>
            <button
              type="button"
              role="tab"
              aria-selected={view === "gallery"}
              onClick={() => setView("gallery")}
              className={`dtab ${view === "gallery" ? "is-active" : ""}`}
            >
              Gallery
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === "index" ? (
            <motion.div
              key="index"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              className="kindex-list"
            >
              {spots.map((spot, idx) => {
                const isActive = hoveredId === spot.id;
                const isDimmed = hoveredId !== null && !isActive;

                return (
                  <motion.button
                    key={spot.id}
                    type="button"
                    onClick={() => openModal(idx)}
                    onMouseEnter={() => setHoveredId(spot.id)}
                    onFocus={() => setHoveredId(spot.id)}
                    onBlur={() => setHoveredId(null)}
                    onMouseMove={onSpotlightMove}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: isDimmed ? 0.28 : 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    animate={{ opacity: isDimmed ? 0.28 : 1, x: isActive ? 12 : 0 }}
                    transition={{
                      duration: 0.28,
                      delay: hoveredId ? 0 : idx * 0.04,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className={`kindex-row spotlight-surface ${isActive ? "is-active" : ""}`}
                  >
                    <div className="krow-left">
                      <span className="mono accent">{spot.index}</span>
                      <span className="serif krow-title">{spot.name}</span>
                    </div>

                    <div className="krow-right">
                      <span className="mono krow-cat">{spot.categoryLabel}</span>
                      <span className="mono krow-elev">{spot.elevation}</span>
                      <span className="mono accent" aria-hidden="true">↗</span>
                    </div>
                  </motion.button>
                );
              })}

              {/* Floating cursor-tracked engraving preview */}
              <AnimatePresence>
                {hoveredSpot && openSpot === null && (
                  <motion.aside
                    key={hoveredSpot.id}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      x: smoothX,
                      y: smoothY,
                      rotateX: smoothTiltX,
                      rotateY: smoothTiltY,
                      transformPerspective: 900
                    }}
                    className="hover-lens glass-panel"
                    aria-hidden="true"
                  >
                    <div className="lens-head">
                      <span className="mono accent">
                        {hoveredSpot.index} · {hoveredSpot.bestWindow}
                      </span>
                      <span className="mono">{hoveredSpot.coordinates}</span>
                    </div>
                    <SpotVignette id={hoveredSpot.id} alt="" />
                    <p className="lens-tagline">{hoveredSpot.tagline}</p>
                  </motion.aside>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="gallery-grid"
            >
              {spots.map((spot, idx) => (
                <motion.button
                  key={spot.id}
                  type="button"
                  onClick={() => openModal(idx)}
                  onMouseMove={onSpotlightMove}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="gallery-card glass-panel spotlight-surface"
                >
                  <div className="gcard-meta">
                    <span className="mono accent">
                      {spot.index} · {spot.categoryLabel}
                    </span>
                    <span className="mono">{spot.elevation}</span>
                  </div>
                  <SpotVignette id={spot.id} alt={spot.name} />
                  <h3 className="serif gcard-title">{spot.name}</h3>
                  <p className="gcard-sub">{spot.tagline}</p>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Glassy Interactive Field Sheet Modal */}
        <AnimatePresence>
          {openSpot && openIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="sheet-backdrop"
              onClick={() => setOpenIndex(null)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={openSpot.name}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.97 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="sheet-modal glass-panel"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sheet-topbar">
                  <span className="mono accent">
                    {openSpot.index} · {openSpot.region}
                  </span>
                  <button
                    type="button"
                    className="pill-btn"
                    onClick={() => setOpenIndex(null)}
                    aria-label="Close field sheet"
                  >
                    Close ×
                  </button>
                </div>

                <div className="sheet-header">
                  <div>
                    <h3 className="serif sheet-title">{openSpot.name}</h3>
                    <p className="sheet-summary">{openSpot.summary}</p>
                  </div>
                  <div className="sheet-svg-wrap">
                    <SpotVignette id={openSpot.id} alt={openSpot.name} />
                  </div>
                </div>

                <div className="sheet-stats">
                  <div>
                    <span className="mono">Elevation</span>
                    <strong>{openSpot.elevation}</strong>
                  </div>
                  <div>
                    <span className="mono">Best Window</span>
                    <strong>{openSpot.bestWindow}</strong>
                  </div>
                  <div>
                    <span className="mono">Ideal Stay</span>
                    <strong>{openSpot.stayDuration}</strong>
                  </div>
                </div>

                <div className="sheet-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "highlights"}
                    onClick={() => setTab("highlights")}
                    className={`dtab ${tab === "highlights" ? "is-active" : ""}`}
                  >
                    Highlights
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "transit"}
                    onClick={() => setTab("transit")}
                    className={`dtab ${tab === "transit" ? "is-active" : ""}`}
                  >
                    Timing & Reach
                  </button>
                </div>

                <ul className="sheet-list">
                  {(tab === "highlights" ? openSpot.highlights : openSpot.reachAndTiming).map(
                    (item) => (
                      <li key={item}>{item}</li>
                    )
                  )}
                </ul>

                <div className="sheet-footer">
                  <p className="sheet-tip">
                    <span className="mono accent">TIP:</span> {openSpot.insiderNote}
                  </p>
                  <div className="sheet-nav">
                    <button
                      type="button"
                      className="pill-btn"
                      onClick={() => setOpenIndex((openIndex - 1 + spots.length) % spots.length)}
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      className="pill-btn is-accent"
                      onClick={() => setOpenIndex((openIndex + 1) % spots.length)}
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
