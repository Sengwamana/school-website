import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component for cleaner code
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#f6f6f8]">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-slate-900">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/videos/hero-campus-poster.jpg"
            >
              <source src="/videos/hero-campus.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-[#194cb3]/90 to-[#194cb3]/40 mix-blend-multiply" />
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative flex min-h-[500px] flex-col items-center justify-center gap-6 px-4 py-16 text-center sm:px-12">
              <div className="flex flex-col gap-4 max-w-3xl">
                <span className="text-[#f59e0b] text-sm font-bold uppercase tracking-wider">Est. 1985</span>
                <h1 className="text-white text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Welcome to World Mission High School
                </h1>
                <p className="text-slate-100 text-lg sm:text-xl font-light max-w-2xl mx-auto opacity-90">
                  Empowering Leaders of Tomorrow through academic excellence, character building, and global perspectives.
                </p>
              </div>
              <div className="mt-4 flex flex-col sm:flex-row gap-4 w-full justify-center">
                <button className="inline-flex h-12 items-center justify-center rounded-lg bg-[#f59e0b] px-8 text-base font-bold text-slate-900 shadow-lg hover:bg-yellow-400 hover:scale-105 transition-all duration-200">
                  Take a Tour
                </button>
                <button className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 text-base font-bold text-white hover:bg-white/20 transition-all duration-200">
                  Virtual Visit
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Highlights Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4 relative inline-block">
                Key Highlights
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#f59e0b] rounded-full opacity-60" />
              </h2>
              <p className="text-slate-600 text-lg">
                Discover what makes our community unique and why students thrive here.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: "school", title: "Academic Excellence", desc: "Our rigorous curriculum is designed to challenge and inspire, preparing students for top-tier universities worldwide." },
                { icon: "spa", title: "Holistic Growth", desc: "We focus on the complete development of every student—intellectually, physically, socially, and spiritually." },
                { icon: "public", title: "Global Community", desc: "Connect with peers from diverse backgrounds and develop a global perspective through our international exchange programs." },
              ].map((item) => (
                <div key={item.title} className="group relative flex flex-col gap-4 rounded-xl border border-slate-200 bg-[#f6f6f8] p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#194cb3]/10 text-[#194cb3] group-hover:bg-[#194cb3] group-hover:text-white transition-colors duration-300">
                    <Icon name={item.icon} className="text-[32px]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Virtual Tour Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="w-full lg:w-3/5 relative group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-video bg-slate-900">
                  <img 
                    alt="Aerial view of World Mission High School campus" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-60" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuUHtF85mHOqqzQilIH4u2iSsCI5WI-zg8D5PWUEE1wzZTHCThlsi9bioAmUZWv5zDsvObfKZT5AnuycHKSEtB-q5d4Mlo2LtuXM3UkWc2s302raDlAetlOUN92qwvujc8lCzClzPMNivPpb-Ev_1jXci2c67jUFXFPbWxEvNFwqh4TETMwQ0uFNA2epK8T1HfVQ64MXoCtFvnhyokMtIx0ZKGQWT4eYd6IgqT8HYV8gpf3tSdtVGXfFnjlkYpoaLBij3spdJqsA"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-[#f59e0b] text-slate-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Icon name="play_arrow" className="text-[48px] ml-1" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-2/5 flex flex-col justify-center">
                <span className="text-[#194cb3] font-bold tracking-wider text-sm uppercase mb-2">Virtual Tour</span>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Experience Our Campus</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Take a digital walk through our state-of-the-art facilities. From cutting-edge science laboratories to our expansive sports complex, see where our students learn, play, and grow every day.
                </p>
                <div className="space-y-6">
                  {[
                    { icon: "science", title: "Modern Science Labs", desc: "Fully equipped physics, chemistry, and biology laboratories." },
                    { icon: "sports_soccer", title: "Sports Complex", desc: "Olympic-sized pool, football field, and indoor gymnasium." },
                    { icon: "church", title: "Peaceful Chapel", desc: "A serene space for reflection and spiritual growth." },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#194cb3]/10 flex items-center justify-center text-[#194cb3]">
                        <Icon name={item.icon} className="text-2xl" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h4>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Principal's Welcome Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="mx-auto max-w-7xl rounded-2xl bg-white p-6 md:p-12 shadow-sm border border-slate-100">
            <div className="flex flex-col lg:flex-row gap-10 items-center">
              <div className="w-full lg:w-1/2 relative">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl shadow-lg relative z-10">
                  <img 
                    alt="Professional portrait of the school principal smiling" 
                    className="h-full w-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZLSu-EVMgLmdOFOXk4KKFm_PHLbGWWV8KfTkG7xsoZu6S9PlVHwDQhzKQ5-pgWokyZRs3O5Y69yZJUam8vVQ14EUCl1jWzDsREdfRm_WVAitM_jmHoYltGy8cUl5tF1VyD69_s6Js6AdPYaoxPYqWmVt2JdhDaOFV8dWyeJB3610kH-3YYJn43jjTdBoBoUppyxqygUICqMK7mpX320ddKhuBtKOW_G-l4_1dbZZTaxaxDw-aMcatLJynvcnm_6TcFeQmD8HWbQ"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#f59e0b] rounded-xl -z-0 hidden lg:block" />
              </div>
              <div className="w-full lg:w-1/2 flex flex-col gap-6">
                <div>
                  <span className="text-[#194cb3] font-bold tracking-wider text-sm uppercase mb-2 block">Leadership</span>
                  <h2 className="text-3xl font-bold text-slate-900 leading-tight">Principal&apos;s Welcome</h2>
                </div>
                <div className="prose prose-lg text-slate-600">
                  <p>
                    &quot;Welcome to World Mission High School. We are dedicated to fostering a nurturing environment where every student can thrive academically, socially, and spiritually. Our commitment goes beyond textbooks; we aim to mold compassionate leaders ready to serve the world.&quot;
                  </p>
                  <p className="mt-4 font-medium text-slate-900">
                    — Dr. Sarah Jenkins, Principal
                  </p>
                </div>
                <div className="pt-2">
                  <button className="group flex items-center gap-2 text-[#194cb3] font-bold text-sm hover:text-[#194cb3]/80 transition-colors">
                    Read Full Message
                    <Icon name="arrow_forward" className="text-[18px] group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Events Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="mx-auto max-w-7xl">
            <div className="flex justify-between items-end mb-10">
              <div>
                <span className="text-[#f59e0b] font-bold tracking-wider text-sm uppercase mb-2 block">Calendar</span>
                <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Upcoming Events</h2>
              </div>
              <Link href="#" className="hidden sm:flex items-center gap-1 text-[#194cb3] font-medium hover:underline">
                View Calendar <Icon name="arrow_forward" className="text-sm" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { day: "15", month: "Oct", title: "Inter-School Sports Day", desc: "Annual athletics competition hosting 10 regional schools at our main stadium.", time: "09:00 AM - 04:00 PM" },
                { day: "22", month: "Oct", title: "Science Fair Exhibition", desc: "Showcasing innovative student projects in physics, chemistry, and biology.", time: "10:00 AM - 02:00 PM" },
                { day: "05", month: "Nov", title: "Parent-Teacher Meeting", desc: "Semester progress review meetings for grades 9 through 12.", time: "08:00 AM - 12:00 PM" },
              ].map((event) => (
                <div key={event.title} className="flex bg-slate-50 border border-slate-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-[#194cb3]/5 p-6 flex flex-col items-center justify-center min-w-[100px] border-r border-slate-100">
                    <Icon name="calendar_month" className="text-[#194cb3] text-3xl mb-1" />
                    <span className="text-2xl font-bold text-slate-900">{event.day}</span>
                    <span className="text-sm font-medium text-slate-500 uppercase">{event.month}</span>
                  </div>
                  <div className="p-5 flex flex-col justify-center">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1">{event.title}</h3>
                    <p className="text-slate-600 text-sm mb-3 line-clamp-2">{event.desc}</p>
                    <span className="text-xs font-semibold text-[#f59e0b] uppercase tracking-wide">{event.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest News Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <span className="text-[#194cb3] font-bold tracking-wider text-sm uppercase mb-2 block">Our Stories</span>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Latest News &amp; Achievements</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCB8nFbFMacRaXfeDq4HdbCviGWkJbj9qJJ1Hd-KvS3R2eDyQQjSHYCX74x-N-3_F9xRcYw09ZIb3apHWWxEEcQvov5M5-TB4lPVbC_8iqu0F3ShyHz5iYE3rJs6pBBUulI4iJhDQq4t1wbR_As1DdbzzbVv0ERi03IwZc3V3EKqQa6RAJ_6keRw0e3Ao0IfnPNJPL75TXnXm2FAbEV1GpMqbXfOKHOt3RJlPhxWOkM81lHR5f5wCMXql0RJj7YmQiq7FZZXRmbmw",
                  category: "Academic", catColor: "bg-[#194cb3]",
                  time: "2 days ago",
                  title: "Class of 2023 Achieves Record College Placements",
                  desc: "Over 90% of our graduating seniors have received acceptance letters from their top-choice universities."
                },
                { 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOm-oWMmHJzKINSK5qz9DY5qHjFycpYA6AuNO1bb2zZZMr7EESXgxp3IXPsKveYHOjUvVsZJic7cb1QIOxZUHERVBn0_G64yB2raTMXEmoFJL4LGbprzkf6W-xAXFeCgMX29k_TUSRAwVJuYJGS3bfRRyN_j2rVodZ7mw3wR0XVRQ3t3nbJraFFW98-a687r4Kqlj_Fyoy-8_eQAr0t28-28POIQS_u9xg4Y17fGMnxwB_ka073ApM_ov3mbluIPE_wVBwMiv30Q",
                  category: "Innovation", catColor: "bg-[#f59e0b] text-slate-900",
                  time: "1 week ago",
                  title: "Robotics Team Wins National Championship",
                  desc: "The WMHS 'CyberEagles' took home the gold medal at the National High School Robotics Competition this weekend."
                },
                { 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuByxkX4yA0pz0A5MVfwO8PF2bfrie0me1bXRPidbGhH0gSWcCK7QPwYmqygKXZ99moktLvPzvQM9r7LgsbgdkY4Bgp20E_9DT6nHwugq_hV-7zO6Z6Vt__CNtchm7S89a-J08_jWmDZ47NWPNfsUftgLurIXfqlXnq3-GdCrd_yk94ypJfl3Twl2CnPM4XFOlcOHBkSBSet-AZSXkAnTTvHNSp8m42dxkgjgD-ewTFXOaCC3tMdvle5FxmRkZF4AHKqeTqy_Ms0lw",
                  category: "Community", catColor: "bg-green-600",
                  time: "2 weeks ago",
                  title: "Students Lead Local Environmental Initiative",
                  desc: "Our environmental club planted over 500 trees in the local community park as part of Earth Day celebrations."
                },
              ].map((article) => (
                <article key={article.title} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      alt={article.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      src={article.img}
                    />
                    <div className={`absolute top-4 left-4 ${article.catColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {article.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                      <Icon name="schedule" className="text-[16px]" />
                      <span>{article.time}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-[#194cb3] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-3">{article.desc}</p>
                    <Link href="#" className="inline-flex items-center text-[#194cb3] font-bold text-sm hover:underline">
                      Read More <Icon name="arrow_forward" className="text-[16px] ml-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#eef3ff]">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <span className="text-[#194cb3] font-bold tracking-wider text-sm uppercase mb-2 block">Testimonials</span>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Voices of Our Community</h2>
              <p className="text-slate-600 text-lg">
                Hear from the parents, alumni, and students who make World Mission High School special.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
              {[
                { 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkoD_XG_kvguMW4X47lkF_XH6CUwZuVvdebZAuUCaNhB8lnLse0MHRVj21RSr664Lh1NabgFYtu7mV11qQNpw62YbvkV145ttakuPPohdc7rlCUyl3EGnJs0a-jjSgJzH_325OU4WEfds2bwUGjU7YfoAhUFzPa_VUU4LAdxPB6GMgCh_QVB3oIk4RL4nnr1LwOnTLHsiG1u_8zNBIvF_ZUZA3V83X0EfjSwsPyhtKywNTRi5HMcjx5jqXDoduiAyzy55hNtLolg",
                  name: "Elena Rodriguez", role: "Class of 2018",
                  quote: "The guidance I received at WMHS was instrumental in shaping my career path. The teachers didn't just teach subjects; they taught us how to think critically and lead with compassion."
                },
                { 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6Co2uuNCOddp-o_3hFvFOd6WQITol0K15BPMCRES-0RAoHYakm1WRQ9ug5EX_LSZUyrJpRdePbDB7XpzSW8VfF6MkFKTYzQSuALDsAeNMlaW___ECojhfCXzoMALtRuUBBrD3UdOMKFwmlkhF6EbJtS00Y1P7laggBYlnAEWjuxjDuSnk55ks0X3cyzM6KekPeLkt-WehiDAwq4gkovvKKTc4sZv4GLn8As4Vnm6mHIiT9B9Wrbgz_12MBRZEyRRuCc1uRTEXmQ",
                  name: "Michael Chang", role: "Parent of Form 2 Student",
                  quote: "We've seen tremendous growth in our son's confidence since he joined. The supportive community and focus on character development gives us peace of mind every day."
                },
                { 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmeTXQacT1Bcugu_Yh4FTdin95cbVIlCWXtqOFz3zk5__uUl9xUDk8FASaiz0IOpca10Upx37s13xllfQ8YOfmO5Xdx9E93GRhbBmBUFvl2E7e-XixKZZPlgkqdsw6KR8VnREjalmu-jMG_6QqLbRkOVVmbjWmQTeSscYYWpupjUCW1CaVz2guf_2wDZGru7B6W-Bjzr6m6ujFQFRQEdkm1sg0eSSTWbzM3iuGzx1PZuARBLG-U4od9ShD04CVWRYr2dlRUW6Xpg",
                  name: "Sarah Johnson", role: "Student Council President",
                  quote: "Being part of the student council has taught me leadership skills I'll use for life. WMHS is more than a school; it's a family where everyone's voice truly matters."
                },
              ].map((testimonial) => (
                <div key={testimonial.name} className="relative bg-white rounded-xl p-8 shadow-md border border-slate-100 flex flex-col h-full">
                  <div className="absolute top-6 right-6 text-[#f59e0b] opacity-30">
                    <span className="text-6xl font-serif leading-none">&quot;</span>
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-[#194cb3]/20">
                      <img alt={testimonial.name} className="h-full w-full object-cover" src={testimonial.img} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">{testimonial.name}</h4>
                      <span className="text-[#194cb3] text-sm font-medium">{testimonial.role}</span>
                    </div>
                  </div>
                  <blockquote className="flex-grow">
                    <p className="font-serif italic text-slate-600 text-lg leading-relaxed">
                      &quot;{testimonial.quote}&quot;
                    </p>
                  </blockquote>
                </div>
              ))}
            </div>
            <div className="text-center">
              <button className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-[#194cb3] text-[#194cb3] hover:bg-[#194cb3] hover:text-white transition-colors duration-200 px-8 text-base font-bold">
                Read All Success Stories
              </button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-[#194cb3] py-16 px-4">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x divide-white/20">
              {[
                { value: "1500+", label: "Students Enrolled" },
                { value: "50+", label: "Expert Faculty" },
                { value: "98%", label: "Graduation Rate" },
                { value: "15+", label: "TVET Programs" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center p-4">
                  <span className="text-4xl md:text-5xl font-black text-[#f59e0b] mb-2">{stat.value}</span>
                  <span className="text-white text-base md:text-lg font-medium tracking-wide">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#194cb3] overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
          <div className="relative mx-auto max-w-4xl text-center z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-6 tracking-tight">
              Join Our Vibrant Community
            </h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
              Ready to take the next step towards a brighter future? Apply now for the upcoming academic year or check the status of your admission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/admissions">
                <button className="w-full sm:w-auto min-w-[160px] h-12 rounded-lg bg-[#f59e0b] text-slate-900 font-bold text-base hover:bg-yellow-400 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
                  Apply Now
                </button>
              </Link>
              <Link href="/academics/results">
                <button className="w-full sm:w-auto min-w-[160px] h-12 rounded-lg bg-white text-[#194cb3] font-bold text-base hover:bg-blue-50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
                  Check Results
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
