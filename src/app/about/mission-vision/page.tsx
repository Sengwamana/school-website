import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export default function MissionVisionPage() {
  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section: Split Screen */}
        <section className="relative w-full py-16 px-6 md:px-12 lg:px-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-24 overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#194cb3]/5 -z-10 rounded-l-[100px] hidden lg:block" />
          
          <div className="flex-1 flex flex-col gap-6 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#194cb3] w-fit">
              <Icon name="verified" className="text-sm" />
              <span className="text-xs font-bold uppercase tracking-wide">Our Purpose</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-[#0e121b] leading-[1.1] tracking-tight">
              Shaping Future <span className="text-[#194cb3]">Leaders</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
              At World Mission High School, we believe education is more than just grades. It&apos;s about character, purpose, and preparing students to make a global impact.
            </p>
            <div className="flex gap-4 mt-4">
              <Link href="/admissions">
                <button className="flex items-center justify-center rounded-lg h-12 px-6 bg-[#194cb3] hover:bg-blue-700 text-white font-bold transition-transform active:scale-95">
                  Start Application
                </button>
              </Link>
              <Link href="/about/history">
                <button className="flex items-center justify-center rounded-lg h-12 px-6 bg-white border border-gray-200 hover:bg-gray-50 text-[#0e121b] font-bold transition-colors">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
          
          <div className="flex-1 w-full relative">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-all duration-500">
              <img 
                alt="Diverse group of high school students studying together in a modern library" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXsDcI18uP-OxA3vr-aoUWyHzjILDAvLnrAGWdy4JVzvgri7XSs_RHt2pJbk25hHkPafyshau_p0q_PKPcnFji90Uui5geYfVg797XNNRUBQFXRfJoeL-o3q28Hg-loLlrrhHgLmOHmxQbu5m9yyW64TPFGiQw6Q_QAXjXjHGOiX88OqwBIr2R3TuEFuuPyCW5OIZxXtCOEKFyX-qbyXElj0zwJ8mUEm_yA43HxyHLEkCtOv1bG6suEWQHYs4E7vSYAuprAak1HA"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-bold text-lg">Class of 2024</p>
                <p className="text-sm opacity-90">Celebrating Academic Excellence</p>
              </div>
            </div>
            {/* Decorative dot pattern */}
            <div className="absolute -bottom-6 -left-6 -z-10 grid grid-cols-6 gap-2 opacity-20">
              {Array.from({ length: 18 }).map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-[#194cb3]" />
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Mission Card */}
            <div className="relative group bg-[#194cb3] rounded-2xl p-8 md:p-12 text-white overflow-hidden shadow-xl flex flex-col justify-center min-h-[400px]">
              {/* Globe Watermark */}
              <span className="material-symbols-outlined absolute -right-12 -bottom-12 text-[300px] text-white/10 select-none pointer-events-none group-hover:scale-110 transition-transform duration-700 ease-out">
                public
              </span>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-3xl bg-white/20 p-2 rounded-lg backdrop-blur-sm">flag</span>
                  <h2 className="text-sm font-bold uppercase tracking-widest text-blue-100">Our Mission</h2>
                </div>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                  &quot;To empower students through academic excellence and spiritual growth to impact the world for good.&quot;
                </h3>
                <div className="w-20 h-1 bg-white/30 rounded-full" />
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-[#f6f6f8] border border-[#e8ebf3] rounded-2xl p-8 md:p-12 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-3xl text-[#194cb3] bg-[#194cb3]/10 p-2 rounded-lg">visibility</span>
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#194cb3]">Our Vision</h2>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#0e121b] leading-tight mb-4">
                A world where every student fulfills their potential and leads with compassion.
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We envision a learning environment that transcends the classroom, fostering a generation of critical thinkers who are not only knowledgeable but also deeply committed to serving their communities with integrity.
              </p>
              <div className="mt-auto">
                <Link className="inline-flex items-center gap-2 text-[#194cb3] font-bold hover:gap-3 transition-all" href="/about/history">
                  Read about our history
                  <Icon name="arrow_forward" className="text-sm" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-20 px-6 md:px-12 lg:px-24 bg-[#f6f6f8]">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-[#0e121b] mb-4">Core Values</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                These four pillars support everything we do, guiding our interactions, our curriculum, and our community life.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "verified_user", title: "Integrity", desc: "Doing the right thing, even when no one is watching. We build trust through honesty and transparency." },
                { icon: "star", title: "Excellence", desc: "Striving for the highest quality in every endeavor. We push boundaries to achieve academic and personal greatness." },
                { icon: "church", title: "Faith", desc: "Grounding our education in spiritual truth and purpose. We nurture the soul alongside the mind." },
                { icon: "diversity_3", title: "Community", desc: "Building strong relationships through service and respect. We are stronger together." },
              ].map((value) => (
                <div key={value.title} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-[#194cb3] transition-colors">
                    <Icon name={value.icon} className="text-3xl text-[#194cb3] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0e121b] mb-3">{value.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-6 bg-white border-t border-gray-100">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#194cb3] to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "16px 16px" }} />
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-3xl font-bold">Ready to Join Our Community?</h2>
              <p className="text-blue-100 max-w-xl">
                Discover how World Mission High School can help shape your future. Schedule a visit or apply today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/admissions">
                  <button className="px-8 py-3 bg-white text-[#194cb3] font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    Apply Now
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
