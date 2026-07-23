import { auth } from "@/lib/auth";
import { SignInButton, SignOutButton } from "@/components/AuthButtons";

export const dynamic = "force-dynamic";

export default async function Home() {
  const session = await auth();

  if (!session?.user?.id) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-floor px-6">
        <div className="w-full max-w-xs text-center">
          <h1
            className="mb-1 text-8xl uppercase leading-none tracking-tight text-yellow"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            VAMO
          </h1>
          <h2
            className="mb-8 text-8xl uppercase leading-none tracking-tight text-chalk"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            AL CHIM
          </h2>
          <p className="mb-10 font-mono text-xs uppercase tracking-[0.2em] text-iron">
            Tu registro de entrenamiento
          </p>
          <SignInButton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-floor">
      <header className="sticky top-0 z-10 border-b border-rule bg-floor/95 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-5 py-3">
          <span
            className="text-2xl uppercase tracking-tight text-yellow"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            VAMO AL CHIM
          </span>
          <SignOutButton title={session.user.email ?? ""} />
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 pb-24 pt-8">
        <p className="font-mono text-xs uppercase tracking-widest text-iron">
          Bienvenido, {session.user.name?.split(" ")[0]}
        </p>
        <h2
          className="mt-1 text-5xl uppercase leading-none text-chalk"
          style={{ fontFamily: "var(--font-anton)" }}
        >
          HOY
        </h2>
        <p className="mt-6 font-mono text-sm text-iron">
          — Próximamente: registrá tu entrenamiento de hoy
        </p>
      </main>
    </div>
  );
}
