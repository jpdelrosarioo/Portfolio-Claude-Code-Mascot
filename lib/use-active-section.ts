"use client";

import { useEffect, useState } from "react";

/** Tracks the active section only when a navigation link is clicked (no scroll-spy movement). */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const hashId = decodeURIComponent(window.location.hash.slice(1));
    if (hashId && ids.includes(hashId)) {
      setActive(hashId);
    }

    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id) setActive(id);
    };

    window.addEventListener("section-select", onSelect);
    return () => window.removeEventListener("section-select", onSelect);
  }, [ids]);

  return active;
}
