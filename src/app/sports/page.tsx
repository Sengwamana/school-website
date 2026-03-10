import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { sportsList } from "@/data/sportsData";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export default function SportsPage() {
  return (
    <div className="min-h-screen bg-[#f6f6f8] font-sans">
      <Header />

      <main>
        <section className="relative overflow-hidden bg-[#0e121b] px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
          <div className="relative mx-auto max-w-6xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Student Athletics
            </span>
            <h1 className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Sports Programs That Build Skill, Discipline, and Team Culture
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Explore our football, volleyball, and basketball programs. Each page outlines the training culture, weekly schedule, and competitive focus for student-athletes at WMHS.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
            {sportsList.map((sport) => (
              <article
                key={sport.slug}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className="relative h-56 bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(15, 23, 42, 0.18), rgba(15, 23, 42, 0.72)), url('${sport.heroImage}')`,
                  }}
                >
                  <div
                    className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${sport.accentFrom}, ${sport.accentTo})` }}
                  >
                    <Icon name={sport.icon} className="text-[28px]" />
                  </div>
                  <div className="absolute inset-x-6 bottom-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">WMHS Athletics</p>
                    <h2 className="mt-2 text-3xl font-black text-white">{sport.shortLabel}</h2>
                  </div>
                </div>
                <div className="p-7">
                  <p className="text-sm leading-7 text-slate-600">{sport.summary}</p>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {sport.stats.slice(0, 2).map((stat) => (
                      <div key={stat.label} className="rounded-2xl bg-slate-50 p-4 text-center">
                        <p className="text-2xl font-black" style={{ color: sport.accentFrom }}>
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/sports/${sport.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold hover:underline"
                    style={{ color: sport.accentFrom }}
                  >
                    Explore {sport.shortLabel}
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
