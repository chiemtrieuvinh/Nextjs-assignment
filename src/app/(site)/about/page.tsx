import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Về chúng tôi",
  description: "Tìm hiểu về mục tiêu và câu chuyện của NashTech Stories.",
};

export default function AboutPage() {
  return (
    <article className="page-shell">
      <div className="page-image">
        <Image
          src="/images/thumbs/about-us.jpg"
          alt="Không gian làm việc sáng tạo"
          fill
          priority
          sizes="(max-width: 900px) 100vw, 1100px"
        />
      </div>
      <div className="page-copy">
        <p className="eyebrow">Câu chuyện của chúng tôi</p>
        <h1>Cùng nhau tạo nên những giá trị có ý nghĩa.</h1>
        <p className="lead">
          NashTech Stories là chuyên trang demo chia sẻ những góc nhìn gần gũi
          về công nghệ, thiết kế và công việc sáng tạo.
        </p>
        <p>
          Chúng tôi kể lại những kinh nghiệm thực tế, bài học nhỏ và ý tưởng có
          thể áp dụng trong công việc hằng ngày. Mỗi bài viết hướng đến sự rõ
          ràng, hữu ích và tôn trọng thời gian của người đọc.
        </p>
        <p>
          Website được phát triển từ một HTML template và xây dựng lại bằng
          Next.js App Router để mang đến trải nghiệm nhanh, hiện đại và dễ mở rộng.
        </p>
        <div className="value-grid">
          <section>
            <h2>Chúng tôi là ai.</h2>
            <p>Những người làm công nghệ, thiết kế và luôn tò mò về cách mọi thứ vận hành.</p>
          </section>
          <section>
            <h2>Vì sao chia sẻ.</h2>
            <p>Để biến kinh nghiệm thực tế thành câu chuyện dễ hiểu, giúp người khác bắt đầu thuận lợi hơn.</p>
          </section>
          <section>
            <h2>Chúng tôi viết gì.</h2>
            <p>Câu chuyện nghề nghiệp, góc nhìn thiết kế và những bài học công nghệ đời thường.</p>
          </section>
          <section>
            <h2>Cách chúng tôi làm.</h2>
            <p>Biên tập cẩn thận, ví dụ thực tế và luôn đặt trải nghiệm người đọc lên trước.</p>
          </section>
        </div>
      </div>
    </article>
  );
}
