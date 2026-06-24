import React, { useEffect } from 'react';
import './index.css';
import { MapPin, Briefcase, GraduationCap, Code2, MonitorSmartphone, Database, Layout, Send, ChevronDown, Server, Wrench } from 'lucide-react';

const InstagramIcon = ({ size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

function App() {
  // Animatsiyalar uchun scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('slide-up');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      // Boshlang'ich holatda ko'rinmas qilib qo'yishimiz kerak
      el.style.opacity = '0';
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Background blobs */}
      <div className="bg-blobs">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
        <div className="blob-3"></div>
      </div>

      {/* Floating Navbar */}
      <div className="nav-wrapper">
        <nav className="navbar animate-on-scroll">
          <div className="nav-content">
            <div className="nav-logo">
              <span className="text-gradient font-bold">Saidakbar.</span>
            </div>
            <div className="nav-links">
              <a href="#about">Men Haqimda</a>
              <a href="#skills">Ko'nikmalar</a>
              <a href="#projects">Loyihalar</a>
              <a href="#contact" className="nav-btn">Bog'lanish</a>
            </div>
          </div>
        </nav>
      </div>

      <div className="container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content animate-on-scroll">
            <div className="badge delay-1">
              <span className="badge-icon">👋</span> Assalomu alaykum!
            </div>
            <h1 className="delay-2">
              Men <span className="text-gradient">Saidakbar</span>man
            </h1>
            <p className="hero-subtitle delay-3">
              Fullstack Dasturchi | 1.5 yillik tajriba
            </p>
            <a href="#about" className="btn-outline delay-4" style={{ borderRadius: '100px', padding: '1rem 2.5rem', marginTop: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)' }}>
              Batafsil tanishish <ChevronDown size={20} />
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about">
          <h2 className="section-title animate-on-scroll">Men Haqimda</h2>
          <p className="section-subtitle animate-on-scroll delay-1">Qisqacha ma'lumot va tajribam</p>
          
          <div className="glass-card animate-on-scroll delay-2">
            <p className="about-text" style={{ marginBottom: '2.5rem' }}>
              Men <strong>Namangan</strong> shahrida yashayman va dasturlash sirlarini <strong>"Algoritm"</strong> o'quv markazida mukammal o'rganganman. Hozirda 1.5 yillik amaliy tajribaga ega Fullstack dasturchiman. Zamonaviy, tezkor va foydalanuvchilarga qulay veb-ilovalarni yaratish — mening asosiy maqsadim.
            </p>
            
            <div className="about-grid">
              <div className="info-item">
                <div className="info-icon"><MapPin size={24} /></div>
                <div className="info-content">
                  <h4>Manzil</h4>
                  <p>Namangan shahri</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><GraduationCap size={24} /></div>
                <div className="info-content">
                  <h4>Ta'lim</h4>
                  <p>"Algoritm" o'quv markazi</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Briefcase size={24} /></div>
                <div className="info-content">
                  <h4>Tajriba</h4>
                  <p>1.5 yil (Fullstack)</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <h2 className="section-title animate-on-scroll">Ko'nikmalar</h2>
          <p className="section-subtitle animate-on-scroll delay-1">Men foydalanadigan texnologiyalar</p>
          
          <div className="skills-grid">
            {/* Frontend */}
            <div className="glass-card animate-on-scroll delay-1">
              <div className="skill-category">
                <h3><Layout size={26} className="text-gradient" /> Frontend</h3>
                <div className="tags-wrap">
                  <span className="tag">React</span>
                  <span className="tag">Next.js</span>
                  <span className="tag">JavaScript</span>
                  <span className="tag">HTML</span>
                  <span className="tag">CSS</span>
                  <span className="tag">Tailwind CSS</span>
                  <span className="tag">Redux</span>
                </div>
              </div>
            </div>

            {/* Backend */}
            <div className="glass-card animate-on-scroll delay-2">
              <div className="skill-category">
                <h3><Server size={26} className="text-gradient" /> Backend</h3>
                <div className="tags-wrap">
                  <span className="tag">Node.js</span>
                  <span className="tag">Express.js</span>
                </div>
              </div>
            </div>

            {/* Database */}
            <div className="glass-card animate-on-scroll delay-3">
              <div className="skill-category">
                <h3><Database size={26} className="text-gradient" /> Database</h3>
                <div className="tags-wrap">
                  <span className="tag">MongoDB</span>
                  <span className="tag">PostgreSQL</span>
                </div>
              </div>
            </div>

            {/* Tools */}
            <div className="glass-card animate-on-scroll delay-4">
              <div className="skill-category">
                <h3><Wrench size={26} className="text-gradient" /> Tools</h3>
                <div className="tags-wrap">
                  <span className="tag">Git</span>
                  <span className="tag">GitHub</span>
                  <span className="tag">pgAdmin</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects">
          <h2 className="section-title animate-on-scroll">Loyihalar</h2>
          <p className="section-subtitle animate-on-scroll delay-1">Mening so'nggi ishlangan dasturlarim</p>
          
          <div className="projects-grid">
            {/* Project 1 */}
            <div className="glass-card animate-on-scroll delay-2 project-card">
              <div className="project-img-placeholder" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(236,72,153,0.1))', border: '1px solid var(--primary)' }}>
                <Layout size={48} opacity={0.8} color="#6366f1" />
                <span style={{ color: '#fff', fontWeight: '500' }}>Apex Team</span>
              </div>
              <h3>Apex Team Uz</h3>
              <p>Zamonaviy yechimlar va xizmatlarni taqdim etuvchi platforma. React.js asosida tezkor ishlash uchun optimallashtirilgan.</p>
              <div className="project-tags">
                <span className="p-tag">React.js</span>
                <span className="p-tag">Frontend</span>
              </div>
              <a href="https://apexteamuz.vercel.app/" target="_blank" rel="noreferrer" className="btn-outline" style={{ background: 'rgba(99,102,241,0.1)', borderColor: 'var(--primary)', color: 'var(--text-main)' }}>Saytga o'tish</a>
            </div>

            {/* Project 2 */}
            <div className="glass-card animate-on-scroll delay-3 project-card">
              <div className="project-img-placeholder">
                <MonitorSmartphone size={48} opacity={0.4} />
                <span>Tez kunda...</span>
              </div>
              <h3>Loyiha nomi #2</h3>
              <p>Fullstack loyiha. React va PostgreSQL yordamida yaratilgan zamonaviy platforma haqida qisqacha ma'lumot.</p>
              <div className="project-tags">
                <span className="p-tag">Next.js</span>
                <span className="p-tag">PostgreSQL</span>
              </div>
              <a href="#" className="btn-outline">Batafsil ko'rish</a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact">
          <h2 className="section-title animate-on-scroll">Bog'lanish</h2>
          
          <div className="glass-card contact-wrap animate-on-scroll delay-1">
            <p className="contact-desc">
              Yangi loyihalar ustida ishlashga doim tayyorman. Savollaringiz yoki takliflaringiz bo'lsa, men bilan aloqaga chiqing!
            </p>
            
            <div className="social-links">
              <a href="https://t.me/AbdullayevSaidakbar" target="_blank" rel="noreferrer" className="social-btn">
                <Send size={22} />
                Telegram
              </a>
              <a href="https://instagram.com/1._abdullayev__" target="_blank" rel="noreferrer" className="social-btn instagram">
                <InstagramIcon size={22} />
                Instagram
              </a>
            </div>
          </div>
        </section>

        <footer>
          <p>© {new Date().getFullYear()} Saidakbar Abdullayev. Barcha huquqlar himoyalangan.</p>
        </footer>
      </div>
    </>
  );
}

export default App;
