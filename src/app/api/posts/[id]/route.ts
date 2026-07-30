import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { deletePost, getPost, updatePost } from "@/lib/posts";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import type { PostInput } from "@/types/post";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post || !post.published) {
    return NextResponse.json({ message: "Không tìm thấy bài viết" }, { status: 404 });
  }
  return NextResponse.json(
    { data: post },
    { headers: { "Access-Control-Allow-Origin": "*" } },
  );
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  if (!isAdmin(request)) {
    return NextResponse.json({ message: "Chưa được xác thực" }, { status: 401 });
  }

  const { id } = await params;
  const input = (await request.json()) as Partial<PostInput>;
  const post = await updatePost(id, input);
  if (!post) {
    return NextResponse.json({ message: "Không tìm thấy bài viết" }, { status: 404 });
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ data: post });
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  if (!isAdmin(request)) {
    return NextResponse.json({ message: "Chưa được xác thực" }, { status: 401 });
  }

  const { id } = await params;
  const deleted = await deletePost(id);
  if (!deleted) {
    return NextResponse.json({ message: "Không tìm thấy bài viết" }, { status: 404 });
  }
  revalidatePath("/", "layout");
  return new NextResponse(null, { status: 204 });
}

function isAdmin(request: NextRequest) {
  return verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
}
