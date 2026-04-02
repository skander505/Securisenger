export default function DebugPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center p-4">
      {/* debug-clue: user handle format = first.last */}
      <section className="w-full rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)]/90 p-6">
        <h1 className="text-2xl font-semibold">Debug Console Snapshot</h1>
        <p className="mt-3 text-sm text-[color:var(--muted)]">
          auth.users.active = 1
        </p>
        <p className="mt-1 text-sm text-[color:var(--muted)]">
          auth.namingPolicy = first.last
        </p>
        <p className="mt-1 text-sm text-[color:var(--muted)]">
          auth.recoveryEmailDomain = @internal.local
        </p>
      </section>
    </main>
  );
}
