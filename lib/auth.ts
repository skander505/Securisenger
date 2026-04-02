import { findUserByUsername, verifyWeakPassword } from "@/lib/db";

export type LoginResult =
  | { ok: true; username: string }
  | { ok: false; status: 404 | 401; message: string };

export function loginWithWeakAuth(username: string, password: string): LoginResult {
  const user = findUserByUsername(username);

  if (!user) {
    return {
      ok: false,
      status: 404,
      message: "User not found",
    };
  }

  if (!verifyWeakPassword(password, user.password)) {
    return {
      ok: false,
      status: 401,
      message: "Incorrect password",
    };
  }

  return {
    ok: true,
    username: user.username,
  };
}
