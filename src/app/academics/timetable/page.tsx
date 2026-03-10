"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const dailySchedule = [
  { time: "6:00 AM - 6:30 AM", activity: "Wake Up & Personal Hygiene", icon: "sunny" },
  { time: "6:30 AM - 7:00 AM", activity: "Breakfast", icon: "restaurant" },
  { time: "7:00 AM - 7:30 AM", activity: "Morning Assembly", icon: "groups" },
  { time: "7:30 AM - 10:00 AM", activity: "Morning Classes (Periods 1-3)", icon: "menu_book" },
  { time: "10:00 AM - 10:30 AM", activity: "Tea Break", icon: "local_cafe" },
  { time: "10:30 AM - 12:30 PM", activity: "Mid-Morning Classes (Periods 4-5)", icon: "school" },
  { time: "12:30 PM - 2:00 PM", activity: "Lunch Break", icon: "lunch_dining" },
  { time: "2:00 PM - 4:30 PM", activity: "Afternoon Classes (Periods 6-8)", icon: "edit_note" },
  { time: "4:30 PM - 5:30 PM", activity: "Sports & Extracurricular", icon: "sports_soccer" },
  { time: "5:30 PM - 6:30 PM", activity: "Personal Study", icon: "auto_stories" },
  { time: "6:30 PM - 7:30 PM", activity: "Dinner", icon: "dinner_dining" },
  { time: "7:30 PM - 9:30 PM", activity: "Evening Prep", icon: "edit" },
  { time: "9:30 PM - 10:00 PM", activity: "Lights Out Preparation", icon: "bedtime" },
];

const terms = [
  {
    name: "Term 1",
    color: "from-[#194cb3] to-blue-600",
    dates: [
      { label: "Start Date", value: "January 15, 2026" },
      { label: "Mid-term Break", value: "March 10-13, 2026" },
      { label: "End Date", value: "April 18, 2026" },
    ],
  },
  {
    name: "Term 2",
    color: "from-green-500 to-green-600",
    dates: [
      { label: "Start Date", value: "May 5, 2026" },
      { label: "Mid-term Break", value: "June 20-23, 2026" },
      { label: "End Date", value: "August 7, 2026" },
    ],
  },
  {
    name: "Term 3",
    color: "from-purple-500 to-purple-600",
    dates: [
      { label: "Start Date", value: "September 1, 2026" },
      { label: "Mock Exams", value: "October 15-25, 2026" },
      { label: "End Date", value: "November 27, 2026" },
    ],
  },
];

const weeklyClasses = [
  { day: "Monday", classes: ["Mathematics", "Physics", "English", "Chemistry", "French", "Biology", "Computer Science", "History"] },
  { day: "Tuesday", classes: ["English", "Chemistry", "Mathematics", "Biology", "Physics", "Geography", "French", "Music"] },
  { day: "Wednesday", classes: ["Physics", "Mathematics", "French", "History", "Chemistry", "English", "PE", "Art"] },
  { day: "Thursday", classes: ["Chemistry", "Biology", "Physics", "English", "Mathematics", "Computer Science", "French", "Geography"] },
  { day: "Friday", classes: ["Biology", "English", "Chemistry", "French", "Physics", "Mathematics", "Assembly", "Clubs"] },
];

