import React, { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { SpotCategory, TouristSpot } from "../data/keralaSpots";

interface Props {
  spots: TouristSpot[];
}

type FilterKey = "all" | SpotCategory;

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All 05" },
  { key: "highlands", label: "Highlands" },
  { key: "backwaters", label: "Backwaters & Coast" },
  { key: "heritage", label: "Heritage" }
];

export default function RouteExplorer({ spots }: Props) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string>(spots[0]?.id ?? "munnar");

  const visibleSpots =
    activeFilter === "all" ? spots : spots.filter((s) => s.category === activeFilter);

  const selectedSpot =
    visibleSpots.find((s) => s.id === selectedId) ?? visibleSpots[0] ?? spots[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="explorer-wrap">
        <div className="explorer-head">
          <div>
            <span className="mono-kicker">Interactive Index · Filter by terrain</span>
            <h2 className="display-sans explorer-title">Five Distinct Landscapes</h2>
          </div>

          <div className="filter-bar glass-pill" role="tablist" aria-label="Filter spots by terrain">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(f.key);
                    const next =
                      f.key === "all" ? spots : spots.filter((s) => s.category === f.key);
                    if (next.length && !next.some((s) => s.id === selectedId)) {
                      setSelectedId(next[0].id);
                    }
                  }}
                  className={`filter-btn ${isActive ? "is-active" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="terrain-pill"
                      className="filter-pill-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="filter-label">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="explorer-grid">
          <div className="spot-list">
            <AnimatePresence mode="popLayout">
              {visibleSpots.map((spot) => {
                const isSelected = selectedSpot?.id === spot.id;
                return (
                  <motion.button
                    key={spot.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={`spot-row glass-panel ${isSelected ? "is-selected" : ""}`}
                  >
                    <div className="spot-row-left">
                      <span className="spot-idx">{spot.index}</span>
                      <div>
                        <div className="spot-name display-sans">{spot.name}</div>
                        <div className="spot-region">{spot.region}</div>
                      </div>
                    </div>
                    <div className="spot-row-right">
                      <span className="spot-meta">{spot.bestWindow}</span>
                      <span className="spot-arrow" aria-hidden="true">→</span>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

          {selectedSpot && (
            <AnimatePresence mode="wait">
              <motion.aside
                key={selectedSpot.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="preview-card glass-panel"
              >
                <div className="preview-top">
                  <span className="mono-kicker">Stop {selectedSpot.index} / {selectedSpot.categoryLabel}</span>
                  <span className="coord-tag">{selectedSpot.coordinates}</span>
                </div>

                <h3 className="editorial-serif preview-heading">{selectedSpot.name}</h3>
                <p className="preview-tagline">{selectedSpot.tagline}</p>

                <div className="preview-specs">
                  <div>
                    <span className="mono-kicker">Elevation</span>
                    <strong>{selectedSpot.elevation}</strong>
                  </div>
                  <div>
                    <span className="mono-kicker">Best Window</span>
                    <strong>{selectedSpot.bestWindow}</strong>
                  </div>
                  <div>
                    <span className="mono-kicker">Ideal Stay</span>
                    <strong>{selectedSpot.stayDuration}</strong>
                  </div>
                </div>

                <p className="preview-note">
                  <span className="note-badge">Field Note</span>
                  {selectedSpot.insiderNote}
                </p>

                <a className="preview-jump" href={`#${selectedSpot.id}`}>
                  Read full breakdown <span>↓</span>
                </a>
              </motion.aside>
            </AnimatePresence>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
