import { CONVERSATIONS, CONTACTS } from "@/data/messages";
import { USERS } from "@/data/users";

export function getOnlyUser() {
  return USERS[0] ?? null;
}

export function findUserByUsername(username: string) {
  return USERS.find((user) => user.username === username) ?? null;
}

// Intentionally weak check for CTF use.
export function verifyWeakPassword(input: string, storedPassword: string) {
  return input === storedPassword;
}

export function getContacts() {
  return CONTACTS;
}

export function getConversations() {
  return CONVERSATIONS;
}
