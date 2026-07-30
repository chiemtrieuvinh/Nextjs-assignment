import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <section>
          <div className="footer-wordmark"><span>Nash</span><span>Tech.</span></div>
          <p>
            Góc chia sẻ những câu chuyện gần gũi về công nghệ, thiết kế và
            hành trình làm nghề mỗi ngày.
          </p>
        </section>
        <section>
          <h2>Khám phá</h2>
          <ul>
            <li><Link href="/about">Về chúng tôi</Link></li>
            <li><Link href="/">Bài viết mới</Link></li>
            <li><Link href="/contact">Liên hệ</Link></li>
            <li><Link href="/admin">Đăng nhập</Link></li>
          </ul>
        </section>
        <section>
          <h2>Chuyên mục</h2>
          <ul>
            <li><Link href="/category/thiet-ke">Thiết kế</Link></li>
            <li><Link href="/category/nhiep-anh">Nhiếp ảnh</Link></li>
            <li><Link href="/category/giao-dien">Giao diện</Link></li>
            <li><Link href="/category/thuong-hieu">Thương hiệu</Link></li>
          </ul>
        </section>
        <section>
          <h2>Bản tin hàng tháng</h2>
          <p>Nhận những bài viết hữu ích nhất trong hộp thư của bạn.</p>
          <form className="subscribe-form">
            <label className="sr-only" htmlFor="footer-email">Địa chỉ email</label>
            <input id="footer-email" type="email" placeholder="Địa chỉ email" />
            <button type="submit">Đăng ký</button>
          </form>
        </section>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} NashTech Stories</span>
        <span>
          Template gốc bởi{" "}
          <a href="https://www.styleshout.com/" rel="noreferrer" target="_blank">
            styleshout
          </a>
        </span>
        <a href="#top">Lên đầu trang ↑</a>
      </div>
    </footer>
  );
}
