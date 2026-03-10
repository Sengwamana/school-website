import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const partnerTypes = [
  {
    icon: "business",
    title: "Corporate Partners",
    description: "Partner with us for internships, job placements, and skills training sponsorships.",
    benefits: ["Brand visibility", "Access to talent pipeline", "CSR opportunities"],
  },
  {
    icon: "school",
    title: "Academic Partners",
    description: "Collaborate on curriculum development, exchange programs, and research.",
    benefits: ["Joint certifications", "Knowledge sharing", "Resource exchange"],
  },
  {
    icon: "handshake",
    title: "Community Partners",
    description: "Support our outreach programs and community development initiatives.",
    benefits: ["Impact reporting", "Event participation", "Recognition"],
  },
  {
    icon: "volunteer_activism",
    title: "Sponsors & Donors",
    description: "Fund scholarships, infrastructure, and special programs.",
    benefits: ["Tax benefits", "Naming rights", "Annual recognition"],
  },
];

const currentPartners = [
  "Rwanda Education Board",
  "UNICEF Rwanda",
  "Bank of Kigali",
  "MTN Rwanda",
  "Andela",
  "Microsoft",
  "UNESCO",
  "British Council",
];

export default function PartnershipPage() {
  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        {/* Hero Section */}
        <section 
          className="relative h-[450px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(25, 76, 179, 0.9), rgba(25, 76, 179, 0.8)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXsDcI18uP-OxA3vr-aoUWyHzjILDAvLnrAGWdy4JVzvgri7XSs_RHt2pJbk25hHkPafyshau_p0q_PKPcnFji90Uui5geYfVg797XNNRUBQFXRfJoeL-o3q28Hg-loLlrrhHgLmOHmxQbu5m9yyW64TPFGiQw6Q_QAXjXjHGOiX88OqwBIr2R3TuEFuuPyCW5OIZxXtCOEKFyX-qbyXElj0zwJ8mUEm_yA43HxyHLEkCtOv1bG6suEWQHYs4E7vSYAuprAak1HA')`
          }}
        >
          <div className="max-w-[1200px] mx-auto px-4 relative z-10 animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Collaborate With Us
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Partnership Opportunities
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-8">
              Join hands with World Mission High School to shape the future of education and empower the next generation.
            </p>
            <div className="flex justify-center gap-4">
              <button className="bg-white text-[#194cb3] px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 shadow-lg">
                <Icon name="handshake" className="text-lg" />
                Become a Partner
              </button>
            </div>
          </div>
        </section>

        {/* Partner Types */}
        <section className="py-20 px-4 md:px-10 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Ways to Partner</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We offer various partnership models tailored to your organization&apos;s goals and capabilities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {partnerTypes.map((type) => (
                <div key={type.title} className="group bg-white rounded-xl p-8 border border-slate-200 hover:border-[#194cb3] hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-[#194cb3]/5 flex items-center justify-center text-[#194cb3] mb-6 group-hover:bg-[#194cb3] group-hover:text-white transition-colors duration-300">
                    <Icon name={type.icon} className="text-3xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-[#194cb3] transition-colors">{type.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{type.description}</p>
                  <div className="space-y-3 pt-6 border-t border-slate-100">
                    {type.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-center gap-3 text-sm">
                        <Icon name="check_circle" className="text-[#f59e0b] text-xl" />
                        <span className="text-slate-700 font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Current Partners */}
        <section className="py-16 px-4 md:px-10 bg-[#f6f6f8]">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Partners</h2>
              <p className="text-gray-600">Trusted by leading organizations</p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {currentPartners.map((partner) => (
                <div key={partner} className="bg-white px-8 py-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-gray-600 font-medium">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-16 px-4 md:px-10 bg-white border-t border-slate-200">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "50+", label: "Active Partners", icon: "diversity_3" },
                { value: "₦15M+", label: "Funding Secured", icon: "savings" },
                { value: "500+", label: "Students Sponsored", icon: "school" },
                { value: "20+", label: "Joint Programs", icon: "hub" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center gap-2">
                  <Icon name={stat.icon} className="text-4xl text-[#194cb3] opacity-70" />
                  <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-[#f6f6f8]">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#194cb3] to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-3xl font-bold">Ready to Make an Impact?</h2>
              <p className="text-blue-100 max-w-xl">
                Let&apos;s discuss how we can work together to create lasting change.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <button className="px-8 py-3 bg-white text-[#194cb3] font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    Start a Conversation
                  </button>
                </Link>
                <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                  Download Partnership Kit
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
