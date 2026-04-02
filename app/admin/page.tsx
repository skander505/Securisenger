export default function AdminPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center p-4">
      <section className="w-full rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)]/90 p-6 text-sm">
        <h1 className="text-xl font-semibold">Admin Panel</h1>
        <p className="mt-3 text-[color:var(--muted)]">Access denied. You are not an administrator.</p>
        <p className="mt-2 text-[color:var(--muted)]">Telemetry: user_count=1 | login_template=first.last</p>
      </section>
    </main>
  );
}
