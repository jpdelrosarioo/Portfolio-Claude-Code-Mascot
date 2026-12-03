import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { renderHighlightedParagraph } from "@/components/blog-article-content";
import { BLOG_CATEGORY_LABEL, PostPhotoSwitcher } from "@/components/post-photo-switcher";
import { posts, site } from "@/data/site";
import { getPostBySlug, getPostSlug } from "@/lib/blog";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: getPostSlug(post) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: `Blog · ${site.name}` };
  return {
    title: `${post.title} · ${site.name}`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-[44rem] px-4 pb-20 pt-12 lg:max-w-[45rem] lg:px-6 lg:pt-24">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-g500">
          <span className="micro rounded-full border border-g200 bg-g50 px-2.5 py-0.5 text-ink">
            {BLOG_CATEGORY_LABEL[post.category]}
          </span>
          {post.location && <span className="micro">· {post.location}</span>}
          <time className="micro text-g400">· {post.date}</time>
        </div>

        <Link
          href="/blog"
          className="micro inline-flex shrink-0 items-center gap-1 rounded-full border border-g200 bg-g50 px-3 py-1.5 text-g500 transition-colors duration-200 hover:border-g300 hover:text-ink"
        >
          ← All posts
        </Link>
      </div>

      <h1 className="text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[2.125rem]">
        {post.title}
      </h1>

      <p className="mt-3 text-[15px] leading-[1.65] text-g500 sm:text-[16px]">
        {post.excerpt}
      </p>

      <PostPhotoSwitcher
        post={post}
        sizes="(min-width: 768px) 720px, 100vw"
        className="mt-6 aspect-[16/9] w-full border border-g200 shadow-card"
      />

      <div className="my-7 h-px bg-g200" />

      <div className="space-y-5 text-[15px] leading-[1.8] text-ink/90 sm:text-[16px]">
        {(post.content ?? [post.excerpt]).map((para, i) => (
          <p key={i}>{renderHighlightedParagraph(para)}</p>
        ))}
      </div>
    </article>
  );
}
