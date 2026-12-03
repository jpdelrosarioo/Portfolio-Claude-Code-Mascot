"use client";

import { useState } from "react";

export type GithubLevel = 0 | 1 | 2 | 3 | 4;
export type GithubDay = { date?: string; level: GithubLevel; count: number } | null;

export type GithubStats = {
  total: number;
  longestStreak: number;
  peakCount: number;
  peakDate?: string;
};

type MonthLabel = { x: number; text: string };

const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;
const LEFT = 30;
const TOP = 18;

const prettyDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const shortDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

/** Client-side interactive GitHub heatmap with 3-stat summary bar and inline hover readout. */
export function GithubGridInteractive({
  weeks,
  monthLabels,
  stats,
  sample,
  width,
  height,
}: {
  weeks: GithubDay[][];
  monthLabels: MonthLabel[];
  stats: GithubStats;
  sample: boolean;
  width: number;
  height: number;
}) {
  const [hovered, setHovered] = useState<NonNullable<GithubDay> | null>(null);

  const defaultSummary = sample
    ? "Sample data · set githubUser in data/site.ts"
    : `${stats.total.toLocaleString()} contributions in the last year`;

  const hoverSummary = hovered
    ? hovered.date
      ? `${hovered.count === 0 ? "No" : hovered.count} contribution${hovered.count === 1 ? "" : "s"} on ${prettyDate(hovered.date)}`
      : `${hovered.count === 0 ? "No" : hovered.count} contribution${hovered.count === 1 ? "" : "s"}`
    : null;

  return (
    <>
      <div className="mb-5 grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="rounded-xl border border-g200 bg-g50 px-3.5 py-3">
          <span className="micro block text-g500">Contributions</span>
          <span className="mt-1 block font-mono text-[18px] font-semibold leading-tight text-ink">
            {stats.total.toLocaleString()}
          </span>
          <span className="micro mt-0.5 block text-g400">Last year</span>
        </div>

        <div className="rounded-xl border border-g200 bg-g50 px-3.5 py-3">
          <span className="micro block text-g500">Longest streak</span>
          <span className="mt-1 block font-mono text-[18px] font-semibold leading-tight text-ink">
            {stats.longestStreak} {stats.longestStreak === 1 ? "day" : "days"}
          </span>
          <span className="micro mt-0.5 block text-g400">Consecutive</span>
        </div>

        <div className="rounded-xl border border-g200 bg-g50 px-3.5 py-3">
          <span className="micro block text-g500">Peak day</span>
          <span className="mt-1 block font-mono text-[18px] font-semibold leading-tight text-ink">
            {stats.peakCount} {stats.peakCount === 1 ? "commit" : "commits"}
          </span>
          <span className="micro mt-0.5 block text-g400">
            {stats.peakDate ? shortDate(stats.peakDate) : "Single day"}
          </span>
        </div>
      </div>

      {/* On a narrow screen the graph keeps its size and scrolls sideways, like GitHub's */}
      <div className="overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`${stats.total.toLocaleString()} GitHub contributions in the last year`}
          className="h-auto w-full min-w-[640px]"
          onMouseLeave={() => setHovered(null)}
        >
          {monthLabels.map((m) => (
            <text
              key={`${m.x}-${m.text}`}
              x={m.x}
              y={10}
              className="fill-g500"
              style={{ fontSize: 10, fontFamily: "var(--font-mono)" }}
            >
              {m.text}
            </text>
          ))}
          {[1, 3, 5].map((row) => (
            <text
              key={row}
              x={0}
              y={TOP + row * STEP + CELL - 2}
              className="fill-g500"
              style={{ fontSize: 10, fontFamily: "var(--font-mono)" }}
            >
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][row]}
            </text>
          ))}
          {weeks.map((week, wi) =>
            week.map((day, di) =>
              day ? (
                <rect
                  key={`${wi}-${di}`}
                  x={LEFT + wi * STEP}
                  y={TOP + di * STEP}
                  width={CELL}
                  height={CELL}
                  rx={2}
                  ry={2}
                  style={{ fill: `var(--gh${day.level})` }}
                  className="cursor-pointer stroke-ink/5 transition-[stroke] duration-150 hover:stroke-ink/60"
                  strokeWidth={1}
                  onMouseEnter={() => setHovered(day)}
                />
              ) : null,
            ),
          )}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className={`micro transition-colors duration-150 ${hoverSummary ? "text-ink" : "text-g500"}`}>
          {hoverSummary ?? defaultSummary}
        </p>
        <div className="micro flex items-center gap-1.5 text-g500" aria-hidden>
          Less
          {[0, 1, 2, 3, 4].map((l) => (
            <span
              key={l}
              className="size-[11px] rounded-[2px] border border-ink/5"
              style={{ background: `var(--gh${l})` }}
            />
          ))}
          More
        </div>
      </div>
    </>
  );
}
