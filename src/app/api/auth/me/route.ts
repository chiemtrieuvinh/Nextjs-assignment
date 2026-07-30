import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const authenticated = verifySessionToken(
    request.cookies.get(SESSION_COOKIE)?.value,
  );
  return NextResponse.json({ authenticated }, { status: authenticated ? 200 : 401 });
}
