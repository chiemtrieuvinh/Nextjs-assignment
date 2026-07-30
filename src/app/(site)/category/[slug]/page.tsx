import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostGrid } from "@/components/posts/post-grid";
import { getCategories, getPosts, toSlug } from "@/lib/posts";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({ slug: toSlug(category) }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Chuyên mục ${toTitleCase(normalizeSlug(slug))}` };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const categories = await getCategories();
  const normalizedSlug = normalizeSlug(slug);
  const category = categories.find((item) => toSlug(item) === normalizedSlug);
  if (!category) notFound();

  const posts = await getPosts({ category });

  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">Khám phá kho bài viết</p>
        <h1>Chuyên mục: {category}</h1>
        <nav aria-label="Các chuyên mục khác">
          {categories.map((item) => (
            <Link
              className={item === category ? "active" : ""}
              href={`/category/${toSlug(item)}`}
              key={item}
            >
              {item}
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

function toTitleCase(value: string) {
  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function normalizeSlug(value: string) {
  try {
    return toSlug(decodeURIComponent(value));
  } catch {
    return toSlug(value);
  }
}
