
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold text-slate-800">
        Welcome to NiyuktiSetu AI!
      </h1>

      <p className="mt-2 text-slate-600">
        Prepare smarter for your dream government job.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-slate-600">Available Exams</h2>
          <p className="text-3xl font-bold text-blue-600 mt-3">
            25+
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-slate-600">Mock Tests</h2>
          <p className="text-3xl font-bold text-blue-600 mt-3">
            50+
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-slate-600">Study Materials</h2>
          <p className="text-3xl font-bold text-blue-600 mt-3">
            100+
          </p>
        </div>
      </div>

      <div className="mt-10 bg-white rounded-xl p-8 shadow">
        <h2 className="text-2xl font-bold text-slate-800">
          Start Your Preparation
        </h2>

        <p className="mt-3 text-slate-600">
          Explore government exams, study resources and mock tests.
        </p>

        <Link
          href="/study-materials"
          className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Explore Study Materials
        </Link>

        <Link
          href="/login"
          className="inline-block mt-5 ml-4 bg-slate-800 text-white px-6 py-3 rounded-lg hover:bg-slate-700"
        >
          Login / Register
        </Link>
      </div>
    </div>
  );
}
