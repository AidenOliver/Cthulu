"use client";

import { FormEvent, useState } from "react";

export default function SignUp() {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Unable to create account.");
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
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
          <h1 className="text-3xl font-semibold text-white">Create account</h1>
          <p className="text-sm text-zinc-300">Enter your details to get started.</p>
        </header>

        <label className="block text-sm font-medium text-white">
          Name
          <input
            className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-base text-white outline-none placeholder:text-zinc-400 focus:border-white"
            type="text"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
        </label>

        <label className="block text-sm font-medium text-white">
          Email
          <input
            className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-base text-white outline-none placeholder:text-zinc-400 focus:border-white"
            type="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            required
          />
        </label>

        <label className="block text-sm font-medium text-white">
          Password
          <input
            className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-base text-white outline-none placeholder:text-zinc-400 focus:border-white"
            type="password"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            minLength={8}
            required
          />
        </label>

        {error && (
          <p className="rounded-2xl bg-rose-500/10 px-4 py-2 text-sm text-rose-200">{error}</p>
        )}
        {status === "success" && (
          <p className="rounded-2xl bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
            Account created! Check your inbox.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-2xl bg-indigo-600 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-indigo-500 disabled:opacity-60"
        >
          {status === "submitting" ? "Creating…" : "Sign up"}
        </button>
      </form>
    </main>
  );
}
