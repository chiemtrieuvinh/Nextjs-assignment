import Link from "next/link";
import type { Post } from "@/types/post";

export function FeaturedPost({ post }: { post: Post }) {
  const formattedDate = new Intl.DateTimeFormat("vi-VN", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  }).format(new Date(post.publishedAt));

  return (
    <article className="featured-card">
      <div
        className="featured-background"
        // The image URL is dynamic, so it is applied as an inline custom property.
        style={{ backgroundImage: `url("${post.image}")` }}
      />
      <div className="featured-overlay" />
      <div className="featured-content">
        <p>{formattedDate} · {post.author}</p>
        <h1>
          <Link href={`/posts/${post.id}`}>{post.title}</Link>
        </h1>
        <Link className="read-story" href={`/posts/${post.id}`}>
          Đọc bài viết <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
