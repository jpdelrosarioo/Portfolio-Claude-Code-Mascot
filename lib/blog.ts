import { posts, type Post } from "@/data/site";

/** Converts a post title into a URL-safe slug for /blog/[slug]. */
export function getPostSlug(post: Post): string {
  return post.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Finds a post matching the given URL slug. */
export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => getPostSlug(p) === slug);
}
