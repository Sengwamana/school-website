import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const benefits = [
  { icon: "payments", title: "Competitive Salary", desc: "Industry-standard compensation with performance bonuses" },
  { icon: "trending_up", title: "Career Growth", desc: "Continuous professional development and training" },
  { icon: "favorite", title: "Health Benefits", desc: "Comprehensive medical insurance for you and family" },
  { icon: "school", title: "Education Support", desc: "Tuition assistance for staff children" },
];

const jobOpenings = [
  {
    id: 1,
    title: "Senior Mathematics Teacher",
    department: "Science Department",
    type: "Full-Time",
    requirements: [
      "Bachelor's degree in Mathematics or Education",
      "Minimum 3 years teaching experience",
      "Strong classroom management skills",
    ],
    deadline: "March 15, 2026",
  },
  {
    id: 2,
    title: "IT Lab Technician",
    department: "Technology Department",
    type: "Full-Time",
    requirements: [
      "Diploma in IT or Computer Science",
      "Experience with network administration",
      "Hardware troubleshooting skills",
    ],
    deadline: "March 20, 2026",
  },
  {
    id: 3,
    title: "School Nurse",
    department: "Student Welfare",
    type: "Full-Time",
    requirements: [
      "Registered Nurse certification",
      "First aid training",
      "Experience with adolescents preferred",
    ],
    deadline: "March 25, 2026",
  },
  {
    id: 4,
    title: "French Language Teacher",
    department: "Languages Department",
    type: "Part-Time",
    requirements: [
      "Native or fluent French speaker",
      "Teaching certification",
      "Experience with O-Level curriculum",
    ],
    deadline: "April 1, 2026",
  },
];

const scholarships = [
  {
    title: "Academic Excellence Scholarship",
    coverage: "100% Tuition",
    eligibility: "Top 5% performers in entrance exam",
    icon: "emoji_events",
  },
  {
    title: "Need-Based Financial Aid",
    coverage: "50-100% Tuition",
    eligibility: "Demonstrated financial need",
    icon: "volunteer_activism",
  },
  {
    title: "TVET Sponsorship Program",
    coverage: "Full Sponsorship",
    eligibility: "Technical aptitude + financial need",
    icon: "engineering",
  },
  {
    title: "Sports Scholarship",
    coverage: "50% Tuition",
    eligibility: "Exceptional athletic ability",
    icon: "sports",
  },
];

export default function OpportunitiesPage() {
  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        {/* Hero Section */}
        <section 
          className="relative h-[400px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(17, 22, 33, 0.8), rgba(17, 22, 33, 0.7)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw')`
          }}
        >
          <div className="max-w-[1200px] mx-auto px-4 relative z-10 animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Careers & Scholarships
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Opportunities at WMHS
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-10">
              Join our team of dedicated educators or apply for student financial aid programs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <button className="bg-white text-[#194cb3] px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 shadow-lg">
                <Icon name="work" className="text-lg" />
                View Job Openings
              </button>
              <button className="bg-white/10 border border-white/30 text-white px-6 py-3 rounded-lg font-bold hover:bg-white/20 transition-colors flex items-center justify-center gap-2 backdrop-blur-sm">
                <Icon name="school" className="text-lg" />
                Student Scholarships
              </button>
            </div>
          </div>
        </section>

        {/* Job Benefits */}
        <section className="py-16 px-4 md:px-10 bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Work With Us?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Join a team dedicated to excellence in education.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="bg-slate-50 rounded-xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3]">
                    <Icon name={benefit.icon} className="text-2xl" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Job Openings */}
        <section className="py-16 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Current Job Openings</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore our current vacancies and join our dynamic team.
              </p>
            </div>
            <div className="space-y-6 max-w-4xl mx-auto">
              {jobOpenings.map((job) => (
                <div key={job.id} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                          job.type === "Full-Time" 
                            ? "bg-green-100 text-green-700" 
                            : "bg-blue-100 text-blue-700"
                        }`}>
                          {job.type}
                        </span>
                      </div>
                      <p className="text-[#194cb3] font-medium text-sm">{job.department}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Icon name="event" className="text-base" />
                      Deadline: {job.deadline}
                    </div>
                  </div>
                  <div className="mb-4">
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Requirements</h4>
                    <ul className="space-y-1">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <Icon name="check" className="text-green-500 text-base flex-shrink-0 mt-0.5" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 text-sm font-bold text-white bg-[#194cb3] rounded-lg hover:bg-blue-700 transition-colors">
                      Apply Now
                    </button>
                    <button className="px-4 py-2 text-sm font-medium text-[#194cb3] border border-[#194cb3] rounded-lg hover:bg-[#194cb3] hover:text-white transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Scholarships */}
        <section className="py-16 px-4 md:px-10 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Student Scholarships</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Financial support for deserving students to pursue quality education.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {scholarships.map((scholarship) => (
                <div key={scholarship.title} className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#f59e0b]/20 flex items-center justify-center text-[#f59e0b] flex-shrink-0">
                      <Icon name={scholarship.icon} className="text-2xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">{scholarship.title}</h3>
                      <p className="text-[#194cb3] font-bold text-lg mb-2">{scholarship.coverage}</p>
                      <p className="text-gray-600 text-sm">{scholarship.eligibility}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-[#f6f6f8]">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#194cb3] to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-3xl font-bold">Don&apos;t See Your Role?</h2>
              <p className="text-blue-100 max-w-xl">
                We&apos;re always looking for talented individuals. Send us your CV and we&apos;ll keep you in mind for future opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <button className="px-8 py-3 bg-white text-[#194cb3] font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    Submit Your CV
                  </button>
                </Link>
                <Link href="/admissions">
                  <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                    Apply as Student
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
