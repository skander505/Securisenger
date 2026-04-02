import { cookies } from "next/headers";

const COOKIE_NAME = "ctf_session";

export async function getSessionUsername() {
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;

  if (!value) {
    return null;
  }

  return value;
}

export function sessionCookieName() {
  return COOKIE_NAME;
}
