"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

type ClassSpace = { id: string; label: string; subject: string; room: string; students: number; nextLesson: string };
type HomeworkItem = { id: string; classId: string; title: string; dueDate: string; details: string };
type AssignmentItem = { id: string; classId: string; title: string; category: string; publishDate: string; details: string };
type MaterialItem = { id: string; classId: string; title: string; kind: string; topic: string; details: string };
type SyllabusItem = { id: string; classId: string; week: string; topic: string; objective: string; status: "Planned" | "In Progress" | "Covered" };
type SavedState = { homework?: HomeworkItem[]; assignments?: AssignmentItem[]; materials?: MaterialItem[]; syllabus?: SyllabusItem[] };

const STORAGE_KEY = "wmhs-teacher-dashboard";
const classes: ClassSpace[] = [
  { id: "s2-eng", label: "Senior 2 English", subject: "English", room: "Block B - Room 03", students: 38, nextLesson: "Today, 10:20 AM" },
  { id: "s4-math", label: "Senior 4 Mathematics", subject: "Mathematics", room: "Block A - Room 12", students: 41, nextLesson: "Today, 1:40 PM" },
  { id: "s5-phy", label: "Senior 5 Physics", subject: "Physics", room: "Science Wing - Lab 2", students: 34, nextLesson: "Tomorrow, 8:00 AM" },
];
const initialHomework: HomeworkItem[] = [
  { id: "hw-001", classId: "s4-math", title: "Quadratic equations practice", dueDate: "2026-03-14", details: "Solve questions 1-12 and show all working." },
  { id: "hw-002", classId: "s5-phy", title: "Wave motion reflection", dueDate: "2026-03-15", details: "Summarize the lab observations from today." },
];
const initialAssignments: AssignmentItem[] = [
  { id: "as-001", classId: "s2-eng", title: "Narrative writing task", category: "Class Assignment", publishDate: "2026-03-10", details: "Write a 400-word narrative using three descriptive techniques." },
  { id: "as-002", classId: "s5-phy", title: "Momentum experiment write-up", category: "Lab Task", publishDate: "2026-03-10", details: "Submit apparatus, observations, and conclusion in the lab notebook." },
];
const initialMaterials: MaterialItem[] = [
  { id: "mt-001", classId: "s4-math", title: "Factorization revision sheet", kind: "Worksheet", topic: "Algebra", details: "Extra practice before the homework deadline." },
  { id: "mt-002", classId: "s2-eng", title: "Essay structure guide", kind: "Slides", topic: "Writing Skills", details: "Reference slides for introductions and conclusions." },
];
const initialSyllabus: SyllabusItem[] = [
  { id: "sy-001", classId: "s2-eng", week: "Week 6", topic: "Narrative writing techniques", objective: "Students organize a full narrative paragraph.", status: "In Progress" },
  { id: "sy-002", classId: "s4-math", week: "Week 6", topic: "Quadratic equations", objective: "Students solve quadratic equations by factorization.", status: "Covered" },
  { id: "sy-003", classId: "s5-phy", week: "Week 6", topic: "Wave properties", objective: "Students explain amplitude, wavelength, and frequency.", status: "Covered" },
];

function loadSavedState(): SavedState | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SavedState;
  } catch {
    return null;
  }
}

