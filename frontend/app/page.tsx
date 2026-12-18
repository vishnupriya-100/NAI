
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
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

  // Candidate profile
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileName, setProfileName] = useState("");
  const [profileMobile, setProfileMobile] = useState("");

  // Government jobs
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [jobsLoading, setJobsLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch jobs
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
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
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

  // Logout
  function logout() {
    setToken("");
    setProfile(null);
    setEmail("");
    setPassword("");
    setMessage("Logged out successfully.");
    setAuthOpen(false);
    setMode("login");
  }

  // Job search
  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchJobs(search);
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold text-blue-800">
              NiyuktiSetu AI
            </h1>
            <p className="text-xs text-slate-500">
              Your Government Career Companion
            </p>
          </div>

          <div className="flex flex-wrap gap-5 font-semibold">
            <a href="/" className="text-blue-700">Home</a>
            <a href="#jobs" className="hover:text-blue-700">Government Jobs</a>
            <a href="/documents" className="hover:text-blue-700">Document Vault</a>
            <a href="/applications" className="hover:text-blue-700">Applications</a>
            <a href="/tracking" className="hover:text-blue-700">Tracking</a>
            <a href="#ai-tools" className="hover:text-blue-700">AI Tools</a>
          </div>

          <button
            onClick={() => setAuthOpen(!authOpen)}
            className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            {token ? "Logged In" : "Login / Register"}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-950 to-blue-600 px-6 py-20 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-200">
          Welcome to NiyuktiSetu AI
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          Your Government Career Starts Here
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Discover government opportunities, analyze your eligibility,
          organize documents and manage your recruitment journey.
        </p>

        <a
          href="/applications"
          className="mt-8 inline-block rounded-lg border border-white px-8 py-3 font-bold text-white hover:bg-white/10"
        >
          Prepare Application
        </a>

        {/* Authentication Form */}
        {!token && authOpen && (
          <section className="mx-auto mt-10 max-w-md rounded-2xl border bg-white p-8 text-left text-slate-900 shadow-lg">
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
      </section>

      {/* Candidate Profile */}
      {token && (
        <section className="mx-auto mt-8 max-w-7xl px-6">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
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

            {profile && (
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Full Name
                  </label>
                  <input
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full rounded-lg border p-3"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Email Address
                  </label>
                  <input
                    value={profile.email}
                    readOnly
                    className="w-full rounded-lg border bg-slate-100 p-3"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Mobile Number
                  </label>
                  <input
                    value={profileMobile}
                    onChange={(e) => setProfileMobile(e.target.value)}
                    className="w-full rounded-lg border p-3"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    onClick={updateProfile}
                    className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
                  >
                    Update Profile
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Dashboard Statistics */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 py-10 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Available Job Records</p>
          <h3 className="mt-2 text-3xl font-bold text-blue-800">
            {jobs.length}
          </h3>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">AI-Powered Analysis</p>
          <h3 className="mt-2 text-xl font-bold text-emerald-700">
            Explore AI Tools
          </h3>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Application Management</p>
          <h3 className="mt-2 text-xl font-bold text-emerald-700">
            Documents & Tracking
          </h3>
        </div>
      </section>

      {/* Government Jobs */}
      <section id="jobs" className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-6">
          <h2 className="text-3xl font-bold">
            Government Job Opportunities
          </h2>
          <p className="mt-3 text-slate-600">
            Search and explore available government recruitment records.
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
                    <strong>Location:</strong> {job.location}
                  </p>
                  <p>
                    <strong>Qualification:</strong> {job.qualification}
                  </p>
                  <p>
                    <strong>Last date:</strong> {job.last_date}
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

      {/* Member 3 Services */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold">
          Our Services
        </h2>

        <p className="mt-3 text-center text-slate-600">
          Manage your government recruitment journey in one place.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <a
            href="/documents"
            className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-5 text-5xl">📁</div>
            <h3 className="text-xl font-bold text-blue-800">
              Secure Document Vault
            </h3>
            <p className="mt-4 text-slate-600">
              Upload, organize, replace and delete important
              recruitment documents such as marksheets,
              certificates, photographs and signatures.
            </p>
            <p className="mt-6 font-bold text-blue-700">
              Open Document Vault →
            </p>
          </a>

          <a
            href="/applications"
            className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-5 text-5xl">📝</div>
            <h3 className="text-xl font-bold text-blue-800">
              Application Assistance
            </h3>
            <p className="mt-4 text-slate-600">
              Prepare and save government recruitment
              application drafts using your candidate details.
            </p>
            <p className="mt-6 font-bold text-blue-700">
              Prepare Application →
            </p>
          </a>

          <a
            href="/tracking"
            className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-5 text-5xl">📊</div>
            <h3 className="text-xl font-bold text-blue-800">
              Application Tracking
            </h3>
            <p className="mt-4 text-slate-600">
              View saved applications, maintain reference
              numbers, add notes and update application status.
            </p>
            <p className="mt-6 font-bold text-blue-700">
              Track Application →
            </p>
          </a>
        </div>
      </section>

      {/* AI Tools */}
      <section id="ai-tools" className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="mb-6 text-center text-3xl font-bold">
          AI-Powered Job Assistance
        </h2>
        <JobTools />
      </section>

      {/* How It Works */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold">
            How NiyuktiSetu AI Works
          </h2>

          <div className="mt-12 grid gap-10 text-center md:grid-cols-3">
            <div>
              <div className="text-5xl">📂</div>
              <h3 className="mt-4 text-xl font-bold">
                Step 1: Organize Documents
              </h3>
              <p className="mt-3 text-slate-600">
                Keep your important recruitment documents organized.
              </p>
            </div>

            <div>
              <div className="text-5xl">📋</div>
              <h3 className="mt-4 text-xl font-bold">
                Step 2: Prepare Application
              </h3>
              <p className="mt-3 text-slate-600">
                Enter and review your government job application details.
              </p>
            </div>

            <div>
              <div className="text-5xl">📈</div>
              <h3 className="mt-4 text-xl font-bold">
                Step 3: Track Progress
              </h3>
              <p className="mt-3 text-slate-600">
                Maintain your application records and track updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-900 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Start Your Government Job Journey Today
        </h2>

        <p className="mt-4 text-blue-100">
          Discover opportunities, organize documents and manage your applications.
        </p>

        <a
          href="/documents"
          className="mt-7 inline-block rounded-lg bg-white px-8 py-3 font-bold text-blue-900 hover:bg-blue-100"
        >
          Explore Document Vault
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-8 text-center text-white">
        <h2 className="text-xl font-bold">NiyuktiSetu AI</h2>

        <p className="mt-3 text-slate-300">
          Empowering Aspirants. Simplifying Government Recruitment.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-6 text-sm">
          <a href="/documents" className="hover:text-blue-300">Documents</a>
          <a href="/applications" className="hover:text-blue-300">Applications</a>
          <a href="/tracking" className="hover:text-blue-300">Tracking</a>
        </div>

        <p className="mt-6 text-sm text-slate-400">
          © 2026 NiyuktiSetu AI. All rights reserved.
        </p>
      </footer>

      {/* Notification Message */}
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
    </main>
  );
}
