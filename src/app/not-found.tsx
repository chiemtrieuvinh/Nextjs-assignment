import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404</p>
      <h1>Không tìm thấy nội dung.</h1>
      <p>Bài viết có thể chưa được xuất bản, đã di chuyển hoặc không còn tồn tại.</p>
      <Link href="/">Quay về trang chủ</Link>
    </main>
  );
}
