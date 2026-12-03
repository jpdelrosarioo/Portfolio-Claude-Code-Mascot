"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./latest-build.module.css";

const ROW_WIDTHS = [84, 70, 90, 62, 76] as const;
const CHIPS = [
  { label: "Validated", pos: "c1", rowIndex: 1 },
  { label: "Approved", pos: "c2", rowIndex: 3 },
  { label: "Archived", pos: "c3", rowIndex: 4 },
] as const;

export function SyllbaseStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  const [out, setOut] = useState(false);
  const [doneRows, setDoneRows] = useState<boolean[]>(() => ROW_WIDTHS.map(() => false));
  const [onChips, setOnChips] = useState<boolean[]>(() => CHIPS.map(() => false));
  const [num, setNum] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
      setGo(true);
      setDoneRows(ROW_WIDTHS.map(() => true));
      setOnChips(CHIPS.map(() => true));
      setNum(96);
      return;
    }

    let timers: number[] = [];
    let rafId = 0;
    let cancelled = false;

    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
    };

    const countTo = (durationMs: number, target: number) => {
      const start = performance.now();
      const step = (now: number) => {
        if (cancelled) return;
        const p = Math.min((now - start) / durationMs, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setNum(Math.round(target * eased));
        if (p < 1) {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    const clearAll = () => {
      timers.forEach(clearTimeout);
      timers = [];
      cancelAnimationFrame(rafId);
    };

    const play = () => {
      if (cancelled) return;
      clearAll();
      setGo(false);
      setDoneRows(ROW_WIDTHS.map(() => false));
      setOnChips(CHIPS.map(() => false));
      setNum(0);

      // Flush the reset state before adding `.go` so CSS transitions fire reliably
      rafId = requestAnimationFrame(() => {
        if (cancelled) return;
        void stageRef.current?.offsetWidth;
        setOut(false);
        setGo(true);

        later(() => countTo(4800, 96), 1000);

        ROW_WIDTHS.forEach((_, i) => {
          later(() => {
            setDoneRows((prev) => {
              const next = [...prev];
              next[i] = true;
              return next;
            });
          }, 1450 + i * 1000);
        });

        CHIPS.forEach((chip, k) => {
          later(() => {
            setOnChips((prev) => {
              const next = [...prev];
              next[k] = true;
              return next;
            });
          }, 1750 + chip.rowIndex * 1000);
        });

        later(() => setOut(true), 9400);
        later(play, 9850);
      });
    };

    play();

    return () => {
      cancelled = true;
      clearAll();
    };
  }, []);

  return (
    <div className={styles.stageWrap} aria-hidden="true">
      <div
        ref={stageRef}
        className={`${styles.stage} ${go ? styles.go : ""} ${out ? styles.out : ""}`}
      >
        <div className={`${styles.layer} ${styles.l2}`} />
        <div className={`${styles.layer} ${styles.l1}`} />
        <div className={`${styles.layer} ${styles.front}`}>
          <div className={styles.hd}>
            <span className={styles.sq} />
            <div className={styles.t}>
              <s />
              <s />
            </div>
            <div className={styles.bar}>
              <u />
            </div>
          </div>
          <div>
            {ROW_WIDTHS.map((w, i) => (
              <div
                key={i}
                className={`${styles.row} ${doneRows[i] ? styles.done : ""}`}
              >
                <i className={styles.pill} />
                <div className={styles.ln} style={{ "--w": `${w}%` } as CSSProperties}>
                  <s />
                  <s />
                </div>
                <span className={styles.ck}>
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2.4 6.4 5 9 9.6 3.4" />
                  </svg>
                </span>
              </div>
            ))}
          </div>
          {!reducedMotion && <div className={styles.beam} />}
        </div>

        <div className={styles.ring}>
          <svg viewBox="0 0 78 78">
            <circle className={styles.tr} cx="39" cy="39" r="34" />
            <circle className={styles.pr} cx="39" cy="39" r="34" />
          </svg>
          <div>
            <strong>{num}</strong>
            <small>% aligned</small>
          </div>
        </div>

        {CHIPS.map((chip, k) => (
          <div
            key={chip.label}
            className={`${styles.chip} ${styles[chip.pos]} ${onChips[k] ? styles.on : ""}`}
          >
            <i>
              <svg
                viewBox="0 0 10 10"
                fill="none"
                stroke="#fff"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 5.2 4.2 7.4 8 2.8" />
              </svg>
            </i>
            {chip.label}
          </div>
        ))}
      </div>
    </div>
  );
}
