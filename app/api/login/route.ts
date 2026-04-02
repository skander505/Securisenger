import { NextResponse } from "next/server";
import { loginWithWeakAuth } from "@/lib/auth";
import { sessionCookieName } from "@/lib/session";

export async function POST(request: Request) {
  const body = (await request.json()) as { username?: string; password?: string };
  const username = (body.username ?? "").trim();
  const password = body.password ?? "";

  const result = loginWithWeakAuth(username, password);

  if (!result.ok) {
    return NextResponse.json({ message: result.message }, { status: result.status });
  }

  const response = NextResponse.json(
    {
      message: "Login successful",
      notice: "Legacy auth mode enabled",
    },
    { status: 200 },
  );

  // Intentionally weak session cookie for challenge purposes.
  response.cookies.set({
    name: sessionCookieName(),
    value: result.username,
    httpOnly: false,
    secure: false,
    sameSite: "lax",
    path: "/",
  });

  response.headers.set("X-Auth-Mode", "weak-single-user");
  return response;
}
