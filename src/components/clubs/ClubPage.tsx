import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import type { ClubDetail } from "@/data/clubsData";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export function ClubPage({ club }: { club: ClubDetail }) {
  return (
    <div className="min-h-screen bg-[#f6f6f8] font-sans">
      <Header />

      <main>
        <section
          className="relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(14, 18, 27, 0.88), rgba(14, 18, 27, 0.48)), url('${club.heroImage}')`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
          <div className="relative mx-auto flex min-h-[460px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
            <span className="mb-5 inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
              {club.category}
            </span>
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div className="max-w-3xl">
                <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">{club.name}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-100">{club.summary}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-6 text-white backdrop-blur-md">
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl text-white"
                    style={{ background: `linear-gradient(135deg, ${club.accentFrom}, ${club.accentTo})` }}
                  >
                    <Icon name={club.icon} className="text-[28px]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">Club Advisor</p>
                    <p className="text-base font-bold">{club.advisor}</p>
                  </div>
                </div>
                <div className="space-y-3 text-sm text-slate-100">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                    <span>Membership</span>
                    <span className="font-semibold">{club.membership}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span>Browse Clubs</span>
                    <Link href="/clubs" className="font-semibold text-[#f8c55f] hover:underline">
                      All Clubs
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
            {club.stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
                <p className="text-3xl font-black" style={{ color: club.accentFrom }}>
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-bold uppercase tracking-wide text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#f6f6f8] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: club.accentFrom }}>
                Club Overview
              </p>
              <h2 className="mb-5 text-3xl font-black text-slate-900">What students build here</h2>
              <p className="mb-8 text-base leading-7 text-slate-600">{club.intro}</p>
              <div className="flex flex-wrap gap-3">
                {club.focusAreas.map((area) => (
                  <span key={area} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0e121b] p-8 text-white shadow-sm">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Meeting Schedule</p>
              <h2 className="mb-5 text-3xl font-black">Weekly rhythm</h2>
              <div className="space-y-4">
                {club.meetings.map((meeting) => (
                  <div key={`${meeting.day}-${meeting.time}`} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <h3 className="text-lg font-bold">{meeting.day}</h3>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-200">
                        {meeting.time}
                      </span>
                    </div>
                    <p className="text-sm leading-6 text-slate-300">{meeting.venue}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: club.accentFrom }}>
                  Membership Fit
                </p>
                <h2 className="text-3xl font-black text-slate-900">Who should join</h2>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                Each club serves different student strengths. These are the kinds of learners who usually thrive here.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {club.whoShouldJoin.map((item) => (
                <article key={item} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-white"
                    style={{ background: `linear-gradient(135deg, ${club.accentFrom}, ${club.accentTo})` }}
                  >
                    <Icon name="groups" className="text-[22px]" />
                  </div>
                  <p className="text-sm leading-7 text-slate-700">{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6f6f8] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: club.accentFrom }}>
                  Member Journey
                </p>
                <h2 className="text-3xl font-black text-slate-900">How students grow inside the club</h2>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                Most clubs follow a clear progression from participation to responsibility and leadership.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {club.memberJourney.map((step, index) => (
                <article key={step.step} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span
                      className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-lg font-black text-white"
                      style={{ background: `linear-gradient(135deg, ${club.accentFrom}, ${club.accentTo})` }}
                    >
                      {index + 1}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-400">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{step.step}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: club.accentFrom }}>
                  Club Highlights
                </p>
                <h2 className="text-3xl font-black text-slate-900">What this club has already achieved</h2>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                Beyond meetings, these clubs produce visible work, measurable participation, and strong student ownership.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {club.highlights.map((highlight) => (
                <article key={highlight.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-3xl font-black" style={{ color: club.accentFrom }}>
                    {highlight.metric}
                  </p>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">{highlight.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{highlight.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: club.accentFrom }}>
                  Club Projects
                </p>
                <h2 className="text-3xl font-black text-slate-900">Current activities</h2>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                Each club runs practical projects that give students ownership, responsibility, and visible outcomes.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {club.projects.map((project) => (
                <article key={project.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                      style={{ background: `linear-gradient(135deg, ${club.accentFrom}, ${club.accentTo})` }}
                    >
                      <Icon name="lightbulb" className="text-[22px]" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{project.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6f6f8] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: club.accentFrom }}>
                  Upcoming Calendar
                </p>
                <h2 className="text-3xl font-black text-slate-900">What&apos;s coming next</h2>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                Students can join around active projects and upcoming events rather than waiting for a term reset.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {club.upcomingEvents.map((event) => (
                <article key={`${event.date}-${event.title}`} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="text-sm font-bold uppercase tracking-wide" style={{ color: club.accentFrom }}>
                      {event.date}
                    </span>
                    <Icon name="event" className="text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{event.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{event.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6f6f8] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: club.accentFrom }}>
                  Student Leaders
                </p>
                <h2 className="text-3xl font-black text-slate-900">Club leadership team</h2>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                These students coordinate planning, participation, communication, and mentoring inside the club.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {club.leaders.map((leader) => (
                <article key={leader.name} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span
                      className="inline-flex rounded-lg px-3 py-1 text-xs font-black uppercase tracking-wide text-white"
                      style={{ background: `linear-gradient(135deg, ${club.accentFrom}, ${club.accentTo})` }}
                    >
                      {leader.role}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-400">{leader.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{leader.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{leader.focus}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div
            className="mx-auto max-w-5xl overflow-hidden rounded-3xl p-8 text-white shadow-xl sm:p-12"
            style={{ background: `linear-gradient(135deg, ${club.accentFrom}, ${club.accentTo})` }}
          >
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-white/80">Join the Club</p>
                <h2 className="mb-4 text-3xl font-black">Interested in {club.shortLabel.toLowerCase()}?</h2>
                <p className="max-w-2xl text-base leading-7 text-white/90">
                  Students can register through the club advisor, attend a trial meeting, and become part of a team that builds skills beyond the classroom.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link href="/contact">
                  <button className="w-full rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100">
                    Contact Advisor
                  </button>
                </Link>
                <Link href={`/clubs/register?club=${club.slug}`}>
                  <button className="w-full rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15">
                    Register Interest
                  </button>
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
