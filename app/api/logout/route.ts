import { NextResponse } from "next/server";
import { sessionCookieName } from "@/lib/session";

export async function GET(request: Request) {
  const response = NextResponse.redirect(new URL("/", request.url));
  response.cookies.set({
    name: sessionCookieName(),
    value: "",
    maxAge: 0,
    path: "/",
  });
  return response;
}
