
"use client";

import { useEffect, useState } from "react";
import JobTools from "./job-tools";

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

const API_URL = "http://127.0.0.1:8000";

export default function HomePage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchJobs(searchTerm = "") {
    setLoading(true);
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
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-950 to-blue-600 px-6 py-24 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-200">
          Welcome to NiyuktiSetu AI
        </p>

        <h2 className="mx-auto max-w-4xl text-4xl font-bold md:text-5xl">
          Your Government Job Journey Starts Here
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
          Discover government opportunities, explore recruitment
          notifications, manage documents, prepare application drafts
          and track your application progress through one platform.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#jobs"
            className="rounded-lg bg-white px-8 py-3 font-bold text-blue-800 hover:bg-blue-100"
          >
            Explore Government Jobs
          </a>

          <a
            href="/applications"
            className="rounded-lg border border-white px-8 py-3 font-bold text-white hover:bg-white/10"
          >
            Prepare Application
          </a>
        </div>
      </section>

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

        {loading && (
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

        {!loading && !error && jobs.length === 0 && (
          <div className="rounded-xl border bg-white p-10 text-center text-slate-500">
            No matching jobs found.
          </div>
        )}

        {!loading && !error && jobs.length > 0 && (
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

          {/* Document Vault */}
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

          {/* Application Assistance */}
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

          {/* Application Tracking */}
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

    </main>
  );
}
