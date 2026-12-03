"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { posts, type Post } from "@/data/site";
import { getPostSlug } from "@/lib/blog";
import { cx } from "@/lib/cx";
import { BLOG_CATEGORY_LABEL } from "./blog-post-modal";
import { PostPhotoSwitcher } from "./post-photo-switcher";

type Filter = "all" | Post["category"];

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "life", label: "Life" },
  { id: "event", label: "Events" },
];

/** Horizontal one-card-per-post list for /blog with category filter tabs; clicking opens /blog/[slug]. */
export function AllPostsList() {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all" ? posts : posts.filter((p) => p.category === filter);

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter posts by category"
        className="mb-6 flex items-center gap-1.5"
      >
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={cx(
                "micro rounded-full px-3 py-1.5 transition-colors duration-200",
                active
                  ? "bg-ink text-bg"
                  : "border border-g200 bg-g50 text-g500 hover:border-g300 hover:text-ink",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4">
        {visible.map((p) => {
          const href = `/blog/${getPostSlug(p)}`;
          return (
            <div
              key={`${p.category}-${p.title}`}
              role="link"
              tabIndex={0}
              onClick={() => router.push(href)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push(href);
                }
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-g200 bg-linear-to-b from-g50 to-bg text-left shadow-card transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-g300 hover:shadow-card-hover sm:flex-row"
            >
              <PostPhotoSwitcher
                post={p}
                compact
                sizes="(min-width: 640px) 208px, 100vw"
                className="aspect-[16/10] w-full shrink-0 border-b border-g200/80 sm:w-52 sm:border-b-0 sm:border-r"
                imageClassName="transition-transform duration-300 ease-expo group-hover:scale-[1.04]"
              />

              <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="micro text-g500">
                    {BLOG_CATEGORY_LABEL[p.category]}
                    {p.location ? ` · ${p.location}` : ""}
                  </span>
                  <time className="micro shrink-0 text-g400">{p.date}</time>
                </div>

                <h2 className="mt-2 text-[16px] font-medium leading-snug text-ink transition-transform duration-300 ease-expo group-hover:translate-x-1">
                  {p.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.5] text-g500">
                  {p.excerpt}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
