
"use client";

import { useEffect, useState } from "react";

type Application = {
  id: string;
  name: string;
  email: string;
  job: string;
  qualification: string;
  category: string;
  status: string;
  createdAt: string;
  reference?: string;
  notes?: string;
};

const STORAGE_KEY = "niyuktiApplications";

const statuses = [
  "Draft",
  "Ready to Submit",
  "Submitted",
  "Under Review",
  "Admit Card Released",
  "Result Announced",
  "Rejected",
];

export default function TrackingPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");

  // Load saved applications when this page opens
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      setApplications(Array.isArray(saved) ? saved : []);
    } catch {
      setMessage("Unable to read saved applications.");
      setApplications([]);
    }

    setLoaded(true);
  }, []);

  // Update application status, reference number or notes
  function updateApplication(
    id: string,
    field: "status" | "reference" | "notes",
    value: string
  ) {
    const updated = applications.map((app) =>
      app.id === id ? { ...app, [field]: value } : app
    );

    setApplications(updated);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated)
    );

    setMessage("Application details updated successfully.");
  }

  // Delete an application record
  function deleteApplication(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application record?"
    );

    if (!confirmed) return;

    const updated = applications.filter(
      (app) => app.id !== id
    );

    setApplications(updated);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated)
    );

    setMessage("Application record deleted.");
  }

  if (!loaded) {
    return (
      <main className="min-h-screen bg-slate-100 p-8 text-slate-900">
        Loading applications...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <div className="mx-auto max-w-5xl">

        <a
          href="/"
          className="font-semibold text-blue-700"
        >
          ← Home
        </a>

        <h1 className="mt-5 text-3xl font-bold">
          Application Tracking
        </h1>

        <p className="mt-2 text-slate-600">
          View and manage your saved government job application records.
        </p>

        <div className="mt-6 rounded-xl bg-white p-5 shadow">
          <h2 className="text-xl font-bold">
            My Applications
          </h2>

          <p className="mt-2 text-slate-600">
            Total applications: {applications.length}
          </p>

          {message && (
            <p className="mt-3 text-sm text-green-700">
              {message}
            </p>
          )}
        </div>

        {applications.length === 0 ? (
          <div className="mt-6 rounded-xl bg-white p-8 text-center shadow">
            <h2 className="text-xl font-semibold">
              No applications found
            </h2>

            <p className="mt-2 text-slate-600">
              Your saved applications will appear here.
            </p>

            <a
              href="/applications"
              className="mt-5 inline-block rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
            >
              Prepare an Application
            </a>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {applications.map((app) => (
              <section
                key={app.id}
                className="rounded-xl bg-white p-6 shadow"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">
                      {app.job}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Created:{" "}
                      {new Date(app.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                    {app.status}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <p>
                    <strong>Name:</strong> {app.name}
                  </p>

                  <p>
                    <strong>Email:</strong> {app.email}
                  </p>

                  <p>
                    <strong>Qualification:</strong>{" "}
                    {app.qualification}
                  </p>

                  <p>
                    <strong>Category:</strong> {app.category}
                  </p>
                </div>

                <div className="mt-5">
                  <label className="block font-semibold">
                    Application Status
                  </label>

                  <select
                    value={app.status}
                    onChange={(e) =>
                      updateApplication(
                        app.id,
                        "status",
                        e.target.value
                      )
                    }
                    className="mt-2 w-full rounded-lg border p-3"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <label className="block font-semibold">
                    Application Reference Number
                  </label>

                  <input
                    type="text"
                    value={app.reference || ""}
                    onChange={(e) =>
                      updateApplication(
                        app.id,
                        "reference",
                        e.target.value
                      )
                    }
                    placeholder="Enter reference number"
                    className="mt-2 w-full rounded-lg border p-3"
                  />
                </div>

                <div className="mt-4">
                  <label className="block font-semibold">
                    Notes
                  </label>

                  <textarea
                    value={app.notes || ""}
                    onChange={(e) =>
                      updateApplication(
                        app.id,
                        "notes",
                        e.target.value
                      )
                    }
                    placeholder="Add application notes..."
                    rows={3}
                    className="mt-2 w-full rounded-lg border p-3"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => deleteApplication(app.id)}
                  className="mt-5 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
                >
                  Delete Application
                </button>
              </section>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/applications"
            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
          >
            Prepare Another Application
          </a>

          <a
            href="/"
            className="rounded-lg border border-slate-400 px-5 py-3 font-semibold"
          >
            Back to Home
          </a>
        </div>

        <p className="mt-6 text-sm text-amber-700">
          Note: Application statuses are updated manually.
          Mark an application as Submitted or Under Review only
          after verifying its status on the official recruitment portal.
        </p>
      </div>
    </main>
  );
}
