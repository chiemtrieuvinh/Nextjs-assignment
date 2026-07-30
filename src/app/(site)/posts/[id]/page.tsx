import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts, toSlug } from "@/lib/posts";

type PostPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ id: post.id }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  return post
    ? { title: post.title, description: post.excerpt }
    : { title: "Không tìm thấy bài viết" };
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post || !post.published) notFound();

  const posts = await getPosts();
  const index = posts.findIndex((item) => item.id === post.id);
  const previous = posts[index + 1];
  const next = posts[index - 1];
  const formattedDate = new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "long",
  }).format(new Date(post.publishedAt));

  return (
    <article className="story-page">
      <div className="story-image">
        <Image
          src={post.image}
          alt=""
          fill
          priority
          sizes="(max-width: 900px) 100vw, 1120px"
        />
      </div>
      <div className="story-copy">
        <Link className="category-link" href={`/category/${toSlug(post.category)}`}>
          {post.category}
        </Link>
        <h1>{post.title}</h1>
        <p className="story-meta">{formattedDate} · By {post.author}</p>
        <p className="lead">{post.excerpt}</p>

        {post.format === "audio" && (
          <audio
            className="story-audio"
            src="/media/AirReview-Landmarks-02-ChasingCorporate.mp3"
            controls
          />
        )}

        {post.format === "gallery" && (
          <div className="story-gallery">
            {["work1.jpg", "work2.jpg", "work3.jpg"].map((image) => (
              <Image
                key={image}
                src={`/images/thumbs/gallery/${image}`}
                alt="Bộ ảnh góc làm việc"
                width={800}
                height={533}
              />
            ))}
          </div>
        )}

        {post.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

        <p className="story-tags">
            <strong>Thẻ</strong>
          {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </p>

        <section className="author-box">
          <Image
            src="/images/avatars/user-05.jpg"
            alt={post.author}
            width={72}
            height={72}
          />
          <div>
            <p>Người viết</p>
            <h2>{post.author}</h2>
            <p>Thành viên đóng góp nội dung cho NashTech Stories.</p>
          </div>
        </section>

        <nav className="story-nav" aria-label="Bài viết liền kề">
          <div>
            {previous && (
              <Link href={`/posts/${previous.id}`}>
                <span>Bài trước</span>
                {previous.title}
              </Link>
            )}
          </div>
          <div>
            {next && (
              <Link href={`/posts/${next.id}`}>
                <span>Bài tiếp theo</span>
                {next.title}
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
