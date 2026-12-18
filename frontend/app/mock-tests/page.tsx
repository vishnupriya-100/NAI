
"use client";

import { useEffect, useState } from "react";

const subjects = [
  {
    name: "General Knowledge",
    description: "History, Geography, Polity and Current Affairs",
    duration: 5,
    questions: [
      {
        question: "Who is known as the Father of the Indian Constitution?",
        options: ["Mahatma Gandhi", "Dr. B. R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"],
        answer: 1,
      },
      {
        question: "What is the capital of India?",
        options: ["Mumbai", "Chennai", "New Delhi", "Kolkata"],
        answer: 2,
      },
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: 1,
      },
    ],
  },
  {
    name: "Quantitative Aptitude",
    description: "Mathematics, Percentage and Calculations",
    duration: 5,
    questions: [
      {
        question: "What is 25% of 200?",
        options: ["25", "40", "50", "75"],
        answer: 2,
      },
      {
        question: "What is 15 × 4?",
        options: ["45", "50", "60", "65"],
        answer: 2,
      },
      {
        question: "What is the square of 12?",
        options: ["124", "144", "122", "164"],
        answer: 1,
      },
    ],
  },
  {
    name: "Reasoning Ability",
    description: "Logical Reasoning, Series and Coding",
    duration: 5,
    questions: [
      {
        question: "Find the next number: 2, 4, 6, 8, ?",
        options: ["9", "10", "12", "14"],
        answer: 1,
      },
      {
        question: "Which one is different?",
        options: ["Apple", "Mango", "Carrot", "Banana"],
        answer: 2,
      },
      {
        question: "If CAT is coded as DBU, how is DOG coded?",
        options: ["EPH", "EOG", "FPH", "DPH"],
        answer: 0,
      },
    ],
  },
  {
    name: "English",
    description: "Grammar, Vocabulary and Comprehension",
    duration: 5,
    questions: [
      {
        question: "Choose the synonym of Happy.",
        options: ["Sad", "Joyful", "Angry", "Tired"],
        answer: 1,
      },
      {
        question: "Choose the correct spelling.",
        options: ["Beautifull", "Beutiful", "Beautiful", "Butiful"],
        answer: 2,
      },
      {
        question: "What is the opposite of Ancient?",
        options: ["Old", "Modern", "Historic", "Past"],
        answer: 1,
      },
    ],
  },
  {
    name: "General Science",
    description: "Physics, Chemistry and Biology",
    duration: 5,
    questions: [
      {
        question: "What is the chemical formula of water?",
        options: ["CO2", "H2O", "O2", "NaCl"],
        answer: 1,
      },
      {
        question: "Which organ pumps blood?",
        options: ["Brain", "Lungs", "Heart", "Kidney"],
        answer: 2,
      },
      {
        question: "What is the unit of force?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        answer: 1,
      },
    ],
  },
];

type Stage = "subjects" | "instructions" | "exam" | "result";

