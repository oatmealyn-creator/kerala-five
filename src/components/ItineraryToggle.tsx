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
      <div className="pacing-box glass-surface">
        <div className="pacing-head">
          <div>
            <span className="mono-label">Circuit Configuration</span>
            <h3 className="pacing-title">North-to-South Pacing</h3>
          </div>

          <div className="mode-switch" role="tablist" aria-label="Trip duration">
            {(["5", "7"] as const).map((opt) => {
              const active = mode === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(opt)}
                  className={`mode-btn ${active ? "is-active" : ""}`}
                >
                  {active && (
                    <motion.span
                      layoutId="pacing-pill"
                      className="mode-bg"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="mode-text">{opt} Days</span>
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
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pacing-list"
          >
            {days.map((item) => (
              <li key={item.day} className="pacing-row">
                <span className="pacing-day mono-label accent">{item.day}</span>
                <div className="pacing-main">
                  <div className="pacing-top">
                    <strong>{item.title}</strong>
                    <span className="mono-label">{item.route}</span>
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
