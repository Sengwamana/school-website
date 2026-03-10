"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

type AttendanceStatus = "present" | "late" | "absent" | "excused";

type StudentRecord = {
  id: string;
  name: string;
  classLevel: string;
  dorm: string;
};

type ClassGroup = {
  id: string;
  label: string;
  teacher: string;
  room: string;
  students: StudentRecord[];
};

const classGroups: ClassGroup[] = [
  {
    id: "s1a",
    label: "Senior 1 A",
    teacher: "Mr. Rukundo",
    room: "Block A - Room 01",
    students: [
      { id: "S1A-001", name: "Aimee Uwase", classLevel: "Senior 1 A", dorm: "Dormitory Alpha" },
      { id: "S1A-002", name: "Yvan Iradukunda", classLevel: "Senior 1 A", dorm: "Dormitory Beta" },
      { id: "S1A-003", name: "Gloria Nishimwe", classLevel: "Senior 1 A", dorm: "Dormitory Alpha" },
      { id: "S1A-004", name: "Claude Nshimiyimana", classLevel: "Senior 1 A", dorm: "Dormitory Gamma" },
      { id: "S1A-005", name: "Belise Mukankusi", classLevel: "Senior 1 A", dorm: "Dormitory Alpha" },
    ],
  },
  {
    id: "s3b",
    label: "Senior 3 B",
    teacher: "Ms. Mukamana",
    room: "Block B - Room 07",
    students: [
      { id: "S3B-011", name: "Kevin Manzi", classLevel: "Senior 3 B", dorm: "Dormitory Gamma" },
      { id: "S3B-012", name: "Diane Uwera", classLevel: "Senior 3 B", dorm: "Dormitory Alpha" },
      { id: "S3B-013", name: "Shema Irakoze", classLevel: "Senior 3 B", dorm: "Dormitory Beta" },
      { id: "S3B-014", name: "Aline Musabyimana", classLevel: "Senior 3 B", dorm: "Dormitory Alpha" },
      { id: "S3B-015", name: "Cedric Mugisha", classLevel: "Senior 3 B", dorm: "Dormitory Gamma" },
    ],
  },
  {
    id: "s5sci",
    label: "Senior 5 Science",
    teacher: "Mrs. Uwimana",
    room: "Science Wing - Lab 2",
    students: [
      { id: "S5S-021", name: "Aline Uwase", classLevel: "Senior 5 Science", dorm: "Dormitory Delta" },
      { id: "S5S-022", name: "Patrick Mugiraneza", classLevel: "Senior 5 Science", dorm: "Dormitory Delta" },
      { id: "S5S-023", name: "Naomi Uwimana", classLevel: "Senior 5 Science", dorm: "Dormitory Epsilon" },
      { id: "S5S-024", name: "Samuel Irakoze", classLevel: "Senior 5 Science", dorm: "Dormitory Delta" },
      { id: "S5S-025", name: "Hope Umulisa", classLevel: "Senior 5 Science", dorm: "Dormitory Epsilon" },
      { id: "S5S-026", name: "Rachel Nyiransabimana", classLevel: "Senior 5 Science", dorm: "Dormitory Delta" },
    ],
  },
];

const defaultStatuses: Record<string, AttendanceStatus> = {};
for (const group of classGroups) {
  for (const student of group.students) {
    defaultStatuses[student.id] = "present";
  }
}

const incidents = [
  { student: "Kevin Manzi", issue: "Late for morning assembly", action: "Parent follow-up requested", level: "Medium" },
  { student: "Belise Mukankusi", issue: "Excused for clinic visit", action: "Medical note verified", level: "Low" },
  { student: "Cedric Mugisha", issue: "Absent without notice", action: "Dorm check and guardian call", level: "High" },
];

const workflowItems = [
  { title: "Morning roll call", detail: "Complete by end of first period", status: "In progress" },
  { title: "Guardian follow-up", detail: "Call unresolved absence cases", status: "Pending" },
  { title: "Dormitory verification", detail: "Check boarding records for absent students", status: "Ready" },
];

const statusStyles: Record<AttendanceStatus, string> = {
  present: "bg-green-100 text-green-700 border-green-200",
  late: "bg-amber-100 text-amber-700 border-amber-200",
  absent: "bg-red-100 text-red-700 border-red-200",
  excused: "bg-blue-100 text-blue-700 border-blue-200",
};

export default function DisciplineMasterDashboardPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedClassId, setSelectedClassId] = useState(classGroups[0].id);
  const [attendanceDate, setAttendanceDate] = useState("2026-03-10");
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>(defaultStatuses);

  const selectedClass = classGroups.find((group) => group.id === selectedClassId) ?? classGroups[0];

  const classSummary = useMemo(() => {
    return selectedClass.students.reduce(
      (acc, student) => {
        acc[statuses[student.id]] += 1;
        return acc;
      },
      { present: 0, late: 0, absent: 0, excused: 0 } as Record<AttendanceStatus, number>,
    );
  }, [selectedClass, statuses]);

  const overallSummary = useMemo(() => {
    return Object.keys(statuses).reduce(
      (acc, studentId) => {
        acc[statuses[studentId]] += 1;
        return acc;
      },
      { present: 0, late: 0, absent: 0, excused: 0 } as Record<AttendanceStatus, number>,
    );
  }, [statuses]);

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  const updateStatus = (studentId: string, status: AttendanceStatus) => {
    setStatuses((current) => ({ ...current, [studentId]: status }));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#f6f6f8] flex items-center justify-center p-4">
        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="bg-gradient-to-r from-[#7c2d12] to-[#b91c1c] p-8 text-center text-white">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Icon name="how_to_reg" className="text-4xl text-white" />
            </div>
            <h1 className="text-2xl font-bold">Discipline Master Portal</h1>
            <p className="mt-1 text-sm text-red-100">Attendance and student conduct desk</p>
          </div>
          <div className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email Address</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Icon name="mail" className="text-xl" />
                  </div>
                  <input
                    type="email"
                    placeholder="discipline@wmhs.rw"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none transition-all focus:border-[#b91c1c] focus:ring-2 focus:ring-[#b91c1c]/20"
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Icon name="lock" className="text-xl" />
                  </div>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none transition-all focus:border-[#b91c1c] focus:ring-2 focus:ring-[#b91c1c]/20"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#b91c1c] py-3 font-bold text-white transition-colors hover:bg-[#991b1b]"
              >
                <Icon name="login" className="text-xl" />
                Sign In
              </button>
            </form>
            <div className="mt-6 text-center">
              <Link href="/" className="inline-flex items-center gap-1 text-sm text-[#b91c1c] hover:underline">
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
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#7c2d12] to-[#b91c1c] text-white">
              <Icon name="rule" className="text-[24px]" />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">Discipline Master Dashboard</p>
              <p className="text-xs uppercase tracking-wide text-slate-500">Attendance Control Center</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 text-sm text-slate-500 md:flex">
              <Icon name="account_circle" className="text-xl" />
              discipline@wmhs.rw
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
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#b91c1c]">Daily Operations</p>
            <h1 className="mt-2 text-3xl font-black text-slate-900">Morning attendance and discipline review</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              Mark attendance by class, flag absences early, and keep follow-up actions visible for boarding and academic staff.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Icon name="arrow_back" className="text-[18px]" />
              Back to admin
            </Link>
            <button className="inline-flex items-center gap-2 rounded-xl bg-[#b91c1c] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#991b1b]">
              <Icon name="save" className="text-[18px]" />
              Save attendance
            </button>
          </div>
        </div>

        <div className="mb-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-900">
          Attendance entries are currently kept in dashboard state for this session. Save and escalation actions still need backend storage.
        </div>

        <section className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Present", value: overallSummary.present, icon: "check_circle", color: "from-green-500 to-green-600" },
            { label: "Late", value: overallSummary.late, icon: "schedule", color: "from-amber-500 to-amber-600" },
            { label: "Absent", value: overallSummary.absent, icon: "cancel", color: "from-red-500 to-red-600" },
            { label: "Excused", value: overallSummary.excused, icon: "health_and_safety", color: "from-blue-500 to-blue-600" },
          ].map((card) => (
            <article key={card.label} className={`rounded-3xl bg-gradient-to-br ${card.color} p-6 text-white shadow-lg`}>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <Icon name={card.icon} className="text-[24px]" />
              </div>
              <p className="text-sm font-bold uppercase tracking-wide text-white/80">{card.label}</p>
              <h2 className="mt-2 text-4xl font-black">{card.value}</h2>
              <p className="mt-2 text-sm text-white/85">Current status across tracked classes</p>
            </article>
          ))}
        </section>

        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#b91c1c]">Workflow Board</p>
                <h2 className="text-2xl font-black text-slate-900">Today&apos;s discipline tasks</h2>
              </div>
              <div className="mb-6 grid gap-4 md:grid-cols-3">
                {workflowItems.map((item) => (
                  <article key={item.title} className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{item.status}</p>
                    <h3 className="mt-2 font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.detail}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#b91c1c]">Attendance Desk</p>
                  <h2 className="text-2xl font-black text-slate-900">Mark class attendance</h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                    Attendance date
                    <input
                      type="date"
                      value={attendanceDate}
                      onChange={(event) => setAttendanceDate(event.target.value)}
                      className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#b91c1c]"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                    Class group
                    <select
                      value={selectedClassId}
                      onChange={(event) => setSelectedClassId(event.target.value)}
                      className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#b91c1c]"
                    >
                      {classGroups.map((group) => (
                        <option key={group.id} value={group.id}>
                          {group.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <div className="mb-6 rounded-2xl bg-slate-50 p-5">
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Teacher</p>
                    <p className="mt-2 font-semibold text-slate-900">{selectedClass.teacher}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Room</p>
                    <p className="mt-2 font-semibold text-slate-900">{selectedClass.room}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Class Summary</p>
                    <p className="mt-2 font-semibold text-slate-900">
                      {classSummary.present} present, {classSummary.late} late, {classSummary.absent} absent
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {selectedClass.students.map((student) => (
                  <article key={student.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{student.name}</h3>
                        <p className="mt-1 text-sm text-slate-500">
                          {student.id} | {student.classLevel} | {student.dorm}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(["present", "late", "absent", "excused"] as AttendanceStatus[]).map((status) => (
                          <button
                            key={status}
                            type="button"
                            onClick={() => updateStatus(student.id, status)}
                            className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors ${
                              statuses[student.id] === status
                                ? statusStyles[status]
                                : "border-slate-300 bg-white text-slate-500 hover:border-slate-400 hover:text-slate-700"
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#b91c1c]">Follow-Up</p>
                  <h2 className="text-2xl font-black text-slate-900">Discipline and attendance incidents</h2>
                </div>
              </div>
              <div className="space-y-4">
                {incidents.map((incident) => (
                  <article key={`${incident.student}-${incident.issue}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <h3 className="font-bold text-slate-900">{incident.student}</h3>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                          incident.level === "High"
                            ? "bg-red-100 text-red-700"
                            : incident.level === "Medium"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {incident.level}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800">{incident.issue}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{incident.action}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#b91c1c]">Quick Summary</p>
              <div className="space-y-4">
                {[
                  { label: "Boarders checked", value: "63 / 68" },
                  { label: "Guardian calls pending", value: "3" },
                  { label: "Medical excuses", value: "2" },
                  { label: "Assembly late cases", value: "5" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                    <span className="text-sm text-slate-600">{item.label}</span>
                    <span className="font-bold text-slate-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#b91c1c]">Escalation Rules</p>
              <div className="space-y-4 text-sm leading-7 text-slate-600">
                <p>Students marked absent without a verified reason should be reviewed before lunch.</p>
                <p>Repeated late arrivals should be handed to homeroom and guardian follow-up after the second incident.</p>
                <p>Medical excuses should be cross-checked with the clinic note before finalizing the daily report.</p>
              </div>
            </section>

            <section className="rounded-3xl bg-[#0e121b] p-7 text-white shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Action Notes</p>
              <div className="space-y-4 text-sm leading-7 text-slate-300">
                <p>Complete morning attendance before the end of first period.</p>
                <p>Escalate unexplained absences to dorm staff and guardians before noon.</p>
                <p>Record clinic and approved excuse cases immediately to avoid false absence reports.</p>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#b91c1c]">Useful Links</p>
              <div className="grid gap-3">
                {[
                  { href: "/student/login", label: "Student Portal Login", icon: "dashboard" },
                  { href: "/academics/timetable", label: "School Timetable", icon: "calendar_month" },
                  { href: "/contact", label: "Contact Administration", icon: "call" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="inline-flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-700 transition-colors hover:border-[#b91c1c] hover:text-[#b91c1c]"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon name={item.icon} className="text-[20px]" />
                      {item.label}
                    </span>
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
