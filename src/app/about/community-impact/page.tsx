import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const initiatives = [
  {
    icon: "volunteer_activism",
    title: "Scholarship Program",
    description: "Providing full scholarships to 50+ underprivileged students each year, ensuring education is accessible to all.",
    stats: "200+ graduates",
  },
  {
    icon: "eco",
    title: "Environmental Club",
    description: "Student-led initiatives including tree planting, waste management, and community clean-up campaigns.",
    stats: "5,000+ trees planted",
  },
  {
    icon: "health_and_safety",
    title: "Health Outreach",
    description: "Regular health camps and awareness programs in partnership with local hospitals and NGOs.",
    stats: "10,000+ people reached",
  },
  {
    icon: "local_library",
    title: "Community Library",
    description: "Free public library access for the local community, hosting reading programs for children.",
    stats: "2,500+ members",
  },
  {
    icon: "sports_soccer",
    title: "Youth Sports League",
    description: "Organizing inter-community sports tournaments to promote fitness and teamwork among local youth.",
    stats: "30+ schools participating",
  },
  {
    icon: "construction",
    title: "Skills Training",
    description: "Free vocational training workshops for community members in carpentry, tailoring, and IT basics.",
    stats: "500+ trained annually",
  },
];

const testimonials = [
  {
    quote: "The scholarship I received from WMHS changed my life. I'm now a software engineer helping others achieve their dreams.",
    name: "Jean Paul Habimana",
    role: "Class of 2018",
  },
  {
    quote: "The community library has been a blessing for my children. They've developed a love for reading that will last a lifetime.",
    name: "Marie Claire Uwase",
    role: "Community Member",
  },
];

export default function CommunityImpactPage() {
  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-24 px-4 md:px-10 bg-[#194cb3] overflow-hidden flex items-center justify-center min-h-[400px]">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,white_1px,transparent_1px)] [background-size:24px_24px]" />
          </div>
          <div className="max-w-[1200px] mx-auto text-center relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Making a Difference
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Our Community Impact
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              At WMHS, we believe in giving back. Discover how we&apos;re making a lasting difference in our community.
            </p>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-12 bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "15+", label: "Years of Service" },
              { value: "50k+", label: "Lives Impacted" },
              { value: "25+", label: "Partner Organizations" },
              { value: "₦5M+", label: "Annual Contribution" },
            ].map((stat) => (
              <div key={stat.label}>
                <h3 className="text-4xl font-black text-[#194cb3] mb-1">{stat.value}</h3>
                <p className="text-gray-500 text-sm font-bold uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Initiatives Grid */}
        <section className="py-20 px-4 md:px-10 bg-[#f6f6f8]">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-[#0e121b] mb-4">Our Initiatives</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                From education to health, we&apos;re committed to uplifting our community through meaningful programs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {initiatives.map((initiative) => (
                <div key={initiative.title} className="group bg-white rounded-xl border border-slate-200 p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                  <div className="w-14 h-14 rounded-lg bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3] mb-6 group-hover:bg-[#194cb3] group-hover:text-white transition-colors">
                    <Icon name={initiative.icon} className="text-3xl" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0e121b] mb-3">{initiative.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{initiative.description}</p>
                  <div className="flex items-center gap-2 text-[#194cb3] font-bold text-sm border-t border-gray-100 pt-4">
                    <Icon name="trending_up" className="text-lg" />
                    {initiative.stats}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-4 md:px-10 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-[#0e121b] mb-4">Voices from Our Community</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="bg-[#f8f9fb] rounded-2xl p-10 border border-slate-100 relative">
                  <Icon name="format_quote" className="text-6xl text-[#194cb3]/10 absolute top-6 left-6" />
                  <div className="relative z-10">
                    <p className="text-gray-700 text-xl leading-relaxed italic mb-8 font-serif">
                      &quot;{testimonial.quote}&quot;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#194cb3] flex items-center justify-center text-white font-bold text-xl">
                        {testimonial.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-[#0e121b] text-lg">{testimonial.name}</p>
                        <p className="text-[#194cb3] text-sm font-medium">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-[#f6f6f8] border-t border-slate-200">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#194cb3] to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "16px 16px" }} />
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-3xl font-bold">Join Us in Making a Difference</h2>
              <p className="text-blue-100 max-w-xl">
                Partner with us or volunteer your time to help expand our community programs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/partnership">
                  <button className="px-8 py-3 bg-white text-[#194cb3] font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    Become a Partner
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
