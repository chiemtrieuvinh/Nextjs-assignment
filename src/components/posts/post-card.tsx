import Image from "next/image";
import Link from "next/link";
import { toSlug } from "@/lib/posts";
import type { Post } from "@/types/post";

export function PostCard({ post }: { post: Post }) {
  const formatLabels = {
    standard: "Bài viết",
    audio: "Âm thanh",
    gallery: "Bộ ảnh",
    video: "Video",
  };

  return (
    <article className="post-card">
      <Link className="post-card-image" href={`/posts/${post.id}`}>
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
        />
        <span className="format-label">{formatLabels[post.format]}</span>
      </Link>
      {post.format === "audio" && (
        <audio
          className="card-audio"
          src="/media/AirReview-Landmarks-02-ChasingCorporate.mp3"
          controls
        />
      )}
      <div className="post-card-copy">
        <Link className="category-link" href={`/category/${toSlug(post.category)}`}>
          {post.category}
        </Link>
        <h2><Link href={`/posts/${post.id}`}>{post.title}</Link></h2>
        <p>{post.excerpt}</p>
      </div>
    </article>
  );
}
