"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const STUDENT_SESSION_KEY = "wmhs-student-session";
type StudentSession = { name?: string; classLevel?: string; studentId?: string };

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const summaryCards = [
  { title: "Current Average", value: "86.5%", note: "Term 1 performance", icon: "grade", color: "from-[#194cb3] to-blue-600" },
  { title: "Pending Assignments", value: "4", note: "Due this week", icon: "assignment_late", color: "from-amber-500 to-amber-600" },
  { title: "Attendance", value: "97%", note: "This term", icon: "fact_check", color: "from-green-500 to-green-600" },
  { title: "Class Position", value: "3rd", note: "Out of 42 students", icon: "emoji_events", color: "from-purple-500 to-purple-600" },
];

const todaySchedule = [
  { time: "7:30 AM", subject: "Mathematics", room: "Room A12", icon: "calculate" },
  { time: "8:20 AM", subject: "Physics", room: "Science Lab 2", icon: "science" },
  { time: "9:30 AM", subject: "English", room: "Room B04", icon: "menu_book" },
  { time: "11:00 AM", subject: "Computer Science", room: "ICT Lab", icon: "code" },
  { time: "2:00 PM", subject: "Biology", room: "Science Lab 1", icon: "biotech" },
];

const assignments = [
  { title: "Quadratic Equations Practice", subject: "Mathematics", dueDate: "March 12, 2026", status: "Due tomorrow" },
  { title: "Newton's Laws Lab Report", subject: "Physics", dueDate: "March 14, 2026", status: "In progress" },
  { title: "Python Functions Task", subject: "Computer Science", dueDate: "March 15, 2026", status: "Not started" },
];

const announcements = [
  { title: "Mock exam briefing", detail: "Academic office briefing starts Friday at 3:30 PM in the assembly hall." },
  { title: "Library revision hours", detail: "Extended evening library prep is available from Monday to Thursday this month." },
  { title: "Inter-house sports registration", detail: "Team registration closes on March 18, 2026 for all senior classes." },
];

const weeklyGoals = [
  { title: "Finish all pending homework", progress: "3 of 4 completed" },
  { title: "Attend evening library prep", progress: "2 sessions this week" },
  { title: "Prepare for mock briefing", progress: "Notes reviewed" },
];

const recentWins = [
  { label: "Best score", value: "95% in Computer Science" },
  { label: "Attendance streak", value: "14 consecutive days" },
  { label: "Latest submission", value: "English essay submitted on time" },
];

const quickActions = [
  { title: "View results", href: "/academics/results", icon: "leaderboard", description: "Check grades and reports" },
  { title: "Homework", href: "/academics/homework", icon: "assignment", description: "Open current assignments" },
  { title: "Timetable", href: "/academics/timetable", icon: "calendar_month", description: "Review class schedule" },
  { title: "Library", href: "/academics/library", icon: "local_library", description: "Access study support" },
  { title: "Clubs", href: "/clubs", icon: "groups", description: "Explore student activities" },
  { title: "Sports", href: "/sports", icon: "sports_soccer", description: "Follow teams and fixtures" },
];

const performanceRows = [
  { subject: "Mathematics", score: "88%", teacher: "Mr. Ndayisaba" },
  { subject: "Physics", score: "82%", teacher: "Mrs. Uwimana" },
  { subject: "English", score: "90%", teacher: "Ms. Mukamana" },
  { subject: "Computer Science", score: "95%", teacher: "Mr. Habimana" },
];

