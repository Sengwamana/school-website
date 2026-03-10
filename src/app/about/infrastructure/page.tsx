import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const stats = [
  { value: "24", label: "Classrooms" },
  { value: "6", label: "Science Labs" },
  { value: "2", label: "Computer Labs" },
  { value: "1", label: "Main Library" },
];

const facilities = [
  {
    icon: "meeting_room",
    title: "Modern Classrooms",
    description: "Bright, well-ventilated classrooms designed for focused instruction, collaboration, and technology-supported learning.",
  },
  {
    icon: "biotech",
    title: "Science Laboratories",
    description: "Dedicated Physics, Chemistry, and Biology labs give students practical exposure alongside theory-based learning.",
  },
  {
    icon: "computer",
    title: "ICT Spaces",
    description: "Computer rooms support digital literacy, programming, research, and project work across multiple subjects.",
  },
  {
    icon: "menu_book",
    title: "Library & Study Areas",
    description: "Reading spaces, reference shelves, and quiet study zones help students build strong independent learning habits.",
  },
  {
    icon: "sports_soccer",
    title: "Sports Facilities",
    description: "Outdoor courts and playing fields support training, inter-school competition, and wider student wellness programs.",
  },
  {
    icon: "restaurant",
    title: "Dining & Support Services",
    description: "The campus includes student meal spaces, sanitation blocks, and support areas that keep daily school life organized.",
  },
];

const campusAreas = [
  {
    title: "Academic Block",
    detail: "Core teaching rooms, staff workspaces, and subject support rooms arranged for efficient daily movement.",
  },
  {
    title: "STEM Wing",
    detail: "Laboratories and computer rooms built to support practical lessons, experiments, and supervised project work.",
  },
  {
    title: "Student Resource Zone",
    detail: "Library access, reading corners, and consultation space for revision, research, and mentoring support.",
  },
  {
    title: "Co-Curricular Grounds",
    detail: "Open spaces for assemblies, sports sessions, club activity, and large student gatherings.",
  },
];

const priorities = [
  "Safe circulation and supervision across the campus",
  "Learning spaces that support both theory and practical work",
  "Reliable access to water, sanitation, and student support facilities",
  "A campus layout that balances academics, sports, and student life",
];

export default function InfrastructurePage() {
  return (
    <div className="min-h-screen bg-[#f6f6f8] font-sans">
      <Header />

      <main>
        <section
          className="relative overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(14, 18, 27, 0.88), rgba(25, 76, 179, 0.58)), url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80')",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div className="max-w-3xl">
                <span className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
                  About WMHS
                </span>
                <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                  School Infrastructure
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-200">
                  Our campus is designed to support strong teaching, practical learning, organized student life, and a safe environment for daily growth.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/about/history"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
                  >
                    About overview
                    <Icon name="arrow_back" className="text-[18px]" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15"
                  >
                    Schedule a visit
                    <Icon name="event" className="text-[18px]" />
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/10 p-7 text-white backdrop-blur-md">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-200">Campus priorities</p>
                <div className="space-y-4">
                  {priorities.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                        <Icon name="check" className="text-[16px]" />
                      </div>
                      <p className="text-sm leading-7 text-slate-200">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
                <p className="text-3xl font-black text-[#194cb3]">{stat.value}</p>
                <p className="mt-2 text-sm font-bold uppercase tracking-wide text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Campus Overview</p>
              <h2 className="mb-5 text-3xl font-black text-slate-900">Infrastructure that supports learning</h2>
              <p className="text-base leading-7 text-slate-600">
                WMHS continues to invest in facilities that strengthen classroom learning, practical training, student wellbeing, and campus organization. The goal is not just capacity, but spaces that help students and staff work effectively every day.
              </p>
            </div>

            <div className="rounded-3xl bg-[#0e121b] p-8 text-white shadow-sm">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">What the campus enables</p>
              <h2 className="mb-5 text-3xl font-black">Daily student experience</h2>
              <div className="space-y-4 text-sm leading-7 text-slate-300">
                <p>Clear separation between academic, resource, and co-curricular spaces keeps the school day organized.</p>
                <p>Specialized rooms allow departments to teach with the right equipment instead of relying only on general classrooms.</p>
                <p>Shared student spaces support reading, research, assemblies, and supervised activity beyond lesson time.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Facilities</p>
              <h2 className="text-3xl font-black text-slate-900">Core spaces across the campus</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {facilities.map((facility) => (
                <article key={facility.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#194cb3] text-white">
                    <Icon name={facility.icon} className="text-[24px]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{facility.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{facility.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Campus Areas</p>
              <h2 className="text-3xl font-black text-slate-900">How the infrastructure is organized</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {campusAreas.map((area) => (
                <article key={area.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#194cb3]/10 text-[#194cb3]">
                      <Icon name="domain" className="text-[22px]" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{area.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{area.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#194cb3] to-blue-600 p-8 text-white shadow-xl sm:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-white/80">Visit campus</p>
                <h2 className="mb-4 text-3xl font-black">See our learning environment in person</h2>
                <p className="max-w-2xl text-base leading-7 text-white/90">
                  Families and partners can contact the school to schedule a visit and better understand the spaces that support teaching, learning, and student development.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link href="/contact">
                  <button className="w-full rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100">
                    Contact School
                  </button>
                </Link>
                <Link href="/admissions/apply-online">
                  <button className="w-full rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15">
                    Apply Online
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
