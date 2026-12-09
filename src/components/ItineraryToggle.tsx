import React, { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { ItineraryDay } from "../data/keralaSpots";

interface Props {
  fiveDay: ItineraryDay[];
  sevenDay: ItineraryDay[];
}

export default function ItineraryToggle({ fiveDay, sevenDay }: Props) {
  const [mode, setMode] = useState<"5" | "7">("5");
  const days = mode === "5" ? fiveDay : sevenDay;

  return (
    <MotionConfig reducedMotion="user">
      <div className="itinerary-box glass-panel">
        <div className="itinerary-head">
          <div>
            <span className="mono-kicker">Route Planner · North to South</span>
            <h3 className="display-sans itinerary-title">Suggested Pacing</h3>
          </div>

          <div className="filter-bar glass-pill" role="tablist" aria-label="Trip duration">
            {(["5", "7"] as const).map((opt) => {
              const active = mode === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(opt)}
                  className={`filter-btn ${active ? "is-active" : ""}`}
                >
                  {active && (
                    <motion.span
                      layoutId="duration-pill"
                      className="filter-pill-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="filter-label">{opt} Days</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.ol
            key={mode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="itinerary-list"
          >
            {days.map((item) => (
              <li key={item.day} className="itinerary-row">
                <div className="itinerary-day">{item.day}</div>
                <div className="itinerary-body">
                  <div className="itinerary-top-row">
                    <strong className="display-sans">{item.title}</strong>
                    <span className="itinerary-route">{item.route}</span>
                  </div>
                  <p>{item.focus}</p>
                </div>
              </li>
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
