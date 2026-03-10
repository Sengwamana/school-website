import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const newsItems = [
  {
    id: 1,
    title: "WMHS Students Excel at National Science Fair",
    excerpt: "Our senior students swept the top three places at the 2026 National Science Fair with innovative projects in renewable energy and AI.",
    category: "Achievements",
    date: "Feb 5, 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw",
    featured: true,
  },
  {
    id: 2,
    title: "New Computer Lab Opens for TVET Students",
    excerpt: "State-of-the-art facility with 50 workstations will support our growing Computer Science and IT programs.",
    category: "Campus",
    date: "Jan 28, 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXsDcI18uP-OxA3vr-aoUWyHzjILDAvLnrAGWdy4JVzvgri7XSs_RHt2pJbk25hHkPafyshau_p0q_PKPcnFji90Uui5geYfVg797XNNRUBQFXRfJoeL-o3q28Hg-loLlrrhHgLmOHmxQbu5m9yyW64TPFGiQw6Q_QAXjXjHGOiX88OqwBIr2R3TuEFuuPyCW5OIZxXtCOEKFyX-qbyXElj0zwJ8mUEm_yA43HxyHLEkCtOv1bG6suEWQHYs4E7vSYAuprAak1HA",
    featured: false,
  },
  {
    id: 3,
    title: "Partnership with MTN for Digital Learning",
    excerpt: "MTN Rwanda to provide free internet access and digital literacy training for all WMHS students.",
    category: "Partnerships",
    date: "Jan 20, 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9Wug-kjEZqc7ayOnUWUyGjlKX_eRIsixzSPYWOWIiLjOBfyCGTJMWWIFlNZA1fvSbf_wmzmfKUlR5r4nex0SoeZShuicZNKhf2WSoRuIdjBBQ2WzrdL5HSzk7VziXgXFDO1J9fOsSws57O4LGMpfwNIUG4hC5BElBHJH_PE_YE05b2EQDz5MLFp8UdenpOqf-GYXtTYiMb0K1Ma8nrrFGytF7lGN9o1yu5eE1WVY58qemVVB2K2A6WcWRWKAJ-04wc8YNsx54eQ",
    featured: false,
  },
  {
    id: 4,
    title: "Annual Sports Day Highlights",
    excerpt: "Record-breaking performances as over 500 students compete in track and field, football, and volleyball.",
    category: "Sports",
    date: "Jan 15, 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlLfAiM4xJvRwEKNpWiskFIA0ytU3jHYhwJaZs0ZOGu0c_G_5wVCZG_vMDJlLGpHn258LcI4QrqQZQzr44Dn-Bkmw8FpfYC3kh8CzeeTkvFod48NGA9-GxbVZP_LTKbnV9ymzRfnwE33gc4N33TRhjyLF33nqDZnHrXGpBcogMVkSS0-PtysX617N2L9TMb7qzwp90aNh21rRug-4jumV0LVRhnqDBCcd4SiOKIFdOuiDf601Oh7XFojgXKLH7GosJOv1RYykPzg",
    featured: false,
  },
  {
    id: 5,
    title: "February Term Calendar Released",
    excerpt: "Important dates for mid-term exams, parent-teacher meetings, and upcoming events.",
    category: "Announcements",
    date: "Jan 10, 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3qpPYLWxJHgEUjLypDS9smHD0LQxvgdxR2mpu9hXOEgCaZR4KbMqJ3VJWyMonrY-BlzD7HoH_LTRYHpHKLBkbQpKTFuqbHuUwvlfuiCg3VXzShSCqVa70s9Ldstagyey_TqM_PieuvP4GJmV0laqjlPVWepgBl-SSs7EvJDd0hSOYY9w8M3oiN0_u8WztKyZfnpO9sI65R3yxpmkfZjuFOmVhNVYsiAcfRTStmOZ4CuyvBm4vUrpL9rCYJ2A2gxnvIdio9AdfuQ",
    featured: false,
  },
  {
    id: 6,
    title: "Alumni Returns with Scholarship Fund",
    excerpt: "Class of 2015 graduate establishes annual scholarship for 10 underprivileged students.",
    category: "Community",
    date: "Jan 5, 2026",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr8bcfimV2u6qsu0Pu3sRUyW5vpxTqY9txwJubSoi-42MAKmXJ5Bg0gTFvLXVyfu5uKH4zV5VT4Qfvelvf0H80ZJNPnyBvzWxM7x_vCeZik05mzsjuUZDoRL-95ahb7scyDhpsBPPqtlKlOqnDu7fakKNBep0PFU-qIIWAtyxP9ZxEN1wLhlOkseu2uffMuwLw7cnaZXBqDqQZadYWuXYi-qgtVw_zvUbM--cvj2ktXGno3CmnanKyOZHzfO14-7ZRrlFT2Bplpg",
    featured: false,
  },
];

const categoryColors: Record<string, string> = {
  Achievements: "bg-green-100 text-green-700",
  Campus: "bg-blue-100 text-blue-700",
  Partnerships: "bg-purple-100 text-purple-700",
  Sports: "bg-orange-100 text-orange-700",
  Announcements: "bg-amber-100 text-amber-700",
  Community: "bg-pink-100 text-pink-700",
};

export default function NewsPage() {
  const featuredNews = newsItems.find(n => n.featured);
  const regularNews = newsItems.filter(n => !n.featured);

  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-[#194cb3] py-12 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <h1 className="text-white text-3xl md:text-4xl font-bold mb-2">News & Updates</h1>
            <p className="text-blue-100">Stay informed about what&apos;s happening at WMHS</p>
          </div>
        </section>

        {/* Featured Article */}
        {featuredNews && (
          <section className="py-12 px-4 md:px-10 bg-white border-b border-slate-200">
            <div className="max-w-[1200px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="aspect-video rounded-xl overflow-hidden bg-slate-100">
                  <img 
                    alt={featuredNews.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    src={featuredNews.image}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${categoryColors[featuredNews.category]}`}>
                      {featuredNews.category}
                    </span>
                    <span className="text-gray-500 text-sm">{featuredNews.date}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 hover:text-[#194cb3] transition-colors cursor-pointer">
                    {featuredNews.title}
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">{featuredNews.excerpt}</p>
                  <button className="flex items-center gap-2 text-[#194cb3] font-bold hover:gap-3 transition-all">
                    Read Full Article
                    <Icon name="arrow_forward" className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* News Grid */}
        <section className="py-12 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Recent Updates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularNews.map((news) => (
                <article key={news.id} className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="aspect-video overflow-hidden bg-slate-100">
                    <img 
                      alt={news.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={news.image}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${categoryColors[news.category]}`}>
                        {news.category}
                      </span>
                      <span className="text-gray-400 text-xs">{news.date}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2 group-hover:text-[#194cb3] transition-colors line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{news.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 px-4 bg-white border-t border-slate-200">
          <div className="max-w-2xl mx-auto text-center">
            <Icon name="mail" className="text-5xl text-[#194cb3]/50 mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-gray-600 mb-6">Get the latest news and updates delivered to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-grow px-4 py-3 rounded-lg border border-slate-300 focus:border-[#194cb3] focus:ring-2 focus:ring-[#194cb3]/20 outline-none transition-all"
              />
              <button 
                type="submit"
                className="px-6 py-3 bg-[#194cb3] text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
