import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCardContent } from "@/components/project-card-content";
import { projects, site } from "@/data/site";

export const metadata: Metadata = {
  title: `Projects · ${site.name}`,
  description: "All projects built and shipped.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[44rem] px-4 pb-20 pt-12 lg:max-w-[45rem] lg:px-6 lg:pt-24">
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <div>
          <p className="font-pixel text-[13px] leading-none text-g500">02 — projects</p>
          <h1 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
            All projects
          </h1>
          <p className="mt-1 text-[13px] text-g500">
            Things I&apos;ve built and shipped.
          </p>
        </div>

        <Link
          href="/"
          className="micro shrink-0 text-g500 transition-colors duration-200 hover:text-ink"
        >
          ← Back
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4">
        {projects.map((p) => (
          <li
            key={p.title}
            className="rounded-2xl border border-g200 bg-linear-to-b from-g50 to-bg p-3.5 shadow-card transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-g300 hover:shadow-card-hover sm:p-5"
          >
            <ProjectCardContent project={p} interactive />
          </li>
        ))}
      </ul>
    </div>
  );
}
