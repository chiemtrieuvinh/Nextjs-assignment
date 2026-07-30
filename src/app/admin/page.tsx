import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Quản trị" };

export default async function AdminPage() {
  await requireAdmin();
  redirect("/admin/stories/list");
}
