import React, { useState, useEffect, useRef } from 'react';

// ═══════════════════════════════════════════════
// DATA CONSTANTS
// ═══════════════════════════════════════════════
const tripsData = [
  {
    id: 1,
    name: "MT. Gede Pangrango",
    duration: "1H1M",
    route: "Via Cibodas / Putri",
    desc: "Gunung api aktif bertipe stratovolcano yang terletak di Jawa Barat dan berada di dalam kawasan konservasi Taman Nasional.",
    price: "Rp 550.000",
    tags: ["Every Weekend", "Juni"],
    image: "/gunung/gunung-gede.jpg",
    popular: true,
    waText: "Halo+Admin+Ambara+Journey%0ASaya+tertarik+paket+Gunung+Gede+Pangrango"
  },
  {
    id: 2,
    name: "Gunung Ciremai",
    duration: "2H1M",
    route: "Via Linggarjati",
    desc: "Gunung tertinggi di Jawa Barat dengan ketinggian 3.078 mdpl, menawarkan pemandangan savana dan laut awan yang epik.",
    price: "Rp 680.000",
    tags: ["Tanggal: 5-7", "Juni"],
    image: "/gunung/gunung-ciremai.jpg",
    popular: false,
    waText: "Halo+Admin+Ambara+Journey%0ASaya+tertarik+paket+Gunung+Ciremai"
  },
  {
    id: 3,
    name: "MT. Sindoro",
    duration: "2H3M",
    route: "Via Keledung",
    desc: "Gunung berapi stratovolcano aktif di Jawa Tengah, terkenal dengan jalur yang menantang dan pemandangan kawah yang indah.",
    price: "Rp 680.000",
    tags: ["Tanggal: 19-21", "Juni"],
    image: "/gunung/gunung-sindoro.jpg",
    popular: false,
    waText: "Halo+Admin+Ambara+Journey%0ASaya+tertarik+paket+Gunung+Sindoro"
  },
  {
    id: 4,
    name: "MT. Papandayan",
    duration: "1H1M",
    route: "Via Cisurupan",
    desc: "Gunung berapi strato aktif setinggi 2.665 mdpl, menawarkan keindahan Edelweiss dan kawah aktif yang eksotis.",
    price: "Rp 650.000",
    tags: ["Every Weekend", "Juni"],
    image: "/gunung/gunung-papandayan.jpg",
    popular: true,
    waText: "Halo+Admin+Ambara+Journey%0ASaya+tertarik+paket+Gunung+Papandayan"
  }
];

const faqData = [
  { q: "Apa saja yang termasuk dalam paket trip?", a: "Semua paket sudah termasuk: transportasi PP dari titik kumpul, akomodasi (tenda/sleeping bag), makan selama pendakian, perlengkapan camping, P3K, guide bersertifikat, dan asuransi perjalanan. Tidak termasuk: perlengkapan pribadi (carrier, jaket, sepatu) dan biaya tak terduga di luar itinerary." },
  { q: "Bagaimana kebijakan pembatalan atau reschedule?", a: "Pembatalan H-14 atau lebih: refund 90%. H-7 sampai H-13: refund 50%. Kurang dari H-7: tidak ada refund, namun bisa di-reschedule ke tanggal lain dengan biaya admin 10%. Reschedule hanya bisa dilakukan 1x dan harus disepakati oleh admin." },
  { q: "Apakah perlu pengalaman pendakian sebelumnya?", a: "Untuk paket level Pemula, tidak wajib memiliki pengalaman. Kami akan memberikan briefing dasar teknik pendakian dan perlengkapan. Untuk level Menengah ke atas, disarankan sudah pernah mendaki gunung dengan ketinggian minimal 2.000 mdpl." }
];

const testimonialsData = [
  { name: "Anisa D.", role: "Pendaki Pemula • Semeru 2024", initials: "AD", text: "Pengalaman pertama pendakian yang sangat berkesan. Guide-nya sabar dan profesional, perlengkapan lengkap. Sunset di Ranu Kumbolo benar-benar magic!" },
  { name: "Rizky F.", role: "Pendaki Reguler • Rinjani 2024", initials: "RF", text: "Sudah 3x ikut Ambara Journey. Konsisten dalam hal keamanan dan kenyamanan. Komunitasnya juga solid, jadi tambah banyak teman baru yang satu hobi." },
  { name: "Budi S.", role: "Pendaki 40+ • Prau 2024", initials: "BS", text: "Sebagai orang tua yang baru mau coba pendakian, saya merasa sangat aman. Briefing jelas, rasio guide bagus, dan mereka benar-benar peduli pada kondisi peserta." }
];

