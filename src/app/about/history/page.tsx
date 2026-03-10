import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const timelineData = [
  {
    year: "1985",
    title: "Doors Open",
    description: "World Mission High School officially opens its doors. The first cohort consists of 50 students focused on liberal arts and sciences.",
    icon: "key",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSay0eqmMqiqMYtVaLd6JcYzfu9rToc4Qw_RWtUo5iTPlLtWpRLR-2FBVNLaPYGoxujTyoipG-gBQiQ7MAY8oaY70NRdYun3ynjOo7Rnt-26NhHCMlgp3uefO7PzbUxZtNgY8SuVWvFdT8nhDcaxG4WM8EVn9PwH5cJchCgayEDSgGudn_7DKQ8L8FRNmpvcvVha1vLnarQ_8FVmrfvV10CLnB-UrKLmSNwn_BB_NWLv11QyO2kwQ2ErKzQZYawJz1yEClCIdsJw",
    primary: true,
  },
  {
    year: "1995",
    title: "First Graduating Class",
    description: "A decade of hard work culminates in our first graduating class achieving 100% college acceptance rates to top regional universities.",
    icon: "school",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3qpPYLWxJHgEUjLypDS9smHD0LQxvgdxR2mpu9hXOEgCaZR4KbMqJ3VJWyMonrY-BlzD7HoH_LTRYHpHKLBkbQpKTFuqbHuUwvlfuiCg3VXzShSCqVa70s9Ldstagyey_TqM_PieuvP4GJmV0laqjlPVWepgBl-SSs7EvJDd0hSOYY9w8M3oiN0_u8WztKyZfnpO9sI65R3yxpmkfZjuFOmVhNVYsiAcfRTStmOZ4CuyvBm4vUrpL9rCYJ2A2gxnvIdio9AdfuQ",
    primary: false,
    reverse: true,
  },
  {
    year: "2005",
    title: "Campus Expansion",
    description: "The new Science & Technology wing is unveiled, featuring state-of-the-art labs. This marked our shift towards a STEM-focused curriculum.",
    icon: "biotech",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw",
    primary: false,
  },
  {
    year: "2015",
    title: "A Decade of Growth",
    description: "By 2015, our student body grew to over 500 active students. We introduced the 1:1 iPad program, ensuring every student has the tools to succeed in a digital world.",
    icon: "trending_up",
    primary: false,
    reverse: true,
    showChart: true,
  },
  {
    year: "Today",
    title: "Global Community",
    description: "Today, World Mission High School is a vibrant hub of culture and innovation. Our students participate in international exchange programs and lead community service initiatives city-wide.",
    icon: "public",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr8bcfimV2u6qsu0Pu3sRUyW5vpxTqY9txwJubSoi-42MAKmXJ5Bg0gTFvLXVyfu5uKH4zV5VT4Qfvelvf0H80ZJNPnyBvzWxM7x_vCeZik05mzsjuUZDoRL-95ahb7scyDhpsBPPqtlKlOqnDu7fakKNBep0PFU-qIIWAtyxP9ZxEN1wLhlOkseu2uffMuwLw7cnaZXBqDqQZadYWuXYi-qgtVw_zvUbM--cvj2ktXGno3CmnanKyOZHzfO14-7ZRrlFT2Bplpg",
    primary: true,
  },
];

