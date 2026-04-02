import { NextResponse } from "next/server";
import { getContacts, getConversations, getOnlyUser } from "@/lib/db";
import { sessionCookieName } from "@/lib/session";

export async function GET(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const hasSession = cookieHeader.includes(`${sessionCookieName()}=`);

  if (!hasSession) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const onlyUser = getOnlyUser();

  return NextResponse.json({
    contacts: getContacts(),
    conversations: getConversations(),
    currentUser: "You",
    meta: {
      totalUsers: onlyUser ? 1 : 0,
      namingFormat: "first.last",
    },
  });
}
