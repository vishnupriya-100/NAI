
"use client";

import { useState } from "react";

const subjects = [
  {
    name: "General Knowledge",
    topics: [
      "Indian History",
      "Indian Geography",
      "Indian Polity",
      "Current Affairs",
      "Indian Economy",
      "General Science",
    ],
  },
  {
    name: "Quantitative Aptitude",
    topics: [
      "Number System",
      "Percentage",
      "Profit and Loss",
      "Simple and Compound Interest",
      "Time and Work",
      "Time, Speed and Distance",
    ],
  },
  {
    name: "Reasoning Ability",
    topics: [
      "Coding and Decoding",
      "Blood Relations",
      "Number Series",
      "Analogy",
      "Direction Test",
      "Logical Reasoning",
    ],
  },
  {
    name: "English",
    topics: [
      "Grammar",
      "Vocabulary",
      "Synonyms and Antonyms",
      "Reading Comprehension",
      "Sentence Correction",
      "Fill in the Blanks",
    ],
  },
  {
    name: "Computer Knowledge",
    topics: [
      "Computer Fundamentals",
      "Operating Systems",
      "MS Office",
      "Internet Basics",
      "Computer Networks",
      "Cyber Security",
    ],
  },
  {
    name: "General Science",
    topics: [
      "Physics",
      "Chemistry",
      "Biology",
      "Human Body",
      "Environment",
      "Scientific Discoveries",
    ],
  },
];

export default function StudyMaterials() {
  const [selectedSubject, setSelectedSubject] = useState("");

  const selected = subjects.find(
    (subject) => subject.name === selectedSubject
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <h1 className="text-3xl font-bold text-slate-900">
        Study Materials
      </h1>

      <p className="mt-2 text-slate-700">
        Learn important subjects for government examinations.
      </p>

      {!selected && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {subjects.map((subject, index) => (
            <div
              key={subject.name}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-md"
            >

              <p className="text-sm font-semibold text-blue-600">
                Subject {index + 1}
              </p>

              <h2 className="mt-3 text-xl font-bold text-slate-900">
                {subject.name}
              </h2>

              <p className="mt-3 text-slate-700">
                Topics Available: {subject.topics.length}
              </p>

              <button
                onClick={() =>
                  setSelectedSubject(subject.name)
                }
                className="mt-5 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
              >
                View Topics
              </button>

            </div>
          ))}

        </div>
      )}

      {selected && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 shadow-md">

          <h2 className="text-2xl font-bold text-blue-700">
            {selected.name}
          </h2>

          <p className="mt-3 text-slate-700">
            Available Topics
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">

            {selected.topics.map((topic, index) => (
              <div
                key={topic}
                className="rounded-lg border border-blue-100 bg-blue-50 p-5"
              >
                <p className="font-semibold text-slate-900">
                  {index + 1}. {topic}
                </p>
              </div>
            ))}

          </div>

          <button
            onClick={() => setSelectedSubject("")}
            className="mt-8 rounded-lg bg-slate-800 px-6 py-3 font-semibold text-white hover:bg-slate-900"
          >
            Back to Study Materials
          </button>

        </div>
      )}

    </div>
  );
}
