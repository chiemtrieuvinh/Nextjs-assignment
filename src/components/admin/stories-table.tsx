"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Post } from "@/types/post";

export function StoriesTable({ posts }: { posts: Post[] }) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string>();
  const [error, setError] = useState("");

  async function togglePublished(post: Post) {
    setPendingId(post.id);
    setError("");
    const response = await fetch(`/api/posts/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !post.published }),
    });
    setPendingId(undefined);

    if (!response.ok) {
      setError("Không thể cập nhật bài viết.");
      return;
    }
    router.refresh();
  }

  async function remove(post: Post) {
    if (!window.confirm(`Xóa bài viết “${post.title}”?`)) return;
    setPendingId(post.id);
    setError("");
    const response = await fetch(`/api/posts/${post.id}`, { method: "DELETE" });
    setPendingId(undefined);

    if (!response.ok) {
      setError("Không thể xóa bài viết.");
      return;
    }
    router.refresh();
  }

  if (!posts.length) {
    return (
      <div className="admin-empty">
        <p>Trang này chưa có bài viết.</p>
        <Link href="/admin/stories/create">Tạo bài viết mới</Link>
      </div>
    );
  }

  return (
    <>
      {error && <p className="admin-error">{error}</p>}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Bài viết</th>
              <th>Chuyên mục</th>
              <th>Trạng thái</th>
              <th>Ngày đăng</th>
              <th><span className="sr-only">Thao tác</span></th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id} aria-busy={pendingId === post.id}>
                <td>
                  <strong>{post.title}</strong>
                  <span>{post.author}</span>
                </td>
                <td>{post.category}</td>
                <td>
                  <button
                    className={`status ${post.published ? "published" : "draft"}`}
                    type="button"
                    disabled={pendingId === post.id}
                    onClick={() => togglePublished(post)}
                  >
                    {post.published ? "Đã đăng" : "Bản nháp"}
                  </button>
                </td>
                <td>
                  {new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium" }).format(
                    new Date(post.publishedAt),
                  )}
                </td>
                <td className="row-actions">
                  {post.published && (
                    <Link href={`/posts/${post.id}`} target="_blank">Xem</Link>
                  )}
                  <Link href={`/admin/stories/edit/${post.id}`}>Sửa</Link>
                  <button
                    type="button"
                    disabled={pendingId === post.id}
                    onClick={() => remove(post)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
