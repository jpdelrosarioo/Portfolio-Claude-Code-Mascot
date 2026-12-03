"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Post } from "@/data/site";
import { renderHighlightedParagraph } from "./blog-article-content";
import { BLOG_CATEGORY_LABEL, PostPhotoSwitcher } from "./post-photo-switcher";

export { BLOG_CATEGORY_LABEL };

/** Editorial news-style full-post modal shown when clicking any blog card. */
export function BlogPostModal({
  post,
  onClose,
}: {
  post: Post | null;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!post) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [post, onClose]);

  if (!post || !mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 sm:p-5"
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-[100dvh] w-full flex-col overflow-y-auto overscroll-contain bg-bg [transform:translateZ(0)] sm:h-[94dvh] sm:max-w-5xl sm:rounded-2xl sm:border sm:border-g200 sm:shadow-card-hover"
      >
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-g200 bg-bg px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="micro flex items-center gap-1.5 text-g500 transition-colors hover:text-ink"
          >
            ← Back
          </button>

          <div className="hidden items-center gap-2 text-g500 sm:flex">
            <span className="micro text-ink">
              {BLOG_CATEGORY_LABEL[post.category]}
            </span>
            {post.location && (
              <span className="micro">· {post.location}</span>
            )}
            <time className="micro text-g400">· {post.date}</time>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="grid size-8 place-items-center rounded-full border border-g200 bg-g50 text-sm text-g500 transition-colors hover:bg-g100 hover:text-ink"
          >
            ✕
          </button>
        </header>

        <div className="mx-auto w-full max-w-3xl px-5 py-7 sm:px-8 sm:py-10">
          <div className="flex flex-wrap items-center gap-2 text-g500 sm:hidden">
            <span className="micro rounded-full border border-g200 bg-g50 px-2.5 py-0.5 text-ink">
              {BLOG_CATEGORY_LABEL[post.category]}
            </span>
            {post.location && (
              <span className="micro">· {post.location}</span>
            )}
            <time className="micro text-g400">· {post.date}</time>
          </div>

          <h2
            id="blog-modal-title"
            className="mt-3 text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:mt-0 sm:text-[34px]"
          >
            {post.title}
          </h2>

          <p className="mt-3 text-[15px] leading-[1.65] text-g500 sm:text-[17px]">
            {post.excerpt}
          </p>

          <PostPhotoSwitcher
            post={post}
            sizes="(min-width: 768px) 768px, 100vw"
            className="mt-6 aspect-[16/9] w-full border border-g200"
          />

          <div className="my-7 h-px bg-g200" />

          <div className="space-y-5 text-[15px] leading-[1.8] text-ink/90 sm:text-[16px]">
            {(post.content ?? [post.excerpt]).map((para, i) => (
              <p key={i}>{renderHighlightedParagraph(para)}</p>
            ))}
          </div>
        </div>
      </article>
    </div>,
    document.body,
  );
}
