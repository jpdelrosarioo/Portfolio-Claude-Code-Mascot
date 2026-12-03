"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Post } from "@/data/site";
import { cx } from "@/lib/cx";

export const BLOG_CATEGORY_LABEL: Record<Post["category"], string> = {
  life: "Life update",
  event: "Event",
};

const AUTO_SWITCH_MS = 4000;
const SWIPE_DISTANCE_PX = 40;
const SWIPE_VELOCITY_PX_MS = 0.28;

/** Fixed-ratio blog photo container with smooth left/right swipe + auto-switching. */
export function PostPhotoSwitcher({
  post,
  sizes,
  className,
  imageClassName,
  compact = false,
}: {
  post: Post;
  sizes: string;
  className?: string;
  imageClassName?: string;
  compact?: boolean;
}) {
  const photos = post.images?.length
    ? post.images
    : post.image
      ? [post.image]
      : [];

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const wheelActiveRef = useRef(false);
  const wheelIdleTimerRef = useRef<number | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    lastX: number;
    startTime: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  useEffect(() => {
    setIndex(0);
    setDragOffset(0);
    setIsDragging(false);
    dragRef.current = null;
  }, [post.title]);

  const activeIndex = photos.length > 0 ? index % photos.length : 0;
  const hasMultiple = photos.length > 1;

  useEffect(() => {
    if (!hasMultiple || paused || isDragging) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
    }, AUTO_SWITCH_MS);
    return () => window.clearInterval(timer);
  }, [hasMultiple, paused, isDragging, photos.length]);

  // Allow two-finger trackpad / horizontal wheel swipes while hovering over the image without clicking
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !hasMultiple) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 6) {
        return;
      }
      e.preventDefault();

      // Keep gesture locked while momentum/inertia wheel events are still arriving
      if (wheelIdleTimerRef.current !== null) {
        window.clearTimeout(wheelIdleTimerRef.current);
      }
      wheelIdleTimerRef.current = window.setTimeout(() => {
        wheelActiveRef.current = false;
        wheelIdleTimerRef.current = null;
      }, 180);

      if (wheelActiveRef.current || Math.abs(e.deltaX) < 15) return;
      wheelActiveRef.current = true;

      if (e.deltaX > 0) {
        setIndex((i) => (i + 1) % photos.length);
      } else {
        setIndex((i) => (i - 1 + photos.length) % photos.length);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (wheelIdleTimerRef.current !== null) {
        window.clearTimeout(wheelIdleTimerRef.current);
        wheelIdleTimerRef.current = null;
      }
      wheelActiveRef.current = false;
    };
  }, [hasMultiple, photos.length]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      startTime: performance.now(),
      moved: false,
    };
    suppressClickRef.current = false;
    setIsDragging(true);
    setDragOffset(0);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    drag.lastX = e.clientX;
    const deltaX = e.clientX - drag.startX;
    if (Math.abs(deltaX) > 6) {
      drag.moved = true;
    }
    setDragOffset(deltaX);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if already released
    }

    const deltaX = drag.lastX - drag.startX;
    const elapsed = Math.max(1, performance.now() - drag.startTime);
    const velocity = deltaX / elapsed;

    if (drag.moved) {
      suppressClickRef.current = true;
    }

    if (
      Math.abs(deltaX) > SWIPE_DISTANCE_PX ||
      Math.abs(velocity) > SWIPE_VELOCITY_PX_MS
    ) {
      if (deltaX < 0) {
        setIndex((i) => (i + 1) % photos.length);
      } else {
        setIndex((i) => (i - 1 + photos.length) % photos.length);
      }
    }

    setIsDragging(false);
    setDragOffset(0);
  };

  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.stopPropagation();
      e.preventDefault();
      suppressClickRef.current = false;
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onLostPointerCapture={finishDrag}
      onClickCapture={onClickCapture}
      className={cx(
        "relative overflow-hidden bg-g100 select-none",
        hasMultiple && "touch-pan-y cursor-grab active:cursor-grabbing",
        className,
      )}
    >
      {photos.length > 0 ? (
        <>
          <div
            className={cx(
              "flex h-full w-full will-change-transform",
              !isDragging &&
                "transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            )}
            style={{
              transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
            }}
          >
            {photos.map((src, i) => (
              <div key={src} className="relative h-full w-full shrink-0">
                <Image
                  src={src}
                  alt={`${post.title} (${i + 1} of ${photos.length})`}
                  fill
                  quality={95}
                  sizes={sizes}
                  draggable={false}
                  className={cx("object-cover pointer-events-none", imageClassName)}
                />
              </div>
            ))}
          </div>

          {hasMultiple && (
            <>
              <div
                className={cx(
                  "absolute inset-x-0 z-10 flex items-center justify-center",
                  compact ? "bottom-1 gap-0.5" : "bottom-2 gap-1",
                )}
              >
                {photos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Show photo ${i + 1}`}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIndex(i);
                    }}
                    className="grid place-items-center p-1.5"
                  >
                    <span
                      className={cx(
                        "block rounded-full transition-all duration-300",
                        compact ? "h-1.5" : "h-2",
                        i === activeIndex
                          ? compact
                            ? "w-4 bg-white"
                            : "w-5 bg-white"
                          : compact
                            ? "w-1.5 bg-white/55 hover:bg-white/85"
                            : "w-2 bg-white/55 hover:bg-white/85",
                      )}
                    />
                  </button>
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        <div className="halftone-fine flex h-full w-full items-center justify-center opacity-45">
          <span
            className={cx(
              "micro rounded-full border border-g300 bg-bg/90 py-1 text-g500",
              compact ? "px-2.5" : "px-3",
            )}
          >
            {BLOG_CATEGORY_LABEL[post.category]}
          </span>
        </div>
      )}
    </div>
  );
}
