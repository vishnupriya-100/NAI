
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const registerResponse = await fetch(
        "http://127.0.0.1:8000/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            full_name: name,
            email,
            mobile: mobile || null,
            password,
          }),
        }
      );

      const registerData = await registerResponse.json();

      if (!registerResponse.ok) {
        throw new Error(registerData.detail || "Registration failed");
      }

      const loginResponse = await fetch(
        "http://127.0.0.1:8000/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const loginData = await loginResponse.json();

      if (!loginResponse.ok) {
        throw new Error(
          loginData.detail || "Account created. Please login separately."
        );
      }

      localStorage.setItem("access_token", loginData.access_token);
      router.push("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-900 p-6">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-lg rounded-3xl bg-white p-9 shadow-2xl"
      >
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-extrabold text-indigo-950">
            Create Account
          </h1>
          <p className="mt-2 text-gray-500">
            Welcome to NiyuktiSetu AI
          </p>
        </div>

        <label className="font-semibold text-gray-700">Full Name</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className="mb-4 mt-2 w-full rounded-xl border p-3 text-gray-900"
        />

        <label className="font-semibold text-gray-700">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="mb-4 mt-2 w-full rounded-xl border p-3 text-gray-900"
        />

        <label className="font-semibold text-gray-700">Mobile Number</label>
        <input
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Enter mobile number"
          className="mb-4 mt-2 w-full rounded-xl border p-3 text-gray-900"
        />

        <label className="font-semibold text-gray-700">Password</label>
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a password"
          className="mt-2 w-full rounded-xl border p-3 text-gray-900"
        />

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-7 w-full rounded-xl bg-gradient-to-r from-indigo-700 to-purple-700 p-3 font-bold text-white hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already registered?{" "}
          <a href="/login" className="font-bold text-indigo-700">
            Login
          </a>
        </p>
      </form>
    </main>
  );
}
