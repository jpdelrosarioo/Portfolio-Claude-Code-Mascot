"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/site";
import { useActiveSection } from "@/lib/use-active-section";
import { HeartButton } from "./heart-button";
import { Icon, type IconName } from "./icons";
import { SocialIcon, socialNameFor } from "./social-icon";
import { ThemeSwitch } from "./theme-switch";

const contentsItems: { id: string; label: string; icon?: IconName }[] = [
  { id: "top", label: "About", icon: "user" },
  { id: "newest-build", label: "Newest build", icon: "spark" },
  ...nav.pages.filter((p) => p.id !== "contact"),
  ...nav.sections,
  ...nav.pages.filter((p) => p.id === "contact"),
];

const sectionIcon: Record<string, IconName> = {
  top: "user",
  "newest-build": "spark",
  blog: "blog",
  projects: "projects",
  experience: "briefcase",
  stack: "layers",
  certifications: "award",
  "learning-building": "book",
  organizations: "users",
  github: "gitBranch",
  contact: "mail",
};

const ids = contentsItems.map((i) => i.id);

const link =
  "group flex items-center gap-2.5 font-mono text-[13px] leading-[1.5] text-g500 transition-colors duration-200 hover:text-ink aria-[current=true]:text-ink";

const fire = (name: string) => window.dispatchEvent(new Event(name));

function Kbd({ children }: { children: string }) {
  return (
    <kbd className="rounded border border-g300 bg-g50 px-1.5 py-0.5 font-mono text-[10px] leading-[10px] text-g500">
      {children}
    </kbd>
  );
}

function Shortcut({
  label,
  keys,
  onClick,
}: {
  label: string;
  keys: [string, string];
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-fit items-center gap-2 text-[12px] leading-[18px] text-g500 transition-colors duration-200 hover:text-ink"
    >
      <span>{label}</span>
      <span className="flex items-center gap-1">
        <Kbd>{keys[0]}</Kbd>
        <span aria-hidden className="text-[10px] leading-[15px]">
          +
        </span>
        <Kbd>{keys[1]}</Kbd>
      </span>
    </button>
  );
}

/** Left-side sticky sidebar with site name, page links, section links (no numbering or borders), typing test, theme controls, and email. */
export function Sidebar() {
  const pathname = usePathname();
  const active = useActiveSection(ids);
  const current = (id: string) => {
    if (pathname.startsWith("/blog")) {
      return id === "blog" ? ("true" as const) : undefined;
    }
    if (pathname.startsWith("/projects")) {
      return id === "projects" ? ("true" as const) : undefined;
    }
    if (pathname.startsWith("/experience")) {
      return id === "experience" ? ("true" as const) : undefined;
    }
    if (pathname.startsWith("/certifications")) {
      return id === "certifications" ? ("true" as const) : undefined;
    }
    if (pathname.startsWith("/organizations")) {
      return id === "organizations" ? ("true" as const) : undefined;
    }
    return active === id ? ("true" as const) : undefined;
  };

  const select = (id: string) =>
    window.dispatchEvent(new CustomEvent("section-select", { detail: id }));

  return (
    <aside
      id="sidebar"
      aria-label="Site"
      className="hidden lg:block lg:pt-24"
    >
      <div className="sticky top-24">
        <Link href="/" className="block truncate font-mono text-[15px] font-semibold leading-[15px] tracking-tight text-ink">
          {site.name}
        </Link>

        <nav aria-label="Sections" className="mt-8">
          <ul className="grid gap-2.5">
            {contentsItems.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/#${s.id}`}
                  aria-current={current(s.id)}
                  onClick={() => select(s.id)}
                  className={link}
                >
                  <Icon name={s.icon ?? sectionIcon[s.id] ?? "arrow"} className="size-3.5" />
                  <span>{s.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 grid gap-4">
          <div className="grid justify-items-start gap-2.5">
            <Shortcut label="Typing test" keys={["Alt", "J"]} onClick={() => fire("open-typing")} />
          </div>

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
                    className="grid h-8 min-w-8 place-items-center rounded-lg px-1.5 font-mono text-xs transition-[color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-g100 hover:text-ink"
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
      </div>
    </aside>
  );
}
