import type { Metadata } from "next";
import Link from "next/link";
import { AllPostsList } from "@/components/all-posts-list";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Blog · ${site.name}`,
  description: "Life updates, events, and notes.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-[44rem] px-4 pb-20 pt-12 lg:max-w-[45rem] lg:px-6 lg:pt-24">
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <div>
          <p className="font-pixel text-[13px] leading-none text-g500">01 — blog</p>
          <h1 className="mt-3 text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
            All posts
          </h1>
          <p className="mt-1 text-[13px] text-g500">
            Life updates, events, and things learned along the way.
          </p>
        </div>

        <Link
          href="/"
          className="micro shrink-0 text-g500 transition-colors duration-200 hover:text-ink"
        >
          ← Back
        </Link>
      </div>

      <AllPostsList />
    </div>
  );
}
