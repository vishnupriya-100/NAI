
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NiyuktiSetu AI",
  description: "Government Exam Preparation Portal",
};

const menu = [
  { name: "Dashboard", path: "/" },
  { name: "Government Exams", path: "/exams" },
  { name: "Study Materials", path: "/study-materials" },
  { name: "Mock Tests", path: "/mock-tests" },
  { name: "MCQ Management", path: "/mcq-management" },
  { name: "Performance Analysis", path: "/performance" },
  { name: "Notifications", path: "/notifications" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen bg-slate-100">

          {/* Sidebar */}
          <aside className="w-64 shrink-0 bg-slate-900 p-6 text-white">

            <h1 className="text-2xl font-bold">
              NiyuktiSetu AI
            </h1>

            <p className="mt-2 mb-10 text-slate-400">
              Exam Preparation Portal
            </p>

            <nav className="space-y-3">
              {menu.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  className="block rounded-lg p-3 transition hover:bg-blue-600"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

          </aside>

          {/* Main Content */}
          <main className="min-w-0 flex-1">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}
