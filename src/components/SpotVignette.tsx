import React from "react";

interface Props {
  id: string;
}

export default function SpotVignette({ id }: Props) {
  return (
    <svg
      viewBox="0 0 320 170"
      className="vignette-svg"
      fill="none"
      aria-hidden="true"
    >
      <rect x="0.5" y="0.5" width="319" height="169" stroke="currentColor" strokeOpacity="0.16" />
      {id === "munnar" && (
        <g stroke="currentColor" strokeLinecap="round">
          <circle cx="235" cy="46" r="14" stroke="var(--accent)" strokeWidth="1.2" />
          <circle cx="235" cy="46" r="22" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="2 4" />
          <path d="M12 132 C 62 110, 96 58, 152 46 C 198 36, 245 78, 308 66" strokeWidth="1.4" />
          <path d="M12 146 C 72 118, 134 94, 212 106 C 258 113, 286 96, 308 90" strokeOpacity="0.55" strokeDasharray="2 3" />
          <path d="M12 158 C 88 134, 152 122, 232 132 C 268 136, 290 128, 308 124" strokeOpacity="0.4" />
        </g>
      )}
      {id === "alleppey" && (
        <g stroke="currentColor" strokeLinecap="round">
          <path d="M18 116 H302" strokeOpacity="0.35" />
          <path d="M36 132 Q 110 126, 178 132 T 296 132" strokeOpacity="0.3" strokeDasharray="3 5" />
          <path d="M98 114 L 112 104 H 206 L 222 114 Z" strokeWidth="1.3" />
          <path d="M124 104 C 132 82, 184 82, 194 104" strokeWidth="1.2" />
          <circle cx="110" cy="96" r="2.5" fill="var(--accent)" stroke="none" />
          <path d="M46 116 C 48 84, 56 64, 62 48" strokeWidth="1.2" />
          <path d="M62 48 Q 48 44, 38 56 M62 48 Q 76 42, 86 52 M62 48 Q 62 34, 72 28" strokeOpacity="0.65" />
        </g>
      )}
      {id === "fort-kochi" && (
        <g stroke="currentColor" strokeLinecap="round">
          <path d="M16 134 H304" strokeOpacity="0.35" />
          <path d="M74 134 L 118 76 L 204 42" strokeWidth="1.4" />
          <path d="M118 76 L 178 112" strokeOpacity="0.65" />
          <path d="M204 42 L 226 98 L 166 118 L 176 92 Z" stroke="var(--accent)" strokeWidth="1.2" />
          <path d="M74 134 L 54 96" strokeOpacity="0.5" />
          <circle cx="204" cy="42" r="2.5" fill="var(--accent)" stroke="none" />
        </g>
      )}
      {id === "wayanad" && (
        <g stroke="currentColor" strokeLinecap="round">
          <path d="M14 138 L 76 72 L 136 96 L 198 34 L 258 88 L 306 62" strokeWidth="1.35" />
          <path d="M132 138 C 142 102, 178 102, 188 138" stroke="var(--accent)" strokeWidth="1.2" />
          <path d="M52 138 L 52 94 M42 104 L 52 96 L 62 104" strokeOpacity="0.55" />
          <path d="M248 138 L 248 102 M238 112 L 248 104 L 258 112" strokeOpacity="0.55" />
        </g>
      )}
      {id === "varkala" && (
        <g stroke="currentColor" strokeLinecap="round">
          <path d="M16 62 H164 L 178 128 H304" strokeWidth="1.4" />
          <path d="M16 78 H152 M16 94 H146 M16 110 H142" strokeOpacity="0.32" strokeDasharray="3 4" />
          <circle cx="244" cy="48" r="14" stroke="var(--accent)" strokeWidth="1.2" />
          <path d="M188 140 Q 220 132, 250 140 T 302 140" strokeOpacity="0.45" />
        </g>
      )}
    </svg>
  );
}
