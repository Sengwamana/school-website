"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Material Symbol Icon component
function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

const galleryItems = [
  { id: 1, title: "Science Fair 2026", category: "Events", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw" },
  { id: 2, title: "Computer Lab", category: "Campus", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXsDcI18uP-OxA3vr-aoUWyHzjILDAvLnrAGWdy4JVzvgri7XSs_RHt2pJbk25hHkPafyshau_p0q_PKPcnFji90Uui5geYfVg797XNNRUBQFXRfJoeL-o3q28Hg-loLlrrhHgLmOHmxQbu5m9yyW64TPFGiQw6Q_QAXjXjHGOiX88OqwBIr2R3TuEFuuPyCW5OIZxXtCOEKFyX-qbyXElj0zwJ8mUEm_yA43HxyHLEkCtOv1bG6suEWQHYs4E7vSYAuprAak1HA" },
  { id: 3, title: "Graduation Ceremony", category: "Events", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9Wug-kjEZqc7ayOnUWUyGjlKX_eRIsixzSPYWOWIiLjOBfyCGTJMWWIFlNZA1fvSbf_wmzmfKUlR5r4nex0SoeZShuicZNKhf2WSoRuIdjBBQ2WzrdL5HSzk7VziXgXFDO1J9fOsSws57O4LGMpfwNIUG4hC5BElBHJH_PE_YE05b2EQDz5MLFp8UdenpOqf-GYXtTYiMb0K1Ma8nrrFGytF7lGN9o1yu5eE1WVY58qemVVB2K2A6WcWRWKAJ-04wc8YNsx54eQ" },
  { id: 4, title: "Sports Day", category: "Sports", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlLfAiM4xJvRwEKNpWiskFIA0ytU3jHYhwJaZs0ZOGu0c_G_5wVCZG_vMDJlLGpHn258LcI4QrqQZQzr44Dn-Bkmw8FpfYC3kh8CzeeTkvFod48NGA9-GxbVZP_LTKbnV9ymzRfnwE33gc4N33TRhjyLF33nqDZnHrXGpBcogMVkSS0-PtysX617N2L9TMb7qzwp90aNh21rRug-4jumV0LVRhnqDBCcd4SiOKIFdOuiDf601Oh7XFojgXKLH7GosJOv1RYykPzg" },
  { id: 5, title: "Library", category: "Campus", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3qpPYLWxJHgEUjLypDS9smHD0LQxvgdxR2mpu9hXOEgCaZR4KbMqJ3VJWyMonrY-BlzD7HoH_LTRYHpHKLBkbQpKTFuqbHuUwvlfuiCg3VXzShSCqVa70s9Ldstagyey_TqM_PieuvP4GJmV0laqjlPVWepgBl-SSs7EvJDd0hSOYY9w8M3oiN0_u8WztKyZfnpO9sI65R3yxpmkfZjuFOmVhNVYsiAcfRTStmOZ4CuyvBm4vUrpL9rCYJ2A2gxnvIdio9AdfuQ" },
  { id: 6, title: "Community Outreach", category: "Community", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr8bcfimV2u6qsu0Pu3sRUyW5vpxTqY9txwJubSoi-42MAKmXJ5Bg0gTFvLXVyfu5uKH4zV5VT4Qfvelvf0H80ZJNPnyBvzWxM7x_vCeZik05mzsjuUZDoRL-95ahb7scyDhpsBPPqtlKlOqnDu7fakKNBep0PFU-qIIWAtyxP9ZxEN1wLhlOkseu2uffMuwLw7cnaZXBqDqQZadYWuXYi-qgtVw_zvUbM--cvj2ktXGno3CmnanKyOZHzfO14-7ZRrlFT2Bplpg" },
  { id: 7, title: "TVET Workshop", category: "Academics", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAi_pWuyvZbrYb1dEdY9NY-aJI1SDCgg2z1XVDU_zjAKeGLTweRFbdOAxCo8lNuSZR-AJk3hO16p81rYLn6TCUGGL1z-qUQqS6Dtnx0vb3f80EnepmeSuyaHYXAcTIdZcWoT2kC5s5tKSTYMTgxmuGJ5e9AJzs-0yjNBs9XsNmZdnoWqG4w2Q9WGjktEXs_zcfwilK3UIrhG_fcFQ6EFecknbJgvO-1P-bnzgMjekHTwE51NyNDYHVHIpj5-GwCBZkwRp7Q5830Ow" },
  { id: 8, title: "School Assembly", category: "Campus", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSay0eqmMqiqMYtVaLd6JcYzfu9rToc4Qw_RWtUo5iTPlLtWpRLR-2FBVNLaPYGoxujTyoipG-gBQiQ7MAY8oaY70NRdYun3ynjOo7Rnt-26NhHCMlgp3uefO7PzbUxZtNgY8SuVWvFdT8nhDcaxG4WM8EVn9PwH5cJchCgayEDSgGudn_7DKQ8L8FRNmpvcvVha1vLnarQ_8FVmrfvV10CLnB-UrKLmSNwn_BB_NWLv11QyO2kwQ2ErKzQZYawJz1yEClCIdsJw" },
  { id: 9, title: "Chemistry Lab", category: "Academics", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjJqniizuBK7jp5yv4_YTgMsFFM_PmNpvZaO2bEEgY2zPcOkxytC62sued4ws7rEtwjKBb00IjyNGZq6bmJoH01fGHSVFojpVAR_FGryxVUlTtrv9DfBsDchGFwxS4iHv8aH9mEkU1KkWQe3j6Lw5RSdHdfDY47vIdffdvzPijxbgUxW4bIMH_vGF4edP1geNQBQTswv2l1P7cm4STQDr4zPCebJBmT-c8pxjgwxLdHmBXHdHVPUhTLaDfS4LLeWwmoUMSGvpybw" },
  { id: 10, title: "Basketball Match", category: "Sports", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlLfAiM4xJvRwEKNpWiskFIA0ytU3jHYhwJaZs0ZOGu0c_G_5wVCZG_vMDJlLGpHn258LcI4QrqQZQzr44Dn-Bkmw8FpfYC3kh8CzeeTkvFod48NGA9-GxbVZP_LTKbnV9ymzRfnwE33gc4N33TRhjyLF33nqDZnHrXGpBcogMVkSS0-PtysX617N2L9TMb7qzwp90aNh21rRug-4jumV0LVRhnqDBCcd4SiOKIFdOuiDf601Oh7XFojgXKLH7GosJOv1RYykPzg" },
  { id: 11, title: "Art Exhibition", category: "Events", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3qpPYLWxJHgEUjLypDS9smHD0LQxvgdxR2mpu9hXOEgCaZR4KbMqJ3VJWyMonrY-BlzD7HoH_LTRYHpHKLBkbQpKTFuqbHuUwvlfuiCg3VXzShSCqVa70s9Ldstagyey_TqM_PieuvP4GJmV0laqjlPVWepgBl-SSs7EvJDd0hSOYY9w8M3oiN0_u8WztKyZfnpO9sI65R3yxpmkfZjuFOmVhNVYsiAcfRTStmOZ4CuyvBm4vUrpL9rCYJ2A2gxnvIdio9AdfuQ" },
  { id: 12, title: "Tree Planting", category: "Community", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr8bcfimV2u6qsu0Pu3sRUyW5vpxTqY9txwJubSoi-42MAKmXJ5Bg0gTFvLXVyfu5uKH4zV5VT4Qfvelvf0H80ZJNPnyBvzWxM7x_vCeZik05mzsjuUZDoRL-95ahb7scyDhpsBPPqtlKlOqnDu7fakKNBep0PFU-qIIWAtyxP9ZxEN1wLhlOkseu2uffMuwLw7cnaZXBqDqQZadYWuXYi-qgtVw_zvUbM--cvj2ktXGno3CmnanKyOZHzfO14-7ZRrlFT2Bplpg" },
];

const categories = ["All", "Campus", "Events", "Sports", "Academics", "Community"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = activeCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-[#f6f6f8] min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-[#194cb3] py-12 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <h1 className="text-white text-3xl md:text-4xl font-bold mb-2">Photo Gallery</h1>
            <p className="text-blue-100">Explore life at World Mission High School</p>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="bg-white border-b border-slate-200 sticky top-[73px] z-40 py-4 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-[#194cb3] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12 px-4 md:px-10">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <div 
                  key={item.id} 
                  className="group relative aspect-square rounded-xl overflow-hidden bg-slate-100 cursor-pointer"
                  onClick={() => setSelectedImage(item)}
                >
                  <img 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <span className="text-xs px-2 py-1 rounded bg-white/20 text-white backdrop-blur-sm">
                        {item.category}
                      </span>
                      <h3 className="text-white font-bold mt-2">{item.title}</h3>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#194cb3]">
                      <Icon name="zoom_in" className="text-xl" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {selectedImage && (
          <div 
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <Icon name="close" className="text-2xl" />
            </button>
            <div className="max-w-4xl max-h-[80vh] relative" onClick={e => e.stopPropagation()}>
              <img 
                alt={selectedImage.title} 
                className="w-full h-full object-contain rounded-xl"
                src={selectedImage.image}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl">
                <span className="text-xs px-2 py-1 rounded bg-white/20 text-white backdrop-blur-sm">
                  {selectedImage.category}
                </span>
                <h3 className="text-white text-xl font-bold mt-2">{selectedImage.title}</h3>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
