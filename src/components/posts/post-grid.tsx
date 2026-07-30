import type { Post } from "@/types/post";
import { PostCard } from "./post-card";

export function PostGrid({ posts }: { posts: Post[] }) {
  if (!posts.length) {
    return (
      <div className="empty-state">
        <h2>Chưa tìm thấy bài viết</h2>
        <p>Hãy thử từ khóa khác hoặc xem những bài viết mới nhất.</p>
      </div>
    );
  }

  return (
    <div className="post-grid">
      {posts.map((post) => <PostCard key={post.id} post={post} />)}
    </div>
  );
}
