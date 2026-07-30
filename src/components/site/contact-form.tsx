"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        Họ và tên
        <input name="name" required />
      </label>
      <label>
        Địa chỉ email
        <input name="email" type="email" required />
      </label>
      <label>
        Website <span>(không bắt buộc)</span>
        <input name="website" type="url" />
      </label>
      <label>
        Nội dung
        <textarea name="message" rows={7} required />
      </label>
      <button type="submit">Gửi tin nhắn</button>
      {sent && <p className="form-success">Cảm ơn bạn — tin nhắn demo đã được ghi nhận.</p>}
    </form>
  );
}
