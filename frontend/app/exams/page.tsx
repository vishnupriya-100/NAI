
"use client";

import { useState } from "react";

export default function Exams() {
  const [selectedExam, setSelectedExam] = useState("");

  const exams = [
    {
      name: "SSC CGL",
      category: "Staff Selection Commission",
      description: "Combined Graduate Level Examination",
      qualification: "Graduation",
      subjects: [
        "General Intelligence",
        "General Awareness",
        "Quantitative Aptitude",
        "English",
      ],
    },
    {
      name: "UPSC CSE",
      category: "Civil Services",
      description: "Civil Services Examination",
      qualification: "Graduation",
      subjects: [
        "History",
        "Geography",
        "Indian Polity",
        "Economics",
        "Current Affairs",
      ],
    },
    {
      name: "RRB NTPC",
      category: "Railway",
      description: "Railway Recruitment Examination",
      qualification: "12th / Graduation depending on post",
      subjects: [
        "Mathematics",
        "General Intelligence",
        "General Awareness",
      ],
    },
    {
      name: "IBPS PO",
      category: "Banking",
      description: "Probationary Officer Examination",
      qualification: "Graduation",
      subjects: [
        "Reasoning",
        "Quantitative Aptitude",
        "English",
        "Banking Awareness",
      ],
    },
    {
      name: "SBI Clerk",
      category: "Banking",
      description: "Junior Associate Recruitment",
      qualification: "Graduation",
      subjects: [
        "Reasoning",
        "Numerical Ability",
        "English",
        "General Awareness",
      ],
    },
    {
      name: "APPSC",
      category: "Andhra Pradesh",
      description: "Andhra Pradesh Public Service Commission",
      qualification: "Varies by notification and post",
      subjects: [
        "History",
        "Geography",
        "Indian Polity",
        "Economy",
        "Current Affairs",
      ],
    },
  ];

  const selected = exams.find(
    (exam) => exam.name === selectedExam
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-3xl font-bold text-slate-800">
        Government Examinations
      </h1>

      <p className="mt-2 text-slate-600">
        Explore government examinations and prepare for your dream job.
      </p>

      <p className="mt-5 font-semibold text-green-700">
        Total Exams Available: {exams.length}
      </p>

      {!selected && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {exams.map((exam, index) => (
            <div
              key={exam.name}
              className="rounded-xl bg-white p-6 shadow-md border border-slate-200"
            >

              <p className="text-sm font-semibold text-blue-600">
                Exam {index + 1} | {exam.category}
              </p>

              <h2 className="mt-3 text-xl font-bold text-slate-800">
                {exam.name}
              </h2>

              <p className="mt-2 text-slate-600">
                {exam.description}
              </p>

              <p className="mt-3 text-sm text-slate-700">
                <strong>Qualification:</strong> {exam.qualification}
              </p>

              <button
                onClick={() => setSelectedExam(exam.name)}
                className="mt-5 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
              >
                View Syllabus
              </button>

            </div>
          ))}

        </div>
      )}

      {selected && (
        <div className="mt-8 rounded-xl bg-white p-8 shadow-md">

          <h2 className="text-2xl font-bold text-blue-700">
            {selected.name} - Syllabus
          </h2>

          <p className="mt-3 text-slate-600">
            {selected.description}
          </p>

          <p className="mt-3 text-slate-700">
            <strong>Qualification:</strong> {selected.qualification}
          </p>

          <h3 className="mt-6 text-xl font-semibold text-slate-800">
            Subject-wise Syllabus
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">

            {selected.subjects.map((subject, index) => (
              <div
                key={subject}
                className="rounded-lg bg-blue-50 p-5 text-slate-800"
              >
                <p className="font-semibold">
                  {index + 1}. {subject}
                </p>
              </div>
            ))}

          </div>

          <button
            onClick={() => setSelectedExam("")}
            className="mt-8 rounded-lg bg-slate-700 px-6 py-3 font-semibold text-white hover:bg-slate-800"
          >
            Back to Examinations
          </button>

        </div>
      )}

    </div>
  );
}
