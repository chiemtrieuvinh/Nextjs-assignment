import Link from "next/link";
import { getPosts } from "@/lib/posts";

export default async function DynamicRoutesExamplePage() {
  const posts = await getPosts();

  return (
    <article className="example-page">
      <p className="eyebrow">Dynamic route</p>
      <h1>Điều hướng tới dynamic route dựa trên [id].</h1>
      <p>
        Mỗi liên kết sử dụng id của bài viết để render đúng trang
        `/examples/dynamic-routes-example-2/[id]`.
      </p>
      <div className="example-list">
        {posts.slice(0, 5).map((post) => (
          <Link href={`/examples/dynamic-routes-example-2/${post.id}`} key={post.id}>
            <span>{post.category}</span>
            {post.title} <strong>→</strong>
          </Link>
        ))}
      </div>
    </article>
  );
}
