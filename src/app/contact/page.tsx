"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export default function ContactPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#f6f6f8]">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section 
          className="relative h-[400px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(17, 22, 33, 0.7), rgba(17, 22, 33, 0.6)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw')`
          }}
        >
          <div className="max-w-[1200px] mx-auto px-4 relative z-10 animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Get in Touch
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Contact Us
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Have a question? Whether you&apos;re a prospective student, a parent, or an alumni, we&apos;re here to help you.
            </p>
          </div>
        </section>

        {/* Content Split Layout */}
        <div className="px-6 md:px-10 lg:px-40 pb-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Contact Info */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex flex-col gap-6 bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#194cb3]/10 rounded-lg text-[#194cb3]">
                    <Icon name="call" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Phone</p>
                    <p className="text-slate-900 text-lg font-semibold mt-1">+250 788 123 456</p>
                    <p className="text-slate-500 text-sm">Mon-Fri 8am to 4pm</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#194cb3]/10 rounded-lg text-[#194cb3]">
                    <Icon name="mail" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Email</p>
                    <p className="text-slate-900 text-lg font-semibold mt-1">admissions@wmhs.rw</p>
                    <p className="text-slate-500 text-sm">General Inquiries: info@wmhs.rw</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#194cb3]/10 rounded-lg text-[#194cb3]">
                    <Icon name="location_on" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Address</p>
                    <p className="text-slate-900 text-lg font-semibold mt-1">123 Education Lane</p>
                    <p className="text-slate-500 text-sm">Kigali, Rwanda</p>
                  </div>
                </div>
              </div>

              {/* Social Section */}
              <div className="flex flex-col gap-4">
                <h3 className="text-slate-900 font-bold text-lg">Follow our journey</h3>
                <div className="flex flex-wrap gap-4">
                  <a className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg border border-slate-100 hover:border-[#194cb3] transition-all group" href="#">
                    <div className="text-[#194cb3]"><Icon name="public" className="text-[20px]" /></div>
                    <span className="text-sm font-medium">Facebook</span>
                  </a>
                  <a className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg border border-slate-100 hover:border-[#194cb3] transition-all group" href="#">
                    <div className="text-[#194cb3]"><Icon name="alternate_email" className="text-[20px]" /></div>
                    <span className="text-sm font-medium">X (Twitter)</span>
                  </a>
                  <a className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg border border-slate-100 hover:border-[#194cb3] transition-all group" href="#">
                    <div className="text-[#194cb3]"><Icon name="photo_camera" className="text-[20px]" /></div>
                    <span className="text-sm font-medium">Instagram</span>
                  </a>
                  <a className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg border border-slate-100 hover:border-[#194cb3] transition-all group" href="#">
                    <div className="text-[#194cb3]"><Icon name="work" className="text-[20px]" /></div>
                    <span className="text-sm font-medium">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 md:p-10 rounded-xl border border-slate-100 shadow-xl shadow-slate-200/50">
                <h2 className="text-slate-900 text-2xl font-bold mb-6">Send us a message</h2>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700">Full Name</label>
                    <input className="rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-[#194cb3] focus:border-[#194cb3] px-4 py-3 transition-all outline-none" placeholder="John Doe" type="text" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700">Email Address</label>
                    <input className="rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-[#194cb3] focus:border-[#194cb3] px-4 py-3 transition-all outline-none" placeholder="john@example.com" type="email" />
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-sm font-semibold text-slate-700">Subject</label>
                    <input className="rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-[#194cb3] focus:border-[#194cb3] px-4 py-3 transition-all outline-none" placeholder="Admissions inquiry" type="text" />
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-sm font-semibold text-slate-700">Message</label>
                    <textarea className="rounded-lg border border-slate-200 bg-white text-slate-900 focus:ring-[#194cb3] focus:border-[#194cb3] px-4 py-3 transition-all outline-none resize-none" placeholder="How can we help you?" rows={5} />
                  </div>
                  <div className="md:col-span-2 pt-2">
                    <button className="w-full md:w-auto min-w-[180px] bg-[#194cb3] text-white font-bold py-4 px-8 rounded-lg hover:bg-[#194cb3]/90 transition-all shadow-lg shadow-[#194cb3]/20 flex items-center justify-center gap-2" type="submit">
                      <span>Send Message</span>
                      <Icon name="send" className="text-sm" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="px-6 md:px-10 lg:px-40 pb-20">
          <div className="max-w-7xl mx-auto overflow-hidden rounded-2xl h-[450px] relative border border-slate-200 shadow-inner group">
            <div className="absolute inset-0 bg-slate-200 flex flex-col items-center justify-center overflow-hidden">
              {/* Simulated Map Background */}
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#194cb3_1px,transparent_1px)] [background-size:24px_24px]" />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 via-transparent to-slate-200 pointer-events-none" />
              
              {/* Map Marker Interface */}
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className="flex items-center justify-center size-16 bg-[#194cb3] text-white rounded-full shadow-2xl ring-4 ring-white animate-pulse">
                  <Icon name="location_on" className="text-3xl" />
                </div>
                <div className="bg-white px-6 py-4 rounded-xl shadow-xl border border-slate-100 text-center">
                  <h4 className="font-bold text-slate-900 text-lg">World Mission High School</h4>
                  <p className="text-slate-500 text-sm">Kigali, Rwanda</p>
                  <button className="mt-3 text-[#194cb3] text-sm font-bold flex items-center gap-1 mx-auto hover:underline">
                    Get Directions <Icon name="open_in_new" className="text-sm" />
                  </button>
                </div>
              </div>

              {/* Visual placeholders */}
              <div className="absolute top-20 left-40 w-48 h-12 bg-slate-300 rounded-full blur-xl opacity-50" />
              <div className="absolute bottom-40 right-20 w-64 h-16 bg-slate-300 rounded-full blur-xl opacity-50" />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
