import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const academicPrograms = [
  {
    icon: "science",
    title: "Sciences",
    subjects: ["Physics", "Chemistry", "Biology", "Mathematics"],
    description: "Rigorous scientific training with hands-on laboratory experience.",
  },
  {
    icon: "menu_book",
    title: "Humanities",
    subjects: ["History", "Geography", "Economics", "Literature"],
    description: "Critical thinking and analytical skills for understanding society.",
  },
  {
    icon: "translate",
    title: "Languages",
    subjects: ["English", "French", "Kinyarwanda", "Swahili"],
    description: "Multilingual education for global communication.",
  },
  {
    icon: "computer",
    title: "Technology",
    subjects: ["Computer Science", "ICT", "Programming", "Data Analysis"],
    description: "Digital skills for the modern workforce.",
  },
  {
    icon: "build",
    title: "TVET Programs",
    subjects: ["Carpentry", "Electrical", "Construction", "Tailoring"],
    description: "Practical vocational training for immediate employment.",
  },
  {
    icon: "palette",
    title: "Arts & Music",
    subjects: ["Fine Arts", "Music", "Drama", "Dance"],
    description: "Creative expression and artistic development.",
  },
];

const quickLinks = [
  { icon: "assignment", title: "Homework Portal", href: "/academics/homework", desc: "View and submit assignments" },
  { icon: "event_note", title: "Class Timetable", href: "/academics/timetable", desc: "Weekly class schedules" },
  { icon: "quiz", title: "Exam Schedule", href: "/academics/exams", desc: "Upcoming assessments" },
  { icon: "grade", title: "Results Center", href: "/academics/results", desc: "Check your grades" },
  { icon: "person", title: "Faculty & Staff", href: "/academics/teachers", desc: "Meet our educators" },
  { icon: "engineering", title: "TVET Programs", href: "/academics/tvet", desc: "Vocational training" },
  { icon: "library_books", title: "Library", href: "/academics/library", desc: "Access resources" },
  { icon: "school", title: "Student Login", href: "/student/login", desc: "Access your portal" },
];

export default function AcademicsPage() {
  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section 
          className="relative h-[450px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(17, 22, 33, 0.75), rgba(17, 22, 33, 0.65)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw')`,
            backgroundAttachment: 'fixed'
          }}
        >
          <div className="px-4 max-w-4xl relative z-10 animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Excellence in Education
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Academic Programs
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Comprehensive curriculum designed to nurture critical thinking, creativity, and character development.
            </p>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-12 px-4 md:px-10 bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
              {quickLinks.map((link) => (
                <Link key={link.title} href={link.href}>
                  <div className="group bg-slate-50 rounded-xl p-4 flex items-center gap-4 hover:bg-[#194cb3] transition-colors cursor-pointer h-full border border-slate-100 hover:border-[#194cb3]">
                    <div className="w-10 h-10 rounded-full bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3] group-hover:bg-white/20 group-hover:text-white transition-colors flex-shrink-0">
                      <Icon name={link.icon} className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm group-hover:text-white transition-colors">{link.title}</h3>
                      <p className="text-gray-500 text-xs group-hover:text-blue-100 transition-colors">{link.desc}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Programs Grid */}
        <section className="py-20 px-4 md:px-10 bg-[#f6f6f8]">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Our Academic Departments</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                A balanced curriculum that prepares students for university and beyond.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {academicPrograms.map((program) => (
                <div key={program.title} className="group bg-white rounded-xl border border-slate-200 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-14 h-14 rounded-lg bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3] mb-6 group-hover:bg-[#194cb3] group-hover:text-white transition-colors">
                    <Icon name={program.icon} className="text-3xl" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{program.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{program.description}</p>
                  <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                    {program.subjects.map((subject) => (
                      <span key={subject} className="text-xs px-2 py-1 bg-slate-100 rounded text-slate-600 font-medium">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-20 px-4 md:px-10 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-[#194cb3] font-bold uppercase tracking-widest text-sm mb-2 block">Why Choose US</span>
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6">World-Class Education</h2>
                <div className="space-y-6">
                  {[
                    { icon: "verified", title: "National Curriculum Aligned", desc: "Following Rwanda Education Board standards with enhanced content." },
                    { icon: "groups", title: "Small Class Sizes", desc: "Maximum 25 students per class for personalized attention." },
                    { icon: "workspace_premium", title: "Qualified Teachers", desc: "All teachers hold at least a Bachelor's degree in their field." },
                    { icon: "psychology", title: "Career Guidance", desc: "Dedicated counselors to help students plan their future." },
                  ].map((feature) => (
                    <div key={feature.title} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-[#f59e0b]/10 flex items-center justify-center text-[#f59e0b] flex-shrink-0">
                        <Icon name={feature.icon} className="text-2xl" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-1">{feature.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative pl-8 pb-8">
                <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-[#194cb3]/10 rounded-2xl -z-10" />
                <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-[#f59e0b]/10 rounded-2xl -z-10" />
                <img 
                  alt="Students in classroom" 
                  className="rounded-2xl shadow-2xl w-full aspect-[4/3] object-cover relative z-10"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXsDcI18uP-OxA3vr-aoUWyHzjILDAvLnrAGWdy4JVzvgri7XSs_RHt2pJbk25hHkPafyshau_p0q_PKPcnFji90Uui5geYfVg797XNNRUBQFXRfJoeL-o3q28Hg-loLlrrhHgLmOHmxQbu5m9yyW64TPFGiQw6Q_QAXjXjHGOiX88OqwBIr2R3TuEFuuPyCW5OIZxXtCOEKFyX-qbyXElj0zwJ8mUEm_yA43HxyHLEkCtOv1bG6suEWQHYs4E7vSYAuprAak1HA"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-[#f6f6f8] border-t border-slate-200">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#194cb3] to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "16px 16px" }} />
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-3xl font-bold">Start Your Academic Journey</h2>
              <p className="text-blue-100 max-w-xl">
                Join a community committed to academic excellence and personal growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/admissions">
                  <button className="px-8 py-3 bg-white text-[#194cb3] font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    Apply Now
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                    Contact Us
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
