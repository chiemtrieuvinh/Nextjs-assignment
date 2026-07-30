import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/posts";

type DynamicExampleProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ id: post.id }));
}

export default async function DynamicExampleDetail({
  params,
}: DynamicExampleProps) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <article className="example-page">
      <p className="eyebrow">Kết quả dynamic [id]</p>
      <h1>{post.title}</h1>
      <p>{post.excerpt}</p>
      <p className="example-id">ID đã được xử lý: <code>{post.id}</code></p>
      <div className="example-links">
        <Link href="/examples/dynamic-routes-example-2">← Chọn bài viết khác</Link>
        <Link href={`/posts/${post.id}`}>Đọc toàn bộ bài viết →</Link>
      </div>
    </article>
  );
}
