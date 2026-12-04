"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cx } from "@/lib/cx";

/** Clean centered stacked card deck for mobile: swipe left/right or use Prev/Next + dots. */
export function MobileCardDeck<T>({
  items,
  label,
  getKey,
  getLabel,
  renderItem,
}: {
  items: T[];
  label: string;
  getKey: (item: T) => string;
  getLabel: (item: T) => string;
  renderItem: (item: T, active: boolean) => ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const startX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const n = items.length;
  if (n === 0) return null;

  const go = (d: number) => setIndex((i) => (i + d + n) % n);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("button")) return;
    startX.current = e.clientX;
    didSwipe.current = false;
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 6) didSwipe.current = true;
    setDragX(dx);
  };

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    setDragX(0);
    if (Math.abs(dx) > 40) {
      go(dx < 0 ? 1 : -1);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  return (
    <div className="sm:hidden">
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onClickCapture={(e) => {
          if (didSwipe.current) {
            e.preventDefault();
            e.stopPropagation();
            didSwipe.current = false;
          }
        }}
        onKeyDown={onKeyDown}
        className="relative mx-auto grid w-full max-w-[20rem] touch-pan-y select-none pb-6 outline-none focus-visible:rounded-2xl focus-visible:ring-2 focus-visible:ring-ink/30"
      >
        {items.map((item, i) => {
          const step = (i - index + n) % n;
          const active = step === 0;
          const depth = Math.min(step, 2);
          const tx = active ? dragX : 0;
          const ty = depth * 10;
          const scale = 1 - depth * 0.05;
          const opacity = active ? 1 : step === 1 ? 0.8 : step === 2 ? 0.5 : 0;

          return (
            <div
              key={getKey(item)}
              aria-hidden={!active}
              style={{
                transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
                opacity,
                zIndex: 10 - step,
                transition:
                  active && dragX !== 0
                    ? "none"
                    : "transform 380ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease",
              }}
              className={cx(
                "col-start-1 row-start-1",
                !active && "pointer-events-none [&_a]:pointer-events-none",
              )}
            >
              {renderItem(item, active)}
            </div>
          );
        })}
      </div>

      {n > 1 && (
        <div className="mt-1 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={`Previous ${label}`}
            className="micro px-1 py-2 text-g500 transition-colors duration-200 hover:text-ink"
          >
            ← Prev
          </button>
          <div className="flex items-center gap-1" role="group" aria-label={`Choose ${label}`}>
            {items.map((item, i) => (
              <button
                key={getKey(item)}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${getLabel(item)}`}
                aria-current={i === index}
                className="grid size-8 place-items-center"
              >
                <span
                  className={cx(
                    "block rounded-full bg-ink transition-all duration-300",
                    i === index ? "size-1.5" : "size-1 opacity-25",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={`Next ${label}`}
            className="micro px-1 py-2 text-g500 transition-colors duration-200 hover:text-ink"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