export default function StudentDashboardPage() {
  const router = useRouter();
  const studentSessionRaw = useSyncExternalStore(
    () => () => {},
    () => {
      return window.sessionStorage.getItem(STUDENT_SESSION_KEY);
    },
    () => null,
  );
  const studentSession = useMemo(() => {
    if (!studentSessionRaw) {
      return null;
    }

    try {
      return JSON.parse(studentSessionRaw) as StudentSession;
    } catch {
      return null;
    }
  }, [studentSessionRaw]);

  useEffect(() => {
    if (!studentSession) {
      router.replace("/student/login");
    }
  }, [router, studentSession]);

  if (!studentSession) {
    return (
      <div className="min-h-screen bg-[#f6f6f8] flex items-center justify-center">
        <p className="text-sm font-medium text-slate-500">Loading student portal...</p>
      </div>
    );
  }

  const studentName = studentSession.name ?? "Student";
  const studentMeta = `${studentSession.classLevel ?? "Student"} - Student ID ${studentSession.studentId ?? "WMHS-00000"}`;

  return (
    <div className="min-h-screen bg-[#f6f6f8] font-sans">
      <Header />

      <main>
        <section className="border-b border-slate-200 bg-[#0e121b] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-3xl">
              <span className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
                Student Portal
              </span>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                Student Dashboard
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                Track academic progress, today&apos;s classes, assignments, and campus updates from one place.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/academics/results"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
                >
                  View results
                  <Icon name="arrow_forward" className="text-[18px]" />
                </Link>
                <Link
                  href="/academics/homework"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15"
                >
                  Open homework
                  <Icon name="assignment" className="text-[18px]" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-7 text-white backdrop-blur-md">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Icon name="account_circle" className="text-[34px]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">Logged in as</p>
                  <h2 className="text-xl font-bold">{studentName}</h2>
                  <p className="text-sm text-slate-300">{studentMeta}</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Advisor</p>
                  <p className="mt-2 font-semibold">Mrs. Grace Uwimana</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Next event</p>
                  <p className="mt-2 font-semibold">Mock Briefing - March 13</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Revision status</p>
                  <p className="mt-2 font-semibold">On track for this week</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-300">Next deadline</p>
                  <p className="mt-2 font-semibold">Math practice due March 12</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((card) => (
              <article key={card.title} className={`rounded-3xl bg-gradient-to-br ${card.color} p-6 text-white shadow-lg`}>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Icon name={card.icon} className="text-[24px]" />
                </div>
                <p className="text-sm font-bold uppercase tracking-wide text-white/80">{card.title}</p>
                <h2 className="mt-2 text-4xl font-black">{card.value}</h2>
                <p className="mt-2 text-sm text-white/85">{card.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="mb-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Today</p>
                    <h2 className="text-2xl font-black text-slate-900">Class schedule</h2>
                  </div>
                  <Link href="/academics/timetable" className="text-sm font-bold text-[#194cb3] hover:underline">
                    Full timetable
                  </Link>
                </div>
                <div className="space-y-4">
                  {todaySchedule.map((entry) => (
                    <div key={`${entry.time}-${entry.subject}`} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#194cb3]/10 text-[#194cb3]">
                        <Icon name={entry.icon} className="text-[22px]" />
                      </div>
                      <div className="flex-grow">
                        <p className="font-bold text-slate-900">{entry.subject}</p>
                        <p className="text-sm text-slate-500">{entry.room}</p>
                      </div>
                      <span className="text-sm font-bold text-slate-600">{entry.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="mb-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Assignments</p>
                    <h2 className="text-2xl font-black text-slate-900">Upcoming work</h2>
                  </div>
                  <Link href="/academics/homework" className="text-sm font-bold text-[#194cb3] hover:underline">
                    Open homework
                  </Link>
                </div>
                <div className="space-y-4">
                  {assignments.map((assignment) => (
                    <article key={assignment.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                      <div className="mb-3 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide text-[#194cb3]">{assignment.subject}</p>
                          <h3 className="mt-1 text-lg font-bold text-slate-900">{assignment.title}</h3>
                        </div>
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600">{assignment.status}</span>
                      </div>
                      <p className="text-sm text-slate-500">Due {assignment.dueDate}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="mb-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Performance</p>
                    <h2 className="text-2xl font-black text-slate-900">Top subject scores</h2>
                  </div>
                  <Link href="/academics/results" className="text-sm font-bold text-[#194cb3] hover:underline">
                    Results center
                  </Link>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Subject</th>
                        <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">Teacher</th>
                        <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wide text-slate-500">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {performanceRows.map((row) => (
                        <tr key={row.subject}>
                          <td className="px-4 py-4 font-medium text-slate-900">{row.subject}</td>
                          <td className="px-4 py-4 text-sm text-slate-500">{row.teacher}</td>
                          <td className="px-4 py-4 text-right font-bold text-[#194cb3]">{row.score}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Quick Actions</p>
                <div className="grid gap-4">
                  {quickActions.map((action) => (
                    <Link key={action.title} href={action.href} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-[#194cb3] hover:bg-white">
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#194cb3]/10 text-[#194cb3]">
                          <Icon name={action.icon} className="text-[22px]" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">{action.title}</h3>
                          <p className="text-sm text-slate-500">{action.description}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">This Week</p>
                <div className="space-y-4">
                  {weeklyGoals.map((goal) => (
                    <article key={goal.title} className="rounded-2xl bg-slate-50 p-4">
                      <h3 className="font-bold text-slate-900">{goal.title}</h3>
                      <p className="mt-2 text-sm text-slate-500">{goal.progress}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-[#0e121b] p-7 text-white shadow-sm">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Announcements</p>
                <div className="space-y-5">
                  {announcements.map((announcement) => (
                    <article key={announcement.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <h3 className="font-bold">{announcement.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-300">{announcement.detail}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Recent Wins</p>
                <div className="space-y-4">
                  {recentWins.map((item) => (
                    <div key={item.label} className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{item.label}</p>
                      <p className="mt-2 font-semibold text-slate-900">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Student Support</p>
                <div className="space-y-4 text-sm leading-7 text-slate-600">
                  <p>Need help with results, homework, or timetable issues? Contact the academic office or visit the library support desk.</p>
                  <p>For account or submission problems, speak with the IT help desk during break or after class.</p>
                </div>
                <div className="mt-6 flex flex-col gap-3">
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#194cb3] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#163f93]">
                    Contact support
                    <Icon name="support_agent" className="text-[18px]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
