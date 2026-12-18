
"use client";

import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000";

interface Job {
  id: number;
  title: string;
  organization: string;
}

export default function JobTools() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobId, setJobId] = useState("");
  const [age, setAge] = useState("");
  const [qualification, setQualification] = useState("");
  const [location, setLocation] = useState("");

  const [file, setFile] = useState<File | null>(null);
  const [uploadResult, setUploadResult] = useState<any>(null);
  const [eligibilityResult, setEligibilityResult] = useState<any>(null);
  const [recommendationResult, setRecommendationResult] = useState<any>(null);
  const [loading, setLoading] = useState("");

  useEffect(() => {
    fetch(`${API}/jobs/`)
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);
        if (data.length > 0) setJobId(String(data[0].id));
      })
      .catch(() => console.error("Could not load jobs"));
  }, []);

  async function uploadPDF() {
    if (!file) {
      alert("Please choose a PDF file first.");
      return;
    }

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      alert("Please select a PDF file only.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("PDF must be smaller than 10 MB.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading("upload");
    setUploadResult(null);

    try {
      const response = await fetch(`${API}/jobs/upload-pdf`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "PDF upload failed");
      }

      setUploadResult(data);
    } catch (error) {
      setUploadResult({
        error: error instanceof Error ? error.message : "Upload failed",
      });
    } finally {
      setLoading("");
    }
  }

  async function checkEligibility() {
    if (!jobId || !age || !qualification) {
      alert("Enter age, qualification and select a job.");
      return;
    }

    setLoading("eligibility");
    setEligibilityResult(null);

    try {
      const response = await fetch(
        `${API}/jobs/eligibility/check/${jobId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            age: Number(age),
            qualification,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Eligibility check failed");
      }

      setEligibilityResult(data);
    } catch (error) {
      setEligibilityResult({
        error: error instanceof Error ? error.message : "Request failed",
      });
    } finally {
      setLoading("");
    }
  }

  async function getRecommendations() {
    if (!age || !qualification) {
      alert("Enter age and qualification.");
      return;
    }

    setLoading("recommendations");
    setRecommendationResult(null);

    try {
      const response = await fetch(`${API}/jobs/recommendations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: Number(age),
          qualification,
          location,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Recommendations failed");
      }

      setRecommendationResult(data);
    } catch (error) {
      setRecommendationResult({
        error: error instanceof Error ? error.message : "Request failed",
      });
    } finally {
      setLoading("");
    }
  }

  return (
    <section className="space-y-10">

      {/* PDF ANALYZER */}
      <div>
        <h2 className="mb-4 text-2xl font-bold">
          AI Notification Analyzer
        </h2>

        <div className="rounded-xl border bg-white p-6">
          <p className="mb-4 text-sm text-slate-600">
            Upload a government recruitment notification PDF
            for text extraction and Gemini AI analysis.
            Maximum file size: 10 MB.
          </p>

          <label className="mb-3 block font-semibold text-slate-700">
            Select your recruitment PDF
          </label>

          <input
            id="pdf-upload"
            type="file"
            accept="application/pdf,.pdf"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setUploadResult(null);
            }}
            className="block w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm"
          />

          {file && (
            <div className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-800">
              Selected file: {file.name}
              <br />
              Size: {(file.size / 1024).toFixed(2)} KB
            </div>
          )}

          <button
            type="button"
            onClick={uploadPDF}
            disabled={loading === "upload"}
            className="mt-4 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {loading === "upload"
              ? "Uploading and Analyzing..."
              : "Upload and Analyze"}
          </button>

          {uploadResult && (
            <div className="mt-5 rounded-lg border bg-slate-50 p-4">
              <h3 className="mb-3 font-bold text-lg">
                PDF Analysis Result
              </h3>

              {uploadResult.error ? (
                <p className="text-red-600">
                  {uploadResult.error}
                </p>
              ) : (
                <>
                  <p className="mb-2 text-sm">
                    Extraction: {uploadResult.status}
                  </p>

                  <p className="mb-2 text-sm">
                    AI Analysis: {uploadResult.ai_analysis_status}
                  </p>

                  <p className="mb-3 text-sm">
                    Characters extracted: {uploadResult.characters_extracted}
                  </p>

                  {uploadResult.ai_error && (
                    <p className="mb-3 text-amber-700">
                      AI analysis pending: {uploadResult.ai_error}
                    </p>
                  )}

                  <h4 className="mb-2 font-semibold">
                    AI Analysis / Extracted Data
                  </h4>

                  <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-white p-3 text-xs">
                    {JSON.stringify(
                      uploadResult.ai_analysis ||
                      uploadResult.extracted_text ||
                      uploadResult,
                      null,
                      2
                    )}
                  </pre>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ELIGIBILITY CHECK */}
      <div>
        <h2 className="mb-4 text-2xl font-bold">
          Check Your Eligibility
        </h2>

        <div className="space-y-4 rounded-xl border bg-white p-6">

          <label className="block font-medium">
            Select Government Job
          </label>

          <select
            value={jobId}
            onChange={(e) => setJobId(e.target.value)}
            className="w-full rounded-lg border p-3"
          >
            {jobs.map((job) => (
              <option key={job.id} value={job.id}>
                {job.title} - {job.organization}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Enter your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full rounded-lg border p-3"
          />

          <input
            type="text"
            placeholder="Qualification (e.g. Graduation)"
            value={qualification}
            onChange={(e) => setQualification(e.target.value)}
            className="w-full rounded-lg border p-3"
          />

          <button
            type="button"
            onClick={checkEligibility}
            disabled={loading === "eligibility"}
            className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white disabled:opacity-50"
          >
            {loading === "eligibility" ? "Checking..." : "Check Eligibility"}
          </button>

          {eligibilityResult && (
            <pre className="max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-slate-50 p-4 text-xs">
              {JSON.stringify(eligibilityResult, null, 2)}
            </pre>
          )}
        </div>
      </div>

      {/* RECOMMENDATIONS */}
      <div>
        <h2 className="mb-4 text-2xl font-bold">
          Personalized Job Recommendations
        </h2>

        <div className="space-y-4 rounded-xl border bg-white p-6">

          <input
            type="text"
            placeholder="Preferred location (e.g. Andhra Pradesh)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-lg border p-3"
          />

          <button
            type="button"
            onClick={getRecommendations}
            disabled={loading === "recommendations"}
            className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white disabled:opacity-50"
          >
            {loading === "recommendations"
              ? "Finding Jobs..."
              : "Find Recommended Jobs"}
          </button>

          {recommendationResult && (
            <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-slate-50 p-4 text-xs">
              {JSON.stringify(recommendationResult, null, 2)}
            </pre>
          )}
        </div>
      </div>

    </section>
  );
}
