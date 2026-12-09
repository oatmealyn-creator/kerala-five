import React, { useEffect, useState } from "react";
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
  labelBelow?: boolean;
}

const PINS: Pin[] = [
  { id: "wayanad", label: "Wayanad · 2,100m", x: 64, y: 66, labelBelow: false },
  { id: "kochi", label: "Fort Kochi · Coast", x: 180, y: 108, labelBelow: true },
  { id: "munnar", label: "Munnar · 1,600m", x: 292, y: 52, labelBelow: false },
  { id: "alleppey", label: "Alleppey · 0m", x: 400, y: 112, labelBelow: true },
  { id: "varkala", label: "Varkala · Cliff", x: 504, y: 74, labelBelow: false }
];

function pinForDay(day: ItineraryDay): string {
  const txt = `${day.title} ${day.route}`.toLowerCase();
  if (txt.includes("wayanad")) return "wayanad";
  if (txt.includes("varkala")) return "varkala";
  if (txt.includes("alleppey")) return "alleppey";
  if (txt.includes("munnar") || txt.includes("shola") || txt.includes("eravikulam")) return "munnar";
  return "kochi";
}

function progressForPin(mode: "5" | "7", pinId: string): number {
  const order5 = ["kochi", "munnar", "alleppey", "varkala"];
  const order7 = ["wayanad", "kochi", "munnar", "alleppey", "varkala"];
  const list = mode === "5" ? order5 : order7;
  const idx = list.indexOf(pinId);
  if (idx <= 0) return 0.04;
  return idx / (list.length - 1);
}

export default function RouteScrubber({ fiveDay, sevenDay }: Props) {
  const [mode, setMode] = useState<"5" | "7">("5");
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const days = mode === "5" ? fiveDay : sevenDay;
  const current = days[Math.min(activeIdx, days.length - 1)] ?? days[0];
  const activePinId = pinForDay(current);
  const progress = progressForPin(mode, activePinId);

  useEffect(() => {
    if (!playing) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % days.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [playing, days.length]);

  const routePath =
    mode === "5"
      ? "M 180 108 C 228 108, 246 52, 292 52 C 338 52, 356 112, 400 112 C 446 112, 466 74, 504 74"
      : "M 64 66 C 114 66, 132 108, 180 108 C 228 108, 246 52, 292 52 C 338 52, 356 112, 400 112 C 446 112, 466 74, 504 74";

  const selectPin = (pinId: string) => {
    setPlaying(false);
    const matchIdx = days.findIndex((d) => pinForDay(d) === pinId);
    if (matchIdx !== -1) setActiveIdx(matchIdx);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="scrubber-shell glass-panel">
        <div className="scrubber-top">
          <div>
            <span className="mono accent-badge">INTERACTIVE ROUTE TRACE</span>
            <h2 className="serif scrubber-title">North to South Circuit</h2>
          </div>

          <div className="scrubber-controls">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className={`tour-btn ${playing ? "is-playing" : ""}`}
              aria-pressed={playing}
            >
              {playing ? "❚❚ Pause Tour" : "▶ Animate Route"}
            </button>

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
                      setPlaying(false);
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
                onMouseEnter={() => {
                  setPlaying(false);
                  setActiveIdx(i);
                }}
                onClick={() => {
                  setPlaying(false);
                  setActiveIdx(i);
                }}
                className={`day-pill ${active ? "is-active" : ""}`}
              >
                {active && (
                  <motion.span
                    layoutId="active-day-pill"
                    className="day-pill-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="day-pill-text">{d.day}</span>
              </button>
            );
          })}
        </div>

        <div className="scrubber-body">
          <svg viewBox="0 0 568 168" className="route-svg" aria-label="Kerala route diagram">
            <line x1="28" y1="146" x2="540" y2="146" stroke="currentColor" strokeOpacity="0.16" />

            {/* Full dashed future path */}
            <path
              d={routePath}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="2"
              strokeDasharray="4 5"
              strokeLinecap="round"
            />

            {/* Animated gold progress path up to active stop */}
            <motion.path
              key={mode}
              d={routePath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0.04 }}
              animate={{ pathLength: progress }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            />

            {PINS.filter((p) => mode === "7" || p.id !== "wayanad").map((pin) => {
              const selected = pin.id === activePinId;
              return (
                <g
                  key={pin.id}
                  onClick={() => selectPin(pin.id)}
                  style={{ cursor: "pointer" }}
                >
                  <line
                    x1={pin.x}
                    y1={pin.y}
                    x2={pin.x}
                    y2={146}
                    stroke="currentColor"
                    strokeOpacity={selected ? 0.35 : 0.1}
                    strokeDasharray="2 3"
                  />

                  {selected && (
                    <motion.circle
                      cx={pin.x}
                      cy={pin.y}
                      r="12"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="1.5"
                      initial={{ scale: 0.65, opacity: 0.95 }}
                      animate={{ scale: 1.55, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}

                  <circle cx={pin.x} cy={pin.y} r="16" fill="transparent" />
                  <motion.circle
                    cx={pin.x}
                    cy={pin.y}
                    r={selected ? 6 : 4}
                    initial={false}
                    animate={{ r: selected ? 6 : 4 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    fill={selected ? "var(--accent)" : "currentColor"}
                  />

                  <text
                    x={pin.x}
                    y={pin.labelBelow ? pin.y + 22 : pin.y - 16}
                    textAnchor="middle"
                    fill="currentColor"
                    opacity={selected ? 1 : 0.62}
                    fontSize="10.5"
                    fontWeight={selected ? "600" : "400"}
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="day-readout"
            >
              <div className="readout-meta">
                <span className="mono accent-badge">{current.day}</span>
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
