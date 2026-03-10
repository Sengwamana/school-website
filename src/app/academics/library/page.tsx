import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const libraryStats = [
  { value: "8,500+", label: "Print Titles" },
  { value: "120", label: "Study Seats" },
  { value: "6", label: "Research Stations" },
  { value: "Mon-Sat", label: "Open Days" },
];

const libraryZones = [
  {
    icon: "local_library",
    title: "Reading Hall",
    description: "A quiet zone for sustained reading, exam preparation, and independent study throughout the day.",
  },
  {
    icon: "computer",
    title: "Digital Research Corner",
    description: "Students access academic references, online journals, and supervised internet research support.",
  },
  {
    icon: "groups",
    title: "Discussion Tables",
    description: "Small groups can collaborate on projects, debates, and guided coursework during scheduled sessions.",
  },
  {
    icon: "menu_book",
    title: "Reference Section",
    description: "Curriculum-aligned dictionaries, atlases, past papers, and revision resources for all levels.",
  },
];

const supportServices = [
  "Book borrowing and return support",
  "Reading guidance by the librarian",
  "Research help for assignments and projects",
  "Past-paper and revision resource access",
  "Orientation sessions for new students",
];

const collectionAreas = [
  { title: "Sciences", detail: "Textbooks, practical manuals, and revision guides for Physics, Chemistry, Biology, and Mathematics." },
  { title: "Humanities", detail: "History, Geography, Economics, literature texts, and citizenship resources." },
  { title: "Languages", detail: "English, French, Kinyarwanda, and Swahili readers, grammar guides, and writing support materials." },
  { title: "Technology & TVET", detail: "ICT, programming, entrepreneurship, and technical manuals for vocational learning." },
];

const libraryHours = [
  { day: "Monday - Friday", time: "7:30 AM - 6:00 PM" },
  { day: "Saturday", time: "8:00 AM - 1:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function LibraryPage() {
  return (
    <div className="min-h-screen bg-[#f6f6f8] font-sans">
      <Header />

      <main>
        <section
          className="relative overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(14, 18, 27, 0.88), rgba(25, 76, 179, 0.58)), url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=80')",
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
                  Academics Support
                </span>
                <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                  School Library
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-200">
                  A structured study environment where students read widely, research confidently, and build strong academic habits beyond the classroom.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/academics"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
                  >
                    Back to academics
                    <Icon name="arrow_back" className="text-[18px]" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15"
                  >
                    Contact librarian
                    <Icon name="mail" className="text-[18px]" />
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/10 p-7 text-white backdrop-blur-md">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-200">Library hours</p>
                <div className="space-y-4">
                  {libraryHours.map((entry) => (
                    <div key={entry.day} className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                      <span className="font-semibold">{entry.day}</span>
                      <span className="text-sm text-slate-200">{entry.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
            {libraryStats.map((stat) => (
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
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Learning Environment</p>
              <h2 className="mb-5 text-3xl font-black text-slate-900">What students can do in the library</h2>
              <p className="mb-8 text-base leading-7 text-slate-600">
                The school library supports reading culture, research practice, and disciplined self-study. Students use it for silent reading, revision, assignment research, and guided access to curriculum materials.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {supportServices.map((service) => (
                  <div key={service} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-600">
                    {service}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0e121b] p-8 text-white shadow-sm">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f8c55f]">Usage Guidelines</p>
              <h2 className="mb-5 text-3xl font-black">Library expectations</h2>
              <div className="space-y-4 text-sm leading-7 text-slate-300">
                <p>Students sign in before using reading areas or computer research stations.</p>
                <p>Quiet reading spaces are reserved for focused study and exam preparation.</p>
                <p>Borrowed books should be returned on time to keep materials available for the wider school community.</p>
                <p>Reference materials and past papers are used under staff guidance when required.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Library Spaces</p>
              <h2 className="text-3xl font-black text-slate-900">Purpose-built zones for reading and research</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {libraryZones.map((zone) => (
                <article key={zone.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#194cb3] text-white">
                    <Icon name={zone.icon} className="text-[24px]" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{zone.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{zone.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#194cb3]">Collection Areas</p>
              <h2 className="text-3xl font-black text-slate-900">Resources aligned to the curriculum</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {collectionAreas.map((area) => (
                <article key={area.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#194cb3]/10 text-[#194cb3]">
                      <Icon name="library_books" className="text-[22px]" />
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
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-white/80">Need support?</p>
                <h2 className="mb-4 text-3xl font-black">Visit the library or speak with the librarian</h2>
                <p className="max-w-2xl text-base leading-7 text-white/90">
                  Students can get help with reading recommendations, assignment research, revision planning, and locating the right academic materials.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link href="/contact">
                  <button className="w-full rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100">
                    Contact School
                  </button>
                </Link>
                <Link href="/academics">
                  <button className="w-full rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15">
                    Explore Academics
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
