"use client";

import { useState } from "react";
import { posts, type Post } from "@/data/site";
import { BLOG_CATEGORY_LABEL, BlogPostModal } from "./blog-post-modal";
import { PostPhotoSwitcher } from "./post-photo-switcher";
import { Reveal } from "./reveal";

/** Compact photo cards for life updates & events; clicking a card opens the full post modal. */
export function BlogList() {
  const [selected, setSelected] = useState<Post | null>(null);

  return (
    <>
      <Reveal>
        <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          {posts.slice(0, 3).map((p) => (
            <div
              key={p.title}
              role="button"
              tabIndex={0}
              onClick={() => setSelected(p)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(p);
                }
              }}
              className="flex w-[78%] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-2xl border border-g200 bg-linear-to-b from-g50 to-bg text-left shadow-card sm:w-auto"
            >
              <PostPhotoSwitcher
                post={p}
                compact
                sizes="(min-width: 640px) 220px, 100vw"
                className="aspect-[16/10] w-full border-b border-g200/80"
              />

              <div className="flex flex-1 flex-col p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="micro text-g500">
                    {BLOG_CATEGORY_LABEL[p.category]}
                    {p.location ? ` · ${p.location}` : ""}
                  </span>
                  <time className="micro shrink-0 text-g400">{p.date}</time>
                </div>

                <h3 className="mt-1.5 line-clamp-1 text-[14px] font-medium leading-snug text-ink">
                  {p.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[12px] leading-[1.45] text-g500">
                  {p.excerpt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <BlogPostModal post={selected} onClose={() => setSelected(null)} />
    </>
  );
}
