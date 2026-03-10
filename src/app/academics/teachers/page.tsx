import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const teachers = [
  {
    name: "Mr. James Ndayisaba",
    department: "Mathematics",
    role: "Head of Department",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    email: "j.ndayisaba@wmhs.rw",
  },
  {
    name: "Mrs. Grace Uwimana",
    department: "Physics",
    role: "Senior Teacher",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    email: "g.uwimana@wmhs.rw",
  },
  {
    name: "Dr. Emmanuel Gasana",
    department: "Biology",
    role: "Head of Sciences",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    email: "e.gasana@wmhs.rw",
  },
  {
    name: "Ms. Alice Mukamana",
    department: "English",
    role: "Head of Languages",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    email: "a.mukamana@wmhs.rw",
  },
  {
    name: "Mr. Jean Paul Habimana",
    department: "Computer Science",
    role: "IT Coordinator",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    email: "jp.habimana@wmhs.rw",
  },
  {
    name: "Mme. Claudine Ingabire",
    department: "French",
    role: "Senior Teacher",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    email: "c.ingabire@wmhs.rw",
  },
  {
    name: "Mr. Patrick Nshimiyimana",
    department: "History",
    role: "Head of Humanities",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    email: "p.nshimiyimana@wmhs.rw",
  },
  {
    name: "Mrs. Diane Umutesi",
    department: "Chemistry",
    role: "Lab Coordinator",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ",
    email: "d.umutesi@wmhs.rw",
  },
];

const departments = ["All", "Sciences", "Languages", "Humanities", "Technology"];

export default function TeachersPage() {
  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section 
          className="relative h-[400px] w-full bg-cover bg-center flex items-center justify-center text-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(17, 22, 33, 0.8), rgba(17, 22, 33, 0.7)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw')` 
          }}
        >
          <div className="max-w-[1200px] mx-auto px-4 relative z-10 animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Our Team
            </span>
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-4">
              Faculty & Staff
            </h1>
            <p className="text-blue-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Dedicated educators committed to nurturing the next generation of leaders.
            </p>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-8 bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "45+", label: "Teaching Staff" },
              { value: "100%", label: "Qualified Teachers" },
              { value: "15+", label: "Average Experience" },
              { value: "8", label: "Departments" },
            ].map((stat) => (
              <div key={stat.label}>
                <h3 className="text-3xl font-black text-[#194cb3]">{stat.value}</h3>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Teacher Grid */}
        <section className="py-16 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teachers.map((teacher) => (
                <div key={teacher.name} className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="aspect-square overflow-hidden bg-slate-100">
                    <img 
                      alt={teacher.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      src={teacher.image}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-slate-900 mb-1">{teacher.name}</h3>
                    <p className="text-[#194cb3] text-sm font-semibold mb-1">{teacher.department}</p>
                    <p className="text-gray-500 text-xs mb-3">{teacher.role}</p>
                    <a 
                      href={`mailto:${teacher.email}`}
                      className="flex items-center gap-1 text-xs text-gray-500 hover:text-[#194cb3] transition-colors"
                    >
                      <Icon name="mail" className="text-sm" />
                      {teacher.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#194cb3] to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-3xl font-bold">Join Our Team</h2>
              <p className="text-blue-100 max-w-xl">
                We&apos;re always looking for passionate educators to join our family.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/admissions/opportunities">
                  <button className="px-8 py-3 bg-white text-[#194cb3] font-bold rounded-lg hover:bg-gray-100 transition-colors">
                    View Openings
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                    Contact HR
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
