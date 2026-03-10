import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import type { SportDetail } from "@/data/sportsData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export function SportPage({ sport }: { sport: SportDetail }) {
  const outcomeClasses: Record<"Win" | "Loss" | "Draw", string> = {
    Win: "bg-emerald-100 text-emerald-700",
    Loss: "bg-rose-100 text-rose-700",
    Draw: "bg-amber-100 text-amber-700",
  };
  const standingsLabels = {
    goals: { scored: "GF", conceded: "GA", differential: "GD", showDraws: true },
    sets: { scored: "SW", conceded: "SL", differential: "SD", showDraws: false },
    points: { scored: "PF", conceded: "PA", differential: "PD", showDraws: false },
  }[sport.standingsMode];
  const standingsDescriptions = {
    goals: "Goal difference reflects goals scored minus goals conceded.",
    sets: "Set difference reflects sets won minus sets lost.",
    points: "Points differential reflects points scored minus points allowed.",
  }[sport.standingsMode];
  const groupedMembers = sport.teamMembers.reduce<Record<string, SportDetail["teamMembers"]>>((acc, member) => {
    if (!acc[member.unit]) {
      acc[member.unit] = [];
    }
    acc[member.unit].push(member);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#f6f6f8] font-sans">
      <Header />

      <main className="flex flex-col">
        <section
          className="relative isolate overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(14, 18, 27, 0.86), rgba(14, 18, 27, 0.42)), url('${sport.heroImage}')`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
          <div className="mx-auto flex min-h-[500px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
            <span
              className="mb-5 inline-flex w-fit items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm"
            >
              Athletics at WMHS
            </span>
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div className="max-w-3xl">
                <h1 className="mb-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {sport.name}
                </h1>
                <p className="max-w-2xl text-lg leading-relaxed text-slate-100 sm:text-xl">
                  {sport.summary}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-6 text-white backdrop-blur-md">
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl text-white"
                    style={{ background: `linear-gradient(135deg, ${sport.accentFrom}, ${sport.accentTo})` }}
                  >
                    <Icon name={sport.icon} className="text-[28px]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">Program Lead</p>
                    <p className="text-base font-bold">{sport.coach}</p>
                  </div>
                </div>
                <div className="space-y-3 text-sm text-slate-100">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                    <span>Season Window</span>
                    <span className="font-semibold">{sport.seasonWindow}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                    <span>Team Captain</span>
                    <span className="font-semibold">{sport.captain}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span>Explore More</span>
                    <Link href="/sports" className="font-semibold text-[#f8c55f] hover:underline">
                      All Sports
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
            {sport.stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
                <p className="text-3xl font-black" style={{ color: sport.accentFrom }}>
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
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: sport.accentFrom }}>
                Program Overview
              </p>
              <h2 className="mb-5 text-3xl font-black text-slate-900">How students grow in this program</h2>
              <p className="mb-8 text-base leading-7 text-slate-600">{sport.intro}</p>
              <div className="grid gap-5 md:grid-cols-3">
                {sport.highlights.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div
                      className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-white"
                      style={{ background: `linear-gradient(135deg, ${sport.accentFrom}, ${sport.accentTo})` }}
                    >
                      <Icon name={item.icon} className="text-[22px]" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="text-sm leading-6 text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0e121b] p-8 text-white shadow-sm">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Team Identity</p>
              <h2 className="mb-5 text-3xl font-black">Standards we build every week</h2>
              <div className="mb-8 flex flex-wrap gap-3">
                {sport.values.map((value) => (
                  <span key={value} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100">
                    {value}
                  </span>
                ))}
              </div>
              <div className="space-y-4">
                {sport.achievements.map((item) => (
                  <div key={`${item.season}-${item.title}`} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-200">
                        {item.season}
                      </span>
                    </div>
                    <p className="text-sm leading-6 text-slate-300">{item.description}</p>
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
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: sport.accentFrom }}>
                  Weekly Rhythm
                </p>
                <h2 className="text-3xl font-black text-slate-900">Training schedule</h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-slate-600">
                Students balance structured training, conditioning, tactical learning, and competitive preparation throughout the week.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {sport.schedule.map((session) => (
                <div key={`${session.day}-${session.time}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Icon name="schedule" className="text-[22px]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{session.day}</h3>
                  <p className="mt-2 text-sm font-semibold" style={{ color: sport.accentFrom }}>
                    {session.time}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{session.venue}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6f6f8] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: sport.accentFrom }}>
                    Match Tracker
                  </p>
                  <h2 className="text-3xl font-black text-slate-900">Recent results</h2>
                </div>
                <div
                  className="hidden h-11 w-11 items-center justify-center rounded-xl text-white md:flex"
                  style={{ background: `linear-gradient(135deg, ${sport.accentFrom}, ${sport.accentTo})` }}
                >
                  <Icon name="leaderboard" className="text-[22px]" />
                </div>
              </div>

              <div className="space-y-4 md:hidden">
                {sport.recentResults.map((match) => (
                  <div key={`${match.date}-${match.opponent}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{match.date}</p>
                        <h3 className="mt-1 text-lg font-bold text-slate-900">{match.opponent}</h3>
                      </div>
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${outcomeClasses[match.outcome]}`}>
                        {match.outcome}
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-slate-500">Competition</p>
                        <p className="font-semibold text-slate-900">{match.competition}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Venue</p>
                        <p className="font-semibold text-slate-900">{match.venue}</p>
                      </div>
                    </div>
                    <div className="mt-4 rounded-xl bg-white px-4 py-3 text-center">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Result</p>
                      <p className="mt-1 text-lg font-black text-slate-900">{match.result}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-200">
                      <TableHead className="px-4 py-3">Date</TableHead>
                      <TableHead className="px-4 py-3">Opponent</TableHead>
                      <TableHead className="px-4 py-3">Competition</TableHead>
                      <TableHead className="px-4 py-3">Venue</TableHead>
                      <TableHead className="px-4 py-3">Result</TableHead>
                      <TableHead className="px-4 py-3">Outcome</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sport.recentResults.map((match) => (
                      <TableRow key={`${match.date}-${match.opponent}`} className="border-slate-200">
                        <TableCell className="px-4 py-4 font-medium text-slate-700">{match.date}</TableCell>
                        <TableCell className="px-4 py-4 font-semibold text-slate-900">{match.opponent}</TableCell>
                        <TableCell className="px-4 py-4 text-slate-600">{match.competition}</TableCell>
                        <TableCell className="px-4 py-4 text-slate-600">{match.venue}</TableCell>
                        <TableCell className="px-4 py-4 font-bold text-slate-900">{match.result}</TableCell>
                        <TableCell className="px-4 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${outcomeClasses[match.outcome]}`}>
                            {match.outcome}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: sport.accentFrom }}>
                  Squad Overview
                </p>
                <h2 className="text-3xl font-black text-slate-900">Team members</h2>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                The roster is grouped by unit so larger squads stay easy to scan. Cards use the same image-first structure as the teachers page, with tighter metadata for athletes.
              </p>
            </div>

            <div className="space-y-10">
              {Object.entries(groupedMembers).map(([unit, members]) => (
                <div key={unit}>
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">{unit}</h3>
                      <p className="mt-1 text-sm text-slate-600">Players grouped by responsibility and role.</p>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                      {members.length} players
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
                    {members.map((member) => (
                      <article
                        key={member.name}
                        className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                      >
                        <div className="aspect-square overflow-hidden bg-slate-100">
                          <img
                            alt={member.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            src={member.photo}
                          />
                        </div>
                        <div className="space-y-2 p-5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h4 className="truncate font-bold text-slate-900">{member.name}</h4>
                              <p className="truncate text-sm font-semibold" style={{ color: sport.accentFrom }}>
                                {member.specialty}
                              </p>
                            </div>
                            <span
                              className="inline-flex rounded-lg px-2.5 py-1 text-xs font-black text-white"
                              style={{ background: `linear-gradient(135deg, ${sport.accentFrom}, ${sport.accentTo})` }}
                            >
                              #{member.jersey}
                            </span>
                          </div>
                          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{member.role}</p>
                          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
                            <div>
                              <p className="font-bold uppercase tracking-wide text-slate-400">Year</p>
                              <p className="mt-1 font-medium text-slate-700">{member.year}</p>
                            </div>
                            <div>
                              <p className="font-bold uppercase tracking-wide text-slate-400">Unit</p>
                              <p className="mt-1 truncate font-medium text-slate-700">{member.unit}</p>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-slate-50 p-8">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: sport.accentFrom }}>
                  Competition Snapshot
                </p>
                <h2 className="text-3xl font-black text-slate-900">Current standings</h2>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">
                Latest school league positioning based on points from recent fixtures.
              </p>
            </div>

            <div className="mb-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-700 ring-1 ring-slate-200">
                {standingsLabels.scored}: Scored
              </span>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-700 ring-1 ring-slate-200">
                {standingsLabels.conceded}: Allowed
              </span>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-slate-700 ring-1 ring-slate-200">
                {standingsLabels.differential}: Difference
              </span>
            </div>

            <p className="mb-6 text-sm leading-6 text-slate-600">{standingsDescriptions}</p>

            <div className="space-y-4 md:hidden">
              {sport.standings.map((entry) => (
                <div
                  key={entry.team}
                  className={`rounded-2xl border p-5 ${entry.team === "WMHS" ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-900"}`}
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <h3 className="text-lg font-black">{entry.team}</h3>
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${entry.team === "WMHS" ? "bg-white/15 text-white" : "text-white"}`}
                      style={entry.team === "WMHS" ? undefined : { background: `linear-gradient(135deg, ${sport.accentFrom}, ${sport.accentTo})` }}
                    >
                      {entry.points} pts
                    </span>
                  </div>
                  <div className={`grid grid-cols-3 gap-3 text-center text-sm ${entry.team === "WMHS" ? "text-slate-200" : "text-slate-600"}`}>
                    <div className="rounded-xl bg-black/5 px-3 py-2">
                      <p className="text-xs font-bold uppercase tracking-wide">P</p>
                      <p className="mt-1 text-lg font-black">{entry.played}</p>
                    </div>
                    <div className="rounded-xl bg-black/5 px-3 py-2">
                      <p className="text-xs font-bold uppercase tracking-wide">W</p>
                      <p className="mt-1 text-lg font-black">{entry.won}</p>
                    </div>
                    <div className="rounded-xl bg-black/5 px-3 py-2">
                      <p className="text-xs font-bold uppercase tracking-wide">{standingsLabels.showDraws ? "D/L" : "L"}</p>
                      <p className="mt-1 text-lg font-black">{standingsLabels.showDraws ? `${entry.drawn}/${entry.lost}` : entry.lost}</p>
                    </div>
                    <div className="rounded-xl bg-black/5 px-3 py-2">
                      <p className="text-xs font-bold uppercase tracking-wide">{standingsLabels.scored}</p>
                      <p className="mt-1 text-lg font-black">{entry.scored}</p>
                    </div>
                    <div className="rounded-xl bg-black/5 px-3 py-2">
                      <p className="text-xs font-bold uppercase tracking-wide">{standingsLabels.conceded}</p>
                      <p className="mt-1 text-lg font-black">{entry.conceded}</p>
                    </div>
                    <div className="rounded-xl bg-black/5 px-3 py-2">
                      <p className="text-xs font-bold uppercase tracking-wide">{standingsLabels.differential}</p>
                      <p className="mt-1 text-lg font-black">{entry.differential > 0 ? `+${entry.differential}` : entry.differential}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-200">
                    <TableHead className="px-4 py-3">Team</TableHead>
                    <TableHead className="px-4 py-3">P</TableHead>
                    <TableHead className="px-4 py-3">W</TableHead>
                    {standingsLabels.showDraws && <TableHead className="px-4 py-3">D</TableHead>}
                    <TableHead className="px-4 py-3">L</TableHead>
                    <TableHead className="px-4 py-3">{standingsLabels.scored}</TableHead>
                    <TableHead className="px-4 py-3">{standingsLabels.conceded}</TableHead>
                    <TableHead className="px-4 py-3">{standingsLabels.differential}</TableHead>
                    <TableHead className="px-4 py-3">Pts</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sport.standings.map((entry) => (
                    <TableRow key={entry.team} className={`border-slate-200 ${entry.team === "WMHS" ? "bg-slate-900/5" : ""}`}>
                      <TableCell className="px-4 py-4 font-bold text-slate-900">{entry.team}</TableCell>
                      <TableCell className="px-4 py-4 text-slate-600">{entry.played}</TableCell>
                      <TableCell className="px-4 py-4 text-slate-600">{entry.won}</TableCell>
                      {standingsLabels.showDraws && <TableCell className="px-4 py-4 text-slate-600">{entry.drawn}</TableCell>}
                      <TableCell className="px-4 py-4 text-slate-600">{entry.lost}</TableCell>
                      <TableCell className="px-4 py-4 text-slate-600">{entry.scored}</TableCell>
                      <TableCell className="px-4 py-4 text-slate-600">{entry.conceded}</TableCell>
                      <TableCell className="px-4 py-4 font-semibold text-slate-700">{entry.differential > 0 ? `+${entry.differential}` : entry.differential}</TableCell>
                      <TableCell className="px-4 py-4">
                        <span
                          className="inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-white"
                          style={{ background: `linear-gradient(135deg, ${sport.accentFrom}, ${sport.accentTo})` }}
                        >
                          {entry.points}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </section>

        <section className="bg-[#f6f6f8] px-4 py-16 sm:px-6 lg:px-8">
          <div
            className="mx-auto max-w-5xl overflow-hidden rounded-3xl p-8 text-white shadow-xl sm:p-12"
            style={{ background: `linear-gradient(135deg, ${sport.accentFrom}, ${sport.accentTo})` }}
          >
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-white/80">Join the Program</p>
                <h2 className="mb-4 text-3xl font-black">Interested in {sport.shortLabel.toLowerCase()} at WMHS?</h2>
                <p className="max-w-2xl text-base leading-7 text-white/90">
                  Students who want to compete, learn teamwork, and develop strong habits can speak with the sports office or contact admissions for program guidance.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link href="/admissions">
                  <button className="w-full rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100">
                    Apply Now
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="w-full rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15">
                    Contact Sports Office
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
