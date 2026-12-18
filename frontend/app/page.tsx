
"use client";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">

      {/* Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <h1 className="text-2xl font-bold text-blue-800">
            NiyuktiSetu AI
          </h1>

          <div className="flex flex-wrap gap-5 font-semibold">
            <a href="/" className="text-blue-700">Home</a>
            <a href="/documents" className="hover:text-blue-700">Document Vault</a>
            <a href="/applications" className="hover:text-blue-700">Applications</a>
            <a href="/tracking" className="hover:text-blue-700">Tracking</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-950 to-blue-600 px-6 py-24 text-center text-white">
        <h2 className="text-4xl font-bold md:text-5xl">
          Your Government Job Journey Starts Here
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
          NiyuktiSetu AI helps government job aspirants manage
          recruitment documents, prepare application drafts and
          track their application progress through one platform.
        </p>

        <a
          href="/applications"
          className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-bold text-blue-800 hover:bg-blue-100"
        >
          Get Started
        </a>
      </section>

      {/* Services Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold">
          Our Services
        </h2>

        <p className="mt-3 text-center text-slate-600">
          Manage your government recruitment journey in one place.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">

          {/* Document Vault */}
          <a
            href="/documents"
            className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-5 text-5xl">📁</div>

            <h3 className="text-xl font-bold text-blue-800">
              Secure Document Vault
            </h3>

            <p className="mt-4 text-slate-600">
              Upload, organize, replace and delete important
              documents such as marksheets, certificates,
              photographs and signatures.
            </p>

            <p className="mt-6 font-bold text-blue-700">
              Open Document Vault →
            </p>
          </a>

          {/* Application Assistance */}
          <a
            href="/applications"
            className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-5 text-5xl">📝</div>

            <h3 className="text-xl font-bold text-blue-800">
              Application Assistance
            </h3>

            <p className="mt-4 text-slate-600">
              Prepare and save government recruitment
              application drafts using your candidate details.
            </p>

            <p className="mt-6 font-bold text-blue-700">
              Prepare Application →
            </p>
          </a>

          {/* Application Tracking */}
          <a
            href="/tracking"
            className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-5 text-5xl">📊</div>

            <h3 className="text-xl font-bold text-blue-800">
              Application Tracking
            </h3>

            <p className="mt-4 text-slate-600">
              View saved applications, maintain reference
              numbers, add notes and update application status.
            </p>

            <p className="mt-6 font-bold text-blue-700">
              Track Application →
            </p>
          </a>

        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold">
            How NiyuktiSetu AI Works
          </h2>

          <div className="mt-12 grid gap-10 text-center md:grid-cols-3">

            <div>
              <div className="text-5xl">📂</div>
              <h3 className="mt-4 text-xl font-bold">
                Step 1: Upload Documents
              </h3>
              <p className="mt-3 text-slate-600">
                Keep your important recruitment documents organized.
              </p>
            </div>

            <div>
              <div className="text-5xl">📋</div>
              <h3 className="mt-4 text-xl font-bold">
                Step 2: Prepare Application
              </h3>
              <p className="mt-3 text-slate-600">
                Enter and review your government job application details.
              </p>
            </div>

            <div>
              <div className="text-5xl">📈</div>
              <h3 className="mt-4 text-xl font-bold">
                Step 3: Track Progress
              </h3>
              <p className="mt-3 text-slate-600">
                Maintain your application records and track updates.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-900 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">
          Start Your Government Job Journey Today
        </h2>

        <p className="mt-4 text-blue-100">
          Organize your documents and manage your application drafts.
        </p>

        <a
          href="/documents"
          className="mt-7 inline-block rounded-lg bg-white px-8 py-3 font-bold text-blue-900 hover:bg-blue-100"
        >
          Explore Document Vault
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-8 text-center text-white">
        <h2 className="text-xl font-bold">
          NiyuktiSetu AI
        </h2>

        <p className="mt-3 text-slate-300">
          Empowering Aspirants. Simplifying Government Recruitment.
        </p>

        <div className="mt-5 flex justify-center gap-6 text-sm">
          <a href="/documents" className="hover:text-blue-300">
            Documents
          </a>
          <a href="/applications" className="hover:text-blue-300">
            Applications
          </a>
          <a href="/tracking" className="hover:text-blue-300">
            Tracking
          </a>
        </div>

        <p className="mt-6 text-sm text-slate-400">
          © 2026 NiyuktiSetu AI. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
