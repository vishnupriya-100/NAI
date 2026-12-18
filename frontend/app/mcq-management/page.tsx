
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";

type MCQ = {
  id: number;
  question: string;
  options: string[];
  category: string;
};

export default function MCQManagementPage() {
  const [questions, setQuestions] = useState<MCQ[]>([]);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [category, setCategory] = useState("General");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadQuestions() {
    try {
      const data = await apiRequest("/api/mcqs/");
      setQuestions(data);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load questions"
      );
    }
  }

  useEffect(() => {
    loadQuestions();
  }, []);

  function resetForm() {
    setQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectAnswer("");
    setCategory("General");
    setEditingId(null);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (options.some((option) => !option.trim())) {
      setError("Please fill all four options.");
      return;
    }

    if (!options.includes(correctAnswer)) {
      setError("Please select a valid correct answer.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        question,
        options,
        correct_answer: correctAnswer,
        category,
      };

      if (editingId !== null) {
        await apiRequest(`/api/mcqs/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        setMessage("Question updated successfully!");
      } else {
        await apiRequest("/api/mcqs/", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setMessage("Question added successfully!");
      }

      resetForm();
      await loadQuestions();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Operation failed");
    } finally {
      setLoading(false);
    }
  }

  function editQuestion(q: MCQ) {
    setEditingId(q.id);
    setQuestion(q.question);
    setOptions([...q.options]);
    setCorrectAnswer("");
    setCategory(q.category);
    setMessage("Please select the correct answer again.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteQuestion(id: number) {
    if (!window.confirm("Are you sure you want to delete this question?")) {
      return;
    }

    try {
      await apiRequest(`/api/mcqs/${id}`, {
        method: "DELETE",
      });

      setMessage("Question deleted successfully!");
      await loadQuestions();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  const inputStyle =
    "mt-2 w-full rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-gray-800 placeholder-gray-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-5 md:p-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            Administration
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-indigo-950 md:text-4xl">
            MCQ Management
          </h1>

          <p className="mt-2 text-gray-500">
            Create, organize and manage multiple-choice questions.
          </p>
        </div>

        {/* Status messages */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
            {message}
          </div>
        )}

        {/* Add Question Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-lg shadow-indigo-100/50 md:p-8"
        >
          <div className="mb-7 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-indigo-950">
                {editingId !== null ? "Edit Question" : "Add New Question"}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Enter the question and its answer options.
              </p>
            </div>

            <div className="hidden rounded-xl bg-indigo-100 p-3 text-2xl sm:block">
              📝
            </div>
          </div>

          <label className="font-semibold text-gray-700">
            Question
          </label>

          <textarea
            required
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Enter your question here..."
            className={inputStyle}
          />

          {/* Options */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {options.map((option, index) => (
              <div key={index}>
                <label className="font-semibold text-gray-700">
                  Option {index + 1}
                </label>

                <input
                  required
                  value={option}
                  onChange={(e) => {
                    const updated = [...options];
                    updated[index] = e.target.value;
                    setOptions(updated);
                  }}
                  placeholder={`Enter option ${index + 1}`}
                  className={inputStyle}
                />
              </div>
            ))}
          </div>

          {/* Correct Answer and Category */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className="font-semibold text-gray-700">
                Correct Answer
              </label>

              <select
                required
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(e.target.value)}
                className={inputStyle}
              >
                <option value="">Select correct answer</option>

                {options
                  .filter((option) => option.trim() !== "")
                  .map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="font-semibold text-gray-700">
                Category
              </label>

              <input
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="General"
                className={inputStyle}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-7 py-3 font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : editingId !== null
                ? "Update Question"
                : "Add Question"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-gray-200 bg-gray-100 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-200"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Existing Questions */}
        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-indigo-950">
                Existing Questions
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage your saved MCQs.
              </p>
            </div>

            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-bold text-indigo-700">
              {questions.length} Questions
            </span>
          </div>

          {questions.length === 0 ? (
            <div className="rounded-2xl border border-indigo-100 bg-white p-10 text-center shadow-sm">
              <div className="mb-3 text-4xl">📚</div>
              <h3 className="font-bold text-gray-800">
                No questions added yet
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Add your first question using the form above.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {questions.map((q, index) => (
                <div
                  key={q.id}
                  className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <span className="rounded-lg bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
                          Question {index + 1}
                        </span>

                        <span className="rounded-lg bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                          {q.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-indigo-950">
                        {q.question}
                      </h3>

                      <div className="mt-5 grid gap-3 md:grid-cols-2">
                        {q.options.map((option, optionIndex) => (
                          <div
                            key={optionIndex}
                            className="rounded-xl border border-indigo-50 bg-indigo-50/60 p-3 text-sm text-gray-700"
                          >
                            <span className="mr-2 font-bold text-indigo-600">
                              {String.fromCharCode(65 + optionIndex)}.
                            </span>
                            {option}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => editQuestion(q)}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteQuestion(q.id)}
                        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
