import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const username = body.username;
  const password = body.password;

  const envUser = process.env.INTERNAL_ADMIN_USER;
  const envPassword = process.env.INTERNAL_ADMIN_PASSWORD;

  if (username !== envUser || password !== envPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });

  response.cookies.set("myomm_internal_auth", "ok", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return response;
}