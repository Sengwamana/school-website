"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const assignments = [
  {
    id: 1,
    subject: "Mathematics",
    title: "Chapter 5: Quadratic Equations Practice",
    teacher: "Mr. Ndayisaba",
    dueDate: "Feb 12, 2026",
    status: "pending",
    icon: "calculate",
  },
  {
    id: 2,
    subject: "Physics",
    title: "Lab Report: Newton's Laws of Motion",
    teacher: "Mrs. Uwimana",
    dueDate: "Feb 14, 2026",
    status: "pending",
    icon: "science",
  },
  {
    id: 3,
    subject: "English Literature",
    title: "Essay: Analysis of 'Things Fall Apart'",
    teacher: "Ms. Mukamana",
    dueDate: "Feb 10, 2026",
    status: "submitted",
    icon: "menu_book",
  },
  {
    id: 4,
    subject: "Computer Science",
    title: "Python Programming Assignment 3",
    teacher: "Mr. Habimana",
    dueDate: "Feb 16, 2026",
    status: "pending",
    icon: "code",
  },
  {
    id: 5,
    subject: "Biology",
    title: "Cell Division Worksheet",
    teacher: "Dr. Gasana",
    dueDate: "Feb 8, 2026",
    status: "graded",
    grade: "85%",
    icon: "biotech",
  },
  {
    id: 6,
    subject: "French",
    title: "Essay: Ma Famille",
    teacher: "Mme. Ingabire",
    dueDate: "Feb 15, 2026",
    status: "pending",
    icon: "translate",
  },
];

const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  submitted: "bg-blue-100 text-blue-700",
  graded: "bg-green-100 text-green-700",
  overdue: "bg-red-100 text-red-700",
};

export default function HomeworkPage() {
  const [filter, setFilter] = useState("all");

  const filteredAssignments = filter === "all" 
    ? assignments 
    : assignments.filter(a => a.status === filter);

  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        {/* Hero Section */}
        <section 
          className="relative h-[350px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(25, 76, 179, 0.9), rgba(25, 76, 179, 0.8)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXsDcI18uP-OxA3vr-aoUWyHzjILDAvLnrAGWdy4JVzvgri7XSs_RHt2pJbk25hHkPafyshau_p0q_PKPcnFji90Uui5geYfVg797XNNRUBQFXRfJoeL-o3q28Hg-loLlrrhHgLmOHmxQbu5m9yyW64TPFGiQw6Q_QAXjXjHGOiX88OqwBIr2R3TuEFuuPyCW5OIZxXtCOEKFyX-qbyXElj0zwJ8mUEm_yA43HxyHLEkCtOv1bG6suEWQHYs4E7vSYAuprAak1HA')`
          }}
        >
          <div className="max-w-[1200px] mx-auto px-4 relative z-10 animate-fade-in-up">
             <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Student Portal
            </span>
            <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4">
              Homework & Assignments
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-8">
              Stay on top of your coursework. View upcoming deadlines and submit your work online.
            </p>
            <div className="flex justify-center gap-4">
              <button className="bg-white text-[#194cb3] px-6 py-2.5 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 shadow-lg">
                <Icon name="calendar_month" className="text-lg" />
                View Calendar
              </button>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="sticky top-[72px] z-40 bg-white/80 backdrop-blur-md border-b border-[#e8ebf3]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-[#0e121b]">Assignments</h2>
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                {["all", "pending", "submitted", "graded"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                      filter === status
                        ? "bg-[#194cb3] text-white"
                        : "bg-[#f8f9fb] text-[#506795] hover:bg-gray-200"
                    }`}
                  >
                    {status === "all" ? "All" : status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Assignments List */}
        <section className="py-8 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid gap-4">
              {filteredAssignments.map((assignment) => (
                <div key={assignment.id} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3] flex-shrink-0">
                      <Icon name={assignment.icon} className="text-2xl" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <span className="text-xs font-bold text-[#194cb3] uppercase tracking-wider">{assignment.subject}</span>
                          <h3 className="text-lg font-bold text-slate-900">{assignment.title}</h3>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${statusColors[assignment.status]}`}>
                          {assignment.status} {assignment.grade && `- ${assignment.grade}`}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Icon name="person" className="text-base" />
                          {assignment.teacher}
                        </span>
                        <span className="flex items-center gap-1">
                          <Icon name="event" className="text-base" />
                          Due: {assignment.dueDate}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 text-sm font-medium text-[#194cb3] border border-[#194cb3] rounded-lg hover:bg-[#194cb3] hover:text-white transition-colors">
                        View Details
                      </button>
                      {assignment.status === "pending" && (
                        <button className="px-4 py-2 text-sm font-medium text-white bg-[#194cb3] rounded-lg hover:bg-blue-700 transition-colors">
                          Submit
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredAssignments.length === 0 && (
              <div className="text-center py-16">
                <Icon name="assignment_turned_in" className="text-6xl text-gray-300 mb-4" />
                <h3 className="text-xl font-bold text-gray-500">No assignments found</h3>
                <p className="text-gray-400">Check back later or adjust your filters</p>
              </div>
            )}
          </div>
        </section>

        {/* Help Section */}
        <section className="py-12 px-4 md:px-10 bg-white border-t border-slate-200">
          <div className="max-w-[1200px] mx-auto">
            <div className="bg-slate-50 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#f59e0b]/20 flex items-center justify-center text-[#f59e0b]">
                  <Icon name="help" className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Need Help?</h3>
                  <p className="text-gray-600 text-sm">Contact your teacher or visit the IT help desk</p>
                </div>
              </div>
              <Link href="/contact">
                <button className="px-6 py-2 text-sm font-medium text-[#194cb3] border border-[#194cb3] rounded-lg hover:bg-[#194cb3] hover:text-white transition-colors">
                  Get Support
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
