"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.get("email"),
        password: data.get("password"),
      }),
    });

    setSubmitting(false);
    if (!response.ok) {
      const body = (await response.json()) as { message?: string };
      setError(body.message ?? "Không thể đăng nhập");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form className="login-form" onSubmit={submit}>
      <label>
        Email
        <input
          name="email"
          type="email"
          defaultValue="admin@nashtech.local"
          autoComplete="username"
          required
        />
      </label>
      <label>
        Mật khẩu
        <input
          name="password"
          type="password"
          defaultValue="admin123"
          autoComplete="current-password"
          required
        />
      </label>
      {error && <p className="admin-error">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? "Đang đăng nhập…" : "Đăng nhập"}
      </button>
    </form>
  );
}
