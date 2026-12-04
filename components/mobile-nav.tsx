"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { cx } from "@/lib/cx";
import { useActiveSection } from "@/lib/use-active-section";
import { HeartButton } from "./heart-button";
import { Icon, type IconName } from "./icons";
import { SocialIcon, socialNameFor } from "./social-icon";
import { ThemeSwitch } from "./theme-switch";

const contentsItems = [
  { id: "top", label: "About" },
  { id: "newest-build", label: "Newest build" },
  ...nav.sections,
];

const sectionIcon: Record<string, IconName> = {
  top: "user",
  "newest-build": "spark",
  experience: "briefcase",
  stack: "layers",
  certifications: "award",
  "learning-building": "book",
  organizations: "users",
  github: "gitBranch",
};

const ids = [
  ...contentsItems.map((i) => i.id),
  ...nav.pages.map((p) => p.id),
];

const navLink =
  "flex items-center gap-2.5 font-mono text-[13px] leading-[1.5] text-g500 transition-colors duration-200 hover:text-ink aria-[current=true]:text-ink";

/** Mobile header with a left-side drawer menu (matching the desktop sidebar) and dark mode inside the menu. */
export function MobileNav() {
  const pathname = usePathname();
  const active = useActiveSection(ids);
  const current = (id: string) => {
    if (pathname.startsWith("/blog")) return id === "blog" ? ("true" as const) : undefined;
    if (pathname.startsWith("/projects")) return id === "projects" ? ("true" as const) : undefined;
    if (pathname.startsWith("/experience")) return id === "experience" ? ("true" as const) : undefined;
    if (pathname.startsWith("/certifications")) return id === "certifications" ? ("true" as const) : undefined;
    return active === id ? ("true" as const) : undefined;
  };
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const open = () => {
    setMounted(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };

  const close = useCallback(() => {
    setShown(false);
    setTimeout(() => {
      setMounted(false);
      openerRef.current?.focus();
    }, 200);
  }, []);

  const openAndClose = (eventName: string) => {
    close();
    setTimeout(() => window.dispatchEvent(new Event(eventName)), 220);
  };

  const selectSection = (id: string) => {
    close();
    window.dispatchEvent(new CustomEvent("section-select", { detail: id }));
  };

  useEffect(() => {
    if (!mounted) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && menuRef.current) {
        const items = menuRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    const mq = matchMedia("(min-width: 1024px)");
    const onMq = (e: MediaQueryListEvent) => e.matches && close();
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [mounted, close]);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-g200 bg-bg/90 px-4 backdrop-blur-md lg:hidden">
        <button
          ref={openerRef}
          type="button"
          onClick={open}
          aria-expanded={mounted}
          aria-controls="mobile-menu"
          aria-label="Open menu"
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-g200 bg-g50 px-2.5 font-mono text-[11px] font-medium uppercase leading-none tracking-[1px] text-g500 transition-colors duration-200 hover:border-g300 hover:text-ink"
        >
          <Icon name="panel" className="size-3.5" />
          <span>Menu</span>
        </button>
        <Link href="/" className="truncate font-mono text-[14px] font-semibold text-ink">
          {site.name}
        </Link>
      </header>

      {mounted && (
        <>
          <div
            aria-hidden="true"
            onPointerDown={close}
            className={cx(
              "fixed inset-0 z-[55] bg-ink/30 backdrop-blur-xs transition-opacity duration-200 lg:hidden",
              shown ? "opacity-100" : "opacity-0",
            )}
          />

          <aside
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className={cx(
              "fixed inset-y-0 left-0 z-[60] flex w-[16.5rem] max-w-[82vw] flex-col overflow-y-auto border-r border-g200 bg-bg px-5 py-6 shadow-card-hover transition-transform duration-200 ease-expo lg:hidden",
              shown ? "translate-x-0" : "-translate-x-full",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <Link
                href="/"
                onClick={close}
                className="truncate font-mono text-[15px] font-semibold leading-[15px] tracking-tight text-ink"
              >
                {site.name}
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="micro inline-flex shrink-0 items-center gap-1 rounded-full border border-g200 bg-g50 px-2.5 py-1 text-g500 transition-colors hover:border-g300 hover:text-ink"
              >
                Close <span aria-hidden>×</span>
              </button>
            </div>

            <div className="mt-7 grid gap-5">
              <nav aria-label="Pages">
                <ul className="grid gap-2.5">
                  {nav.pages.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/#${p.id}`}
                        aria-current={current(p.id)}
                        onClick={() => selectSection(p.id)}
                        className={navLink}
                      >
                        <Icon name={p.icon} className="size-3.5" />
                        <span>{p.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Sections">
                <ul className="grid gap-2.5">
                  {contentsItems.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={`/#${s.id}`}
                        aria-current={current(s.id)}
                        onClick={() => selectSection(s.id)}
                        className={navLink}
                      >
                        <Icon name={sectionIcon[s.id] ?? "arrow"} className="size-3.5" />
                        <span>{s.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="mt-auto grid gap-4 pt-6">
              <button
                type="button"
                onClick={() => openAndClose("open-typing")}
                className="flex w-fit items-center gap-2 text-[12px] leading-[18px] text-g500 transition-colors duration-200 hover:text-ink"
              >
                <Icon name="keyboard" className="size-3.5" />
                <span>Typing test</span>
              </button>

              <ul className="-ml-2 flex flex-wrap items-center gap-x-1 text-g500">
                {site.socials.map((s) => {
                  const icon = socialNameFor(s.label);
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.label} (opens in a new tab)`}
                        title={s.label}
                        className="grid h-8 min-w-8 place-items-center rounded-lg px-1.5 font-mono text-xs transition-[color,background-color] duration-200 hover:bg-g100 hover:text-ink"
                      >
                        {icon ? <SocialIcon name={icon} className="size-4" /> : s.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="flex w-fit items-center gap-2">
                <ThemeSwitch compact />
                <HeartButton className="h-[30px]" />
              </div>

              <a
                href={`mailto:${site.email}`}
                title={site.email}
                className="flex items-center gap-2 truncate font-mono text-[11px] leading-[18px] text-g500 transition-colors duration-200 hover:text-ink"
              >
                <Icon name="mail" className="size-3.5 shrink-0" />
                <span className="truncate">{site.email}</span>
              </a>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
