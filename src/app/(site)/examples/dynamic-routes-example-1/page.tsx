import Link from "next/link";

export default function StaticRoutesExamplePage() {
  return (
    <article className="example-page">
      <p className="eyebrow">Static route</p>
      <h1>Điều hướng giữa trang chủ và static route.</h1>
      <p>
        Đây là một static route của App Router. Header và footer được dùng
        chung, trong khi <code>Link</code> của Next.js thực hiện điều hướng phía client.
      </p>
      <div className="example-links">
        <Link href="/">← Quay về trang chủ</Link>
        <Link href="/about">Mở một static route khác →</Link>
      </div>
    </article>
  );
}
