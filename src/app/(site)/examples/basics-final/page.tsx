import Link from "next/link";

export default function ApiExamplePage() {
  return (
    <article className="example-page">
      <p className="eyebrow">API &amp; Route Handlers</p>
      <h1>API mô phỏng cho trang public và trang quản trị.</h1>
      <p>
        Website đọc từ một content service dùng chung. Cùng dữ liệu đó được
        cung cấp dưới dạng JSON cho ứng dụng bên thứ ba và được quản lý từ khu
        vực biên tập đã xác thực.
      </p>
      <pre>{`GET  /api/posts
GET  /api/posts?category=Thiết%20kế
GET  /api/posts/:id
POST /api/posts       (admin session)
PATCH /api/posts/:id  (admin session)
DELETE /api/posts/:id (admin session)`}</pre>
      <div className="example-links">
        <Link href="/api/posts">Xem trước JSON API →</Link>
        <Link href="/admin">Mở khu vực quản trị →</Link>
      </div>
    </article>
  );
}