export default function TeacherDashboardPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedClassId, setSelectedClassId] = useState(classes[0].id);
  const [homework, setHomework] = useState<HomeworkItem[]>(() => loadSavedState()?.homework ?? initialHomework);
  const [assignments, setAssignments] = useState<AssignmentItem[]>(() => loadSavedState()?.assignments ?? initialAssignments);
  const [materials, setMaterials] = useState<MaterialItem[]>(() => loadSavedState()?.materials ?? initialMaterials);
  const [syllabus, setSyllabus] = useState<SyllabusItem[]>(() => loadSavedState()?.syllabus ?? initialSyllabus);
  const [notice, setNotice] = useState("Teacher updates save automatically in this browser.");
  const [homeworkTitle, setHomeworkTitle] = useState("");
  const [homeworkDue, setHomeworkDue] = useState("2026-03-17");
  const [homeworkDetails, setHomeworkDetails] = useState("");
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [assignmentCategory, setAssignmentCategory] = useState("Class Assignment");
  const [assignmentDetails, setAssignmentDetails] = useState("");
  const [materialTitle, setMaterialTitle] = useState("");
  const [materialKind, setMaterialKind] = useState("PDF");
  const [materialTopic, setMaterialTopic] = useState("");
  const [materialDetails, setMaterialDetails] = useState("");
  const [syllabusWeek, setSyllabusWeek] = useState("Week 7");
  const [syllabusTopic, setSyllabusTopic] = useState("");
  const [syllabusObjective, setSyllabusObjective] = useState("");
  const [syllabusStatus, setSyllabusStatus] = useState<SyllabusItem["status"]>("Planned");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ homework, assignments, materials, syllabus }));
  }, [homework, assignments, materials, syllabus]);

  const selectedClass = classes.find((item) => item.id === selectedClassId) ?? classes[0];
  const classHomework = useMemo(() => homework.filter((item) => item.classId === selectedClassId), [homework, selectedClassId]);
  const classAssignments = useMemo(() => assignments.filter((item) => item.classId === selectedClassId), [assignments, selectedClassId]);
  const classMaterials = useMemo(() => materials.filter((item) => item.classId === selectedClassId), [materials, selectedClassId]);
  const classSyllabus = useMemo(() => syllabus.filter((item) => item.classId === selectedClassId), [syllabus, selectedClassId]);
  const coveredCount = useMemo(() => syllabus.filter((item) => item.status === "Covered").length, [syllabus]);

  const addHomework = (event: React.FormEvent) => {
    event.preventDefault();
    if (!homeworkTitle.trim() || !homeworkDetails.trim()) return setNotice("Add homework title and instructions.");
    setHomework((current) => [{ id: `hw-${String(current.length + 1).padStart(3, "0")}`, classId: selectedClassId, title: homeworkTitle.trim(), dueDate: homeworkDue, details: homeworkDetails.trim() }, ...current]);
    setHomeworkTitle("");
    setHomeworkDetails("");
    setNotice(`Homework posted for ${selectedClass.label}.`);
  };

  const addAssignment = (event: React.FormEvent) => {
    event.preventDefault();
    if (!assignmentTitle.trim() || !assignmentDetails.trim()) return setNotice("Add assignment title and details.");
    setAssignments((current) => [{ id: `as-${String(current.length + 1).padStart(3, "0")}`, classId: selectedClassId, title: assignmentTitle.trim(), category: assignmentCategory, publishDate: "2026-03-10", details: assignmentDetails.trim() }, ...current]);
    setAssignmentTitle("");
    setAssignmentDetails("");
    setNotice(`Class assignment published for ${selectedClass.label}.`);
  };

  const addMaterial = (event: React.FormEvent) => {
    event.preventDefault();
    if (!materialTitle.trim() || !materialTopic.trim() || !materialDetails.trim()) return setNotice("Add material title, topic, and details.");
    setMaterials((current) => [{ id: `mt-${String(current.length + 1).padStart(3, "0")}`, classId: selectedClassId, title: materialTitle.trim(), kind: materialKind, topic: materialTopic.trim(), details: materialDetails.trim() }, ...current]);
    setMaterialTitle("");
    setMaterialTopic("");
    setMaterialDetails("");
    setNotice(`Study material shared for ${selectedClass.label}.`);
  };

  const addSyllabus = (event: React.FormEvent) => {
    event.preventDefault();
    if (!syllabusTopic.trim() || !syllabusObjective.trim()) return setNotice("Add syllabus topic and objective.");
    setSyllabus((current) => [{ id: `sy-${String(current.length + 1).padStart(3, "0")}`, classId: selectedClassId, week: syllabusWeek, topic: syllabusTopic.trim(), objective: syllabusObjective.trim(), status: syllabusStatus }, ...current]);
    setSyllabusTopic("");
    setSyllabusObjective("");
    setNotice(`Syllabus updated for ${selectedClass.label}.`);
  };

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f6f8] p-4">
        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="bg-gradient-to-r from-[#4338ca] to-[#194cb3] p-8 text-center text-white">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-white/20"><Icon name="co_present" className="text-4xl text-white" /></div>
            <h1 className="text-2xl font-bold">Teacher Portal</h1>
            <p className="mt-1 text-sm text-blue-100">Homework, assignments, syllabus, and study materials</p>
          </div>
          <div className="p-8">
            <form onSubmit={(event) => { event.preventDefault(); if (email && password) setIsLoggedIn(true); }} className="space-y-6">
              <input type="email" placeholder="teacher@wmhs.rw" value={email} onChange={(event) => setEmail(event.target.value)} required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition-all focus:border-[#194cb3] focus:ring-2 focus:ring-[#194cb3]/20" />
              <input type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition-all focus:border-[#194cb3] focus:ring-2 focus:ring-[#194cb3]/20" />
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#194cb3] py-3 font-bold text-white transition-colors hover:bg-blue-700"><Icon name="login" className="text-xl" />Sign In</button>
            </form>
            <div className="mt-6 text-center"><Link href="/" className="inline-flex items-center gap-1 text-sm text-[#194cb3] hover:underline"><Icon name="arrow_back" className="text-base" />Back to Website</Link></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f6f8]">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#4338ca] to-[#194cb3] text-white"><Icon name="co_present" className="text-[24px]" /></div><div><p className="text-lg font-bold text-slate-900">Teacher Dashboard</p><p className="text-xs uppercase tracking-wide text-slate-500">Instruction delivery only</p></div></div>
          <div className="flex items-center gap-4"><div className="hidden items-center gap-2 text-sm text-slate-500 md:flex"><Icon name="account_circle" className="text-xl" />teacher@wmhs.rw</div><button onClick={() => setIsLoggedIn(false)} className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"><Icon name="logout" className="text-base" />Logout</button></div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 py-8">
        <section className="mb-8 overflow-hidden rounded-3xl bg-[#0e121b] px-6 py-8 text-white sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div><p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Teaching Workspace</p><h1 className="mt-3 text-3xl font-black sm:text-4xl">Assign work and materials without grading</h1><p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">This dashboard handles homework, class assignments, syllabus coverage, and study materials only. Grading belongs to a separate system.</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <label className="text-sm font-bold uppercase tracking-wide text-slate-300">Current class</label>
              <select value={selectedClassId} onChange={(event) => setSelectedClassId(event.target.value)} className="mt-3 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none">{classes.map((item) => <option key={item.id} value={item.id} className="text-slate-900">{item.label}</option>)}</select>
              <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2"><p>{selectedClass.subject}</p><p>{selectedClass.room}</p><p>{selectedClass.students} students</p><p>{selectedClass.nextLesson}</p></div>
            </div>
          </div>
        </section>

        <div className="mb-8 rounded-2xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-900">{notice}</div>

        <section className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[{ label: "Classes", value: String(classes.length), note: "Teaching groups", color: "from-[#194cb3] to-blue-600", icon: "groups" }, { label: "Homework", value: String(homework.length), note: "Posted tasks", color: "from-amber-500 to-amber-600", icon: "assignment" }, { label: "Materials", value: String(materials.length), note: "Shared resources", color: "from-teal-500 to-teal-600", icon: "menu_book" }, { label: "Covered Units", value: String(coveredCount), note: "Syllabus progress", color: "from-purple-500 to-purple-600", icon: "task_alt" }].map((card) => (
            <article key={card.label} className={`rounded-3xl bg-gradient-to-br ${card.color} p-6 text-white shadow-lg`}><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15"><Icon name={card.icon} className="text-[24px]" /></div><p className="text-sm font-bold uppercase tracking-wide text-white/80">{card.label}</p><h2 className="mt-2 text-4xl font-black">{card.value}</h2><p className="mt-2 text-sm text-white/85">{card.note}</p></article>
          ))}
        </section>

        <div className="grid gap-8 2xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6"><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Homework Desk</p><h2 className="text-2xl font-black text-slate-900">Post homework for the selected class</h2></div>
              <form onSubmit={addHomework} className="grid gap-4 lg:grid-cols-[1fr_220px]">
                <input value={homeworkTitle} onChange={(event) => setHomeworkTitle(event.target.value)} placeholder="Homework title" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]" />
                <input type="date" value={homeworkDue} onChange={(event) => setHomeworkDue(event.target.value)} className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]" />
                <textarea value={homeworkDetails} onChange={(event) => setHomeworkDetails(event.target.value)} rows={4} placeholder="Instructions for students" className="resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3] lg:col-span-2" />
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#194cb3] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#163f93] lg:col-span-2"><Icon name="assignment_add" className="text-[18px]" />Post homework</button>
              </form>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6"><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Class Assignments</p><h2 className="text-2xl font-black text-slate-900">Create non-graded work</h2></div>
              <form onSubmit={addAssignment} className="grid gap-4 md:grid-cols-2">
                <input value={assignmentTitle} onChange={(event) => setAssignmentTitle(event.target.value)} placeholder="Assignment title" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]" />
                <select value={assignmentCategory} onChange={(event) => setAssignmentCategory(event.target.value)} className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]">{["Class Assignment", "Essay", "Lab Task", "Project Task", "Reading Task"].map((item) => <option key={item}>{item}</option>)}</select>
                <div className="rounded-2xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-500 md:col-span-2">Published to {selectedClass.label}</div>
                <textarea value={assignmentDetails} onChange={(event) => setAssignmentDetails(event.target.value)} rows={4} placeholder="Task instructions" className="resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3] md:col-span-2" />
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#194cb3] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#163f93] md:col-span-2"><Icon name="post_add" className="text-[18px]" />Save class assignment</button>
              </form>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6"><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Selected Class Feed</p><h2 className="text-2xl font-black text-slate-900">What students in {selectedClass.label} can access</h2></div>
              <div className="grid gap-4 xl:grid-cols-2">
                <div className="space-y-4"><h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">Homework</h3>{classHomework.map((item) => <article key={item.id} className="rounded-2xl bg-slate-50 p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#194cb3]">Due {item.dueDate}</p><h4 className="mt-2 font-bold text-slate-900">{item.title}</h4><p className="mt-2 text-sm leading-7 text-slate-600">{item.details}</p></article>)}</div>
                <div className="space-y-4"><h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">Assignments</h3>{classAssignments.map((item) => <article key={item.id} className="rounded-2xl bg-slate-50 p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#194cb3]">{item.category} | {item.publishDate}</p><h4 className="mt-2 font-bold text-slate-900">{item.title}</h4><p className="mt-2 text-sm leading-7 text-slate-600">{item.details}</p></article>)}</div>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6"><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Study Materials</p><h2 className="text-2xl font-black text-slate-900">Share notes and resources</h2></div>
              <form onSubmit={addMaterial} className="grid gap-4">
                <input value={materialTitle} onChange={(event) => setMaterialTitle(event.target.value)} placeholder="Material title" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]" />
                <div className="grid gap-4 md:grid-cols-2">
                  <select value={materialKind} onChange={(event) => setMaterialKind(event.target.value)} className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]">{["PDF", "Slides", "Worksheet", "Reference Notes", "Reading Link"].map((item) => <option key={item}>{item}</option>)}</select>
                  <input value={materialTopic} onChange={(event) => setMaterialTopic(event.target.value)} placeholder="Topic or unit" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]" />
                </div>
                <textarea value={materialDetails} onChange={(event) => setMaterialDetails(event.target.value)} rows={4} placeholder="Describe the study material" className="resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]" />
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#194cb3] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#163f93]"><Icon name="upload_file" className="text-[18px]" />Share material</button>
              </form>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6"><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Syllabus Tracker</p><h2 className="text-2xl font-black text-slate-900">Track weekly coverage</h2></div>
              <form onSubmit={addSyllabus} className="grid gap-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <input value={syllabusWeek} onChange={(event) => setSyllabusWeek(event.target.value)} placeholder="Week label" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]" />
                  <select value={syllabusStatus} onChange={(event) => setSyllabusStatus(event.target.value as SyllabusItem["status"])} className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]">{["Planned", "In Progress", "Covered"].map((item) => <option key={item}>{item}</option>)}</select>
                </div>
                <input value={syllabusTopic} onChange={(event) => setSyllabusTopic(event.target.value)} placeholder="Topic or unit" className="rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]" />
                <textarea value={syllabusObjective} onChange={(event) => setSyllabusObjective(event.target.value)} rows={3} placeholder="Lesson objective" className="resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition-colors focus:border-[#194cb3]" />
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#194cb3] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#163f93]"><Icon name="task_alt" className="text-[18px]" />Update syllabus</button>
              </form>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-6"><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Resources and Coverage</p><h2 className="text-2xl font-black text-slate-900">Materials and syllabus status</h2></div>
              <div className="space-y-4">{classMaterials.map((item) => <article key={item.id} className="rounded-2xl bg-slate-50 p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#194cb3]">{item.kind} | {item.topic}</p><h3 className="mt-2 font-bold text-slate-900">{item.title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{item.details}</p></article>)}{classSyllabus.map((item) => <article key={item.id} className="rounded-2xl bg-slate-50 p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#194cb3]">{item.week} | {item.status}</p><h3 className="mt-2 font-bold text-slate-900">{item.topic}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{item.objective}</p></article>)}</div>
            </section>

            <section className="rounded-3xl bg-[#0e121b] p-7 text-white shadow-sm"><p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Teacher Notes</p><div className="space-y-4 text-sm leading-7 text-slate-300"><p>Use homework for take-home practice after lessons.</p><p>Use class assignments for essays, projects, reading tasks, and lab work without grades.</p><p>Keep syllabus entries aligned with what was actually taught so administration can follow progress.</p></div></section>
          </div>
        </div>
      </main>
    </div>
  );
}
