
"use client";

import { useCallback, useEffect, useState } from "react";
import JobTools from "./job-tools";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

interface Profile {
  id: number;
  full_name: string;
  email: string;
  mobile?: string | null;
}

interface Job {
  id: number;
  title: string;
  organization: string;
  location: string;
  qualification: string;
  last_date: string;
  description: string;
  official_url?: string | null;
}

export default function Home() {
  // Authentication
  const [mode, setMode] = useState<"login" | "register">("login");
  const [authOpen, setAuthOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [token, setToken] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Profile
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileName, setProfileName] = useState("");
  const [profileMobile, setProfileMobile] = useState("");

  // Government jobs
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [jobsLoading, setJobsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = useCallback(async (searchTerm = "") => {
    setJobsLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();

      if (searchTerm.trim()) {
        params.set("search", searchTerm.trim());
      }

      const response = await fetch(
        `${API_URL}/jobs/?${params.toString()}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch government jobs.");
      }

      const data: Job[] = await response.json();
      setJobs(data);
    } catch {
      setError(
        "Cannot connect to the server. Please check whether the backend is running."
      );
      setJobs([]);
    } finally {
      setJobsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Load candidate profile
  async function fetchProfile(authToken: string) {
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to fetch profile");
      }

      setProfile(data);
      setProfileName(data.full_name || "");
      setProfileMobile(data.mobile || "");
      setMessage("Login successful! Profile loaded.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Profile error"
      );
    }
  }

  // Login and registration
  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setAuthLoading(true);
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
        headers: {
          "Content-Type": "application/json",
        },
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
        setAuthOpen(false);
        await fetchProfile(data.access_token);
      } else {
        setMessage("Registration successful! Please log in.");
        setMode("login");
        setPassword("");
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setAuthLoading(false);
    }
  }

  // Update candidate profile
  async function updateProfile() {
    if (!token) return;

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
    setAuthOpen(false);
    setMode("login");
  }

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchJobs(search);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Navigation */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-blue-800">
              NiyuktiSetu AI
            </h1>
            <p className="text-xs text-slate-500">
              Your Government Career Companion
            </p>
          </div>

          <div className="hidden gap-7 text-sm font-medium md:flex">
            <a href="#dashboard" className="hover:text-blue-700">
              Dashboard
            </a>
            <a href="#jobs" className="hover:text-blue-700">
              Government Jobs
            </a>
            <a href="#ai-tools" className="hover:text-blue-700">
              AI Tools
            </a>
          </div>

          <button
            onClick={() => {
              if (token) {
                setAuthOpen(false);
              } else {
                setAuthOpen(!authOpen);
              }
            }}
            className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            {token ? "Logged In" : "Login / Register"}
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* Authentication */}
        {!token && authOpen && (
          <section className="mx-auto mb-10 max-w-md rounded-2xl border bg-white p-8 shadow-lg">
            <h2 className="mb-2 text-center text-2xl font-bold text-blue-800">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h2>

            <p className="mb-6 text-center text-sm text-slate-500">
              Access your NiyuktiSetu AI account.
            </p>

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
                type="submit"
                disabled={authLoading}
                className="w-full rounded-lg bg-blue-700 p-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                {authLoading
                  ? "Please wait..."
                  : mode === "login"
                    ? "Login"
                    : "Create Account"}
              </button>
            </form>

            <button
              onClick={() => setAuthOpen(false)}
              className="mt-4 w-full text-sm text-slate-500 hover:text-blue-700"
            >
              Close
            </button>
          </section>
        )}

        {/* Candidate Profile */}
        {token && (
          <section className="mb-10 rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-blue-800">
                  Candidate Profile
                </h2>
                <p className="text-sm text-slate-500">
                  Manage your account information.
                </p>
              </div>

              <button
                onClick={logout}
                className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
              >
                Logout
              </button>
            </div>

            <button
              onClick={() => fetchProfile(token)}
              className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
            >
              Load My Profile
            </button>

            {profile && (
              <div className="mt-5 max-w-lg space-y-3">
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
          </section>
        )}

        {/* Welcome Dashboard */}
        <section
          id="dashboard"
          className="mb-9 rounded-2xl bg-gradient-to-r from-blue-900 to-blue-600 p-8 text-white"
        >
          <p className="mb-2 text-sm text-blue-100">
            Welcome to NiyuktiSetu AI
          </p>

          <h2 className="mb-3 text-3xl font-bold md:text-4xl">
            Your Gateway to Government Careers
          </h2>

          <p className="max-w-2xl text-sm leading-6 text-blue-100">
            Discover government opportunities, understand recruitment
            notifications, check your eligibility and find jobs that
            match your qualifications.
          </p>

          <a
            href="#jobs"
            className="mt-6 inline-block rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-800 hover:bg-blue-50"
          >
            Explore Government Jobs
          </a>
        </section>

        {/* Statistics */}
        <section className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Available Job Records
            </p>
            <h3 className="mt-2 text-3xl font-bold text-blue-800">
              {jobs.length}
            </h3>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              AI-Powered Analysis
            </p>
            <h3 className="mt-2 text-xl font-bold text-emerald-700">
              Available
            </h3>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Eligibility Checking
            </p>
            <h3 className="mt-2 text-xl font-bold text-emerald-700">
              Available
            </h3>
          </div>
        </section>

        {/* Government Jobs */}
        <section id="jobs" className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Government Job Opportunities
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Search and explore available recruitment records.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="mb-6 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by job title or organization..."
              className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-7 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Search Jobs
            </button>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                fetchJobs("");
              }}
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-medium hover:bg-slate-100"
            >
              Clear
            </button>
          </form>

          {jobsLoading && (
            <p className="py-10 text-center text-slate-500">
              Loading government jobs...
            </p>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
              {error}
              <button
                onClick={() => fetchJobs(search)}
                className="ml-3 font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}

          {!jobsLoading && !error && jobs.length === 0 && (
            <div className="rounded-xl border bg-white p-10 text-center text-slate-500">
              No matching jobs found.
            </div>
          )}

          {!jobsLoading && !error && jobs.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <article
                  key={job.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    Government Recruitment
                  </span>

                  <h3 className="mt-4 text-lg font-bold">
                    {job.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {job.organization}
                  </p>

                  <div className="my-5 space-y-3 text-sm">
                    <p>
                      <span className="font-semibold">Location:</span>{" "}
                      {job.location}
                    </p>

                    <p>
                      <span className="font-semibold">Qualification:</span>{" "}
                      {job.qualification}
                    </p>

                    <p>
                      <span className="font-semibold">Last date:</span>{" "}
                      {job.last_date}
                    </p>
                  </div>

                  <p className="mb-5 text-sm leading-6 text-slate-600">
                    {job.description}
                  </p>

                  {job.official_url && (
                    <a
                      href={job.official_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-700 hover:underline"
                    >
                      Official Notification ↗
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        {/* AI Tools */}
        <section id="ai-tools" className="mb-10">
          <JobTools />
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-6 text-center text-sm text-slate-500">
        © 2026 NiyuktiSetu AI. Your Government Career Companion.
      </footer>

      {message && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-lg border bg-white p-4 text-sm text-blue-800 shadow-lg">
          {message}
          <button
            onClick={() => setMessage("")}
            className="ml-3 font-bold"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
