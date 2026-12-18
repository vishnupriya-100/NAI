
"use client";

import { useCallback, useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const categories = [
  "10th Marksheet",
  "12th Marksheet",
  "Graduation Certificate",
  "Aadhaar / ID Proof",
  "Caste Certificate",
  "Income Certificate",
  "EWS Certificate",
  "Domicile Certificate",
  "PwBD Certificate",
  "Passport Size Photograph",
  "Signature",
  "Other Document",
];

const allowedTypes = [
  "application/pdf",
  "image/jpeg",
  "image/png",
];

type DocumentItem = {
  id: string;
  filename: string;
  stored_name?: string;
  size: number;
  category?: string;
  content_type?: string;
};

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [category, setCategory] = useState(categories[0]);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);
  const [loadingDocuments, setLoadingDocuments] = useState(true);
  const [replacingId, setReplacingId] = useState<string | null>(null);

  // LOAD DOCUMENTS
  const fetchDocuments = useCallback(async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/documents/`, {
        method: "GET",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`Backend returned ${response.status}`);
      }

      const data: DocumentItem[] = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Unexpected document response.");
      }

      setDocuments(data);
      console.log("Documents loaded:", data);
    } catch (err) {
      console.error("Fetch documents failed:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load documents."
      );
    } finally {
      setLoadingDocuments(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  // VALIDATE FILE
  function validateFile(file: File): boolean {
    if (!allowedTypes.includes(file.type)) {
      setError("Only PDF, JPG and PNG files are allowed.");
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Maximum file size is 5 MB.");
      return false;
    }

    if (file.size === 0) {
      setError("The selected file is empty.");
      return false;
    }

    return true;
  }

  // UPLOAD DOCUMENT
  async function handleUpload(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!selectedFile) {
      setError("Please select a file.");
      return;
    }

    if (!validateFile(selectedFile)) return;

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("category", category);

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/documents/upload`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Upload failed.");
      }

      setMessage("Document uploaded successfully!");
      setSelectedFile(null);

      const input = document.getElementById(
        "document-file"
      ) as HTMLInputElement | null;

      if (input) input.value = "";

      await fetchDocuments();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed."
      );
    } finally {
      setLoading(false);
    }
  }

  // REPLACE DOCUMENT
  async function handleReplace(
    event: React.ChangeEvent<HTMLInputElement>,
    id: string
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setMessage("");
    setError("");

    if (!validateFile(file)) {
      event.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setReplacingId(id);

      const response = await fetch(
        `${API_URL}/documents/${id}/replace`,
        {
          method: "PUT",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Replacement failed.");
      }

      setMessage("Document replaced successfully!");
      await fetchDocuments();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Document replacement failed."
      );
    } finally {
      setReplacingId(null);
      event.target.value = "";
    }
  }

  // DELETE DOCUMENT
  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmed) return;

    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/documents/${id}`,
        { method: "DELETE" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Delete failed.");
      }

      setMessage("Document deleted successfully!");
      await fetchDocuments();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Document deletion failed."
      );
    }
  }

  // FORMAT FILE SIZE
  function formatSize(bytes: number) {
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl">

        {/* HEADER */}
        <div className="mb-8">
          <a
            href="/"
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Back to Home
          </a>

          <h1 className="mt-4 text-3xl font-bold">
            Secure Document Vault
          </h1>

          <p className="mt-2 text-slate-600">
            Organize your important documents for government job applications.
          </p>
        </div>

        {/* UPLOAD SECTION */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">
            Upload a Document
          </h2>

          <form onSubmit={handleUpload} className="space-y-5">
            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-semibold"
              >
                Select Document Category
              </label>

              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="document-file"
                className="mb-2 block text-sm font-semibold"
              >
                Choose Your File
              </label>

              <input
                id="document-file"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  setSelectedFile(e.target.files?.[0] || null)
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-3"
              />

              <p className="mt-2 text-sm text-slate-500">
                Accepted formats: PDF, JPG, PNG. Maximum size: 5 MB.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
            >
              {loading ? "Uploading..." : "Upload Document"}
            </button>
          </form>
        </section>

        {/* STATUS MESSAGES */}
        {message && (
          <p className="mt-4 rounded-lg bg-green-100 p-3 text-green-800">
            {message}
          </p>
        )}

        {error && (
          <p className="mt-4 rounded-lg bg-red-100 p-3 text-red-800">
            {error}
          </p>
        )}

        {/* DOCUMENT LIST */}
        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">
              My Documents
            </h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
              {documents.length} Documents
            </span>
          </div>

          {loadingDocuments ? (
            <p className="py-6 text-center text-slate-500">
              Loading documents...
            </p>
          ) : documents.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-6 text-center text-slate-500">
              No documents added yet. Choose a file above to get started.
            </p>
          ) : (
            <div className="space-y-4">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center"
                >
                  {/* DOCUMENT DETAILS */}
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900">
                      {doc.category || "Uncategorized"}
                    </p>

                    <p className="mt-1 break-all text-sm text-slate-700">
                      {doc.filename}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      File size: {formatSize(doc.size)}
                    </p>
                  </div>

                  {/* REPLACE AND DELETE */}
                  <div className="flex flex-wrap gap-2">
                    <input
                      id={`replace-${doc.id}`}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(event) =>
                        handleReplace(event, doc.id)
                      }
                    />

                    <button
                      type="button"
                      disabled={replacingId === doc.id}
                      onClick={() =>
                        document
                          .getElementById(`replace-${doc.id}`)
                          ?.click()
                      }
                      className="rounded-lg border border-blue-300 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50 disabled:opacity-50"
                    >
                      {replacingId === doc.id
                        ? "Replacing..."
                        : "Replace"}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(doc.id)}
                      className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={fetchDocuments}
            className="mt-5 text-sm font-semibold text-blue-700 hover:underline"
          >
            Refresh Documents
          </button>
        </section>

        {/* FOOTER */}
        <footer className="mt-10 text-center text-sm text-slate-500">
          NiyuktiSetu AI | Secure Document Management
        </footer>
      </div>
    </main>
  );
}
