import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { clubsDetails, clubsList, type ClubKey } from "@/data/clubsData";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const registrationSteps = [
  {
    title: "Choose a club",
    description: "Pick the program that best matches your interests, strengths, and weekly availability.",
    icon: "interests",
  },
  {
    title: "Submit your interest form",
    description: "Share your class level, preferred club, and the type of contribution you want to make.",
    icon: "assignment",
  },
  {
    title: "Attend an intro session",
    description: "The club advisor reviews your registration and invites you to the next open meeting.",
    icon: "groups",
  },
];

const checklist = [
  "Be ready to commit to the listed weekly meeting schedule.",
  "Choose one primary club if you are applying for the first time.",
  "Use a parent or guardian phone number that can be reached if needed.",
  "Submit your form before the next club activity cycle begins.",
];

export default async function ClubRegistrationPage({
  searchParams,
}: {
  searchParams: Promise<{ club?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const requestedClub = resolvedSearchParams.club as ClubKey | undefined;
  const selectedClub = requestedClub ? clubsDetails[requestedClub] : null;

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
                Student Clubs
              </span>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                Club Registration
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                Register interest in a club, join the next intake cycle, and connect with the advisor leading that program.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/clubs"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
                >
                  Explore clubs
                  <Icon name="arrow_forward" className="text-[18px]" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15"
                >
                  Contact student life
                  <Icon name="call" className="text-[18px]" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-7 text-white backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">Application flow</p>
              <div className="mt-6 space-y-5">
                {registrationSteps.map((step, index) => (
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
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Interest Form</p>
                <h2 className="text-3xl font-black text-slate-900">Register for a school club</h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                  This form helps advisors organize trial sessions, balance membership, and place students in the right program.
                </p>
              </div>

              <form className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700" htmlFor="student-name">
                    Student full name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    placeholder="Your full name"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700" htmlFor="student-email">
                    Student email
                  </label>
                  <input
                    id="student-email"
                    type="email"
                    placeholder="student@wmhs.rw"
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700" htmlFor="student-class">
                    Class / level
                  </label>
                  <select
                    id="student-class"
                    defaultValue=""
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  >
                    <option value="" disabled>
                      Select class level
                    </option>
                    <option>Senior 1</option>
                    <option>Senior 2</option>
                    <option>Senior 3</option>
                    <option>Senior 4</option>
                    <option>Senior 5</option>
                    <option>Senior 6</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700" htmlFor="guardian-phone">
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
                  <label className="text-sm font-semibold text-slate-700" htmlFor="club-choice">
                    Preferred club
                  </label>
                  <select
                    id="club-choice"
                    defaultValue={selectedClub?.slug ?? ""}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  >
                    <option value="" disabled>
                      Choose a club
                    </option>
                    {clubsList.map((club) => (
                      <option key={club.slug} value={club.slug}>
                        {club.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm font-semibold text-slate-700" htmlFor="experience">
                    Experience or strengths
                  </label>
                  <textarea
                    id="experience"
                    rows={4}
                    placeholder="Tell the advisor about relevant experience, interests, or strengths."
                    className="resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm font-semibold text-slate-700" htmlFor="goals">
                    What do you want to gain from this club?
                  </label>
                  <textarea
                    id="goals"
                    rows={4}
                    placeholder="For example: confidence, leadership, performance experience, coding practice, service work."
                    className="resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors focus:border-[#194cb3]"
                  />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 md:col-span-2">
                  <label className="flex items-start gap-3 text-sm leading-6 text-slate-600" htmlFor="consent">
                    <input id="consent" type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-[#194cb3]" />
                    <span>
                      I confirm that the information provided is accurate and that I understand club participation depends on schedule fit and advisor review.
                    </span>
                  </label>
                </div>

                <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
                  <p className="text-sm leading-6 text-slate-500">
                    This page currently collects registration details as a static form layout for the site.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#194cb3] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#163f93]"
                  >
                    Submit registration
                    <Icon name="send" className="text-[18px]" />
                  </button>
                </div>
              </form>
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Before you submit</p>
                <div className="space-y-4">
                  {checklist.map((item) => (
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
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Advisor review</p>
                <div className="space-y-4 text-sm leading-7 text-slate-300">
                  <p>Club advisors review student interest, age fit, and meeting availability before confirming placement.</p>
                  <p>Where a club is at capacity, students may be placed on a waiting list or invited to the next intake period.</p>
                </div>
              </div>

              {selectedClub ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: selectedClub.accentFrom }}>
                    Selected club
                  </p>
                  <h3 className="text-2xl font-black text-slate-900">{selectedClub.shortLabel}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{selectedClub.summary}</p>
                  <div className="mt-6 grid gap-3">
                    {selectedClub.meetings.map((meeting) => (
                      <div key={`${meeting.day}-${meeting.time}`} className="rounded-2xl bg-slate-50 p-4">
                        <p className="font-bold text-slate-900">{meeting.day}</p>
                        <p className="mt-1 text-sm text-slate-600">{meeting.time}</p>
                        <p className="text-sm text-slate-500">{meeting.venue}</p>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/clubs/${selectedClub.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold hover:underline"
                    style={{ color: selectedClub.accentFrom }}
                  >
                    Review club details
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </Link>
                </div>
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-7">
                  <p className="text-sm leading-7 text-slate-600">
                    Open this page from a club detail page to preselect a club and show its meeting schedule here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
