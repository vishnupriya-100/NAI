
"use client";

import { useState } from "react";

export default function ApplicationsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [job, setJob] = useState("");
  const [qualification, setQualification] = useState("");
  const [category, setCategory] = useState("General");
  const [preview, setPreview] = useState(false);

  function prepareApplication(e: React.FormEvent) {
    e.preventDefault();

    const application = {
      id: crypto.randomUUID(),
      name, email, job, qualification, category,
      status: "Draft",
      createdAt: new Date().toISOString()
    };

    const existing = JSON.parse(
      localStorage.getItem("niyuktiApplications") || "[]"
    );

    localStorage.setItem(
      "niyuktiApplications",
      JSON.stringify([...existing, application])
    );

    setPreview(true);
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-blue-700">← Home</a>
        <h1 className="mt-5 text-3xl font-bold">Application Assistance</h1>
        <p className="my-3 text-slate-600">
          Prepare your government job application details and check
          that important information is available.
        </p>

        <form onSubmit={prepareApplication}
          className="mt-6 space-y-4 rounded-xl bg-white p-6 shadow">
          <label className="block">
            Full name
            <input required value={name}
              onChange={e => setName(e.target.value)}
              className="mt-1 w-full rounded border p-3" />
          </label>

          <label className="block">
            Email
            <input required type="email" value={email}
              onChange={e => setEmail(e.target.value)}
              className="mt-1 w-full rounded border p-3" />
          </label>

          <label className="block">
            Recruitment / Job name
            <input required value={job}
              onChange={e => setJob(e.target.value)}
              placeholder="e.g. SSC CGL"
              className="mt-1 w-full rounded border p-3" />
          </label>

          <label className="block">
            Highest qualification
            <select required value={qualification}
              onChange={e => setQualification(e.target.value)}
              className="mt-1 w-full rounded border p-3">
              <option value="">Select qualification</option>
              <option>10th</option>
              <option>12th</option>
              <option>Diploma</option>
              <option>Graduation</option>
              <option>Post Graduation</option>
            </select>
          </label>

          <label className="block">
            Category
            <select value={category}
              onChange={e => setCategory(e.target.value)}
              className="mt-1 w-full rounded border p-3">
              <option>General</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
              <option>EWS</option>
            </select>
          </label>

          <button className="w-full rounded-lg bg-blue-700 p-3 font-semibold text-white">
            Prepare Application
          </button>
        </form>

        {preview && (
          <section className="mt-6 rounded-xl border bg-white p-6">
            <h2 className="text-xl font-bold text-green-700">
              Application draft saved!
            </h2>
            <p className="mt-2">Name: {name}</p>
            <p>Email: {email}</p>
            <p>Recruitment: {job}</p>
            <p>Qualification: {qualification}</p>
            <p>Category: {category}</p>
            <p className="mt-3 text-sm text-amber-700">
              Draft only. Verify eligibility and documents against
              the official recruitment notification before submission.
            </p>
            <a href="/tracking"
              className="mt-4 inline-block rounded bg-blue-700 px-5 py-3 text-white">
              Go to Application Tracking
            </a>
          </section>
        )}
      </div>
    </main>
  );
}