export default function MockTests() {
  const [stage, setStage] = useState<Stage>("subjects");
  const [selectedSubject, setSelectedSubject] = useState(0);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(300);

  const subject = subjects[selectedSubject];
  const questions = subject.questions;
  const question = questions[current];

  const score = questions.reduce(
    (total, q, index) =>
      total + (answers[index] === q.answer ? 1 : 0),
    0
  );

  useEffect(() => {
    if (stage !== "exam" || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => previous - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [stage, timeLeft]);

  useEffect(() => {
    if (stage === "exam" && timeLeft === 0) {
      setStage("result");
    }
  }, [stage, timeLeft]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  };

  const startExam = () => {
    setCurrent(0);
    setAnswers([]);
    setTimeLeft(subject.duration * 60);
    setStage("exam");
  };

  const selectAnswer = (index: number) => {
    const updated = [...answers];
    updated[current] = index;
    setAnswers(updated);
  };

  const resetExam = () => {
    setCurrent(0);
    setAnswers([]);
    setStage("subjects");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">

      {stage === "subjects" && (
        <>
          <h1 className="text-3xl font-bold text-slate-900">
            Mock Tests
          </h1>

          <p className="mt-2 text-slate-600">
            Select a subject to begin your examination preparation.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subjects.map((item, index) => (
              <div
                key={item.name}
                className="rounded-xl bg-white p-6 shadow-md"
              >
                <h2 className="text-xl font-bold text-blue-700">
                  {item.name}
                </h2>

                <p className="mt-3 text-slate-600">
                  {item.description}
                </p>

                <p className="mt-4 text-sm text-slate-700">
                  Questions: {item.questions.length}
                </p>

                <p className="mt-2 text-sm text-slate-700">
                  Duration: {item.duration} minutes
                </p>

                <button
                  onClick={() => {
                    setSelectedSubject(index);
                    setStage("instructions");
                  }}
                  className="mt-5 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
                >
                  Select
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {stage === "instructions" && (
        <div className="mx-auto mt-8 max-w-3xl rounded-xl bg-white p-8 shadow-md">

          <h1 className="text-3xl font-bold text-slate-900">
            Exam Instructions
          </h1>

          <h2 className="mt-6 text-xl font-bold text-blue-700">
            {subject.name}
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-blue-50 p-5">
              <p className="text-slate-600">Total Questions</p>
              <p className="mt-2 text-2xl font-bold text-blue-700">
                {questions.length}
              </p>
            </div>

            <div className="rounded-lg bg-blue-50 p-5">
              <p className="text-slate-600">Duration</p>
              <p className="mt-2 text-2xl font-bold text-blue-700">
                {subject.duration} Minutes
              </p>
            </div>
          </div>

          <h3 className="mt-8 text-lg font-bold text-slate-900">
            Important Instructions
          </h3>

          <ul className="mt-4 list-disc space-y-3 pl-6 text-slate-700">
            <li>Each question has four options.</li>
            <li>Select only one answer per question.</li>
            <li>You can move between questions using Next and Previous.</li>
            <li>You can change your answers before submitting.</li>
            <li>The timer starts when you click Start Exam.</li>
            <li>The examination automatically ends when the timer reaches zero.</li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">

            <button
              onClick={() => setStage("subjects")}
              className="rounded-lg bg-slate-700 px-6 py-3 font-semibold text-white"
            >
              Back
            </button>

            <button
              onClick={startExam}
              className="rounded-lg bg-green-600 px-8 py-3 font-bold text-white hover:bg-green-700"
            >
              Start Exam
            </button>

          </div>
        </div>
      )}

      {stage === "exam" && (
        <div className="mt-6 rounded-xl bg-white p-6 shadow-md md:p-8">

          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-900">
              {subject.name}
            </h2>

            <p className="rounded-lg bg-red-100 px-4 py-3 font-bold text-red-700">
              Time Left: {formatTime(timeLeft)}
            </p>
          </div>

          <div className="mt-6 h-2 rounded-full bg-slate-200">
            <div
              className="h-2 rounded-full bg-blue-600"
              style={{
                width: `${((current + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          <p className="mt-6 font-semibold text-blue-600">
            Question {current + 1} of {questions.length}
          </p>

          <h3 className="mt-4 text-xl font-bold text-slate-900">
            {question.question}
          </h3>

          <div className="mt-6 space-y-3">
            {question.options.map((option, index) => (
              <button
                key={option}
                onClick={() => selectAnswer(index)}
                className={`w-full rounded-lg border p-4 text-left ${
                  answers[current] === index
                    ? "border-blue-600 bg-blue-100 text-blue-900"
                    : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                }`}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-between gap-3">
            <button
              disabled={current === 0}
              onClick={() => setCurrent(current - 1)}
              className="rounded-lg bg-slate-700 px-6 py-3 text-white disabled:opacity-40"
            >
              Previous
            </button>

            {current < questions.length - 1 ? (
              <button
                onClick={() => setCurrent(current + 1)}
                className="rounded-lg bg-blue-600 px-6 py-3 text-white"
              >
                Next
              </button>
            ) : (
              <button
                onClick={() => setStage("result")}
                className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white"
              >
                Submit Exam
              </button>
            )}
          </div>

          <div className="mt-8 border-t pt-5">
            <p className="mb-3 font-bold text-slate-800">
              Question Navigation
            </p>

            <div className="flex flex-wrap gap-3">
              {questions.map((q, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-10 w-10 rounded-lg font-semibold ${
                    current === index
                      ? "bg-blue-600 text-white"
                      : answers[index] !== undefined
                      ? "bg-green-100 text-green-800"
                      : "bg-slate-200 text-slate-800"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>

        </div>
      )}

      {stage === "result" && (
        <div className="mx-auto mt-8 max-w-2xl rounded-xl bg-white p-8 text-center shadow-md">

          <h1 className="text-3xl font-bold text-green-700">
            Examination Completed!
          </h1>

          <p className="mt-5 text-lg text-slate-600">
            Subject: {subject.name}
          </p>

          <p className="mt-6 text-5xl font-bold text-blue-600">
            {score}/{questions.length}
          </p>

          <p className="mt-3 text-xl font-semibold text-slate-800">
            {Math.round((score / questions.length) * 100)}%
          </p>

          <div className="mt-6 space-y-2 text-slate-700">
            <p>Correct Answers: {score}</p>
            <p>Incorrect Answers: {questions.length - score}</p>
          </div>

          <button
            onClick={resetExam}
            className="mt-8 rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Back to Subjects
          </button>

        </div>
      )}

    </div>
  );
}
