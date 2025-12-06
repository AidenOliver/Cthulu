"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Invalid email or password.");
      }

      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
      setStatus("error");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-4 text-white">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/40 backdrop-blur"
      >
        <header className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold text-white">Welcome back</h1>
          <p className="text-sm text-zinc-300">Sign in to continue.</p>
        </header>

        <label className="block text-sm font-medium text-white">
          Email
          <input
            className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-base text-white outline-none placeholder:text-zinc-400 focus:border-white"
            type="email"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            required
          />
        </label>

        <label className="block text-sm font-medium text-white">
          Password
          <input
            className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-base text-white outline-none placeholder:text-zinc-400 focus:border-white"
            type="password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            minLength={8}
            required
          />
        </label>

        {error && (
          <p className="rounded-2xl bg-rose-500/10 px-4 py-2 text-sm text-rose-200" role="alert">
            {error}
          </p>
        )}

        {status === "success" && (
          <p className="rounded-2xl bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200" role="status">
            Signed in! Redirecting…
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-2xl bg-indigo-500 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-indigo-400 disabled:opacity-60"
        >
          {status === "submitting" ? "Signing in…" : "Sign in"}
        </button>

        <p className="text-center text-sm text-zinc-400">
          Need an account?{" "}
          <Link href="/auth/signup" className="text-white underline-offset-4 hover:underline">
            Create one
          </Link>
          .
        </p>
      </form>
    </main>
  );
}
