import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { isAuthenticated } from "@/lib/auth";

export const metadata: Metadata = { title: "Đăng nhập" };

export default async function LoginPage() {
  if (await isAuthenticated()) redirect("/admin");

  return (
    <main className="login-page">
      <section className="login-intro">
        <Link href="/" className="admin-brand">NT.</Link>
        <div>
          <p className="admin-kicker">NashTech Stories</p>
          <h1>Nơi những câu chuyện hay được bắt đầu.</h1>
          <p>Quản lý bản nháp, xuất bản bài viết và cập nhật nội dung trang chủ.</p>
        </div>
      </section>
      <section className="login-panel">
        <div className="login-card">
          <p className="admin-kicker">Chào mừng trở lại</p>
          <h2>Đăng nhập để tiếp tục</h2>
          <p>Sử dụng tài khoản demo để truy cập khu vực quản lý nội dung.</p>
          <LoginForm />
          <div className="demo-credentials">
            <span>Tài khoản demo</span>
            <code>admin@nashtech.local / admin123</code>
          </div>
          <Link href="/">← Quay lại website</Link>
        </div>
      </section>
    </main>
  );
}
