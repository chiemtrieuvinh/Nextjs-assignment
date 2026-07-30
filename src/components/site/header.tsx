"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useState } from "react";

const links = [
  { href: "/", label: "Trang chủ" },
  { href: "/category", label: "Chuyên mục" },
  { href: "/posts/minimalism-never-goes-out-of-style", label: "Bài viết" },
  { href: "/about", label: "Về chúng tôi" },
  { href: "/contact", label: "Liên hệ" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    const input = event.currentTarget.elements.namedItem("q");
    if (input instanceof HTMLInputElement && !input.value.trim()) {
      event.preventDefault();
      input.focus();
    }
  }

  return (
    <header className="site-header">
      <div className="texture" />
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="NashTech Stories - Trang chủ">
          <span>Nash</span>
          <span>Tech.</span>
        </Link>

        <nav
          className={`site-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Điều hướng chính"
        >
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href.split("/").slice(0, 2).join("/"));

            return (
              <Link
                className={active ? "active" : ""}
                href={link.href}
                key={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <Link className="account-link" href="/admin">Đăng nhập</Link>
          <button
            className="icon-button"
            type="button"
            aria-label="Tìm kiếm"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <span aria-hidden="true">⌕</span>
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label="Mở hoặc đóng menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="search-panel">
          <form action="/" onSubmit={submitSearch}>
            <label htmlFor="site-search">Tìm trong chuyên trang</label>
            <input
              id="site-search"
              name="q"
              type="search"
              placeholder="Nhập từ khóa và nhấn Enter"
              autoFocus
            />
          </form>
          <button type="button" onClick={() => setSearchOpen(false)}>
            Đóng
          </button>
        </div>
      )}
    </header>
  );
}
