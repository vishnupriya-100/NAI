
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";

type Question = {
  id: number;
  question: string;
  options: string[];
  category: string;
};

export default function MockTests() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadQuestions() {
      try {
        const data = await apiRequest("/api/quiz/questions");
        setQuestions(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load questions"
        );
      } finally {
        setLoading(false);
      }
    }

    loadQuestions();
  }, []);

  function selectAnswer(questionId: number, answer: string) {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: answer,
    }));
  }

  async function submitQuiz() {
    if (Object.keys(answers).length !== questions.length) {
      setError("Please answer all questions before submitting.");
      return;
    }

    try {
      setError("");

      const answerList = Object.entries(answers).map(
        ([questionId, selectedAnswer]) => ({
          question_id: Number(questionId),
          selected_answer: selectedAnswer,
        })
      );

      const data = await apiRequest("/api/quiz/submit", {
        method: "POST",
        body: JSON.stringify({ answers: answerList }),
      });

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Quiz submission failed");
    }
  }

  if (loading) {
    return <div className="p-8">Loading questions...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <h1 className="text-3xl font-bold text-slate-900">
        Mock Tests
      </h1>

      <p className="mt-2 text-slate-600">
        Test your knowledge with practice questions.
      </p>

      {error && (
        <p className="mt-5 rounded-lg bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      {result ? (
        <div className="mt-8 rounded-xl bg-white p-8 shadow">
          <h2 className="text-2xl font-bold text-green-700">
            Quiz Completed!
          </h2>

          <p className="mt-5 text-lg">
            Score: {result.score} / {result.total_questions}
          </p>

          <p className="mt-2 text-lg">
            Percentage: {result.percentage}%
          </p>

          <button
            onClick={() => {
              setResult(null);
              setAnswers({});
              setError("");
            }}
            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-white"
          >
            Try Again
          </button>
        </div>
      ) : questions.length === 0 ? (
        <div className="mt-8 rounded-xl bg-white p-8 text-center shadow">
          No questions available. Please add MCQs first.
        </div>
      ) : (
        <>
          <div className="mt-8 space-y-6">
            {questions.map((q, index) => (
              <div
                key={q.id}
                className="rounded-xl bg-white p-6 shadow"
              >
                <p className="text-sm font-semibold text-blue-600">
                  {q.category}
                </p>

                <h2 className="mt-2 text-lg font-bold text-slate-900">
                  {index + 1}. {q.question}
                </h2>

                <div className="mt-5 space-y-3">
                  {q.options.map((option) => (
                    <label
                      key={option}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 hover:bg-blue-50"
                    >
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        value={option}
                        checked={answers[q.id] === option}
                        onChange={() => selectAnswer(q.id, option)}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={submitQuiz}
            className="mt-8 rounded-lg bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700"
          >
            Submit Quiz
          </button>
        </>
      )}
    </div>
  );
}
