
"use client";

import { useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

interface Profile {
  id: number;
  full_name: string;
  email: string;
  mobile?: string | null;
}

export default function Home() {
  const [mode, setMode] = useState<"login" | "register">("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");

  const [token, setToken] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);

  const [profileName, setProfileName] = useState("");
  const [profileMobile, setProfileMobile] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const endpoint =
      mode === "login" ? "/auth/login" : "/auth/register";

    const body =
      mode === "login"
        ? { email, password }
        : {
            full_name: fullName,
            email,
            mobile: mobile || null,
            password,
          };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Request failed"
        );
      }

      if (mode === "login") {
        setToken(data.access_token);
        setProfile(null);
        setMessage("Login successful!");
      } else {
        setMessage("Registration successful! Please log in.");
        setMode("login");
        setPassword("");
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  async function fetchProfile() {
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to fetch profile");
      }

      setProfile(data);
      setProfileName(data.full_name || "");
      setProfileMobile(data.mobile || "");
      setMessage("Profile loaded successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Profile error"
      );
    }
  }

  async function updateProfile() {
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          full_name: profileName,
          mobile: profileMobile || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Profile update failed");
      }

      setProfile(data);
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Update error"
      );
    }
  }

  function logout() {
    setToken("");
    setProfile(null);
    setEmail("");
    setPassword("");
    setMessage("Logged out successfully.");
    setMode("login");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        <h1 className="mb-2 text-center text-3xl font-bold text-blue-700">
          NiyuktiSetu AI
        </h1>

        <p className="mb-6 text-center text-gray-500">
          Your Government Recruitment Assistant
        </p>

        {!token ? (
          <>
            <div className="mb-6 flex gap-3">
              <button
                onClick={() => {
                  setMode("login");
                  setMessage("");
                }}
                className={`flex-1 rounded-lg p-3 font-semibold ${
                  mode === "login"
                    ? "bg-blue-700 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                Login
              </button>

              <button
                onClick={() => {
                  setMode("register");
                  setMessage("");
                }}
                className={`flex-1 rounded-lg p-3 font-semibold ${
                  mode === "register"
                    ? "bg-blue-700 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <>
                  <input
                    required
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-lg border p-3 text-gray-900"
                  />

                  <input
                    placeholder="Mobile Number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full rounded-lg border p-3 text-gray-900"
                  />
                </>
              )}

              <input
                required
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border p-3 text-gray-900"
              />

              <input
                required
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border p-3 text-gray-900"
              />

              <button
                disabled={loading}
                className="w-full rounded-lg bg-blue-700 p-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : mode === "login"
                    ? "Login"
                    : "Create Account"}
              </button>
            </form>
          </>
        ) : (
          <div className="space-y-4">
            <h2 className="text-center text-xl font-bold text-green-700">
              Welcome!
            </h2>

            <button
              onClick={fetchProfile}
              className="w-full rounded-lg bg-indigo-600 p-3 text-white hover:bg-indigo-700"
            >
              Load My Profile
            </button>

            {profile && (
              <div className="space-y-3">
                <input
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-lg border p-3 text-gray-900"
                />

                <input
                  value={profileMobile}
                  onChange={(e) => setProfileMobile(e.target.value)}
                  placeholder="Mobile Number"
                  className="w-full rounded-lg border p-3 text-gray-900"
                />

                <p className="text-sm text-gray-600">
                  Email: {profile.email}
                </p>

                <button
                  onClick={updateProfile}
                  className="w-full rounded-lg bg-green-600 p-3 text-white hover:bg-green-700"
                >
                  Update Profile
                </button>
              </div>
            )}

            <button
              onClick={logout}
              className="w-full rounded-lg bg-red-600 p-3 text-white hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        )}

        {message && (
          <p className="mt-5 text-center text-sm text-blue-700">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
