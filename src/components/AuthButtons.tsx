"use client";

import { signIn, signOut } from "next-auth/react";

export function SignInButton() {
  return (
    <button
      onClick={() => signIn("google")}
      className="w-full rounded-full border border-yellow bg-transparent px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-yellow transition hover:bg-yellow hover:text-floor"
    >
      Entrar con Google
    </button>
  );
}

export function SignOutButton({ title }: { title: string }) {
  return (
    <button
      onClick={() => signOut()}
      title={title}
      className="font-mono text-xs uppercase tracking-wider text-iron transition hover:text-chalk"
    >
      Salir
    </button>
  );
}
