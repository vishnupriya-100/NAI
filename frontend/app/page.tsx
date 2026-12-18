
"use client";

import { useEffect, useState } from "react";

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

export default function Home() {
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

          <button className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800">
            Login / Register
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* Welcome section */}
        <section id="dashboard" className="mb-9 rounded-2xl bg-gradient-to-r from-blue-900 to-blue-600 p-8 text-white">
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
            <p className="text-sm text-slate-500">Available Job Records</p>
            <h3 className="mt-2 text-3xl font-bold text-blue-800">
              {jobs.length}
            </h3>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">AI-Powered Analysis</p>
            <h3 className="mt-2 text-xl font-bold text-emerald-700">
              Available
            </h3>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Eligibility Checking</p>
            <h3 className="mt-2 text-xl font-bold text-emerald-700">
              Available
            </h3>
          </div>
        </section>

        {/* Job listings */}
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

        {/* AI tools */}
        <section id="ai-tools" className="mb-10">
          <h2 className="mb-5 text-2xl font-bold">
            AI-Powered Career Assistance
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border bg-white p-6">
              <h3 className="mb-2 font-bold text-blue-800">
                AI Notification Analyzer
              </h3>
              <p className="text-sm leading-6 text-slate-600">
                Extract important recruitment details from government
                notification PDFs using AI.
              </p>
            </div>

            <div className="rounded-xl border bg-white p-6">
              <h3 className="mb-2 font-bold text-blue-800">
                Eligibility Checker
              </h3>
              <p className="text-sm leading-6 text-slate-600">
                Check educational qualifications and age requirements
                against recruitment criteria.
              </p>
            </div>

            <div className="rounded-xl border bg-white p-6">
              <h3 className="mb-2 font-bold text-blue-800">
                Personalized Recommendations
              </h3>
              <p className="text-sm leading-6 text-slate-600">
                Discover government job opportunities based on your
                candidate profile.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-6 text-center text-sm text-slate-500">
        © 2026 NiyuktiSetu AI. Your Government Career Companion.
      </footer>
    </div>
  );
}
