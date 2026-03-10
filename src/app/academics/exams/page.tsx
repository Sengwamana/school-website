import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const exams = [
  {
    subject: "Mathematics",
    date: "Feb 15, 2026",
    time: "8:00 AM - 11:00 AM",
    venue: "Hall A",
    type: "Mid-Term",
    icon: "calculate",
  },
  {
    subject: "Physics",
    date: "Feb 17, 2026",
    time: "8:00 AM - 11:00 AM",
    venue: "Hall B",
    type: "Mid-Term",
    icon: "science",
  },
  {
    subject: "English Literature",
    date: "Feb 18, 2026",
    time: "2:00 PM - 5:00 PM",
    venue: "Hall A",
    type: "Mid-Term",
    icon: "menu_book",
  },
  {
    subject: "Chemistry",
    date: "Feb 20, 2026",
    time: "8:00 AM - 11:00 AM",
    venue: "Science Block",
    type: "Mid-Term",
    icon: "biotech",
  },
  {
    subject: "French",
    date: "Feb 21, 2026",
    time: "2:00 PM - 4:00 PM",
    venue: "Hall C",
    type: "Mid-Term",
    icon: "translate",
  },
  {
    subject: "Computer Science",
    date: "Feb 22, 2026",
    time: "8:00 AM - 11:00 AM",
    venue: "IT Lab",
    type: "Practical",
    icon: "code",
  },
];

const guidelines = [
  { icon: "schedule", title: "Arrive Early", desc: "Be at the venue at least 30 minutes before the exam starts." },
  { icon: "badge", title: "Bring ID", desc: "Your student ID card is required for entry to the examination hall." },
  { icon: "edit", title: "Materials", desc: "Bring pens, pencils, calculator (where allowed), and other required materials." },
  { icon: "phone_disabled", title: "No Phones", desc: "All electronic devices must be switched off and left outside the hall." },
];

export default function ExamsPage() {
  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        {/* Hero Section */}
        <section 
          className="relative h-[350px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(17, 22, 33, 0.8), rgba(17, 22, 33, 0.7)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw')` 
          }}
        >
          <div className="max-w-[1200px] mx-auto px-4 relative z-10 animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Assessment Schedule
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-4">
              Examination Schedule
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-8">
              Mid-Term Examinations - February 2026. Prepare for success.
            </p>
            <div className="flex justify-center">
              <button className="bg-white text-[#194cb3] px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 shadow-lg">
                <Icon name="download" className="text-lg" />
                Download PDF Schedule
              </button>
            </div>
          </div>
        </section>

        {/* Exam Calendar */}
        <section className="py-12 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-200 bg-slate-50">
                <h2 className="text-xl font-bold text-slate-900">Upcoming Examinations</h2>
              </div>
              <div className="divide-y divide-slate-200">
                {exams.map((exam, index) => (
                  <div key={index} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3] flex-shrink-0">
                        <Icon name={exam.icon} className="text-2xl" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-slate-900">{exam.subject}</h3>
                          <span className="px-2 py-0.5 text-xs font-bold rounded bg-blue-100 text-blue-700">
                            {exam.type}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Icon name="event" className="text-base" />
                            {exam.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Icon name="schedule" className="text-base" />
                            {exam.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Icon name="location_on" className="text-base" />
                            {exam.venue}
                          </span>
                        </div>
                      </div>
                      <button className="px-4 py-2 text-sm font-medium text-[#194cb3] border border-[#194cb3] rounded-lg hover:bg-[#194cb3] hover:text-white transition-colors">
                        Set Reminder
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Guidelines */}
        <section className="py-12 px-4 md:px-10 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Examination Guidelines</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {guidelines.map((item) => (
                <div key={item.title} className="bg-slate-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#f59e0b]/20 flex items-center justify-center text-[#f59e0b]">
                    <Icon name={item.icon} className="text-2xl" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 px-4 md:px-10 bg-[#f6f6f8] border-t border-slate-200">
          <div className="max-w-[1200px] mx-auto">
            <div className="bg-slate-50 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3]">
                  <Icon name="quiz" className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Need to Review Your Results?</h3>
                  <p className="text-gray-600 text-sm">Check your grades from previous assessments</p>
                </div>
              </div>
              <Link href="/academics/results">
                <button className="px-6 py-2 bg-[#194cb3] text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
                  View Results
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
