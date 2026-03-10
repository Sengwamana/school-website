"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const steps = [
  {
    step: 1,
    title: "Submit Application",
    description: "Complete the online application form with required documents.",
    icon: "edit_document",
  },
  {
    step: 2,
    title: "Entrance Examination",
    description: "Take our assessment test covering core subjects.",
    icon: "quiz",
  },
  {
    step: 3,
    title: "Interview",
    description: "Meet with our admissions team for a brief interview.",
    icon: "groups",
  },
  {
    step: 4,
    title: "Admission Decision",
    description: "Receive your admission decision within 2 weeks.",
    icon: "verified",
  },
];

const requirements = [
  { icon: "badge", title: "Birth Certificate", desc: "Certified copy" },
  { icon: "school", title: "Previous Report Cards", desc: "Last 2 years" },
  { icon: "photo_camera", title: "Passport Photos", desc: "4 recent photos" },
  { icon: "receipt_long", title: "Application Fee", desc: "Non-refundable" },
  { icon: "medical_services", title: "Medical Certificate", desc: "Recent checkup" },
  { icon: "family_restroom", title: "Guardian ID", desc: "Parent/Guardian ID copy" },
];

const fees = [
  { level: "Senior 1-3 (O-Level)", tuition: "450,000 RWF", materials: "50,000 RWF" },
  { level: "Senior 4-6 (A-Level)", tuition: "550,000 RWF", materials: "60,000 RWF" },
  { level: "TVET Programs", tuition: "400,000 RWF", materials: "100,000 RWF" },
];

export default function AdmissionsPage() {
  const [activeTab, setActiveTab] = useState<"process" | "requirements" | "fees">("process");

  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        {/* Hero Section */}
        <section 
          className="relative h-[500px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(17, 22, 33, 0.7), rgba(17, 22, 33, 0.6)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuC9Wug-kjEZqc7ayOnUWUyGjlKX_eRIsixzSPYWOWIiLjOBfyCGTJMWWIFlNZA1fvSbf_wmzmfKUlR5r4nex0SoeZShuicZNKhf2WSoRuIdjBBQ2WzrdL5HSzk7VziXgXFDO1J9fOsSws57O4LGMpfwNIUG4hC5BElBHJH_PE_YE05b2EQDz5MLFp8UdenpOqf-GYXtTYiMb0K1Ma8nrrFGytF7lGN9o1yu5eE1WVY58qemVVB2K2A6WcWRWKAJ-04wc8YNsx54eQ')`,
            backgroundAttachment: 'fixed'
          }}
        >
          <div className="px-4 max-w-5xl relative z-10 animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-[#f59e0b] text-white text-xs font-bold uppercase tracking-wider mb-6 shadow-lg">
              Now Accepting Applications for 2026/2027
            </span>
            <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-6 drop-shadow-sm">
              Begin Your Journey to Excellence
            </h1>
            <p className="text-white/90 text-lg md:text-2xl font-light leading-relaxed max-w-3xl mx-auto mb-10 drop-shadow-sm">
              Join a vibrant community dedicated to academic rigor, character development, and future leadership.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/admissions/apply-online">
                <button className="bg-white text-[#194cb3] px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-gray-50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                  Apply Online
                  <Icon name="arrow_forward" className="text-xl" />
                </button>
              </Link>
              <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2">
                <Icon name="download" className="text-xl" />
                Download Prospectus
              </button>
            </div>
          </div>
        </section>

        {/* Tab Navigation */}
        <section className="bg-white border-b border-slate-200 sticky top-[73px] z-40 shadow-sm">
          <div className="max-w-[1200px] mx-auto px-4">
            <div className="flex gap-1 overflow-x-auto scrollbar-hide">
              {[
                { id: "process" as const, label: "Admission Process", icon: "route" },
                { id: "requirements" as const, label: "Requirements", icon: "checklist" },
                { id: "fees" as const, label: "Fees & Payment", icon: "payments" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-6 border-b-[3px] font-bold text-sm transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-[#194cb3] text-[#194cb3] bg-blue-50/50"
                      : "border-transparent text-gray-500 hover:text-[#194cb3] hover:bg-slate-50"
                  }`}
                >
                  <Icon name={tab.icon} className="text-lg" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-16 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            {/* Process Tab */}
            {activeTab === "process" && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Admission Process</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Our streamlined admission process is designed to be straightforward and transparent.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {steps.map((step) => (
                    <div key={step.step} className="relative bg-white rounded-xl border border-slate-200 p-6 text-center hover:shadow-lg transition-shadow">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#194cb3] text-white flex items-center justify-center font-bold text-sm">
                        {step.step}
                      </div>
                      <div className="w-14 h-14 mx-auto mt-4 mb-4 rounded-full bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3]">
                        <Icon name={step.icon} className="text-2xl" />
                      </div>
                      <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Requirements Tab */}
            {activeTab === "requirements" && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Required Documents</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Please prepare the following documents for your application.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {requirements.map((req) => (
                    <div key={req.title} className="bg-white rounded-xl border border-slate-200 p-6 flex items-start gap-4 hover:shadow-lg transition-shadow">
                      <div className="w-12 h-12 rounded-lg bg-[#f59e0b]/20 flex items-center justify-center text-[#f59e0b] flex-shrink-0">
                        <Icon name={req.icon} className="text-xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 mb-1">{req.title}</h3>
                        <p className="text-gray-600 text-sm">{req.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Fees Tab */}
            {activeTab === "fees" && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Fees Structure</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Transparent and affordable fees for quality education.
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden max-w-3xl mx-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="text-left px-6 py-4 font-bold text-slate-700">Level</th>
                        <th className="text-center px-6 py-4 font-bold text-slate-700">Tuition/Term</th>
                        <th className="text-center px-6 py-4 font-bold text-slate-700">Materials</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {fees.map((fee) => (
                        <tr key={fee.level} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-900">{fee.level}</td>
                          <td className="px-6 py-4 text-center text-[#194cb3] font-bold">{fee.tuition}</td>
                          <td className="px-6 py-4 text-center text-gray-600">{fee.materials}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-8 text-center">
                  <p className="text-gray-500 text-sm">
                    * Scholarships and financial aid available for qualifying students.
                    <Link href="/admissions/opportunities" className="text-[#194cb3] ml-1 hover:underline">Learn more</Link>
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#194cb3] to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-3xl font-bold">Ready to Apply?</h2>
              <p className="text-blue-100 max-w-xl">
                Take the first step towards a bright future. Applications close March 31st.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/admissions/apply-online">
                  <button className="px-8 py-3 bg-white text-[#194cb3] font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    Start Application
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                    Contact Admissions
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
