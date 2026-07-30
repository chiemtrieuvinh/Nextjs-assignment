import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  SESSION_COOKIE,
  validateCredentials,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { email?: string; password?: string };

  if (
    !body.email ||
    !body.password ||
    !validateCredentials(body.email, body.password)
  ) {
    return NextResponse.json(
      { message: "Email hoặc mật khẩu không chính xác" },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ user: { email: body.email } });
  response.cookies.set(SESSION_COOKIE, createSessionToken(body.email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 8,
    path: "/",
  });
  return response;
}
