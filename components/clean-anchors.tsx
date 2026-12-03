"use client";

import { useEffect } from "react";

/**
 * In-page links (the sidebar, the mobile menu, "Back to top", the section links) are written as `href="#projects"`, which
 * makes the browser add `#projects` to the address. This scrolls the target smoothly to the center of the viewport instead
 * and keeps the address clean. Without JavaScript the links still work the normal way.
 */
export function CleanAnchors() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href^='#'], a[href^='/#']") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      const rawHref = link.getAttribute("href")!;
      const id = decodeURIComponent(rawHref.startsWith("/#") ? rawHref.slice(2) : rawHref.slice(1));
      if (!id) return;

      window.dispatchEvent(new CustomEvent("section-select", { detail: id }));

      // On other pages (e.g. /blog), let Next.js Link navigate back to /#id
      if (location.pathname !== "/") return;

      const target = document.getElementById(id);
      if (!target && id !== "top") return;

      e.preventDefault();

      const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      if (id === "top") {
        window.scrollTo({ top: 0, behavior });
      } else {
        const rect = target!.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        const tall = rect.height > window.innerHeight * 0.55;
        const top = tall
          ? absoluteTop - 96
          : absoluteTop - (window.innerHeight - rect.height) / 2;
        window.scrollTo({ top: Math.max(0, top), behavior });
      }

      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
