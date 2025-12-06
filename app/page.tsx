"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
      <h1 className="text-4xl font-bold">Cthulu</h1>
      <Link
        href="/auth/login"
        className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/20"
      >
        Login
      </Link>
      <Link
        href="/auth/signup"
        className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/20"
      >
        Create an account
      </Link>
    </div>
  );
}
