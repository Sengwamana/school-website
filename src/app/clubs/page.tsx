import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { clubsList } from "@/data/clubsData";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export default function ClubsPage() {
  return (
    <div className="min-h-screen bg-[#f6f6f8] font-sans">
      <Header />

      <main>
        <section className="relative overflow-hidden bg-[#0e121b] px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} />
          <div className="relative mx-auto max-w-6xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Student Life
            </span>
            <h1 className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Clubs That Turn Interests Into Real Student Leadership
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Explore clubs that build communication, innovation, creativity, service, and responsibility outside the classroom.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/clubs/register"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
              >
                Club Registration
                <Icon name="arrow_forward" className="text-[18px]" />
              </Link>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
            {clubsList.map((club) => (
              <article
                key={club.slug}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className="relative h-56 bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(15, 23, 42, 0.18), rgba(15, 23, 42, 0.72)), url('${club.heroImage}')`,
                  }}
                >
                  <div
                    className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${club.accentFrom}, ${club.accentTo})` }}
                  >
                    <Icon name={club.icon} className="text-[28px]" />
                  </div>
                  <div className="absolute inset-x-6 bottom-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200">{club.category}</p>
                    <h2 className="mt-2 text-3xl font-black text-white">{club.shortLabel}</h2>
                  </div>
                </div>
                <div className="p-7">
                  <p className="text-sm leading-7 text-slate-600">{club.summary}</p>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {club.stats.slice(0, 2).map((stat) => (
                      <div key={stat.label} className="rounded-2xl bg-slate-50 p-4 text-center">
                        <p className="text-2xl font-black" style={{ color: club.accentFrom }}>
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/clubs/${club.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold hover:underline"
                    style={{ color: club.accentFrom }}
                  >
                    Explore {club.shortLabel}
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </Link>
                  <Link
                    href={`/clubs/register?club=${club.slug}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-slate-900"
                  >
                    Register interest
                    <Icon name="how_to_reg" className="text-[18px]" />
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
