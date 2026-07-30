"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { Post, PostFormat, PostInput } from "@/types/post";

type PostEditorFormProps = {
  post?: Post;
};

export function PostEditorForm({ post }: PostEditorFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isEditing = Boolean(post);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const data = new FormData(event.currentTarget);
    const content = String(data.get("content") ?? "")
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
    const tags = String(data.get("tags") ?? "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const payload: PostInput = {
      title: String(data.get("title") ?? ""),
      excerpt: String(data.get("excerpt") ?? ""),
      content,
      image: String(data.get("image") ?? ""),
      category: String(data.get("category") ?? ""),
      tags,
      author: String(data.get("author") ?? ""),
      format: data.get("format") as PostFormat,
      featured: data.get("featured") === "on",
      published: data.get("published") === "on",
    };

    const response = await fetch(isEditing ? `/api/posts/${post!.id}` : "/api/posts", {
      method: isEditing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = (await response.json()) as { data?: Post; message?: string };
    setSubmitting(false);

    if (!response.ok || !body.data) {
      setError(body.message ?? "Không thể lưu bài viết");
      return;
    }

    router.push(
      `/admin/stories/list?notice=${isEditing ? "updated" : "created"}`,
    );
    router.refresh();
  }

  return (
    <section className="story-form-card">
      <div className="story-form-heading">
        <div>
          <p className="admin-kicker">{isEditing ? "Chỉnh sửa nội dung" : "Nội dung mới"}</p>
          <h2>{isEditing ? "Chỉnh sửa bài viết" : "Tạo bài viết"}</h2>
        </div>
        {post && <code>{post.id}</code>}
      </div>

      <form onSubmit={submit}>
        <label className="wide">
          Tiêu đề
          <input
            name="title"
            required
            defaultValue={post?.title}
            placeholder="Tiêu đề rõ ràng và dễ hiểu"
          />
        </label>
        <label className="wide">
          Mô tả ngắn
          <textarea
            name="excerpt"
            rows={3}
            required
            defaultValue={post?.excerpt}
            placeholder="Đoạn tóm tắt hiển thị trên thẻ bài viết"
          />
        </label>
        <label className="wide">
          Nội dung
          <textarea
            name="content"
            rows={8}
            defaultValue={post?.content.join("\n\n")}
            placeholder="Ngăn cách các đoạn bằng một dòng trống"
          />
        </label>
        <label className="wide">
          Đường dẫn hình ảnh
          <input
            name="image"
            defaultValue={post?.image ?? "/images/thumbs/diagonal-building.jpg"}
            placeholder="/images/thumbs/example.jpg"
          />
        </label>
        <label>
          Chuyên mục
          <input name="category" required defaultValue={post?.category ?? "Thiết kế"} />
        </label>
        <label>
          Tác giả
          <input name="author" required defaultValue={post?.author ?? "Ban biên tập"} />
        </label>
        <label>
          Thẻ <span>(ngăn cách bằng dấu phẩy)</span>
          <input name="tags" defaultValue={post?.tags.join(", ")} placeholder="thiết kế, ý tưởng" />
        </label>
        <label>
          Định dạng
          <select name="format" defaultValue={post?.format ?? "standard"}>
            <option value="standard">Bài viết</option>
            <option value="audio">Âm thanh</option>
            <option value="gallery">Bộ ảnh</option>
            <option value="video">Video</option>
          </select>
        </label>
        <div className="editor-checkboxes wide">
          <label className="checkbox-label">
            <input name="published" type="checkbox" defaultChecked={post?.published} />
            Đã xuất bản
          </label>
          <label className="checkbox-label">
            <input name="featured" type="checkbox" defaultChecked={post?.featured} />
            Bài viết nổi bật
          </label>
        </div>
        {error && <p className="admin-error wide">{error}</p>}
        <div className="form-actions wide">
          <button type="submit" disabled={submitting}>
            {submitting ? "Đang lưu…" : isEditing ? "Lưu thay đổi" : "Tạo bài viết"}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={() => router.push("/admin/stories/list")}
          >
            Hủy
          </button>
        </div>
      </form>
    </section>
  );
}
