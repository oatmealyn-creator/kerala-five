import React, { useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring } from "motion/react";
import type { TouristSpot } from "../data/keralaSpots";
import { LAST_STOP_COOKIE, readConsent, writeCookie } from "../utils/cookies";
import SpotVignette from "./SpotVignette";

interface Props {
  spots: TouristSpot[];
}

export default function SpotIndex({ spots }: Props) {
  const [view, setView] = useState<"index" | "cards">("index");
  const [hoveredSpot, setHoveredSpot] = useState<TouristSpot | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 32 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 32 });

  const handlePointerMove = (e: React.MouseEvent) => {
    const offsetX = Math.min(e.clientX + 28, window.innerWidth - 360);
    const offsetY = Math.max(84, Math.min(e.clientY - 110, window.innerHeight - 280));
    mouseX.set(offsetX);
    mouseY.set(offsetY);
  };

  const handleSelectSpot = (spotId: string) => {
    const consent = readConsent();
    if (consent?.preferences) {
      writeCookie(LAST_STOP_COOKIE, spotId, 30);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="spot-index-wrap" onMouseMove={handlePointerMove}>
        {/* Top editorial index bar (Siman.li Section I header twist) */}
        <div className="index-topbar">
          <span className="mono">I. FIVE ESSENTIAL COORDINATES</span>

          <div className="view-switch" role="tablist" aria-label="Display mode">
            <button
              type="button"
              role="tab"
              aria-selected={view === "index"}
              onClick={() => setView("index")}
              className={`view-btn ${view === "index" ? "is-active" : ""}`}
            >
              Index
            </button>
            <span className="mono" aria-hidden="true">/</span>
            <button
              type="button"
              role="tab"
              aria-selected={view === "cards"}
              onClick={() => setView("cards")}
              className={`view-btn ${view === "cards" ? "is-active" : ""}`}
            >
              Cards
            </button>
          </div>
        </div>

        {/* Right-aligned editorial serif thesis */}
        <div className="index-statement-row">
          <p className="serif index-statement">
            Five curated coordinates across Kerala — spanning{" "}
            <em>highland tea ridges, silent lagoons,</em> spice harbors, and red laterite cliffs.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {view === "index" ? (
            <motion.div
              key="index-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="index-rows"
              onMouseLeave={() => setHoveredSpot(null)}
            >
              {spots.map((spot) => {
                const isDimmed = hoveredSpot !== null && hoveredSpot.id !== spot.id;
                const isCurrent = hoveredSpot?.id === spot.id;
                return (
                  <a
                    key={spot.id}
                    href={`#${spot.id}`}
                    onClick={() => handleSelectSpot(spot.id)}
                    onMouseEnter={() => setHoveredSpot(spot)}
                    onFocus={() => setHoveredSpot(spot)}
                    onBlur={() => setHoveredSpot(null)}
                    className={`index-row ${isDimmed ? "is-dimmed" : ""} ${isCurrent ? "is-active" : ""}`}
                  >
                    <div className="index-row-left">
                      <span className="mono index-num">{spot.index}</span>
                      <span className="serif index-name">{spot.name}</span>
                    </div>
                    <div className="index-row-right">
                      <span className="mono">{spot.categoryLabel}</span>
                      <span className="mono index-elev">{spot.elevation}</span>
                    </div>
                  </a>
                );
              })}

              {/* Floating glassy vignette preview following pointer on desktop */}
              <AnimatePresence>
                {hoveredSpot && (
                  <motion.div
                    key={hoveredSpot.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    style={{ x: smoothX, y: smoothY }}
                    className="floating-preview glass-panel"
                    aria-hidden="true"
                  >
                    <div className="fp-head">
                      <span className="mono accent">{hoveredSpot.index} · {hoveredSpot.bestWindow}</span>
                      <span className="mono">{hoveredSpot.coordinates}</span>
                    </div>
                    <SpotVignette id={hoveredSpot.id} />
                    <p className="fp-tagline">{hoveredSpot.tagline}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="cards-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="cards-grid"
            >
              {spots.map((spot) => (
                <a
                  key={spot.id}
                  href={`#${spot.id}`}
                  onClick={() => handleSelectSpot(spot.id)}
                  className="spot-card glass-panel"
                >
                  <div className="sc-head">
                    <span className="mono accent">{spot.index} · {spot.categoryLabel}</span>
                    <span className="mono">{spot.elevation}</span>
                  </div>
                  <SpotVignette id={spot.id} />
                  <h3 className="serif sc-title">{spot.name}</h3>
                  <p className="sc-tagline">{spot.tagline}</p>
                  <div className="sc-foot">
                    <span className="mono">{spot.bestWindow}</span>
                    <span className="mono accent">Read spec ↓</span>
                  </div>
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