export default function HistoryPage() {
  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col overflow-x-hidden">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section 
          className="relative h-[500px] w-full bg-cover bg-center flex items-center justify-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(17, 22, 33, 0.7), rgba(17, 22, 33, 0.6)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuC9Wug-kjEZqc7ayOnUWUyGjlKX_eRIsixzSPYWOWIiLjOBfyCGTJMWWIFlNZA1fvSbf_wmzmfKUlR5r4nex0SoeZShuicZNKhf2WSoRuIdjBBQ2WzrdL5HSzk7VziXgXFDO1J9fOsSws57O4LGMpfwNIUG4hC5BElBHJH_PE_YE05b2EQDz5MLFp8UdenpOqf-GYXtTYiMb0K1Ma8nrrFGytF7lGN9o1yu5eE1WVY58qemVVB2K2A6WcWRWKAJ-04wc8YNsx54eQ')` 
          }}
        >
          <div className="text-center px-4 max-w-4xl animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
              Est. 1985
            </span>
            <h1 className="text-white text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6">
              Building a Legacy of <br /><span className="text-blue-300">Excellence</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto">
              From a humble classroom of 50 students to a global community of innovators. This is our story.
            </p>
          </div>
        </section>

        {/* Founding Story Block */}
        <section className="py-20 px-4 md:px-10 bg-white">
          <div className="max-w-[960px] mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2 text-[#194cb3] font-bold uppercase tracking-wide text-sm">
                <span className="h-px w-8 bg-[#194cb3]" />
                The Beginning
              </div>
              <h2 className="text-slate-900 text-3xl md:text-4xl font-bold leading-tight">
                Rooted in Vision, <br />Grounded in Faith.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Founded in 1985 by Dr. Samuel Richards, World Mission High School began with a simple yet profound vision: to provide holistic education that nurtures not just the mind, but the character of every student.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                Starting in a small rented community center with just 50 eager students and 5 dedicated teachers, we laid the foundation for what would become a beacon of academic excellence.
              </p>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-[#194cb3] translate-x-3 translate-y-3 rounded-lg opacity-20 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
              <img 
                alt="Vintage photo of the first school building in 1985" 
                className="relative rounded-lg shadow-lg w-full object-cover aspect-[4/3] sepia hover:sepia-0 transition-all duration-300" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlLfAiM4xJvRwEKNpWiskFIA0ytU3jHYhwJaZs0ZOGu0c_G_5wVCZG_vMDJlLGpHn258LcI4QrqQZQzr44Dn-Bkmw8FpfYC3kh8CzeeTkvFod48NGA9-GxbVZP_LTKbnV9ymzRfnwE33gc4N33TRhjyLF33nqDZnHrXGpBcogMVkSS0-PtysX617N2L9TMb7qzwp90aNh21rRug-4jumV0LVRhnqDBCcd4SiOKIFdOuiDf601Oh7XFojgXKLH7GosJOv1RYykPzg"
              />
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold shadow-sm">
                Circa 1985
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 px-4 md:px-10 bg-[#f8f9fb] relative overflow-hidden">
          <div className="max-w-5xl mx-auto relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-300 -translate-x-1/2 z-0" />
            <div className="md:hidden absolute top-0 bottom-0 left-5 w-0.5 bg-slate-300 z-0" />
            
            {timelineData.map((item, index) => (
              <div key={item.year} className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 items-center group">
                {/* Content - alternating sides */}
                <div className={`${item.reverse ? 'order-3 md:order-1' : 'md:text-right order-3 md:order-1'} pl-12 md:pl-0 ${item.reverse ? 'md:pr-12' : 'md:pr-12'}`}>
                  {!item.reverse ? (
                    <>
                      <h3 className="text-[#194cb3] text-4xl font-black mb-2">{item.year}</h3>
                      <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </>
                  ) : item.showChart ? (
                    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                      <h5 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-wider">Student Population Growth</h5>
                      <div className="flex items-end justify-between h-40 gap-2">
                        {[30, 45, 60, 75, 95].map((height, i) => (
                          <div 
                            key={i} 
                            className={`w-full rounded-t-sm relative group cursor-pointer ${i === 4 ? 'bg-[#194cb3] shadow-lg shadow-blue-500/20' : ''}`} 
                            style={{ height: `${height}%`, backgroundColor: i === 4 ? '#194cb3' : `rgb(${200-i*30}, ${210-i*20}, 255)` }} 
                          >
                            <div className={`absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold transition-opacity ${i === 4 ? 'opacity-100 text-[#194cb3]' : 'opacity-0 group-hover:opacity-100'}`}>
                              {['1985', '1995', '2005', '2015', 'Now'][i]}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between mt-2 text-xs text-gray-400 font-mono">
                        <span>&apos;85</span><span>&apos;95</span><span>&apos;05</span><span>&apos;15</span><span>&apos;24</span>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-lg overflow-hidden shadow-md h-48 md:h-64 w-full bg-gray-200 relative">
                      <img alt={item.title} className="w-full h-full object-cover sepia hover:sepia-0 transition-all duration-500" src={item.image} />
                    </div>
                  )}
                </div>

                {/* Center Icon */}
                <div className={`absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full ${item.primary ? 'bg-[#194cb3] text-white' : 'bg-white text-[#194cb3]'} border-4 ${item.primary ? 'border-white' : 'border-[#194cb3]'} flex items-center justify-center shadow-lg z-20 order-2`}>
                  <Icon name={item.icon} className="text-sm" />
                </div>

                {/* Other side content */}
                <div className={`${item.reverse ? 'order-1 md:order-2 pl-12 md:pl-12' : 'order-1 md:order-2 pl-12 md:pl-12'}`}>
                  {item.reverse ? (
                    <>
                      <h3 className="text-[#194cb3] text-4xl font-black mb-2">{item.year}</h3>
                      <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </>
                  ) : (
                    <div className="rounded-lg overflow-hidden shadow-md h-48 md:h-64 w-full bg-gray-200 relative">
                      <img alt={item.title} className="w-full h-full object-cover sepia hover:sepia-0 transition-all duration-500" src={item.image} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-[#194cb3] text-white">
          <div className="max-w-[960px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: "history_edu", value: "39", label: "Years of Excellence" },
              { icon: "school", value: "12k+", label: "Alumni" },
              { icon: "trophy", value: "150+", label: "Championships" },
              { icon: "groups", value: "500+", label: "Current Students" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-2">
                <Icon name={stat.icon} className="text-4xl opacity-80" />
                <h3 className="text-3xl font-bold">{stat.value}</h3>
                <p className="text-sm opacity-80 uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
            <h2 className="text-slate-900 text-3xl md:text-4xl font-bold leading-tight">Be Part of Our History</h2>
            <p className="text-gray-600 text-lg">
              Join a community that honors the past while building the future. Applications for the next academic year are now open.
            </p>
            <div className="flex gap-4 mt-4">
              <Link href="/admissions">
                <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-[#194cb3] text-white text-base font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all hover:-translate-y-1">
                  Apply Now
                </button>
              </Link>
              <Link href="/contact">
                <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-transparent border border-gray-300 text-slate-900 text-base font-medium hover:bg-gray-50 transition-colors">
                  Visit Campus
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
