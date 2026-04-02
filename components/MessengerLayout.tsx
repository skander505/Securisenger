"use client";

import { useEffect, useMemo, useState } from "react";
import type { ChatMessage, Contact } from "@/data/messages";

type MessagePayload = {
  contacts: Contact[];
  conversations: Record<string, ChatMessage[]>;
  currentUser: string;
  meta?: {
    totalUsers?: number;
    namingFormat?: string;
  };
};

export function MessengerLayout({ username }: { username: string }) {
  const [payload, setPayload] = useState<MessagePayload | null>(null);
  const [selectedContactId, setSelectedContactId] = useState<string>("admin");

  useEffect(() => {
    async function loadMessages() {
      const response = await fetch("/api/messages", { cache: "no-store" });
      if (!response.ok) {
        window.location.href = "/";
        return;
      }

      const data = (await response.json()) as MessagePayload;
      setPayload(data);
      if (data.contacts.length > 0) {
        setSelectedContactId(data.contacts[0].id);
      }
    }

    loadMessages();
  }, []);

  const selectedContact = useMemo(
    () => payload?.contacts.find((contact) => contact.id === selectedContactId),
    [payload?.contacts, selectedContactId],
  );

  const messages = payload?.conversations[selectedContactId] ?? [];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col p-3 sm:p-6">
      <div className="mb-3 flex items-center justify-between rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)]/80 p-3 text-sm text-[color:var(--muted)]">
        <span>Signed in as: {username}</span>
        <a href="/api/logout" className="rounded-md border border-[color:var(--line)] px-3 py-1 hover:border-[color:var(--accent)]">
          Logout
        </a>
      </div>

      <section className="grid min-h-[75vh] grid-cols-1 gap-3 md:grid-cols-[280px_1fr]">
        <aside className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)]/85 p-3">
          <h2 className="px-2 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">Contacts</h2>
          <ul className="mt-3 space-y-2">
            {payload?.contacts.map((contact) => (
              <li key={contact.id}>
                <button
                  onClick={() => setSelectedContactId(contact.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition ${
                    selectedContactId === contact.id
                      ? "border-[color:var(--accent)] bg-[color:var(--surface-2)]"
                      : "border-[color:var(--line)] hover:border-[color:var(--accent)]/60"
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium">{contact.name}</p>
                    <p className="text-xs text-[color:var(--muted)]">{contact.role}</p>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${contact.online ? "bg-emerald-400" : "bg-zinc-500"}`}
                    aria-label={contact.online ? "Online" : "Offline"}
                  />
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <article className="flex flex-col rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)]/90">
          <header className="border-b border-[color:var(--line)] p-4">
            <p className="text-lg font-semibold">{selectedContact?.name ?? "Conversation"}</p>
            <p className="text-xs text-[color:var(--muted)]">{selectedContact?.online ? "Online" : "Last seen 2h ago"}</p>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message) => {
              const isFromYou = message.from === "You";
              return (
                <div key={message.id} className={`max-w-[80%] rounded-xl border p-3 ${isFromYou ? "ml-auto border-cyan-600/50 bg-cyan-500/10" : "border-[color:var(--line)] bg-[color:var(--surface-2)]"}`}>
                  <p className="mb-1 text-xs uppercase tracking-wide text-[color:var(--muted)]">{message.from}</p>
                  <p className="text-sm leading-6">{message.text}</p>
                  <p className="mt-1 text-right text-[11px] text-[color:var(--muted)]">{message.timestamp}</p>
                </div>
              );
            })}
          </div>

          <footer className="border-t border-[color:var(--line)] p-3 text-xs text-[color:var(--muted)]">
            <span>Legacy inbox sync active.</span>
            <span className="ml-4">Users in shard: {payload?.meta?.totalUsers ?? "unknown"}</span>
          </footer>
        </article>
      </section>
    </main>
  );
}
