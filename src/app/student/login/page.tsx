"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const STUDENT_SESSION_KEY = "wmhs-student-session";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export default function StudentLoginPage() {
  const router = useRouter();
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    if (!studentId || !password) {
      return;
    }

    window.sessionStorage.setItem(
      STUDENT_SESSION_KEY,
      JSON.stringify({
        studentId,
        name: "Aline Uwase",
        classLevel: "Senior 5 Science",
      }),
    );

    router.push("/student/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#f6f6f8] flex items-center justify-center p-4">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="bg-gradient-to-r from-[#194cb3] to-blue-600 p-8 text-center text-white">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
            <Icon name="school" className="text-4xl text-white" />
          </div>
          <h1 className="text-2xl font-bold">Student Portal Login</h1>
          <p className="mt-1 text-sm text-blue-100">Access results, homework, and timetable tools</p>
        </div>
        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="text"
              placeholder="Student ID"
              value={studentId}
              onChange={(event) => setStudentId(event.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition-all focus:border-[#194cb3] focus:ring-2 focus:ring-[#194cb3]/20"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition-all focus:border-[#194cb3] focus:ring-2 focus:ring-[#194cb3]/20"
            />
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#194cb3] py-3 font-bold text-white transition-colors hover:bg-blue-700">
              <Icon name="login" className="text-xl" />
              Sign In
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link href="/" className="inline-flex items-center gap-1 text-sm text-[#194cb3] hover:underline">
              <Icon name="arrow_back" className="text-base" />
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