export default function TimetablePage() {
  const [activeTab, setActiveTab] = useState<"daily" | "weekly" | "calendar">("daily");

  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        {/* Hero Section */}
        <section 
          className="relative h-[400px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(25, 76, 179, 0.9), rgba(25, 76, 179, 0.8)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw')` 
          }}
        >
          <div className="max-w-[1200px] mx-auto px-4 relative z-10 animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Academic Schedule
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-4">
              School Timetable
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-8">
              Stay organized with our daily application schedules and academic calendar.
            </p>
             <button className="mx-auto bg-white text-[#194cb3] px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 shadow-lg">
              <Icon name="download" className="text-lg" />
              Download PDF Schedule
            </button>
          </div>
        </section>

        {/* Tab Navigation */}
        <section className="bg-white border-b border-slate-200 sticky top-[73px] z-40 shadow-sm">
          <div className="max-w-[1200px] mx-auto px-4">
            <div className="flex gap-1">
              {[
                { id: "daily" as const, label: "Daily Routine", icon: "schedule" },
                { id: "weekly" as const, label: "Weekly Classes", icon: "calendar_view_week" },
                { id: "calendar" as const, label: "Academic Calendar", icon: "event" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-6 border-b-[3px] font-bold text-sm transition-all duration-300 ${
                    activeTab === tab.id
                      ? "border-[#194cb3] text-[#194cb3] bg-blue-50/50"
                      : "border-transparent text-gray-500 hover:text-[#194cb3] hover:bg-slate-50"
                  }`}
                >
                  <Icon name={tab.icon} className="text-lg" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            {/* Daily Routine Tab */}
            {activeTab === "daily" && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Daily Routine</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Our structured daily schedule ensures optimal learning and balanced activities.
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden max-w-3xl mx-auto">
                  <div className="divide-y divide-slate-200">
                    {dailySchedule.map((item, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3] flex-shrink-0">
                          <Icon name={item.icon} className="text-xl" />
                        </div>
                        <div className="flex-grow">
                          <p className="font-medium text-slate-900">{item.activity}</p>
                        </div>
                        <div className="text-sm text-gray-500 font-mono">{item.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Weekly Classes Tab */}
            {activeTab === "weekly" && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Weekly Class Schedule</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Sample class schedule for Senior 4 Science students.
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
                  <table className="w-full min-w-[800px]">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-slate-700 text-sm">Period</th>
                        {weeklyClasses.map((day) => (
                          <th key={day.day} className="text-center px-4 py-3 font-bold text-slate-700 text-sm">
                            {day.day}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {[0, 1, 2, 3, 4, 5, 6, 7].map((periodIndex) => (
                        <tr key={periodIndex} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 font-medium text-slate-900">Period {periodIndex + 1}</td>
                          {weeklyClasses.map((day) => (
                            <td key={day.day} className="px-4 py-3 text-center text-sm text-gray-600">
                              {day.classes[periodIndex]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Academic Calendar Tab */}
            {activeTab === "calendar" && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Academic Calendar 2026</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Important dates for the academic year.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  {terms.map((term) => (
                    <div key={term.name} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
                      <div className={`bg-gradient-to-r ${term.color} p-4 text-center`}>
                        <h3 className="text-white text-xl font-bold">{term.name}</h3>
                      </div>
                      <div className="p-6 space-y-4">
                        {term.dates.map((date) => (
                          <div key={date.label} className="flex justify-between items-center">
                            <span className="text-gray-500 text-sm">{date.label}</span>
                            <span className="font-medium text-slate-900">{date.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Key Dates */}
                <div className="mt-12 bg-white rounded-xl border border-slate-200 p-6 max-w-4xl mx-auto">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Important Dates</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { date: "Jan 10", event: "New Student Registration Opens", icon: "edit_calendar" },
                      { date: "Mar 20", event: "Parent-Teacher Meeting", icon: "groups" },
                      { date: "Apr 15", event: "End of Term 1 Exams", icon: "quiz" },
                      { date: "Jun 10", event: "Sports Day", icon: "sports" },
                      { date: "Aug 1", event: "End of Term 2 Exams", icon: "quiz" },
                      { date: "Nov 15", event: "National Exams Begin", icon: "assignment" },
                      { date: "Nov 27", event: "Graduation Ceremony", icon: "school" },
                      { date: "Dec 1", event: "School Closes for Holidays", icon: "celebration" },
                    ].map((item) => (
                      <div key={item.event} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-[#f59e0b]/20 flex items-center justify-center text-[#f59e0b]">
                          <Icon name={item.icon} className="text-xl" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{item.event}</p>
                          <p className="text-sm text-gray-500">{item.date}, 2026</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 px-4 md:px-10 bg-white border-t border-slate-200">
          <div className="max-w-[1200px] mx-auto">
            <div className="bg-slate-50 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3]">
                  <Icon name="help" className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Have Questions?</h3>
                  <p className="text-gray-600 text-sm">Contact the academic office for schedule inquiries</p>
                </div>
              </div>
              <Link href="/contact">
                <button className="px-6 py-2 bg-[#194cb3] text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
                  Contact Us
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
