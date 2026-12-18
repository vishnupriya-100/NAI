
"use client";

import { useState } from "react";

export default function Performance() {
  const [testScore] = useState(4);
  const [totalQuestions] = useState(5);

  const percentage = Math.round(
    (testScore / totalQuestions) * 100
  );

  const subjects = [
    { name: "General Knowledge", score: 80 },
    { name: "Quantitative Aptitude", score: 60 },
    { name: "Reasoning Ability", score: 90 },
    { name: "English", score: 70 },
    { name: "General Science", score: 50 },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-3xl font-bold text-slate-900">
        Performance Analysis
      </h1>

      <p className="mt-2 text-slate-600">
        Track your examination performance and improve your preparation.
      </p>

      {/* Score Cards */}

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-slate-600">Latest Score</p>
          <h2 className="mt-3 text-3xl font-bold text-blue-600">
            {testScore}/{totalQuestions}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-slate-600">Percentage</p>
          <h2 className="mt-3 text-3xl font-bold text-green-600">
            {percentage}%
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-slate-600">Incorrect Answers</p>
          <h2 className="mt-3 text-3xl font-bold text-red-600">
            {totalQuestions - testScore}
          </h2>
        </div>

      </div>

      {/* Subject Performance */}

      <div className="mt-8 rounded-xl bg-white p-8 shadow">

        <h2 className="text-2xl font-bold text-slate-900">
          Subject-wise Performance
        </h2>

        <div className="mt-6 space-y-6">

          {subjects.map((subject) => (
            <div key={subject.name}>

              <div className="mb-2 flex justify-between">
                <p className="font-semibold text-slate-800">
                  {subject.name}
                </p>

                <p className="font-bold text-blue-600">
                  {subject.score}%
                </p>
              </div>

              <div className="h-4 rounded-full bg-slate-200">

                <div
                  className="h-4 rounded-full bg-blue-600"
                  style={{ width: `${subject.score}%` }}
                />

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* Weakness Detection */}

      <div className="mt-8 rounded-xl bg-white p-8 shadow">

        <h2 className="text-2xl font-bold text-slate-900">
          Weakness Detection
        </h2>

        <p className="mt-3 text-slate-600">
          Subjects where you need more practice:
        </p>

        <div className="mt-5 space-y-3">

          {subjects
            .filter((subject) => subject.score < 70)
            .map((subject) => (
              <div
                key={subject.name}
                className="rounded-lg bg-red-50 p-4"
              >
                <p className="font-semibold text-red-700">
                  {subject.name} - {subject.score}%
                </p>
              </div>
            ))}

        </div>

      </div>

      {/* Recommendation */}

      <div className="mt-8 rounded-xl bg-blue-50 p-8">

        <h2 className="text-xl font-bold text-blue-900">
          Preparation Recommendation
        </h2>

        <p className="mt-3 text-blue-800">
          Focus on subjects where your score is below 70%.
          Practise more questions and take regular mock tests
          to improve your performance.
        </p>

      </div>

    </div>
  );
}
