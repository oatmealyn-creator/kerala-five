import React, { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { TouristSpot } from "../data/keralaSpots";
import { LAST_STOP_COOKIE, readConsent, writeCookie } from "../utils/cookies";
import SpotVignette from "./SpotVignette";

interface Props {
  spots: TouristSpot[];
}

export default function KeralaStage({ spots }: Props) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState<"highlights" | "transit">("highlights");

  const spot = spots[index] ?? spots[0];

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + spots.length) % spots.length;
    setDirection(wrapped >= index ? 1 : -1);
    setIndex(wrapped);
    const consent = readConsent();
    if (consent?.preferences) {
      writeCookie(LAST_STOP_COOKIE, spots[wrapped].id, 30);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="stage-shell">
        <div className="stage-rail" role="tablist" aria-label="Kerala destinations">
          {spots.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goTo(i)}
                className={`rail-item ${active ? "is-active" : ""}`}
              >
                <span className="mono rail-num">{item.index}</span>
                <span className="serif rail-name">{item.name}</span>
                <span className="mono rail-tag">{item.categoryLabel}</span>
                {active && (
                  <motion.span
                    layoutId="rail-gold-bar"
                    className="rail-bar"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="stage-deck-col">
          <div className="deck-hint-row">
            <span className="mono">DRAG CARD OR CLICK TO EXPLORE</span>
            <span className="mono accent">{spot.coordinates}</span>
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={spot.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -36, scale: 0.985 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) goTo(index + 1);
                else if (info.offset.x > 55) goTo(index - 1);
              }}
              whileHover={{ y: -2 }}
              className="stage-card glass-panel"
            >
              <div className="card-top-meta">
                <span className="mono accent">
                  {spot.index} · {spot.region}
                </span>
                <span className="mono">{spot.bestWindow}</span>
              </div>

              <div className="card-visual">
                <SpotVignette id={spot.id} />
              </div>

              <h2 className="serif card-title">{spot.name}</h2>
              <p className="card-tagline">{spot.tagline}</p>

              <div className="card-metrics">
                <div>
                  <span className="mono">Elevation</span>
                  <strong>{spot.elevation}</strong>
                </div>
                <div>
                  <span className="mono">Season</span>
                  <strong>{spot.bestWindow}</strong>
                </div>
                <div>
                  <span className="mono">Ideal Stay</span>
                  <strong>{spot.stayDuration}</strong>
                </div>
              </div>

              <div className="card-actions">
                <div className="nav-pair">
                  <button
                    type="button"
                    onClick={() => goTo(index - 1)}
                    className="pill-btn"
                    aria-label="Previous destination"
                  >
                    ←
                  </button>
                  <span className="mono">
                    {spot.index} / 0{spots.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => goTo(index + 1)}
                    className="pill-btn"
                    aria-label="Next destination"
                  >
                    →
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen((o) => !o)}
                  aria-expanded={drawerOpen}
                  className={`pill-btn ${drawerOpen ? "is-open" : "is-accent"}`}
                >
                  {drawerOpen ? "Close Notes ↑" : "Field Notes ↓"}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {drawerOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="drawer-clip"
                  >
                    <div className="drawer-inner">
                      <div className="drawer-tabs" role="tablist" aria-label="Destination notes">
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

                      <ul className="drawer-list">
                        {(tab === "highlights" ? spot.highlights : spot.reachAndTiming).map(
                          (point) => (
                            <li key={point}>{point}</li>
                          )
                        )}
                      </ul>

                      <p className="drawer-tip">
                        <span className="mono accent">LOCAL TIP:</span> {spot.insiderNote}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
