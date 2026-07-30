import Link from "next/link";
import { FeaturedPost } from "@/components/posts/featured-post";
import { PostGrid } from "@/components/posts/post-grid";
import { getPosts } from "@/lib/posts";

type HomeProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const { q } = await searchParams;
  const allPosts = await getPosts();
  const posts = q ? await getPosts({ query: q }) : allPosts;
  const featured = allPosts.find((post) => post.featured) ?? allPosts[0];
  const regularPosts = q
    ? posts
    : posts.filter((post) => post.id !== featured?.id);

  return (
    <>
      {!q && featured && (
        <section className="home-hero" aria-label="Bài viết nổi bật">
          <FeaturedPost post={featured} />
          <div className="hero-side">
            <p className="eyebrow">Góc nhìn</p>
            <blockquote>
              “Công nghệ tốt không chỉ giải quyết vấn đề — nó giúp con người
              làm việc tốt hơn mỗi ngày.”
            </blockquote>
            <p className="quote-author">— NashTech Stories</p>
          </div>
        </section>
      )}

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{q ? "Tìm kiếm" : "Mới cập nhật"}</p>
            <h2>{q ? `Kết quả cho “${q}”` : "Chuyện công nghệ, chuyện người làm nghề"}</h2>
          </div>
          {q && <Link href="/">Xóa tìm kiếm</Link>}
        </div>
        <PostGrid posts={regularPosts} />
      </section>
    </>
  );
}
