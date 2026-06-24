import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import { 
  MapPin, Briefcase, GraduationCap, Code2, MonitorSmartphone, Database, 
  Layout, Send, ChevronDown, Server, Wrench, Star, Users, CheckCircle, 
  Code, Smartphone, PenTool, Sun, Moon, Globe 
} from 'lucide-react';
import { GitHubCalendar } from 'react-github-calendar';

const InstagramIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const translations = {
  uz: {
    heroBadge: "Assalomu alaykum!",
    heroTitle: "Men",
    heroSubtitle: "Fullstack Dasturchi | 1.5 yillik tajriba",
    heroBtn: "Batafsil tanishish",
    statsExp: "Yillik Tajriba",
    statsProj: "Tugallangan Loyihalar",
    statsQual: "Sifat kafolati",
    navAbout: "Men Haqimda",
    navSkills: "Ko'nikmalar",
    navProjects: "Loyihalar",
    navContact: "Bog'lanish",
    aboutTitle: "Men Haqimda",
    aboutSubtitle: "Qisqacha ma'lumot va tajribam",
    aboutText: "Men <strong>Namangan</strong> shahrida yashayman va dasturlash sirlarini <strong>\"Algoritm\"</strong> o'quv markazida mukammal o'rganganman. Hozirda 1.5 yillik amaliy tajribaga ega Fullstack dasturchiman. Zamonaviy, tezkor va foydalanuvchilarga qulay veb-ilovalarni yaratish — mening asosiy maqsadim.",
    locLabel: "Manzil",
    locValue: "Namangan shahri",
    eduLabel: "Ta'lim",
    eduValue: "\"Algoritm\" o'quv markazi",
    expLabel: "Tajriba",
    expValue: "1.5 yil (Fullstack)",
    servTitle: "Xizmatlarim",
    servSubtitle: "Loyiha uchun nimalar qilib bera olaman",
    serv1: "Web Dasturlash",
    serv1Desc: "Noldan boshlab zamonaviy, tezkor va xavfsiz veb-saytlar yaratish. Frontend va Backend arxitekturasini to'liq o'zim quraman.",
    serv2: "Responsive Dizayn",
    serv2Desc: "Barcha qurilmalarda (telefon, planshet, kompyuter) mukammal ochiladigan, moslashuvchan interfeyslar tuzish.",
    serv3: "API & Backend",
    serv3Desc: "Kuchli backend mantiqi, ma'lumotlar bazasi (PostgreSQL, MongoDB) bilan integratsiya va xavfsiz REST API lar yozish.",
    skillsTitle: "Ko'nikmalar",
    skillsSubtitle: "Men foydalanadigan texnologiyalar",
    githubTitle: "GitHub Faollik Kalendari",
    githubSubtitle: "So'nggi 1 yil ichidagi ochiq manbali hissalarim",
    projTitle: "Loyihalar",
    projSubtitle: "Mening so'nggi ishlangan dasturlarim",
    proj1Desc: "Zamonaviy yechimlar va xizmatlarni taqdim etuvchi platforma. React.js asosida tezkor ishlash uchun optimallashtirilgan.",
    projBtn: "Saytga o'tish",
    projSoon: "Tez kunda...",
    proj2Desc: "Haqiqiy mazali pitsalarni buyurtma qilish uchun qulay va zamonaviy web ilova. Tezkor va qulay interfeysga ega.",
    proj2Btn: "Saytga o'tish",
    contTitle: "Bog'lanish",
    contDesc: "Yangi loyihalar ustida ishlashga doim tayyorman. Savollaringiz yoki takliflaringiz bo'lsa, xabar qoldiring!",
    formName: "Ismingiz",
    formEmail: "Email manzilingiz",
    formMsg: "Xabaringiz",
    formSubmit: "Xabarni yuborish",
    formSuccess: "Xabaringiz muvaffaqiyatli yuborildi!",
    footerRights: "Barcha huquqlar himoyalangan."
  },
  en: {
    heroBadge: "Hello there!",
    heroTitle: "I am",
    heroSubtitle: "Fullstack Developer | 1.5 Years Experience",
    heroBtn: "Learn more",
    statsExp: "Years Experience",
    statsProj: "Completed Projects",
    statsQual: "Quality Guarantee",
    navAbout: "About Me",
    navSkills: "Skills",
    navProjects: "Projects",
    navContact: "Contact",
    aboutTitle: "About Me",
    aboutSubtitle: "Brief info and experience",
    aboutText: "I live in <strong>Namangan</strong> city and deeply learned programming at <strong>\"Algoritm\"</strong> educational center. Currently, I am a Fullstack developer with 1.5 years of practical experience. Creating modern, fast, and user-friendly web applications is my main goal.",
    locLabel: "Location",
    locValue: "Namangan city",
    eduLabel: "Education",
    eduValue: "\"Algoritm\" center",
    expLabel: "Experience",
    expValue: "1.5 yrs (Fullstack)",
    servTitle: "My Services",
    servSubtitle: "What I can do for your project",
    serv1: "Web Development",
    serv1Desc: "Building modern, fast, and secure websites from scratch. I build both Frontend and Backend architectures fully.",
    serv2: "Responsive Design",
    serv2Desc: "Creating responsive interfaces that look and work perfectly on all devices (mobile, tablet, desktop).",
    serv3: "API & Backend",
    serv3Desc: "Developing robust backend logic, database integrations (PostgreSQL, MongoDB), and secure REST APIs.",
    skillsTitle: "Skills",
    skillsSubtitle: "Technologies I use",
    githubTitle: "GitHub Activity Calendar",
    githubSubtitle: "My open-source contributions in the last year",
    projTitle: "Projects",
    projSubtitle: "My recently developed applications",
    proj1Desc: "A platform providing modern solutions and services. Optimized for fast performance using React.js.",
    projBtn: "Visit Site",
    projSoon: "Coming soon...",
    proj2Desc: "A convenient and modern web application for ordering delicious pizzas. Features a fast and user-friendly interface.",
    proj2Btn: "Visit Site",
    contTitle: "Contact Me",
    contDesc: "I am always ready to work on new projects. If you have questions or offers, drop a message!",
    formName: "Your Name",
    formEmail: "Your Email",
    formMsg: "Your Message",
    formSubmit: "Send Message",
    formSuccess: "Your message was sent successfully!",
    footerRights: "All rights reserved."
  }
};

