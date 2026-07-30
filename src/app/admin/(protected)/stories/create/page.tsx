import type { Metadata } from "next";
import { PostEditorForm } from "@/components/admin/post-editor-form";

export const metadata: Metadata = { title: "Tạo bài viết" };

export default function CreateStoryPage() {
  return (
    <>
      <header className="admin-page-heading">
        <p>Bài viết / Tạo mới</p>
        <h1>Tạo bài viết</h1>
      </header>
      <PostEditorForm />
    </>
  );
}
