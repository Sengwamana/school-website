"use client";

import Link from "next/link";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const programs = [
  {
    icon: "carpenter",
    category: "Construction",
    title: "Carpentry & Joinery",
    description: "Learn structural woodwork, furniture making, and modern construction basics with hands-on workshop practice.",
    requirements: ["Grade 9 Completion Certificate", "Pass in Mathematics"],
    careers: ["Furniture Maker", "Site Supervisor"],
  },
  {
    icon: "terminal",
    category: "Technology",
    title: "Computer Science",
    description: "Master coding, network administration, and hardware repair. Prepare for certifications in Cisco and Microsoft.",
    requirements: ["Grade 10 with Math Proficiency", "English Proficiency"],
    careers: ["Software Dev", "IT Technician"],
  },
  {
    icon: "content_cut",
    category: "Creative Arts",
    title: "Tailoring & Fashion Design",
    description: "Develop skills in textile selection, garment construction, and creative fashion design for the modern market.",
    requirements: ["Interest in Creative Arts", "No specific grade requirement"],
    careers: ["Fashion Designer", "Textile Specialist"],
  },
  {
    icon: "build",
    category: "Engineering",
    title: "Automotive Mechanics",
    description: "Gain hands-on experience in engine repair, vehicle maintenance, and diagnostics in our fully equipped garage.",
    requirements: ["Physical Science Background", "Technical Aptitude"],
    careers: ["Mechanic", "Auto Engineer"],
  },
  {
    icon: "bolt",
    category: "Engineering",
    title: "Electrical Installation",
    description: "Learn domestic and industrial wiring, circuit design, and solar energy system installation.",
    requirements: ["Grade 9 Pass in Science", "Math Proficiency"],
    careers: ["Electrician", "Solar Technician"],
  },
  {
    icon: "water_drop",
    category: "Construction",
    title: "Plumbing & Pipefitting",
    description: "Expertise in water supply systems, drainage, and fitting installation for residential and commercial buildings.",
    requirements: ["Grade 9 Completion", "Physical Fitness"],
    careers: ["Plumber", "Pipefitter"],
  },
];

const categories = ["All Programs", "Engineering", "Technology", "Creative Arts", "Construction"];

export default function TVETPage() {
  const [activeCategory, setActiveCategory] = useState("All Programs");

  const filteredPrograms = activeCategory === "All Programs" 
    ? programs 
    : programs.filter(p => p.category === activeCategory);

  return (
    <div className="bg-[#f8f9fb] min-h-screen flex flex-col font-sans overflow-x-hidden">
      {/* Announcement Banner */}
      <div className="bg-[#FFD700] text-[#000080] overflow-hidden py-2 relative z-[60]">
        <div className="whitespace-nowrap animate-ticker font-bold text-sm flex items-center justify-center gap-4">
          <span>📢</span>
          <span>Live Announcement: Final Exam registrations are now open until Oct 30th! — Join our new robotics workshop starting next week! — School closes at 2 PM this Friday for staff development.</span>
        </div>
      </div>

      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-[#194cb3] py-20 lg:py-28 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Students working on technical projects in a workshop environment" 
              className="w-full h-full object-cover opacity-20 mix-blend-overlay" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi_pWuyvZbrYb1dEdY9NY-aJI1SDCgg2z1XVDU_zjAKeGLTweRFbdOAxCo8lNuSZR-AJk3hO16p81rYLn6TCUGGL1z-qUQqS6Dtnx0vb3f80EnepmeSuyaHYXAcTIdZcWoT2kC5s5tKSTYMTgxmuGJ5e9AJzs-0yjNBs9XsNmZdnoWqG4w2Q9WGjktEXs_zcfwilK3UIrhG_fcFQ6EFecknbJgvO-1P-bnzgMjekHTwE51NyNDYHVHIpj5-GwCBZkwRp7Q5830Ow"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#194cb3]/90 to-[#194cb3]/70 mix-blend-multiply" />
          </div>
          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Vocational Excellence
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
              Build Your Future with<br className="hidden md:block" /> Practical Skills
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              World Mission High School&apos;s TVET programs are designed to equip you with industry-ready expertise and real-world experience. Choose a path that builds a career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#194cb3] hover:bg-blue-50 text-base font-bold py-3 px-8 rounded-lg shadow-lg transition-all transform hover:-translate-y-0.5">
                Download Prospectus
              </button>
              <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 text-base font-bold py-3 px-8 rounded-lg transition-all">
                View Requirements
              </button>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="sticky top-[72px] z-40 bg-white/80 backdrop-blur-md border-b border-[#e8ebf3]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-[#0e121b]">Available Programs</h2>
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                {categories.map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeCategory === cat 
                        ? 'bg-[#194cb3] text-white' 
                        : 'bg-[#f8f9fb] text-[#506795] hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Programs Grid */}
        <section className="py-12 bg-[#f8f9fb]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrograms.map((program) => (
                <div key={program.title} className="group bg-white rounded-xl border border-[#d1d8e6] p-6 shadow-sm hover:shadow-xl hover:border-[#194cb3]/50 transition-all duration-300 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-[#194cb3]">
                      <Icon name={program.icon} className="text-2xl" />
                    </div>
                    <span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 text-[#506795]">
                      {program.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0e121b] mb-2 group-hover:text-[#194cb3] transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-[#506795] text-sm mb-6 flex-grow">
                    {program.description}
                  </p>
                  <div className="space-y-4 mb-6 border-t border-dashed border-gray-200 pt-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#506795] mb-2 flex items-center gap-1">
                        <Icon name="school" className="text-[16px]" /> Entry Requirements
                      </h4>
                      <ul className="text-sm text-[#0e121b] space-y-1 list-disc list-inside marker:text-[#194cb3] pl-1">
                        {program.requirements.map((req) => (
                          <li key={req}>{req}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#506795] mb-2 flex items-center gap-1">
                        <Icon name="work" className="text-[16px]" /> Career Paths
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {program.careers.map((career) => (
                          <span key={career} className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-700">
                            {career}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button className="w-full mt-auto flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[#194cb3] text-[#194cb3] hover:bg-[#194cb3] hover:text-white font-bold text-sm transition-all group-hover:bg-[#194cb3] group-hover:text-white">
                    View Syllabus
                    <Icon name="arrow_forward" className="text-sm" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-white border-t border-[#e8ebf3]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#194cb3] rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
                <p className="text-lg text-blue-100 mb-8">
                  Admissions for the upcoming academic year are now open. Secure your place in our vocational programs today.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/admissions">
                    <button className="bg-white text-[#194cb3] hover:bg-blue-50 font-bold py-3 px-8 rounded-lg transition-colors">
                      Apply Online
                    </button>
                  </Link>
                  <Link href="/contact">
                    <button className="bg-[#194cb3] border border-white hover:bg-blue-700 font-bold py-3 px-8 rounded-lg transition-colors">
                      Contact Admissions
                    </button>
                  </Link>
                </div>
              </div>
              <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
