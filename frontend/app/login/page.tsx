
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Login failed");
      }

      localStorage.setItem("access_token", data.access_token);
      router.push("/mock-tests");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-950 via-indigo-900 to-blue-900 p-6">
      <form onSubmit={handleLogin}
        className="w-full max-w-md rounded-3xl border border-white/20 bg-white/95 p-9 shadow-2xl">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            🎓
          </div>
          <h1 className="text-3xl font-extrabold text-indigo-950">
            Welcome Back
          </h1>
          <p className="mt-2 text-gray-500">
            Sign in to NiyuktiSetu AI
          </p>
        </div>

        <label className="font-semibold text-gray-700">Email</label>
        <input type="email" required value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="mt-2 mb-5 w-full rounded-xl border border-gray-300 p-3 text-gray-900 outline-none focus:border-indigo-600" />

        <label className="font-semibold text-gray-700">Password</label>
        <input type="password" required value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="mt-2 w-full rounded-xl border border-gray-300 p-3 text-gray-900 outline-none focus:border-indigo-600" />

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <button disabled={loading}
          className="mt-7 w-full rounded-xl bg-gradient-to-r from-indigo-700 to-violet-700 p-3 font-bold text-white shadow-lg hover:from-indigo-800 hover:to-violet-800 disabled:opacity-50">
          {loading ? "Signing in..." : "Login"}
        </button>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <a href="/register" className="font-bold text-indigo-700 hover:underline">
            Register
          </a>
        </p>
      </form>
    </main>
  );
}
