import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const applicationSteps = [
  {
    title: "Complete the form",
    description: "Fill in student, guardian, and academic information carefully before submission.",
    icon: "edit_document",
  },
  {
    title: "Prepare documents",
    description: "Keep report cards, birth certificate, passport photo, and medical records ready for review.",
    icon: "folder_open",
  },
  {
    title: "Admissions review",
    description: "The admissions office checks eligibility and contacts shortlisted applicants for the next step.",
    icon: "fact_check",
  },
];

const programOptions = [
  "Senior 1 - 3 (O-Level)",
  "Senior 4 - 6 (A-Level)",
  "TVET Program",
];

const documentChecklist = [
  "Birth certificate copy",
  "Report cards from the last two years",
  "Passport photo",
  "Medical certificate",
  "Parent or guardian identification",
];

export default function ApplyOnlinePage() {
  return (
    <div className="min-h-screen bg-[#f6f6f8] font-sans">
      <Header />

      <main>
        <section className="relative overflow-hidden bg-[#0e121b] px-4 py-24 sm:px-6 lg:px-8">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="max-w-3xl">
              <span className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
                Admissions 2026/2027
              </span>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                Apply Online
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                Start the admission process online by submitting student details, guardian information, and your preferred academic program.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
                >
                  Admission guide
                  <Icon name="arrow_back" className="text-[18px]" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15"
                >
                  Contact admissions
                  <Icon name="call" className="text-[18px]" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-7 text-white backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">Application steps</p>
              <div className="mt-6 space-y-5">
                {applicationSteps.map((step, index) => (
                  <div key={step.title} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-base font-black text-white">
                      {index + 1}
                    </div>
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <Icon name={step.icon} className="text-[18px] text-[#f8c55f]" />
                        <h2 className="font-bold">{step.title}</h2>
                      </div>
                      <p className="text-sm leading-6 text-slate-300">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <div className="mb-8">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Application Form</p>
                <h2 className="text-3xl font-black text-slate-900">Student admission details</h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                  Submit accurate information to help the admissions team assess eligibility and prepare the next stage of review.
                </p>
              </div>

              <form className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="student-name" className="text-sm font-semibold text-slate-700">
                    Student full name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    placeholder="Student full name"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="dob" className="text-sm font-semibold text-slate-700">
                    Date of birth
                  </label>
                  <input
                    id="dob"
                    type="date"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="gender" className="text-sm font-semibold text-slate-700">
                    Gender
                  </label>
                  <select
                    id="gender"
                    defaultValue=""
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  >
                    <option value="" disabled>
                      Select gender
                    </option>
                    <option>Female</option>
                    <option>Male</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="program" className="text-sm font-semibold text-slate-700">
                    Applying for
                  </label>
                  <select
                    id="program"
                    defaultValue=""
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  >
                    <option value="" disabled>
                      Choose program
                    </option>
                    {programOptions.map((program) => (
                      <option key={program}>{program}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="previous-school" className="text-sm font-semibold text-slate-700">
                    Previous school
                  </label>
                  <input
                    id="previous-school"
                    type="text"
                    placeholder="Name of previous school"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="student-email" className="text-sm font-semibold text-slate-700">
                    Student email
                  </label>
                  <input
                    id="student-email"
                    type="email"
                    placeholder="student@example.com"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="guardian-name" className="text-sm font-semibold text-slate-700">
                    Parent / guardian name
                  </label>
                  <input
                    id="guardian-name"
                    type="text"
                    placeholder="Parent or guardian name"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="guardian-phone" className="text-sm font-semibold text-slate-700">
                    Parent / guardian phone
                  </label>
                  <input
                    id="guardian-phone"
                    type="tel"
                    placeholder="+250 7xx xxx xxx"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2 md:col-span-2">
                  <label htmlFor="address" className="text-sm font-semibold text-slate-700">
                    Home address
                  </label>
                  <input
                    id="address"
                    type="text"
                    placeholder="District, sector, cell, village"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2 md:col-span-2">
                  <label htmlFor="statement" className="text-sm font-semibold text-slate-700">
                    Why do you want to join WMHS?
                  </label>
                  <textarea
                    id="statement"
                    rows={5}
                    placeholder="Share your academic goals, interests, and why you want to study here."
                    className="resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 md:col-span-2">
                  <label htmlFor="declaration" className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                    <input id="declaration" type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-[#194cb3]" />
                    <span>I confirm that this application information is accurate and submitted for admissions review.</span>
                  </label>
                </div>

                <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
                  <p className="text-sm leading-6 text-slate-500">
                    This is currently a frontend application page and is not yet connected to live submission storage.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#194cb3] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#163f93]"
                  >
                    Submit application
                    <Icon name="send" className="text-[18px]" />
                  </button>
                </div>
              </form>
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Document checklist</p>
                <div className="space-y-4">
                  {documentChecklist.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#194cb3]/10 text-[#194cb3]">
                        <Icon name="check" className="text-[16px]" />
                      </div>
                      <p className="text-sm leading-7 text-slate-600">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-[#0e121b] p-7 text-white shadow-sm">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Review timeline</p>
                <div className="space-y-4 text-sm leading-7 text-slate-300">
                  <p>Applications are reviewed in the order they are received.</p>
                  <p>Qualified applicants are contacted for assessment and interview scheduling.</p>
                  <p>Keep your phone number and email active after submitting the form.</p>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Need help?</p>
                <h3 className="text-2xl font-black text-slate-900">Speak with admissions</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  If you need guidance before applying, contact the admissions office for support with requirements and deadlines.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#194cb3] hover:underline"
                >
                  Contact admissions office
                  <Icon name="arrow_forward" className="text-[18px]" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
