import type { Metadata } from "next";
import { ContactForm } from "@/components/site/contact-form";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: "Liên hệ với đội ngũ NashTech Stories.",
};

export default function ContactPage() {
  return (
    <article className="page-shell compact-page">
      <div className="contact-banner">
        <span>10.7769° N</span>
        <strong>Thành phố Hồ Chí Minh</strong>
        <span>106.7009° E</span>
      </div>
      <div className="page-copy">
        <p className="eyebrow">Kết nối cùng chúng tôi</p>
        <h1>Chúng tôi luôn sẵn sàng lắng nghe.</h1>
        <p className="lead">
          Có ý tưởng cho một bài viết, góp ý hoặc câu hỏi? Hãy gửi lời nhắn cho
          đội ngũ biên tập qua biểu mẫu bên dưới.
        </p>
        <div className="contact-details">
          <section>
            <h2>Địa chỉ</h2>
            <p>Quận 1<br />Thành phố Hồ Chí Minh, Việt Nam</p>
          </section>
          <section>
            <h2>Thông tin liên hệ</h2>
            <p>hello@nashtech-stories.local<br />+84 28 555 0123</p>
          </section>
        </div>
        <ContactForm />
      </div>
    </article>
  );
}
