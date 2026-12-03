import type { CSSProperties } from "react";
import { latestBuild } from "@/data/site";
import { Reveal } from "./reveal";
import { SyllbaseStage } from "./syllbase-stage";
import styles from "./latest-build.module.css";

const TITLE_TEXT = "SYLLBASE";

/** One wide card for the newest app — keeps the same compact size with the Syllbase motion-graphics stage. */
export function LatestBuild() {
  const badgeLabel = latestBuild.badges[0] ?? "New";
  const visitLink = latestBuild.links[0];

  return (
    <Reveal id="newest-build" as="section" aria-label="Newest build" className="mt-14 scroll-mt-20">
      <p className="micro mb-3 text-g500">Newest build</p>
      <section className={`${styles.card} shadow-card`} aria-label={TITLE_TEXT}>
        {/* Drifting school-building shadow */}
        <div className={styles.sky} aria-hidden="true">
          <svg width="0" height="0" style={{ position: "absolute" }}>
            <defs>
              <symbol id="sch" viewBox="0 0 800 220">
                <rect x="0" y="200" width="800" height="20" />
                <rect x="66" y="170" width="8" height="32" />
                <ellipse cx="70" cy="150" rx="34" ry="38" />
                <rect x="726" y="176" width="8" height="26" />
                <ellipse cx="730" cy="158" rx="28" ry="32" />
                <rect x="150" y="130" width="150" height="72" />
                <rect x="500" y="130" width="150" height="72" />
                <rect x="300" y="100" width="200" height="102" />
                <polygon points="288,100 400,52 512,100" />
                <rect x="372" y="28" width="56" height="30" />
                <polygon points="366,28 400,4 434,28" />
                <rect x="399" y="-6" width="2" height="12" />
                <rect x="282" y="194" width="236" height="8" />
                <g fill="rgba(255,255,255,.13)">
                  <circle cx="400" cy="43" r="9" />
                  <rect x="318" y="110" width="10" height="84" />
                  <rect x="356" y="110" width="10" height="84" />
                  <rect x="395" y="110" width="10" height="84" />
                  <rect x="434" y="110" width="10" height="84" />
                  <rect x="472" y="110" width="10" height="84" />
                  <rect x="168" y="150" width="14" height="24" />
                  <rect x="200" y="150" width="14" height="24" />
                  <rect x="232" y="150" width="14" height="24" />
                  <rect x="264" y="150" width="14" height="24" />
                  <rect x="522" y="150" width="14" height="24" />
                  <rect x="554" y="150" width="14" height="24" />
                  <rect x="586" y="150" width="14" height="24" />
                  <rect x="618" y="150" width="14" height="24" />
                </g>
              </symbol>
            </defs>
          </svg>
          <div className={`${styles.lay} ${styles.far}`}>
            <svg>
              <use href="#sch" />
            </svg>
            <svg>
              <use href="#sch" />
            </svg>
            <svg>
              <use href="#sch" />
            </svg>
          </div>
          <div className={`${styles.lay} ${styles.near}`}>
            <svg>
              <use href="#sch" />
            </svg>
            <svg>
              <use href="#sch" />
            </svg>
            <svg>
              <use href="#sch" />
            </svg>
          </div>
        </div>

        <div>
          <span className={styles.badge}>
            <i aria-hidden="true" />
            {badgeLabel}
          </span>
          <h2 className={styles.title} aria-label={TITLE_TEXT} role="img">
            {TITLE_TEXT.split("").map((ch, i) => (
              <span key={i}>
                <b aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                  {ch}
                </b>
              </span>
            ))}
          </h2>
          <p className={styles.desc}>{latestBuild.description}</p>
          {visitLink && (
            <a
              className={styles.visit}
              href={visitLink.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {visitLink.label}
              <svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 11 11 3M5 3h6v6" />
              </svg>
            </a>
          )}
        </div>

        <SyllbaseStage />
      </section>
    </Reveal>
  );
}
