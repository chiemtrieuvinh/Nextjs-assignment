import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { StoriesTable } from "@/components/admin/stories-table";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Bài viết" };

const PAGE_SIZE = 5;

type StoriesListProps = {
  searchParams: Promise<{ page?: string; notice?: string }>;
};

export default async function StoriesListPage({
  searchParams,
}: StoriesListProps) {
  const { page: pageParam, notice } = await searchParams;
  const requestedPage = Number.parseInt(pageParam ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0
    ? requestedPage
    : 1;
  const posts = await getPosts({ includeDrafts: true });
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));

  if (page > totalPages) {
    redirect(`/admin/stories/list?page=${totalPages}`);
  }

  const pagePosts = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const publishedCount = posts.filter((post) => post.published).length;
  const noticeText =
    notice === "created"
      ? "Đã tạo bài viết."
      : notice === "updated"
        ? "Đã cập nhật bài viết."
        : undefined;

  return (
    <>
      <header className="admin-header">
        <div>
          <p>Khu vực quản lý nội dung</p>
          <h1>Bài viết</h1>
        </div>
        <Link className="admin-primary-link" href="/admin/stories/create">
          + Bài viết mới
        </Link>
      </header>

      <section className="admin-stats" aria-label="Thống kê xuất bản">
        <article><span>Tổng bài viết</span><strong>{posts.length}</strong></article>
        <article><span>Đã đăng</span><strong>{publishedCount}</strong></article>
        <article><span>Bản nháp</span><strong>{posts.length - publishedCount}</strong></article>
      </section>

      {noticeText && <p className="admin-message">{noticeText}</p>}

      <section className="admin-table-card">
        <div className="admin-table-heading">
          <div>
            <p className="admin-kicker">Thư viện</p>
            <h2>Tất cả bài viết</h2>
          </div>
          <span>
            {posts.length
              ? `${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, posts.length)} of ${posts.length}`
              : "0 bài viết"}
          </span>
        </div>

        <StoriesTable posts={pagePosts} />

        <nav className="admin-pagination" aria-label="Phân trang bài viết">
          <PaginationLink page={page - 1} disabled={page === 1}>
            ← Trang trước
          </PaginationLink>
          <div>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (pageNumber) => (
                <Link
                  aria-current={pageNumber === page ? "page" : undefined}
                  className={pageNumber === page ? "active" : ""}
                  href={`/admin/stories/list?page=${pageNumber}`}
                  key={pageNumber}
                >
                  {pageNumber}
                </Link>
              ),
            )}
          </div>
          <PaginationLink page={page + 1} disabled={page === totalPages}>
            Trang sau →
          </PaginationLink>
        </nav>
      </section>
    </>
  );
}

function PaginationLink({
  page,
  disabled,
  children,
}: {
  page: number;
  disabled: boolean;
  children: React.ReactNode;
}) {
  return disabled ? (
    <span aria-disabled="true">{children}</span>
  ) : (
    <Link href={`/admin/stories/list?page=${page}`}>{children}</Link>
  );
}
