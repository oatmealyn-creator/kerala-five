import React, { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { TouristSpot } from "../data/keralaSpots";

interface Props {
  spots: TouristSpot[];
}

const ELEVATION_PROFILES: Record<string, { path: string; label: string }> = {
  munnar: {
    path: "M 10 130 C 70 125, 110 42, 175 26 C 235 12, 275 68, 340 52 C 390 40, 430 88, 470 72",
    label: "1,600M RIDGE PROFILE"
  },
  alleppey: {
    path: "M 10 112 Q 75 104, 140 112 T 270 112 T 400 112 T 470 110",
    label: "0M LAGOON LATTICE"
  },
  "fort-kochi": {
    path: "M 10 116 L 120 116 C 175 116, 200 72, 255 72 C 305 72, 325 116, 370 116 L 470 116",
    label: "COASTAL HARBOR ARC"
  },
  wayanad: {
    path: "M 10 132 L 95 76 L 165 92 L 245 20 L 315 84 L 385 44 L 470 112",
    label: "2,100M BIOSPHERE PEAKS"
  },
  varkala: {
    path: "M 10 48 L 220 48 C 255 48, 265 118, 295 118 L 470 118",
    label: "LATERITE CLIFF DROP"
  }
};

export default function DestinationDeck({ spots }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = spots[activeIndex] ?? spots[0];
  const profile = ELEVATION_PROFILES[current.id] ?? ELEVATION_PROFILES.munnar;

  return (
    <MotionConfig reducedMotion="user">
      <div className="deck-shell glass-surface">
        {/* Top precision telemetry header — Atlas Motion 00 / 01..05 pattern */}
        <div className="deck-head">
          <div className="deck-counter">
            <span className="counter-prefix">00 /</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={current.index}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="counter-num accent"
              >
                {current.index}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="deck-bars" role="tablist" aria-label="Select destination">
            {spots.map((spot, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={spot.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`bar-btn ${active ? "is-active" : ""}`}
                >
                  <span className="bar-num">{spot.index}</span>
                  <span className="bar-name">{spot.name}</span>
                  <span className="bar-track">
                    {active && (
                      <motion.span
                        layoutId="deck-progress"
                        className="bar-fill"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="deck-coords mono-label">{current.coordinates}</div>
        </div>

        {/* Main interactive readout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="deck-body"
          >
            <div className="deck-left">
              <div className="deck-meta-row">
                <span className="mono-label accent">{current.categoryLabel}</span>
                <span className="mono-label">{current.region}</span>
              </div>

              <h3 className="deck-title">{current.name}</h3>
              <p className="deck-tagline">{current.tagline}</p>
              <p className="deck-summary">{current.summary}</p>

              <div className="deck-specs">
                <div className="spec-cell">
                  <span className="mono-label">Elevation</span>
                  <strong>{current.elevation}</strong>
                </div>
                <div className="spec-cell">
                  <span className="mono-label">Window</span>
                  <strong>{current.bestWindow}</strong>
                </div>
                <div className="spec-cell">
                  <span className="mono-label">Stay</span>
                  <strong>{current.stayDuration}</strong>
                </div>
              </div>
            </div>

            <div className="deck-right">
              <div className="profile-box">
                <div className="profile-head">
                  <span className="mono-label">{profile.label}</span>
                  <span className="mono-label accent">LIVE TELEMETRY</span>
                </div>

                <svg viewBox="0 0 480 150" className="profile-svg" aria-hidden="true">
                  <line x1="0" y1="38" x2="480" y2="38" stroke="rgba(238,236,232,0.08)" strokeDasharray="3 4" />
                  <line x1="0" y1="78" x2="480" y2="78" stroke="rgba(238,236,232,0.08)" strokeDasharray="3 4" />
                  <line x1="0" y1="118" x2="480" y2="118" stroke="rgba(238,236,232,0.12)" />
                  <motion.path
                    key={current.id}
                    d={profile.path}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>

              <div className="deck-lists">
                <div>
                  <span className="mono-label">Key Highlights</span>
                  <ul>
                    {current.highlights.slice(0, 2).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="deck-note">
                  <span className="mono-label accent">Field Note</span>
                  <p>{current.insiderNote}</p>
                </div>
              </div>

              <div className="deck-controls">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev - 1 + spots.length) % spots.length)}
                  className="step-btn"
                >
                  ← Prev
                </button>
                <a href={`#${current.id}`} className="step-link">
                  Full Spec Sheet ↓
                </a>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % spots.length)}
                  className="step-btn"
                >
                  Next →
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
