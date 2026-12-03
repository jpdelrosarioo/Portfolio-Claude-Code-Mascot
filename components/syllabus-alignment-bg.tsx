import type { CSSProperties } from "react";

const ROWS = [
  { y: 50, tagW: 16, bar1W: 52, bar2W: 34, dx: "8px", sd: "0.95s" },
  { y: 71, tagW: 18, bar1W: 60, bar2W: 42, dx: "-7px", sd: "1.65s" },
  { y: 92, tagW: 14, bar1W: 46, bar2W: 54, dx: "9px", sd: "2.35s" },
  { y: 113, tagW: 17, bar1W: 58, bar2W: 32, dx: "-6px", sd: "3.05s" },
  { y: 134, tagW: 15, bar1W: 50, bar2W: 40, dx: "7px", sd: "3.75s" },
];

/** Motion-graphic-grade Document Scan & Halftone Diff animation for the LatestBuild card. */
export function SyllabusAlignmentBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl select-none"
    >
      {/* Soft organic white radial highlight sweep */}
      <div
        className="absolute inset-0 opacity-85"
        style={{
          background:
            "radial-gradient(ellipse 60% 90% at 58% 22%, rgb(255 255 255 / 0.24), transparent 68%)",
        }}
      />

      {/* Drifting multi-layer cloud fog effect */}
      <div
        className="fog-drift-1 absolute -bottom-10 -left-12 h-36 w-[75%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgb(255 255 255 / 0.28), rgb(219 234 254 / 0.14) 50%, transparent 75%)",
        }}
      />
      <div
        className="fog-drift-2 absolute -bottom-8 -right-10 h-40 w-[70%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgb(255 255 255 / 0.25), rgb(191 219 254 / 0.12) 52%, transparent 76%)",
        }}
      />
      <div
        className="fog-drift-3 absolute -top-10 right-[10%] h-32 w-[55%] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgb(255 255 255 / 0.2), transparent 72%)",
        }}
      />

      {/* Dithered halftone dot field with subtle synchronized shimmer */}
      <div
        className="halftone-fine mg-halftone-sweep absolute inset-y-0 right-0 w-3/4"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgb(255 255 255 / 0.42) 1px, transparent 1.5px)",
          maskImage:
            "radial-gradient(ellipse 85% 95% at 88% 55%, #000 10%, rgb(0 0 0 / 0.45) 50%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 95% at 88% 55%, #000 10%, rgb(0 0 0 / 0.45) 50%, transparent 82%)",
        }}
      />

      {/* Right-anchored 2.5D layered syllabus sheet + AI motion-graphic scanner */}
      <div className="absolute inset-y-0 right-0 flex items-center justify-end pr-3 opacity-35 sm:pr-5 sm:opacity-95">
        <svg
          viewBox="0 0 220 170"
          fill="none"
          className="h-[88%] w-auto max-w-[195px] text-blue-600"
        >
          <defs>
            <linearGradient id="scan-glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="0.24" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
            <clipPath id="progress-clip">
              <rect x="128" y="21" width="38" height="4" rx="2" />
            </clipPath>
          </defs>

          {/* Ambient floating pixel sparkles */}
          <rect x="16" y="34" width="4" height="4" rx="0.5" className="mg-sparkle-1 fill-white/80" />
          <rect x="200" y="52" width="3.5" height="3.5" rx="0.5" className="mg-sparkle-2 fill-white/80" />
          <rect x="194" y="128" width="4" height="4" rx="0.5" className="mg-sparkle-3 fill-white/80" />

          {/* Back-most layered sheet (parallax layer 3) */}
          <rect
            x="50"
            y="20"
            width="142"
            height="140"
            rx="7"
            className="mg-sheet-back fill-white/45 stroke-white/50"
            strokeWidth="1"
          />

          {/* Middle layered sheet (parallax layer 2) */}
          <rect
            x="42"
            y="14"
            width="142"
            height="140"
            rx="7"
            className="mg-sheet-mid fill-white/70 stroke-white/75"
            strokeWidth="1"
          />

          {/* Front active syllabus sheet (parallax layer 1) */}
          <g className="mg-sheet-front">
            <rect
              x="34"
              y="8"
              width="142"
              height="142"
              rx="7"
              className="fill-white/95 stroke-white"
              strokeWidth="1.2"
            />

            {/* Header: document emblem + title + live alignment progress bar with shimmer */}
            <rect x="44" y="18" width="14" height="14" rx="3" fill="currentColor" opacity="0.16" />
            <rect x="48" y="22" width="6" height="6" rx="1" fill="currentColor" opacity="0.6" />
            <rect x="64" y="19" width="48" height="4" rx="1.5" fill="currentColor" opacity="0.6" />
            <rect x="64" y="26" width="28" height="2.5" rx="1" fill="currentColor" opacity="0.28" />

            {/* Alignment score progress bar */}
            <rect x="128" y="21" width="38" height="4" rx="2" fill="currentColor" opacity="0.14" />
            <g clipPath="url(#progress-clip)">
              <rect
                x="128"
                y="21"
                width="38"
                height="4"
                rx="2"
                fill="currentColor"
                className="mg-progress"
              />
              <rect
                x="128"
                y="20"
                width="14"
                height="6"
                fill="white"
                className="mg-shimmer"
              />
            </g>

            <line
              x1="44"
              y1="40"
              x2="166"
              y2="40"
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeWidth="1"
            />

            {/* 5 choreographed syllabus section rows */}
            {ROWS.map((row) => {
              const barEndX = 44 + row.tagW + 5 + row.bar1W;
              return (
                <g key={row.y}>
                  <line
                    x1="44"
                    y1={row.y + 14}
                    x2="166"
                    y2={row.y + 14}
                    stroke="currentColor"
                    strokeOpacity="0.06"
                    strokeWidth="1"
                  />

                  {/* Outcome tag + 2-line diff bars with spring follow-through */}
                  <g
                    className="mg-row"
                    style={{ "--dx": row.dx, "--sd": row.sd } as CSSProperties}
                  >
                    <rect
                      x="44"
                      y={row.y - 1}
                      width={row.tagW}
                      height="9"
                      rx="2"
                      fill="currentColor"
                      opacity="0.16"
                      className="mg-tag"
                      style={{ "--sd": row.sd } as CSSProperties}
                    />
                    <rect
                      x={44 + row.tagW + 5}
                      y={row.y}
                      width={row.bar1W}
                      height="4"
                      rx="1.5"
                      fill="currentColor"
                      opacity="0.75"
                    />
                    <rect
                      x={44 + row.tagW + 5}
                      y={row.y + 6.5}
                      width={row.bar2W}
                      height="2.5"
                      rx="1"
                      fill="currentColor"
                      opacity="0.28"
                    />
                  </g>

                  {/* Connecting sync thread from row to status badge */}
                  <line
                    x1={barEndX + 4}
                    y1={row.y + 2}
                    x2="151"
                    y2={row.y + 2}
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    className="mg-thread"
                    style={{ "--sd": row.sd } as CSSProperties}
                  />

                  {/* Status box + expanding ripple ring + spring checkmark */}
                  <rect
                    x="154"
                    y={row.y - 1}
                    width="11"
                    height="11"
                    rx="2.5"
                    fill="currentColor"
                    opacity="0.12"
                  />
                  <circle
                    cx="159.5"
                    cy={row.y + 4.5}
                    r="6"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="mg-ring"
                    style={{ "--sd": row.sd } as CSSProperties}
                  />
                  <path
                    d={`M 156.8 ${row.y + 4.7} L 158.8 ${row.y + 6.7} L 162.5 ${row.y + 2.5}`}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mg-check"
                    style={{ "--sd": row.sd } as CSSProperties}
                  />
                </g>
              );
            })}

            {/* Multi-layered AI Scanline sweeping down the sheet */}
            <g className="mg-scan-line">
              <rect x="28" y="-18" width="154" height="36" fill="url(#scan-glow)" />
              <line
                x1="28"
                y1="0"
                x2="182"
                y2="0"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.95"
              />
              <rect x="27" y="-2" width="3" height="4" rx="0.5" fill="currentColor" opacity="0.9" />
              <rect x="180" y="-2" width="3" height="4" rx="0.5" fill="currentColor" opacity="0.9" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
