import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createPost, getPosts } from "@/lib/posts";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";
import type { PostFormat, PostInput } from "@/types/post";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category") ?? undefined;
  const query = request.nextUrl.searchParams.get("q") ?? undefined;
  const includeDrafts =
    request.nextUrl.searchParams.get("drafts") === "true" &&
    verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  const posts = await getPosts({ category, query, includeDrafts });

  return NextResponse.json(
    { data: posts, count: posts.length },
    { headers: corsHeaders },
  );
}

export async function POST(request: NextRequest) {
  if (!verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value)) {
    return NextResponse.json({ message: "Chưa được xác thực" }, { status: 401 });
  }

  const body = (await request.json()) as Partial<PostInput>;
  const error = validatePost(body);
  if (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }

  const post = await createPost(body as PostInput);
  revalidatePath("/", "layout");
  return NextResponse.json({ data: post }, { status: 201 });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

function validatePost(input: Partial<PostInput>) {
  if (!input.title?.trim()) return "Tiêu đề là bắt buộc";
  if (!input.excerpt?.trim()) return "Mô tả ngắn là bắt buộc";
  if (!input.category?.trim()) return "Chuyên mục là bắt buộc";
  if (!input.author?.trim()) return "Tác giả là bắt buộc";
  if (!isFormat(input.format)) return "Định dạng không hợp lệ";
  return undefined;
}

function isFormat(value?: string): value is PostFormat {
  return ["standard", "audio", "gallery", "video"].includes(value ?? "");
}
