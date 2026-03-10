"use client";

import Link from "next/link";
import { useState } from "react";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const topStats = [
  { label: "Students", value: "512", note: "Active enrollment", icon: "groups", color: "from-[#194cb3] to-blue-600" },
  { label: "Staff", value: "68", note: "Teaching and support", icon: "badge", color: "from-green-500 to-green-600" },
  { label: "Attendance Alerts", value: "3", note: "Need follow-up", icon: "how_to_reg", color: "from-red-500 to-red-600" },
  { label: "Library Overdues", value: "5", note: "Pending returns", icon: "local_library", color: "from-teal-500 to-teal-600" },
];

const portalLinks = [
  { title: "Teacher Portal", href: "/teacher/dashboard", icon: "co_present", description: "Homework, assignments, syllabus, materials" },
  { title: "Discipline Master", href: "/discipline-master/dashboard", icon: "rule", description: "Attendance and student conduct" },
  { title: "Librarian", href: "/librarian/dashboard", icon: "local_library", description: "Books, issues, and fines" },
  { title: "Student Portal", href: "/student/login", icon: "dashboard", description: "Open the student login page" },
  { title: "Public Website", href: "/", icon: "public", description: "Open the main site" },
];

const operationalQueues = [
  { title: "Admissions Review", count: "12", detail: "Applications waiting for verification", accent: "text-[#194cb3]" },
  { title: "Attendance Follow-Up", count: "3", detail: "Absent or late cases from today", accent: "text-red-600" },
  { title: "Library Requests", count: "5", detail: "Student reservation and issue requests", accent: "text-teal-600" },
  { title: "News Drafts", count: "4", detail: "Items pending approval or publishing", accent: "text-purple-600" },
];

const recentActivity = [
  { action: "Student application submitted", time: "35 minutes ago", icon: "person_add" },
  { action: "Attendance marked for Senior 5 Science", time: "1 hour ago", icon: "fact_check" },
  { action: "Library fine cleared for overdue return", time: "2 hours ago", icon: "payments" },
  { action: "Homepage hero media updated", time: "Yesterday", icon: "image" },
];

const quickActions = [
  { title: "Teacher Portal", href: "/teacher/dashboard", icon: "co_present" },
  { title: "Take Attendance", href: "/discipline-master/dashboard", icon: "how_to_reg" },
  { title: "Manage Library", href: "/librarian/dashboard", icon: "menu_book" },
  { title: "Review Admissions", href: "/admissions/apply-online", icon: "school" },
  { title: "Update News", href: "/media/news", icon: "article" },
];

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#f6f6f8] flex items-center justify-center p-4">
        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="bg-gradient-to-r from-[#194cb3] to-blue-600 p-8 text-center text-white">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Icon name="school" className="text-4xl text-white" />
            </div>
            <h1 className="text-2xl font-bold">Admin Portal</h1>
            <p className="mt-1 text-sm text-blue-100">World Mission High School</p>
          </div>
          <div className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <input
                type="email"
                placeholder="admin@wmhs.rw"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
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

  return (
    <div className="min-h-screen bg-[#f6f6f8]">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#194cb3] to-blue-600 text-white">
              <Icon name="admin_panel_settings" className="text-[24px]" />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">WMHS Admin Dashboard</p>
              <p className="text-xs uppercase tracking-wide text-slate-500">Operations, portals, and oversight</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 text-sm text-slate-500 md:flex">
              <Icon name="account_circle" className="text-xl" />
              admin@wmhs.rw
            </div>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
            >
              <Icon name="logout" className="text-base" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 py-8">
        <section className="mb-8 overflow-hidden rounded-3xl bg-[#0e121b] px-6 py-8 text-white sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Command Center</p>
              <h1 className="mt-3 text-3xl font-black sm:text-4xl">School-wide overview for today&apos;s operations</h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
                Monitor admissions, attendance, library circulation, and staff-facing portals from a single admin hub.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {quickActions.map((action) => (
                <Link key={action.title} href={action.href} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
                      <Icon name={action.icon} className="text-[22px]" />
                    </div>
                    <p className="font-bold">{action.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {topStats.map((card) => (
            <article key={card.label} className={`rounded-3xl bg-gradient-to-br ${card.color} p-6 text-white shadow-lg`}>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <Icon name={card.icon} className="text-[24px]" />
              </div>
              <p className="text-sm font-bold uppercase tracking-wide text-white/80">{card.label}</p>
              <h2 className="mt-2 text-4xl font-black">{card.value}</h2>
              <p className="mt-2 text-sm text-white/85">{card.note}</p>
            </article>
          ))}
        </section>

        <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Portal Access</p>
                <h2 className="text-2xl font-black text-slate-900">Open role-specific dashboards</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {portalLinks.map((portal) => (
                  <Link key={portal.title} href={portal.href} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-[#194cb3] hover:bg-white">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#194cb3]/10 text-[#194cb3]">
                      <Icon name={portal.icon} className="text-[22px]" />
                    </div>
                    <h3 className="font-bold text-slate-900">{portal.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{portal.description}</p>
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Operations Queue</p>
                <h2 className="text-2xl font-black text-slate-900">What needs attention next</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {operationalQueues.map((item) => (
                  <article key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <p className="text-sm font-bold uppercase tracking-wide text-slate-500">{item.title}</p>
                    <p className={`mt-3 text-3xl font-black ${item.accent}`}>{item.count}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.detail}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Recent Activity</p>
                <h2 className="text-2xl font-black text-slate-900">Latest admin-side updates</h2>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={`${activity.action}-${activity.time}`} className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#194cb3]/10 text-[#194cb3]">
                      <Icon name={activity.icon} className="text-[22px]" />
                    </div>
                    <div className="flex-grow">
                      <p className="font-medium text-slate-900">{activity.action}</p>
                      <p className="text-sm text-slate-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl bg-[#0e121b] p-7 text-white shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Admin Notes</p>
              <div className="space-y-4 text-sm leading-7 text-slate-300">
                <p>Attendance issues should be escalated before noon so guardians and boarding staff can respond quickly.</p>
                <p>Library overdue cases and unpaid fines should be reviewed alongside student discipline notes where relevant.</p>
                <p>Admissions and media updates should be checked daily to keep the public site aligned with school operations.</p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
