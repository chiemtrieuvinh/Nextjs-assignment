"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const adminLinks = [
  { href: "/admin/stories/list", label: "Bài viết" },
  { href: "/admin/stories/create", label: "Tạo bài mới" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/">NT.</Link>
        <nav>
          {adminLinks.map((link) => (
            <Link
              className={pathname.startsWith(link.href) ? "active" : ""}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/" target="_blank">Xem website ↗</Link>
        </nav>
        <button type="button" onClick={logout}>Đăng xuất</button>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