// ═══════════════════════════════════════════════
// REUSABLE COMPONENTS
// ═══════════════════════════════════════════════
const FadeIn = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        } ${className}`}
    >
      {children}
    </div>
  );
};

const SmoothLink = ({ href, children, onClick, className = "" }) => {
  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) onClick();
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };
  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
};

// ═══════════════════════════════════════════════
// MAIN APP COMPONENT
// ═══════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState('main');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // Inject Font Awesome only.
  // Tailwind is loaded statically in index.html to avoid layout flash on refresh.
  useEffect(() => {
    if (!document.querySelector('link[href*="font-awesome"]')) {
      const fa = document.createElement('link');
      fa.rel = 'stylesheet';
      fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
      document.head.appendChild(fa);
    }
  }, []);


  // Handle Scroll Effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Routing & Page Title
  useEffect(() => {
    if (page === 'privacy') {
      document.title = 'Kebijakan Privasi | Ambara Journey';
      window.history.pushState({ page: 'privacy' }, '', '#kebijakan-privasi');
    } else {
      document.title = 'Ambara Journey | Mountain Expeditions';
      window.history.pushState({ page: 'main' }, '', ' ');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);

  // Handle Browser Back/Forward
  useEffect(() => {
    const handlePopState = (e) => {
      if (e.state?.page === 'privacy' || window.location.hash === '#kebijakan-privasi') {
        setPage('privacy');
      } else {
        setPage('main');
      }
    };
    window.addEventListener('popstate', handlePopState);
    if (window.location.hash === '#kebijakan-privasi') setPage('privacy');
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Inject JSON-LD
  useEffect(() => {
    const script1 = document.createElement('script');
    script1.type = 'application/ld+json';
    script1.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Ambara Journey",
      "url": "/",
      "logo": "/logo.png",
      "sameAs": ["https://www.instagram.com/ambarajourneyy/", "https://www.tiktok.com/@ambarajourney_/"]
    });
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.type = 'application/ld+json';
    script2.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqData.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    });
    document.head.appendChild(script2);

    return () => {
      document.head.removeChild(script1);
      document.head.removeChild(script2);
    };
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="antialiased selection:bg-[#4338CA] selection:text-white font-sans bg-[#F8FAFC] text-[#0F172A]">

      {/* ═══════════════════════════════════════ */}
      {/* MAIN LANDING PAGE */}
      {/* ═══════════════════════════════════════ */}
      {page === 'main' && (
        <div className="animate-[fadeIn_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]">

          {/* Navigation */}
          <nav className={`fixed w-full z-50 transition-all duration-500 px-6 ${scrolled ? 'glass-dark shadow-2xl py-3' : 'py-5'}`}>
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <SmoothLink href="#" className="text-xl md:text-2xl font-display font-bold flex items-center gap-3 group text-white">
                <div className="relative">
                  <img src="/logo.png" alt="Logo Ambara Journey" className="w-10 h-10 rounded-xl object-cover shadow-sm ring-2 ring-white/20" loading="eager" onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.classList.add('w-10', 'h-10', 'rounded-xl', 'bg-white/20'); }} />
                </div>
                <span className="tracking-tight">Ambara <span className="text-brand-accent font-light">Journey</span></span>
              </SmoothLink>

              <div className="hidden md:flex items-center gap-8">
                {['Tentang', 'Paket Trip', 'Testimoni', 'FAQ'].map((item, idx) => (
                  <SmoothLink key={idx} href={`#${['about', 'trips', 'testimonials', 'faq'][idx]}`} className="text-slate-300 hover:text-white transition font-medium text-sm tracking-wide relative group">
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
                  </SmoothLink>
                ))}
                <a href="https://wa.me/6288224834712?text=Halo+Admin+Ambara+Journey" className="btn-primary px-6 py-2.5 rounded-full font-semibold text-sm tracking-wide flex items-center gap-2">
                  <i className="fa-brands fa-whatsapp text-lg"></i> Konsultasi
                </a>
              </div>

              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition" aria-label="Toggle menu">
                <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
              </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden absolute top-full left-0 w-full glass-dark rounded-b-2xl mt-2 py-4 px-6 space-y-2 border-t border-white/10 animate-[fadeIn_0.2s_ease-out]">
                {['Tentang', 'Paket Trip', 'Testimoni', 'FAQ'].map((item, idx) => (
                  <SmoothLink key={idx} href={`#${['about', 'trips', 'testimonials', 'faq'][idx]}`} onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white transition py-3 px-4 rounded-lg hover:bg-white/5 font-medium">
                    {item}
                  </SmoothLink>
                ))}
                <a href="https://wa.me/6288224834712?text=Halo+Admin+Ambara+Journey" className="block btn-primary text-white px-5 py-3.5 rounded-xl font-semibold transition text-center mt-4 text-sm">
                  <i className="fa-brands fa-whatsapp mr-2"></i> Konsultasi via WhatsApp
                </a>
              </div>
            )}
          </nav>

          {/* Hero Section */}
          <section className="hero-bg min-h-screen flex items-center justify-center text-center px-6 relative overflow-hidden">
            <div className="max-w-5xl mx-auto text-white relative z-10 pt-20 animate-[slideUp_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-xs font-semibold tracking-widest uppercase text-slate-200">Open Trip Juni & Juli 2026</span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-[1.1] tracking-tight">
                Jelajahi Puncak,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-white">Temukan Jati Diri</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                Ambara Journey menghadirkan pengalaman pendakian gunung yang aman, terorganisir, dan penuh makna di seluruh penjuru Indonesia.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <SmoothLink href="#trips" className="btn-primary px-8 py-4 rounded-full font-semibold text-base shadow-xl shadow-indigo-900/20 flex items-center gap-3 group w-full sm:w-auto justify-center">
                  <i className="fa-regular fa-calendar-check group-hover:scale-110 transition-transform"></i> Lihat Jadwal
                </SmoothLink>
                <a href="https://wa.me/6288224834712?text=Halo+Admin+Ambara+Journey" className="btn-outline px-8 py-4 rounded-full font-semibold text-base flex items-center gap-3 w-full sm:w-auto justify-center">
                  <i className="fa-regular fa-comments"></i> Konsultasi
                </a>
              </div>
            </div>

            <SmoothLink href="#about" className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 hover:text-white transition animate-bounce">
              <div className="w-7 h-11 rounded-full border-2 border-slate-500 flex items-start justify-center p-2">
                <div className="w-1.5 h-2.5 bg-white rounded-full animate-pulse"></div>
              </div>
            </SmoothLink>
          </section>

          {/* About Section */}
          <section id="about" className="py-24 md:py-32 px-6 relative bg-gradient-to-b from-[#F8FAFC] to-[#F2EFE9]">
            <div className="max-w-7xl mx-auto relative z-10">
              <FadeIn>
                <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                  <div className="space-y-8">
                    <div>
                      <span className="inline-block px-4 py-1.5 bg-brand-primary/10 text-brand-primary rounded-full text-xs font-bold tracking-widest uppercase mb-4">Tentang Kami</span>
                      <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-dark leading-tight">
                        Partner Pendakian <br /><span className="text-gradient">Terpercaya Sejak 2025</span>
                      </h2>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-lg font-light">
                      Didirikan oleh para pecinta alam yang berkomitmen menyediakan pengalaman pendakian yang aman, bertanggung jawab, dan berkesan. Kami percaya setiap pendakian adalah perjalanan transformasi diri, bukan sekadar mencapai puncak.
                    </p>

                  </div>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-dark/10 h-[400px] md:h-[500px] group">
                    <img src="/tim.jpg" alt="Tim guide Ambara Journey" className="bg-black w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />                    <div className="absolute bottom-6 left-6 z-20">
                      <span className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/95 backdrop-blur rounded-xl text-brand-dark font-semibold text-sm shadow-lg">
                        <i className="fa-solid fa-users text-brand-primary"></i> Tim Profesional
                      </span>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={100}>
                <div className="text-center mb-16">
                  <span className="inline-block px-4 py-1.5 bg-brand-primary/10 text-brand-primary rounded-full text-xs font-bold tracking-widest uppercase mb-4">Nilai Kami</span>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-brand-dark">Standar yang <span className="text-gradient">Kami Junjung</span></h3>
                  <div className="section-divider"></div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { icon: "fa-shield-heart", title: "Safety First", desc: "Protokol keamanan ketat dengan rasio guide:pendaki 1:5 dan peralatan standar UIAA." },
                    { icon: "fa-leaf", title: "Eco-Friendly", desc: "Komitmen penuh pada prinsip Leave No Trace dan konservasi alam di setiap pendakian." },
                    { icon: "fa-users", title: "Komunitas Solid", desc: "Bangun relasi berkualitas dengan sesama pecinta alam dalam lingkungan yang suportif." },
                    { icon: "fa-medal", title: "Pengalaman Premium", desc: "Itinerary terencana matang dengan momen spesial dan dokumentasi profesional." }
                  ].map((item, idx) => (
                    <div key={idx} className="glass-cream p-8 rounded-3xl text-center group hover:bg-white transition-colors duration-300">
                      <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 text-brand-primary">
                        <i className={`fa-solid ${item.icon} text-2xl`}></i>
                      </div>
                      <h4 className="font-display font-bold text-brand-dark mb-3 text-lg">{item.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Trips Section */}
          <section id="trips" className="py-24 md:py-32 px-6 bg-white relative">
            <div className="max-w-7xl mx-auto">
              <FadeIn>
                <div className="text-center mb-16">
                  <span className="inline-block px-4 py-1.5 bg-brand-primary/10 text-brand-primary rounded-full text-xs font-bold tracking-widest uppercase mb-4">Paket Pendakian</span>
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-dark">Pilih <span className="text-gradient">Petualanganmu</span></h2>
                  <div className="section-divider"></div>
                  <p className="text-slate-600 mt-6 max-w-2xl mx-auto font-light text-lg">Semua paket sudah termasuk transportasi, akomodasi, makan, perlengkapan camping, dan guide bersertifikat.</p>
                </div>
              </FadeIn>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tripsData.map((trip, idx) => (
                  <FadeIn key={trip.id} delay={idx * 100}>
                    <article className="trip-card rounded-3xl overflow-hidden flex flex-col h-full group">
                      <div className="relative h-64 overflow-hidden">
                        <img src={trip.image} alt={trip.name} className="card-image w-full h-full object-cover" loading="lazy" onError={(e) => { e.target.parentElement.classList.add('image-placeholder'); e.target.style.display = 'none'; }} />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent"></div>
                        {trip.popular && <span className="absolute top-4 left-4 bg-brand-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">Populer</span>}
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xl font-display font-bold text-white">{trip.name}</h3>
                            <span className="bg-white/20 backdrop-blur-md text-white font-bold px-3 py-1 rounded-lg text-xs border border-white/30">{trip.duration}</span>
                          </div>
                          <p className="text-slate-300 text-xs mt-1">{trip.route}</p>
                        </div>
                      </div>
                      <div className="p-6 flex flex-col flex-grow bg-white">
                        <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">{trip.desc}</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {trip.tags.map((tag, tIdx) => (
                            <span key={tIdx} className={`px-3 py-1.5 text-[11px] rounded-lg font-semibold border ${tIdx === 1 ? 'bg-brand-primary/10 text-brand-primary border-brand-primary/20' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-5 border-t border-slate-100 mt-auto">
                          <div>
                            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Mulai dari</span>
                            <p className="text-2xl font-display font-bold text-brand-primary">{trip.price}</p>
                          </div>
                          <a href={`https://wa.me/6288224834712?text=${trip.waText}`} className="btn-primary text-white px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg shadow-brand-primary/20">
                            <i className="fa-brands fa-whatsapp"></i> Booking
                          </a>
                        </div>
                      </div>
                    </article>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={200}>
                <div className="text-center mt-16">
                  <a href="https://wa.me/6288224834712?text=Halo+Admin+Ambara+Journey%0ASaya+ingin+tahu+jadwal+lengkap+trip" className="inline-flex items-center gap-2 text-brand-primary hover:text-brand-dark font-semibold transition group text-sm uppercase tracking-wide">
                    Lihat semua jadwal lengkap
                    <i className="fa-solid fa-arrow-right group-hover:translate-x-1.5 transition-transform duration-300"></i>
                  </a>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Testimonials Section */}
          <section id="testimonials" className="py-24 md:py-32 px-6 relative overflow-hidden bg-brand-dark">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/20 rounded-full blur-[100px]"></div>
              <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-brand-accent/10 rounded-full blur-[80px]"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
              <FadeIn>
                <div className="text-center mb-16">
                  <span className="inline-block px-4 py-1.5 bg-white/10 text-brand-accent rounded-full text-xs font-bold tracking-widest uppercase mb-4 border border-white/10">Testimoni</span>
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Kata <span className="text-brand-accent">Mereka</span></h2>
                  <div className="section-divider bg-gradient-to-r from-brand-accent to-white"></div>
                </div>
              </FadeIn>

              <div className="grid md:grid-cols-3 gap-8">
                {testimonialsData.map((testi, idx) => (
                  <FadeIn key={idx} delay={idx * 100}>
                    <div className="glass-dark p-8 rounded-3xl relative group hover:bg-white/5 transition-colors duration-300">
                      <div className="flex items-center gap-1 text-yellow-400 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className={`fa-solid fa-star text-sm ${i === 4 && idx === 2 ? 'fa-star-half-stroke' : ''}`}></i>
                        ))}
                      </div>
                      <p className="text-slate-300 mb-8 leading-relaxed font-light italic">"{testi.text}"</p>
                      <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-white font-bold shadow-lg">{testi.initials}</div>
                        <div>
                          <p className="font-display font-bold text-white">{testi.name}</p>
                          <p className="text-xs text-slate-400 font-medium">{testi.role}</p>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section id="faq" className="py-24 md:py-32 px-6 bg-gradient-to-b from-[#F8FAFC] to-[#F2EFE9]">
            <div className="max-w-3xl mx-auto">
              <FadeIn>
                <div className="text-center mb-16">
                  <span className="inline-block px-4 py-1.5 bg-brand-primary/10 text-brand-primary rounded-full text-xs font-bold tracking-widest uppercase mb-4">FAQ</span>
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-dark">Pertanyaan <span className="text-gradient">Umum</span></h2>
                  <div className="section-divider"></div>
                </div>
              </FadeIn>

              <div className="space-y-4">
                {faqData.map((item, idx) => (
                  <FadeIn key={idx} delay={idx * 50}>
                    <div className={`faq-item rounded-2xl overflow-hidden ${activeFaq === idx ? 'active' : ''}`}>
                      <button onClick={() => toggleFaq(idx)} className="faq-question w-full px-6 py-5 text-left flex justify-between items-center font-display font-semibold text-brand-dark hover:text-brand-primary transition-colors" aria-expanded={activeFaq === idx}>
                        <span className="text-base">{item.q}</span>
                        <i className="fa-solid fa-chevron-down faq-icon text-slate-400 text-sm"></i>
                      </button>
                      <div className={`faq-answer px-6 text-slate-600 text-sm leading-relaxed font-light ${activeFaq === idx ? 'active' : ''}`}>
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={200}>
                <div className="text-center mt-12 p-8 glass-cream rounded-3xl border border-brand-primary/10">
                  <p className="text-brand-dark font-display font-semibold mb-4">Masih ada pertanyaan?</p>
                  <a href="https://wa.me/6288224834712?text=Halo+Admin+Ambara+Journey%0ASaya+ingin+bertanya+tentang" className="inline-flex items-center gap-2 btn-primary text-white px-8 py-3.5 rounded-full font-semibold transition shadow-lg shadow-brand-primary/20 text-sm">
                    <i className="fa-brands fa-whatsapp text-lg"></i> Tanya Langsung via WhatsApp
                  </a>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-brand-dark text-slate-300 py-16 px-6 relative overflow-hidden border-t border-white/5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 relative z-10">
              <div className="md:col-span-2">
                <SmoothLink href="#" className="text-2xl font-display font-bold flex items-center gap-3 mb-6 group text-white">
                  <img src="/logo.png" alt="Logo Ambara Journey" className="w-10 h-10 rounded-xl object-cover" loading="eager" onError={(e) => { e.target.style.display = 'none'; }} />
                  <span className="tracking-tight">Ambara <span className="text-brand-accent font-light">Journey</span></span>
                </SmoothLink>
                <p className="text-slate-400 mb-8 max-w-md leading-relaxed font-light">
                  Menghadirkan pengalaman pendakian gunung yang aman, bertanggung jawab, dan penuh makna di seluruh Indonesia sejak 2018.
                </p>
                <div className="flex gap-4">
                  <a href="https://www.instagram.com/ambarajourneyy/" className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all duration-300 group border border-white/10" aria-label="Instagram">
                    <i className="fa-brands fa-instagram text-lg group-hover:scale-110 transition-transform"></i>
                  </a>
                  <a href="https://www.tiktok.com/@ambarajourney_?is_from_webapp=1&sender_device=pc" className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all duration-300 group border border-white/10" aria-label="TikTok">
                    <i className="fa-brands fa-tiktok text-lg group-hover:scale-110 transition-transform"></i>
                  </a>
                </div>
              </div>
              <div>
                <h4 className="font-display font-bold mb-6 text-white text-sm uppercase tracking-wider">Link Cepat</h4>
                <ul className="space-y-4 text-slate-400 text-sm font-medium">
                  {[
                    { label: "Tentang Kami", href: "#about" },
                    { label: "Paket Trip", href: "#trips" },
                    { label: "Testimoni", href: "#testimonials" },
                    { label: "FAQ", href: "#faq" }
                  ].map((link, idx) => (
                    <li key={idx}>
                      <SmoothLink href={link.href} className="hover:text-brand-accent transition flex items-center gap-2 group w-full text-left">
                        <i className="fa-solid fa-chevron-right text-[10px] text-brand-primary group-hover:translate-x-1 transition-transform"></i>{link.label}
                      </SmoothLink>
                    </li>
                  ))}
                  <li>
                    <button onClick={() => setPage('privacy')} className="hover:text-brand-accent transition flex items-center gap-2 group w-full text-left">
                      <i className="fa-solid fa-chevron-right text-[10px] text-brand-primary group-hover:translate-x-1 transition-transform"></i>Kebijakan Privasi
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-display font-bold mb-6 text-white text-sm uppercase tracking-wider">Kontak</h4>
                <ul className="space-y-4 text-slate-400 text-sm font-medium">
                  <li className="flex items-start gap-3 group">
                    <i className="fa-brands fa-whatsapp mt-1 text-brand-primary group-hover:scale-110 transition-transform"></i>
                    <a href="https://wa.me/6288224834712?text=Halo+Admin+Ambara+Journey" className="hover:text-white transition">+62 882-2483-4712</a>
                  </li>
                  <li className="flex items-start gap-3 group">
                    <i className="fa-regular fa-envelope mt-1 text-brand-primary group-hover:scale-110 transition-transform"></i>
                    <a href="mailto:hello@ambarajourney.com" className="hover:text-white transition">hello@ambarajourney.com</a>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-location-dot mt-1 text-brand-primary"></i>
                    <span>Tangerang, Indonesia</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-slate-500 text-xs font-medium relative z-10">
              <p>&copy; 2026 Ambara Journey. All rights reserved. |
                <button onClick={() => setPage('privacy')} className="hover:text-brand-accent transition underline underline-offset-4 ml-1">Kebijakan Privasi</button>
              </p>
            </div>
          </footer>
        </div>
      )}

      {/* ═══════════════════════════════════════ */}
      {/* PRIVACY POLICY PAGE */}
      {/* ═══════════════════════════════════════ */}
      {page === 'privacy' && (
        <div className="animate-[fadeIn_0.3s_cubic-bezier(0.16,1,0.3,1)_forwards]">
          <nav className="fixed w-full z-50 py-4 px-6 glass-dark">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <button onClick={() => setPage('main')} className="text-xl font-display font-bold flex items-center gap-3 group cursor-pointer text-white">
                <img src="/logo.png" alt="Logo Ambara Journey" className="w-9 h-9 rounded-lg object-cover shadow-sm" onError={(e) => { e.target.style.display = 'none'; }} />
                <span className="tracking-tight">Ambara <span className="text-brand-accent font-light">Journey</span></span>
              </button>
              <button onClick={() => setPage('main')} className="flex items-center gap-2 text-slate-300 hover:text-white transition font-medium text-sm group px-4 py-2 rounded-full hover:bg-white/10 border border-transparent hover:border-white/10">
                <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
                <span className="hidden sm:inline">Kembali ke Beranda</span>
              </button>
            </div>
          </nav>

          <main className="pt-32 pb-24 px-6 relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F2EFE9] min-h-screen">
            <div className="absolute -top-24 right-0 w-[40rem] h-[40rem] bg-brand-primary/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-brand-accent/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-4xl mx-auto relative z-10">
              <FadeIn>
                <div className="glass p-8 md:p-10 rounded-3xl shadow-xl shadow-brand-dark/5 mb-8 border border-white/60">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-white shadow-lg shadow-brand-primary/20 shrink-0">
                      <i className="fa-solid fa-user-shield text-2xl"></i>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-primary tracking-widest uppercase mb-1">Legal Document</p>
                      <h1 className="text-3xl md:text-4xl font-display font-bold text-brand-dark leading-tight">Kebijakan Privasi</h1>
                    </div>
                  </div>
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent my-8"></div>
                  <p className="text-slate-600 leading-relaxed font-light text-lg">
                    Dokumen ini menjelaskan bagaimana <strong className="text-brand-dark font-semibold">Ambara Journey</strong> mengumpulkan, menggunakan, dan melindungi data pribadi Anda saat berinteraksi melalui website dan layanan kami.
                  </p>
                  <p className="text-xs text-slate-400 mt-4 font-medium">Terakhir diperbarui: <span className="text-brand-dark">1 Juni 2026</span></p>
                </div>
              </FadeIn>

              <FadeIn delay={100}>
                <div className="glass-cream p-8 rounded-3xl mb-10 shadow-sm border border-white/60">
                  <h2 className="font-display font-bold text-brand-dark mb-6 flex items-center gap-3 text-lg">
                    <i className="fa-solid fa-list-ul text-brand-primary"></i> Daftar Isi
                  </h2>
                  <ol className="space-y-3 text-sm text-slate-600 columns-1 sm:columns-2 gap-x-8">
                    {[
                      { id: "pp-scope", label: "1. Ruang Lingkup" },
                      { id: "pp-data", label: "2. Data yang Dikumpulkan" },
                      { id: "pp-purpose", label: "3. Tujuan Penggunaan" },
                      { id: "pp-basis", label: "4. Dasar Pemrosesan" },
                      { id: "pp-cookies", label: "5. Cookies" },
                      { id: "pp-sharing", label: "6. Berbagi Data" },
                      { id: "pp-security", label: "7. Keamanan Data" },
                      { id: "pp-retention", label: "8. Retensi Data" },
                      { id: "pp-rights", label: "9. Hak Anda" },
                      { id: "pp-changes", label: "10. Perubahan Kebijakan" },
                      { id: "pp-contact", label: "11. Kontak" }
                    ].map((item, idx) => (
                      <li key={idx}>
                        <a href={`#${item.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="hover:text-brand-primary hover:translate-x-1 transition-all flex items-center gap-2 font-medium">
                          <i className="fa-solid fa-chevron-right text-[10px] text-brand-accent"></i>{item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </FadeIn>

              <FadeIn delay={200}>
                <div className="glass p-8 md:p-10 rounded-3xl shadow-xl shadow-brand-dark/5 space-y-12 border border-white/60">
                  {[
                    { id: "pp-scope", num: "1", title: "Ruang Lingkup", content: "Kebijakan Privasi ini berlaku untuk data pribadi yang kami peroleh dari Anda ketika menghubungi kami, mendaftar/booking paket trip, serta menggunakan layanan di website." },
                    { id: "pp-data", num: "2", title: "Data Pribadi yang Kami Kumpulkan", isList: true, items: ["Identitas: nama, nomor WhatsApp/telepon, dan/atau alamat email.", "Informasi kebutuhan trip: preferensi paket, tanggal, jumlah peserta, dan detail pesanan.", "Komunikasi: isi pesan saat Anda berkorespondensi dengan tim kami.", "Data teknis: informasi perangkat dan log tertentu saat Anda mengakses website."] },
                    { id: "pp-purpose", num: "3", title: "Tujuan Penggunaan Data", isList: true, items: ["Memproses permintaan Anda, termasuk konsultasi dan pendaftaran/booking trip.", "Mengelola komunikasi terkait jadwal, konfirmasi, perubahan, atau pembaruan trip.", "Meningkatkan layanan dan pengalaman pengguna website.", "Memenuhi kewajiban hukum dan/atau menegakkan kebijakan yang berlaku."] },
                    { id: "pp-basis", num: "4", title: "Dasar Pemrosesan", content: "Kami memproses data pribadi Anda terutama untuk memenuhi kebutuhan layanan (misalnya untuk menjalankan booking dan komunikasi), serta berdasarkan persetujuan yang Anda berikan ketika berinteraksi dengan layanan kami." },
                    { id: "pp-cookies", num: "5", title: "Cookies & Teknologi Serupa", content: "Website kami dapat menggunakan cookies atau teknologi serupa untuk mendukung fungsi website dan meningkatkan pengalaman pengguna. Anda dapat mengatur preferensi cookies melalui pengaturan browser." },
                    { id: "pp-sharing", num: "6", title: "Berbagi Data dengan Pihak Ketiga", content: "Kami dapat membagikan data seperlunya kepada pihak ketiga yang mendukung layanan (misalnya layanan komunikasi/pembayaran/penyedia logistik) untuk memenuhi pelaksanaan trip. Kami berupaya memastikan bahwa pihak-pihak tersebut menjaga kerahasiaan data sesuai praktik yang wajar." },
                    { id: "pp-security", num: "7", title: "Keamanan Data", content: "Kami menerapkan langkah-langkah keamanan yang wajar untuk melindungi data pribadi dari akses yang tidak sah, penyalahgunaan, pengubahan, pengungkapan, atau kehilangan." },
                    { id: "pp-retention", num: "8", title: "Retensi Data", content: "Kami menyimpan data selama diperlukan untuk tujuan yang dijelaskan dalam kebijakan ini, termasuk untuk keperluan administrasi, layanan, dan pemenuhan kewajiban hukum." },
                    { id: "pp-rights", num: "9", title: "Hak Anda", content: "Tergantung pada ketentuan yang berlaku, Anda dapat meminta akses, koreksi, atau penghapusan data pribadi, serta menarik persetujuan (jika dipersyaratkan). Untuk permintaan, silakan hubungi kami pada bagian kontak." },
                    { id: "pp-changes", num: "10", title: "Perubahan Kebijakan", content: "Kebijakan ini dapat diperbarui dari waktu ke waktu. Kami akan menampilkan versi terbaru pada halaman ini. Jika perubahan bersifat material, kami akan berupaya memberikan pemberitahuan yang wajar." }
                  ].map((section, idx) => (
                    <React.Fragment key={section.id}>
                      {idx > 0 && <div className="h-px w-full bg-slate-100"></div>}
                      <div id={section.id} className="scroll-mt-28">
                        <h2 className="text-xl font-display font-bold text-brand-dark mb-4 flex items-center gap-4">
                          <span className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary text-sm flex items-center justify-center font-bold shrink-0">{section.num}</span>
                          {section.title}
                        </h2>
                        {section.isList ? (
                          <ul className="pl-14 text-slate-600 space-y-3 font-light">
                            {section.items.map((item, iIdx) => (
                              <li key={iIdx} className="flex items-start gap-3">
                                <i className="fa-solid fa-circle-dot text-brand-accent mt-1.5 text-[8px] shrink-0"></i>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-slate-600 leading-relaxed pl-14 font-light">{section.content}</p>
                        )}
                      </div>
                    </React.Fragment>
                  ))}

                  <div className="h-px w-full bg-slate-100"></div>
                  <div id="pp-contact" className="scroll-mt-28">
                    <h2 className="text-xl font-display font-bold text-brand-dark mb-4 flex items-center gap-4">
                      <span className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary text-sm flex items-center justify-center font-bold shrink-0">11</span>
                      Kontak
                    </h2>
                    <div className="pl-14 text-slate-600 space-y-4 font-light">
                      <p>Jika Anda memiliki pertanyaan mengenai kebijakan privasi ini, silakan hubungi kami:</p>
                      <div className="flex flex-col sm:flex-row gap-6 mt-4">
                        <a href="mailto:hello@ambarajourney.com" className="flex items-center gap-3 text-brand-primary hover:text-brand-dark transition font-medium group">
                          <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-colors">
                            <i className="fa-regular fa-envelope"></i>
                          </div>
                          hello@ambarajourney.com
                        </a>
                        <a href="https://wa.me/6288224834712?text=Halo+Admin+Ambara+Journey" className="flex items-center gap-3 text-brand-primary hover:text-brand-dark transition font-medium group">
                          <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-colors">
                            <i className="fa-brands fa-whatsapp"></i>
                          </div>
                          +62 882-2483-4712
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={300}>
                <div className="text-center mt-12">
                  <button onClick={() => setPage('main')} className="inline-flex items-center gap-2 bg-white border border-slate-200 text-brand-dark hover:border-brand-primary hover:text-brand-primary px-8 py-4 rounded-full font-semibold transition shadow-sm hover:shadow-md text-sm">
                    <i className="fa-solid fa-arrow-left"></i> Kembali ke Beranda
                  </button>
                </div>
              </FadeIn>
            </div>
          </main>

          <footer className="bg-brand-dark text-slate-400 py-8 px-6 text-center text-xs font-medium border-t border-white/5">
            <p>&copy; 2026 Ambara Journey. All rights reserved.</p>
          </footer>
        </div>
      )}

      <a
        href="https://wa.me/6288224834712?text=Halo+Admin+Ambara+Journey"
        target="_blank"
        rel="noopener noreferrer"
        className={`group fixed bottom-8 right-8 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-lg transition-all duration-300 hover:bg-[#128C7E] ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        aria-label="Chat via WhatsApp"
      >
        {/* Ikon WhatsApp dengan penempatan yang dipaksa ke tengah */}
        <i className="fa-brands fa-whatsapp text-[32px] leading-none transition-transform duration-300 group-hover:scale-110 block"></i>

        {/* Tooltip */}
        <span className="absolute right-full mr-4 whitespace-nowrap bg-gray-800 text-white text-xs px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          Butuh Bantuan?
        </span>
      </a>

    </div>
  );
}