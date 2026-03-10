"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const results = [
  { subject: "Mathematics", midTerm: 85, endTerm: 88, average: 86.5, grade: "A", icon: "calculate" },
  { subject: "Physics", midTerm: 78, endTerm: 82, average: 80, grade: "A", icon: "science" },
  { subject: "Chemistry", midTerm: 72, endTerm: 75, average: 73.5, grade: "B+", icon: "biotech" },
  { subject: "English Literature", midTerm: 88, endTerm: 90, average: 89, grade: "A", icon: "menu_book" },
  { subject: "French", midTerm: 70, endTerm: 74, average: 72, grade: "B+", icon: "translate" },
  { subject: "Computer Science", midTerm: 92, endTerm: 95, average: 93.5, grade: "A+", icon: "code" },
  { subject: "History", midTerm: 80, endTerm: 78, average: 79, grade: "B+", icon: "history_edu" },
  { subject: "Geography", midTerm: 75, endTerm: 80, average: 77.5, grade: "B+", icon: "public" },
];

const gradeColors: Record<string, string> = {
  "A+": "bg-green-500 text-white",
  "A": "bg-green-400 text-white",
  "B+": "bg-blue-400 text-white",
  "B": "bg-blue-300 text-slate-800",
  "C+": "bg-yellow-400 text-slate-800",
  "C": "bg-yellow-300 text-slate-800",
  "D": "bg-orange-400 text-white",
  "F": "bg-red-500 text-white",
};

export default function ResultsPage() {
  const [selectedTerm, setSelectedTerm] = useState("Term 1, 2025/2026");

  const overallAverage = results.reduce((sum, r) => sum + r.average, 0) / results.length;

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
              Academic Performance
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-4">
              Results Center
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-8">
              View your academic progress, detailed reports, and class standing.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <select 
                value={selectedTerm}
                onChange={(e) => setSelectedTerm(e.target.value)}
                className="bg-white/10 text-white border border-white/30 rounded-lg px-4 py-3 font-medium outline-none focus:border-white transition-colors cursor-pointer"
              >
                <option className="text-slate-900">Term 1, 2025/2026</option>
                <option className="text-slate-900">Term 3, 2024/2025</option>
                <option className="text-slate-900">Term 2, 2024/2025</option>
              </select>
              <button className="bg-white text-[#194cb3] px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 shadow-lg">
                <Icon name="download" className="text-lg" />
                Download Report Card
              </button>
            </div>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="py-8 px-4 md:px-10 bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-[#194cb3] to-blue-600 rounded-xl p-6 text-white">
                <Icon name="grade" className="text-3xl opacity-80 mb-2" />
                <h3 className="text-3xl font-black">{overallAverage.toFixed(1)}%</h3>
                <p className="text-blue-100 text-sm">Overall Average</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                <Icon name="emoji_events" className="text-3xl opacity-80 mb-2" />
                <h3 className="text-3xl font-black">3rd</h3>
                <p className="text-green-100 text-sm">Class Position</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                <Icon name="trending_up" className="text-3xl opacity-80 mb-2" />
                <h3 className="text-3xl font-black">+5.2%</h3>
                <p className="text-purple-100 text-sm">Improvement</p>
              </div>
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
                <Icon name="star" className="text-3xl opacity-80 mb-2" />
                <h3 className="text-3xl font-black">8</h3>
                <p className="text-amber-100 text-sm">Subjects Passed</p>
              </div>
            </div>
          </div>
        </section>

        {/* Results Table */}
        <section className="py-12 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-200 bg-slate-50">
                <h2 className="text-xl font-bold text-slate-900">Subject Results - {selectedTerm}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="text-left px-6 py-4 text-sm font-bold text-slate-700">Subject</th>
                      <th className="text-center px-6 py-4 text-sm font-bold text-slate-700">Mid-Term</th>
                      <th className="text-center px-6 py-4 text-sm font-bold text-slate-700">End-Term</th>
                      <th className="text-center px-6 py-4 text-sm font-bold text-slate-700">Average</th>
                      <th className="text-center px-6 py-4 text-sm font-bold text-slate-700">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {results.map((result) => (
                      <tr key={result.subject} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3]">
                              <Icon name={result.icon} className="text-xl" />
                            </div>
                            <span className="font-medium text-slate-900">{result.subject}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-slate-600">{result.midTerm}%</td>
                        <td className="px-6 py-4 text-center text-slate-600">{result.endTerm}%</td>
                        <td className="px-6 py-4 text-center font-bold text-slate-900">{result.average}%</td>
                        <td className="px-6 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-bold ${gradeColors[result.grade]}`}>
                            {result.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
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
                  <h3 className="font-bold text-slate-900">Questions about your results?</h3>
                  <p className="text-gray-600 text-sm">Contact the academic office for clarification</p>
                </div>
              </div>
              <Link href="/contact">
                <button className="px-6 py-2 text-sm font-medium text-[#194cb3] border border-[#194cb3] rounded-lg hover:bg-[#194cb3] hover:text-white transition-colors">
                  Contact Academic Office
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
