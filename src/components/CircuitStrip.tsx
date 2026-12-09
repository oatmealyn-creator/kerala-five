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
  { id: "wayanad", label: "Wayanad", x: 112, y: 52 },
  { id: "kochi", label: "Fort Kochi", x: 122, y: 158 },
  { id: "munnar", label: "Munnar", x: 176, y: 146 },
  { id: "alleppey", label: "Alleppey", x: 138, y: 204 },
  { id: "varkala", label: "Varkala", x: 170, y: 266 }
];

function pinForDay(day: ItineraryDay): string {
  const txt = `${day.title} ${day.route}`.toLowerCase();
  if (txt.includes("wayanad")) return "wayanad";
  if (txt.includes("varkala")) return "varkala";
  if (txt.includes("alleppey")) return "alleppey";
  if (txt.includes("munnar") || txt.includes("shola") || txt.includes("eravikulam")) return "munnar";
  return "kochi";
}

export default function CircuitStrip({ fiveDay, sevenDay }: Props) {
  const [mode, setMode] = useState<"5" | "7">("5");
  const [activeDay, setActiveDay] = useState(0);

  const days = mode === "5" ? fiveDay : sevenDay;
  const current = days[Math.min(activeDay, days.length - 1)] ?? days[0];
  const activePinId = pinForDay(current);

  const routePath =
    mode === "5"
      ? "M 122 158 L 176 146 L 138 204 L 170 266"
      : "M 112 52 L 122 158 L 176 146 L 138 204 L 170 266";

  return (
    <MotionConfig reducedMotion="user">
      <div className="circuit-grid">
        <div className="circuit-map glass-panel">
          <div className="cmap-head">
            <span className="mono accent">LIVE ROUTE TRACE</span>
            <span className="mono">{mode === "5" ? "COK → TRV" : "CCJ → TRV"}</span>
          </div>

          <svg viewBox="0 0 260 310" className="kerala-svg" aria-label="Kerala travel route map">
            {/* Stylized coastline contour */}
            <path
              d="M 68 20 C 78 65, 86 112, 98 158 C 110 202, 128 242, 162 292"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeWidth="1.5"
            />
            <path
              d="M 148 16 C 174 58, 198 106, 206 154 C 212 198, 202 246, 188 292"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeDasharray="3 4"
            />

            <motion.path
              key={mode}
              d={routePath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            />

            {PINS.filter((p) => mode === "7" || p.id !== "wayanad").map((pin) => {
              const isSelected = pin.id === activePinId;
              return (
                <g key={pin.id}>
                  {isSelected && (
                    <motion.circle
                      cx={pin.x}
                      cy={pin.y}
                      r="11"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="1.2"
                      initial={{ scale: 0.6, opacity: 0.9 }}
                      animate={{ scale: 1.35, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={isSelected ? 4.5 : 3}
                    fill={isSelected ? "var(--accent)" : "currentColor"}
                  />
                  <text
                    x={pin.x + 9}
                    y={pin.y + 3}
                    fill="currentColor"
                    opacity={isSelected ? 1 : 0.55}
                    fontSize="10"
                    fontFamily="Geist Mono, monospace"
                  >
                    {pin.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="circuit-panel glass-panel">
          <div className="pacing-head">
            <div>
              <span className="mono accent">HOVER OR TAP ANY DAY</span>
              <h3 className="serif pacing-title">Route Timeline</h3>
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
                    onClick={() => {
                      setMode(opt);
                      setActiveDay(0);
                    }}
                    className={`mode-btn ${active ? "is-active" : ""}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="circuit-pill"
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
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="pacing-list"
            >
              {days.map((item, idx) => {
                const isActive = idx === activeDay;
                return (
                  <li key={item.day}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveDay(idx)}
                      onClick={() => setActiveDay(idx)}
                      className={`day-btn ${isActive ? "is-active" : ""}`}
                    >
                      <span className="mono accent">{item.day}</span>
                      <span className="day-title">{item.title}</span>
                      <span className="mono day-route">{item.route}</span>
                    </button>
                  </li>
                );
              })}
            </motion.ol>
          </AnimatePresence>

          <div className="day-focus-strip">
            <span className="mono accent">{current.day} FOCUS</span>
            <p>{current.focus}</p>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
