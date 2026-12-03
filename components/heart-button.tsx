"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { cx } from "@/lib/cx";

const STORAGE_KEY = "portfolio-hearts";
const HEART_EVENT = "heart-change";

type FloatingHeart = {
  id: number;
  dx: number;
  rot: number;
  tint: string;
};

const TINTS = ["text-rose-500", "text-pink-500", "text-red-500", "text-rose-400"];

function readLocalHearts(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const n = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(n) && n >= 0 ? n : 0;
  } catch {
    return 0;
  }
}

function writeLocalHearts(n: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(n));
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(HEART_EVENT, { detail: n }));
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}

/** TikTok-style global heart counter supporting single, double-tap, rapid mass-taps, and press-and-hold. */
export function HeartButton({ className }: { className?: string }) {
  const [count, setCount] = useState(0);
  const [popping, setPopping] = useState(false);
  const [particles, setParticles] = useState<FloatingHeart[]>([]);

  const nextId = useRef(0);
  const pendingRef = useRef(0);
  const flushTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const popTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdDelay = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const flushHearts = useCallback(async (useBeacon = false) => {
    if (flushTimer.current) {
      clearTimeout(flushTimer.current);
      flushTimer.current = null;
    }
    const delta = pendingRef.current;
    if (delta <= 0) return;
    pendingRef.current = 0;

    if (useBeacon && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon("/api/hearts", new Blob([JSON.stringify({ delta })], { type: "application/json" }));
      return;
    }

    try {
      const res = await fetch("/api/hearts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ delta }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as { count?: number };
      if (typeof data.count === "number") {
        const merged = data.count + pendingRef.current;
        setCount(merged);
        writeLocalHearts(merged);
      }
    } catch {
      // keep optimistic local count if offline
    }
  }, []);

  useEffect(() => {
    setCount(readLocalHearts());

    fetch("/api/hearts", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number } | null) => {
        if (data && typeof data.count === "number") {
          const merged = data.count + pendingRef.current;
          setCount(merged);
          writeLocalHearts(merged);
        }
      })
      .catch(() => {});

    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<number>).detail;
      setCount(typeof detail === "number" ? detail : readLocalHearts());
    };
    const onHide = () => {
      if (document.visibilityState === "hidden") void flushHearts(true);
    };
    const onPageHide = () => void flushHearts(true);

    window.addEventListener(HEART_EVENT, onSync);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener(HEART_EVENT, onSync);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, [flushHearts]);

  const stopHold = useCallback(() => {
    if (holdDelay.current) {
      clearTimeout(holdDelay.current);
      holdDelay.current = null;
    }
    if (holdInterval.current) {
      clearInterval(holdInterval.current);
      holdInterval.current = null;
    }
  }, []);

  useEffect(() => stopHold, [stopHold]);

  const triggerHeart = useCallback(() => {
    setCount((prev) => {
      const next = prev + 1;
      writeLocalHearts(next);
      return next;
    });

    pendingRef.current += 1;
    if (flushTimer.current) clearTimeout(flushTimer.current);
    flushTimer.current = setTimeout(() => {
      void flushHearts(false);
    }, 450);

    setPopping(true);
    if (popTimer.current) clearTimeout(popTimer.current);
    popTimer.current = setTimeout(() => setPopping(false), 160);

    const id = nextId.current++;
    const dx = Math.round((Math.random() - 0.5) * 32);
    const rot = Math.round((Math.random() - 0.5) * 30);
    const tint = TINTS[id % TINTS.length];

    setParticles((prev) => [...prev.slice(-20), { id, dx, rot, tint }]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 760);
  }, [flushHearts]);

  const onPointerDown = () => {
    stopHold();
    holdDelay.current = setTimeout(() => {
      triggerHeart();
      holdInterval.current = setInterval(triggerHeart, 120);
    }, 280);
  };

  return (
    <div className="relative inline-flex">
      <div aria-hidden="true" className="pointer-events-none absolute -top-2 left-3 z-20">
        {particles.map((p) => (
          <svg
            key={p.id}
            viewBox="0 0 24 24"
            fill="currentColor"
            style={
              {
                "--heart-dx": `${p.dx}px`,
                "--heart-rot": `${p.rot}deg`,
                animation: "float-heart 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
              } as CSSProperties
            }
            className={cx("absolute size-3.5", p.tint)}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        ))}
      </div>

      <button
        type="button"
        onClick={triggerHeart}
        onPointerDown={onPointerDown}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        aria-label={`Send heart (${count} hearts)`}
        title="Tap, double-tap, or hold to send hearts"
        className={cx(
          "inline-flex h-8 shrink-0 select-none items-center gap-1.5 rounded-full border border-g200 bg-g50 px-2.5 font-mono text-[11px] leading-none text-g500 transition-[color,border-color,background-color] duration-200 hover:border-g300 hover:text-ink active:scale-95",
          className,
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill={count > 0 ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={cx(
            "size-3.5 shrink-0 transition-transform duration-150",
            count > 0 && "text-rose-500",
            popping && "scale-125",
          )}
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
        <span className="tabular-nums">{formatCount(count)}</span>
      </button>
    </div>
  );
}
