"use client";

import { useEffect } from "react";
import { applyPerfTier } from "@/lib/perf-tier";

/** Sets `data-perf="high" | "medium" | "low"` on <html> based on GPU & CPU capabilities. */
export function PerfTierSync() {
  useEffect(() => {
    applyPerfTier();
  }, []);

  return null;
}
