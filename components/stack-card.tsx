"use client";

import { useState } from "react";
import { cx } from "@/lib/cx";
import { StackIcon } from "./stack-icon";

type StackGroup = {
  group: string;
  items: string[];
};

export function StackCard({ groups }: { groups: StackGroup[] }) {
  const [activeGroup, setActiveGroup] = useState<string>("All");

  const tabs = ["All", ...groups.map((g) => g.group)];
  const allItems = groups.flatMap((g) => g.items.map((item) => ({ item, group: g.group })));
  const visibleItems =
    activeGroup === "All"
      ? allItems
      : allItems.filter((entry) => entry.group === activeGroup);

  return (
    <div className="rounded-2xl border border-g200 bg-linear-to-b from-g50 to-bg p-[5px] shadow-card">
      <div className="overflow-hidden rounded-xl border border-g200/90 bg-bg/40">
        <div
          role="tablist"
          aria-label="Filter stack by category"
          className="flex flex-wrap items-center gap-1.5 border-b border-g200/80 bg-g50/50 px-3.5 py-2.5 sm:px-4"
        >
          {tabs.map((tab) => {
            const active = activeGroup === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGroup(tab)}
                className={cx(
                  "micro rounded-full px-2.5 py-1 transition-colors duration-200",
                  active
                    ? "bg-ink text-bg"
                    : "border border-g200/80 bg-bg/70 text-g500 hover:border-g300 hover:text-ink",
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid">
          {/* Invisible full-list sizer locks container height across category switches */}
          <ul
            aria-hidden="true"
            className="pointer-events-none invisible col-start-1 row-start-1 flex select-none flex-wrap content-start gap-2 p-4 sm:p-5"
          >
            {allItems.map(({ item, group }) => (
              <li
                key={`sizer-${group}-${item}`}
                className="inline-flex items-center gap-2 rounded-lg border border-g200 px-3 py-1.5 font-mono text-[12px]"
              >
                <span className="size-3.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <ul
            className="col-start-1 row-start-1 flex flex-wrap content-start gap-2 p-4 sm:p-5"
            aria-label={activeGroup === "All" ? "All technologies" : `${activeGroup} technologies`}
          >
            {visibleItems.map(({ item, group }) => (
              <li
                key={`${group}-${item}`}
                title={activeGroup === "All" ? group : undefined}
                className="inline-flex items-center gap-2 rounded-lg border border-g200 bg-g50/70 px-3 py-1.5 font-mono text-[12px] text-ink transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-g400 hover:bg-g100"
              >
                <StackIcon label={item} className="size-3.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
