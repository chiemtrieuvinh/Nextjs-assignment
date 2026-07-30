import type { Metadata } from "next";
import Link from "next/link";
import { PostGrid } from "@/components/posts/post-grid";
import { getCategories, getPosts, toSlug } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Chuyên mục",
  description: "Khám phá các bài viết theo từng chủ đề.",
};

export default async function CategoriesPage() {
  const [categories, posts] = await Promise.all([
    getCategories(),
    getPosts(),
  ]);

  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">Khám phá theo chủ đề</p>
        <h1>Tất cả chuyên mục</h1>
        <nav aria-label="Danh sách chuyên mục">
          {categories.map((category) => (
            <Link href={`/category/${toSlug(category)}`} key={category}>
              {category}
            </Link>
          ))}
        </nav>
      </header>
      <section className="content-section category-content">
        <PostGrid posts={posts} />
      </section>
    </>
  );
}