function App() {
  const [lang, setLang] = useState('uz');
  const [theme, setTheme] = useState('dark');
  const [formStatus, setFormStatus] = useState('');
  const cursorRef = useRef(null);

  const t = translations[lang];

  // Theme effect
  useEffect(() => {
    document.body.className = theme === 'light' ? 'light-mode' : '';
  }, [theme]);

  // Cursor effect
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e) => {
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  // Scroll observer effect
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('slide-up');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      el.style.opacity = '0';
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [lang]); // Re-run when DOM changes due to lang

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus(t.formSuccess);
    e.target.reset();
    setTimeout(() => setFormStatus(''), 4000);
  };

  const toggleLang = () => {
    setLang(lang === 'uz' ? 'en' : 'uz');
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <div className="custom-cursor" ref={cursorRef}></div>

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
              <a href="#about">{t.navAbout}</a>
              <a href="#skills">{t.navSkills}</a>
              <a href="#projects">{t.navProjects}</a>
              
              <div className="nav-controls">
                <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle Theme">
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button onClick={toggleLang} className="lang-btn">
                  <Globe size={16} /> {lang.toUpperCase()}
                </button>
              </div>

              <a href="#contact" className="nav-btn">{t.navContact}</a>
            </div>
          </div>
        </nav>
      </div>

      <div className="container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content animate-on-scroll">
            <div className="badge delay-1">
              <span className="badge-icon">👋</span> {t.heroBadge}
            </div>
            <h1 className="delay-2">
              {t.heroTitle} <span className="text-gradient">Saidakbar</span>
            </h1>
            <p className="hero-subtitle delay-3">
              {t.heroSubtitle}
            </p>
            <a href="#about" className="btn-outline delay-4" style={{ borderRadius: '100px', padding: '1rem 2.5rem', marginTop: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-card)' }}>
              {t.heroBtn} <ChevronDown size={20} />
            </a>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section" style={{ padding: '2rem 0 5rem 0' }}>
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div className="glass-card animate-on-scroll delay-1" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '0.5rem', textShadow: '0 0 20px var(--primary-glow)' }}>1.5+</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '500' }}>{t.statsExp}</p>
            </div>
            <div className="glass-card animate-on-scroll delay-2" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--secondary)', marginBottom: '0.5rem', textShadow: '0 0 20px var(--secondary-glow)' }}>10+</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '500' }}>{t.statsProj}</p>
            </div>
            <div className="glass-card animate-on-scroll delay-3" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--accent)', marginBottom: '0.5rem', textShadow: '0 0 20px var(--accent-glow)' }}>100%</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '500' }}>{t.statsQual}</p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about">
          <h2 className="section-title animate-on-scroll">{t.aboutTitle}</h2>
          <p className="section-subtitle animate-on-scroll delay-1">{t.aboutSubtitle}</p>
          
          <div className="glass-card animate-on-scroll delay-2">
            <p className="about-text" dangerouslySetInnerHTML={{ __html: t.aboutText }} style={{ marginBottom: '2.5rem' }} />
            
            <div className="about-grid">
              <div className="info-item">
                <div className="info-icon"><MapPin size={24} /></div>
                <div className="info-content">
                  <h4>{t.locLabel}</h4>
                  <p>{t.locValue}</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><GraduationCap size={24} /></div>
                <div className="info-content">
                  <h4>{t.eduLabel}</h4>
                  <p>{t.eduValue}</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Briefcase size={24} /></div>
                <div className="info-content">
                  <h4>{t.expLabel}</h4>
                  <p>{t.expValue}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services">
          <h2 className="section-title animate-on-scroll">{t.servTitle}</h2>
          <p className="section-subtitle animate-on-scroll delay-1">{t.servSubtitle}</p>
          
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="glass-card animate-on-scroll delay-1">
              <div style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))', padding: '1rem', borderRadius: '16px', display: 'inline-block', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                <Code size={32} />
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{t.serv1}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>{t.serv1Desc}</p>
            </div>

            <div className="glass-card animate-on-scroll delay-2">
              <div style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(236, 72, 153, 0.2))', padding: '1rem', borderRadius: '16px', display: 'inline-block', marginBottom: '1.5rem', color: 'var(--secondary)' }}>
                <Smartphone size={32} />
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{t.serv2}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>{t.serv2Desc}</p>
            </div>

            <div className="glass-card animate-on-scroll delay-3">
              <div style={{ background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(139, 92, 246, 0.2))', padding: '1rem', borderRadius: '16px', display: 'inline-block', marginBottom: '1.5rem', color: 'var(--accent)' }}>
                <Database size={32} />
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{t.serv3}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>{t.serv3Desc}</p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <h2 className="section-title animate-on-scroll">{t.skillsTitle}</h2>
          <p className="section-subtitle animate-on-scroll delay-1">{t.skillsSubtitle}</p>
          
          <div className="skills-grid">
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

            <div className="glass-card animate-on-scroll delay-2">
              <div className="skill-category">
                <h3><Server size={26} className="text-gradient" /> Backend</h3>
                <div className="tags-wrap">
                  <span className="tag">Node.js</span>
                  <span className="tag">Express.js</span>
                </div>
              </div>
            </div>

            <div className="glass-card animate-on-scroll delay-3">
              <div className="skill-category">
                <h3><Database size={26} className="text-gradient" /> Database</h3>
                <div className="tags-wrap">
                  <span className="tag">MongoDB</span>
                  <span className="tag">PostgreSQL</span>
                </div>
              </div>
            </div>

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

        {/* GitHub Calendar Section */}
        <section id="github">
          <h2 className="section-title animate-on-scroll">{t.githubTitle}</h2>
          <p className="section-subtitle animate-on-scroll delay-1">{t.githubSubtitle}</p>
          <div className="glass-card animate-on-scroll delay-2" style={{ display: 'flex', justifyContent: 'center', padding: '3rem 2rem' }}>
            <div style={{ color: 'var(--text-main)', maxWidth: '100%', overflowX: 'auto' }}>
              <GitHubCalendar 
                username="adhamovm124-sketch" 
                colorScheme={theme === 'light' ? 'light' : 'dark'}
                blockSize={14}
                blockMargin={5}
                fontSize={14}
              />
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects">
          <h2 className="section-title animate-on-scroll">{t.projTitle}</h2>
          <p className="section-subtitle animate-on-scroll delay-1">{t.projSubtitle}</p>
          
          <div className="projects-grid">
            {/* Project 1 */}
            <div className="glass-card animate-on-scroll delay-2 project-card">
              <div className="project-img-placeholder" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(236,72,153,0.1))', border: '1px solid var(--primary)' }}>
                <Layout size={48} opacity={0.8} color="#6366f1" />
                <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>Apex Team</span>
              </div>
              <h3>Apex Team Uz</h3>
              <p>{t.proj1Desc}</p>
              <div className="project-tags">
                <span className="p-tag">React.js</span>
                <span className="p-tag">Frontend</span>
              </div>
              <a href="https://apexteamuz.vercel.app/" target="_blank" rel="noreferrer" className="btn-outline" style={{ background: 'rgba(99,102,241,0.1)', borderColor: 'var(--primary)', color: 'var(--text-main)' }}>{t.projBtn}</a>
            </div>

            {/* Project 2 */}
            <div className="glass-card animate-on-scroll delay-3 project-card">
              <div className="project-img-placeholder" style={{ background: 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(249,115,22,0.1))', border: '1px solid var(--accent)' }}>
                <MonitorSmartphone size={48} opacity={0.8} color="#ef4444" />
                <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>Pizza Shop</span>
              </div>
              <h3>Pizza Shop Uz</h3>
              <p>{t.proj2Desc}</p>
              <div className="project-tags">
                <span className="p-tag">React.js</span>
                <span className="p-tag">Vite</span>
                <span className="p-tag">E-commerce</span>
              </div>
              <a href="https://pizzashopuz.vercel.app/" target="_blank" rel="noreferrer" className="btn-outline" style={{ background: 'rgba(239,68,68,0.1)', borderColor: 'var(--accent)', color: 'var(--text-main)' }}>{t.proj2Btn}</a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact">
          <h2 className="section-title animate-on-scroll">{t.contTitle}</h2>
          
          <div className="glass-card contact-wrap animate-on-scroll delay-1" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', padding: '3rem' }}>
            <p className="contact-desc" style={{ textAlign: 'center' }}>{t.contDesc}</p>
            
            <div className="contact-flex" style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <div className="contact-form" style={{ flex: '1', minWidth: '300px' }}>
                <form onSubmit={handleFormSubmit}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t.formName}</label>
                    <input type="text" required className="form-input" />
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t.formEmail}</label>
                    <input type="email" required className="form-input" />
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t.formMsg}</label>
                    <textarea required rows="4" className="form-input" style={{ resize: 'vertical' }}></textarea>
                  </div>
                  <button type="submit" className="btn-outline" style={{ width: '100%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: '#fff', border: 'none' }}>
                    {t.formSubmit}
                  </button>
                  {formStatus && (
                    <div className="form-success" style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(34, 197, 94, 0.2)', color: '#4ade80', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
                      {formStatus}
                    </div>
                  )}
                </form>
              </div>

              <div className="contact-socials" style={{ flex: '1', minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center' }}>
                <a href="https://t.me/AbdullayevSaidakbar" target="_blank" rel="noreferrer" className="social-btn">
                  <Send size={22} /> Telegram
                </a>
                <a href="https://instagram.com/1._abdullayev__" target="_blank" rel="noreferrer" className="social-btn instagram">
                  <InstagramIcon size={22} /> Instagram
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer>
          <p>© {new Date().getFullYear()} Saidakbar Abdullayev. {t.footerRights}</p>
        </footer>
      </div>
    </>
  );
}

export default App;
