import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostEditorForm } from "@/components/admin/post-editor-form";
import { getPost } from "@/lib/posts";

type EditStoryPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: EditStoryPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  return { title: post ? `Chỉnh sửa ${post.title}` : "Không tìm thấy bài viết" };
}

export default async function EditStoryPage({ params }: EditStoryPageProps) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <>
      <header className="admin-page-heading">
        <p>Bài viết / Chỉnh sửa</p>
        <h1>Chỉnh sửa bài viết</h1>
      </header>
      <PostEditorForm post={post} />
    </>
  );
}
