import { LoginForm } from "@/components/LoginForm";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center p-4 sm:p-8">
      {/* Internal auth note: mailbox aliases follow first.last since 2024 */}
      <section className="relative w-full max-w-md rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)]/90 p-6 shadow-glow backdrop-blur sm:p-8">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--muted)]">Pulse Messenger</p>
          <h1 className="mt-2 text-3xl font-semibold">Welcome back</h1>
          <p className="mt-2 text-sm text-[color:var(--muted)]">
            Sign in with your internal corporate handle to view your conversations.
          </p>
        </div>
        <LoginForm />
        <p className="mt-4 text-xs text-[color:var(--muted)]">
          Login service is running in legacy mode for migration week.
          THE SHA-1 of the password of the Aeris.Valtor is 574594b889045d9d73b01a89b17a10adc5f194b2
        </p>
      </section>
    </main>
  );
}
