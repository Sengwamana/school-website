import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const leaders = [
  {
    name: "Dr. Samuel Richards",
    role: "Founder & Board Chairman",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    bio: "Founded WMHS in 1985 with a vision for holistic education. PhD in Educational Leadership from Harvard University.",
    socials: { linkedin: true, twitter: true }
  },
  {
    name: "Dr. Sarah Jenkins",
    role: "Principal",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    bio: "Leading WMHS since 2018 with a focus on academic excellence and student welfare. 20+ years in education.",
    socials: { linkedin: true }
  },
  {
    name: "Mr. James Mutabazi",
    role: "Vice Principal - Academics",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    bio: "Overseeing curriculum development and academic standards. Master's in Curriculum & Instruction.",
    socials: { linkedin: true, twitter: true }
  },
  {
    name: "Mrs. Grace Uwimana",
    role: "Vice Principal - Student Affairs",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    bio: "Managing student welfare, discipline, and extracurricular activities. Counseling Psychology background.",
    socials: { linkedin: true }
  },
  {
    name: "Mr. Patrick Ndayisaba",
    role: "Director of Finance",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    bio: "Overseeing school finances and resource allocation. CPA with 15 years experience in educational finance.",
    socials: { linkedin: true }
  },
  {
    name: "Ms. Alice Mukamana",
    role: "Head of TVET Department",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    bio: "Leading our vocational and technical education programs. Expert in hands-on learning methodologies.",
    socials: { linkedin: true, twitter: true }
  },
];

export default function AdministrationPage() {
  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section 
          className="relative h-[400px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(25, 76, 179, 0.9), rgba(25, 76, 179, 0.8)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuC9Wug-kjEZqc7ayOnUWUyGjlKX_eRIsixzSPYWOWIiLjOBfyCGTJMWWIFlNZA1fvSbf_wmzmfKUlR5r4nex0SoeZShuicZNKhf2WSoRuIdjBBQ2WzrdL5HSzk7VziXgXFDO1J9fOsSws57O4LGMpfwNIUG4hC5BElBHJH_PE_YE05b2EQDz5MLFp8UdenpOqf-GYXtTYiMb0K1Ma8nrrFGytF7lGN9o1yu5eE1WVY58qemVVB2K2A6WcWRWKAJ-04wc8YNsx54eQ')`,
            backgroundAttachment: 'fixed'
          }}
        >
          <div className="px-4 max-w-4xl relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Leadership
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-4">
              School Administration
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Meet the dedicated leaders who guide World Mission High School towards excellence every day.
            </p>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-20 px-4 md:px-10 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-[#0e121b] mb-4">Our Leadership Team</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Experienced educators and administrators committed to providing the best learning environment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {leaders.map((leader) => (
                <div key={leader.name} className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
                    <img 
                      alt={leader.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      src={leader.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                      <div className="flex gap-4">
                        {leader.socials?.linkedin && (
                          <a href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#194cb3] hover:bg-[#194cb3] hover:text-white transition-colors">
                            <span className="font-bold text-xs">in</span>
                          </a>
                        )}
                        {leader.socials?.twitter && (
                          <a href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#194cb3] hover:bg-[#194cb3] hover:text-white transition-colors">
                            <span className="font-bold text-xs">X</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-[#0e121b] mb-1">{leader.name}</h3>
                    <p className="text-[#194cb3] font-bold text-xs uppercase tracking-wider mb-4">{leader.role}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{leader.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Organizational Structure */}
        <section className="py-20 px-4 md:px-10 bg-[#f6f6f8]">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-[#0e121b] mb-4">Organizational Structure</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our governance ensures effective communication and decision-making at all levels.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "account_balance", title: "Board of Directors", desc: "Strategic oversight and policy guidance" },
                { icon: "admin_panel_settings", title: "Administration", desc: "Day-to-day school management" },
                { icon: "school", title: "Academic Departments", desc: "Curriculum and instruction" },
                { icon: "support_agent", title: "Support Services", desc: "Student welfare and facilities" },
              ].map((item) => (
                <div key={item.title} className="bg-white p-8 rounded-xl border border-slate-200 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3]">
                    <Icon name={item.icon} className="text-3xl" />
                  </div>
                  <h3 className="font-bold text-[#0e121b] text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 px-4 bg-white border-t border-slate-100">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#194cb3] to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "16px 16px" }} />
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-3xl font-bold">Get in Touch with Administration</h2>
              <p className="text-blue-100 max-w-xl">
                Have questions about our school policies or need to speak with a member of our leadership team?
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <button className="px-8 py-3 bg-white text-[#194cb3] font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    Contact Us
                  </button>
                </Link>
                <Link href="/admissions">
                  <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                    Apply Now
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
