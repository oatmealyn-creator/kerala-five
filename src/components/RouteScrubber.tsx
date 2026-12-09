import React, { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { ItineraryDay } from "../data/keralaSpots";

interface Props {
  fiveDay: ItineraryDay[];
  sevenDay: ItineraryDay[];
}

interface Pin {
  id: string;
  label: string;
  x: number;
  y: number;
}

const PINS: Pin[] = [
  { id: "wayanad", label: "Wayanad", x: 56, y: 44 },
  { id: "kochi", label: "Fort Kochi", x: 146, y: 66 },
  { id: "munnar", label: "Munnar", x: 222, y: 38 },
  { id: "alleppey", label: "Alleppey", x: 298, y: 74 },
  { id: "varkala", label: "Varkala", x: 378, y: 52 }
];

function pinForDay(day: ItineraryDay): string {
  const txt = `${day.title} ${day.route}`.toLowerCase();
  if (txt.includes("wayanad")) return "wayanad";
  if (txt.includes("varkala")) return "varkala";
  if (txt.includes("alleppey")) return "alleppey";
  if (txt.includes("munnar") || txt.includes("shola") || txt.includes("eravikulam")) return "munnar";
  return "kochi";
}

export default function RouteScrubber({ fiveDay, sevenDay }: Props) {
  const [mode, setMode] = useState<"5" | "7">("5");
  const [activeIdx, setActiveIdx] = useState(0);

  const days = mode === "5" ? fiveDay : sevenDay;
  const current = days[Math.min(activeIdx, days.length - 1)] ?? days[0];
  const activePinId = pinForDay(current);

  const routePath =
    mode === "5"
      ? "M 146 66 Q 184 36, 222 38 T 298 74 T 378 52"
      : "M 56 44 Q 100 72, 146 66 Q 184 36, 222 38 T 298 74 T 378 52";

  const selectPin = (pinId: string) => {
    const matchIdx = days.findIndex((d) => pinForDay(d) === pinId);
    if (matchIdx !== -1) setActiveIdx(matchIdx);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="scrubber-shell glass-panel">
        <div className="scrubber-top">
          <div>
            <span className="mono accent">INTERACTIVE ROUTE TRACE</span>
            <h2 className="serif scrubber-title">North to South Circuit</h2>
          </div>

          <div className="mode-switch" role="tablist" aria-label="Trip length">
            {(["5", "7"] as const).map((opt) => {
              const active = mode === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setMode(opt);
                    setActiveIdx(0);
                  }}
                  className={`mode-btn ${active ? "is-active" : ""}`}
                >
                  {active && (
                    <motion.span
                      layoutId="scrubber-mode"
                      className="mode-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="mode-text">{opt} Days</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="day-pills" role="tablist" aria-label="Select route day">
          {days.map((d, i) => {
            const active = i === activeIdx;
            return (
              <button
                key={d.day}
                type="button"
                role="tab"
                aria-selected={active}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => setActiveIdx(i)}
                className={`day-pill ${active ? "is-active" : ""}`}
              >
                {active && (
                  <motion.span
                    layoutId="active-day-pill"
                    className="day-pill-bg"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="day-pill-text">{d.day}</span>
              </button>
            );
          })}
        </div>

        <div className="scrubber-body">
          <svg viewBox="0 0 434 106" className="route-svg" aria-label="Kerala route diagram">
            <line x1="24" y1="90" x2="410" y2="90" stroke="currentColor" strokeOpacity="0.14" />
            <motion.path
              key={mode}
              d={routePath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />

            {PINS.filter((p) => mode === "7" || p.id !== "wayanad").map((pin) => {
              const selected = pin.id === activePinId;
              return (
                <g
                  key={pin.id}
                  onClick={() => selectPin(pin.id)}
                  style={{ cursor: "pointer" }}
                >
                  {selected && (
                    <motion.circle
                      cx={pin.x}
                      cy={pin.y}
                      r="11"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="1.2"
                      initial={{ scale: 0.6, opacity: 0.9 }}
                      animate={{ scale: 1.4, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                  <circle cx={pin.x} cy={pin.y} r="14" fill="transparent" />
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={selected ? 4.5 : 3}
                    fill={selected ? "var(--accent)" : "currentColor"}
                  />
                  <text
                    x={pin.x}
                    y={pin.y - 11}
                    textAnchor="middle"
                    fill="currentColor"
                    opacity={selected ? 1 : 0.55}
                    fontSize="9.5"
                    fontFamily="Geist Mono, monospace"
                  >
                    {pin.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode}-${current.day}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="day-readout"
            >
              <div className="readout-meta">
                <span className="mono accent">{current.day}</span>
                <span className="mono">{current.route}</span>
              </div>
              <h3 className="serif readout-title">{current.title}</h3>
              <p className="readout-focus">{current.focus}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
