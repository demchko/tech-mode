import React, { useState, useRef } from 'react';
import './App.css';
import { translations } from './translations';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState('uk');
  const [formStatus, setFormStatus] = useState('idle');
  const formRef = useRef();
  const t = translations[lang];

  const toggleLang = () => {
    setLang(lang === 'uk' ? 'en' : 'uk');
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    const formData = new FormData(formRef.current);
    
    fetch('https://formsubmit.co/ajax/techmode.ar@gmail.com', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setFormStatus('success');
          formRef.current.reset();
          setTimeout(() => setFormStatus('idle'), 5000);
        } else {
          setFormStatus('error');
          setTimeout(() => setFormStatus('idle'), 5000);
        }
      })
      .catch(() => {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 5000);
      });
  };

  const getButtonText = () => {
    switch (formStatus) {
      case 'sending': return lang === 'uk' ? 'Надсилання...' : 'Sending...';
      case 'success': return lang === 'uk' ? '✓ Надіслано!' : '✓ Sent!';
      case 'error': return lang === 'uk' ? 'Помилка. Спробуйте ще.' : 'Error. Try again.';
      default: return t.contact.form.submit;
    }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">TM</span>
            <span className="logo-text">Tech Mode</span>
          </div>
          
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={'hamburger ' + (menuOpen ? 'active' : '')}></span>
          </button>

          <ul className={'nav-links ' + (menuOpen ? 'active' : '')}>
            <li><button onClick={() => scrollToSection('services')}>{t.nav.services}</button></li>
            <li><button onClick={() => scrollToSection('portfolio')}>{t.nav.portfolio}</button></li>
            <li><button onClick={() => scrollToSection('process')}>{t.nav.process}</button></li>
            <li><button onClick={() => scrollToSection('contact')} className="nav-cta">{t.nav.contact}</button></li>
            <li>
              <button onClick={toggleLang} className="lang-toggle">
                {lang === 'uk' ? 'EN' : 'UA'}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">{t.hero.badge}</div>
          <h1>
            {t.hero.title} <span className="gradient-text">{t.hero.titleHighlight}</span> {t.hero.titleEnd}
          </h1>
          <p className="hero-subtitle">
            {t.hero.subtitle}
          </p>
          <div className="hero-buttons">
            <button onClick={() => scrollToSection('contact')} className="btn-primary">
              {t.hero.cta}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="btn-secondary">
              {t.hero.secondary}
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="card-dots">
              <span></span><span></span><span></span>
            </div>
            <div className="card-content">
              <div className="card-line long"></div>
              <div className="card-line medium"></div>
              <div className="card-line short"></div>
              <div className="card-button"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="section-header">
          <span className="section-tag">{t.services.tag}</span>
          <h2>{t.services.title}</h2>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M3 9h18M9 21V9"/>
              </svg>
            </div>
            <h3>{t.services.landing.title}</h3>
            <p>{t.services.landing.desc}</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="5" y="2" width="14" height="20" rx="2"/>
                <path d="M12 18h.01"/>
              </svg>
            </div>
            <h3>{t.services.mobile.title}</h3>
            <p>{t.services.mobile.desc}</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <h3>{t.services.fast.title}</h3>
            <p>{t.services.fast.desc}</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <h3>{t.services.education.title}</h3>
            <p>{t.services.education.desc}</p>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="why-us">
        <div className="section-header">
          <span className="section-tag">{t.whyUs.tag}</span>
          <h2>{t.whyUs.title}</h2>
        </div>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">{t.whyUs.stats.projects.number}</span>
            <span className="stat-label">{t.whyUs.stats.projects.label}</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{t.whyUs.stats.clients.number}</span>
            <span className="stat-label">{t.whyUs.stats.clients.label}</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{t.whyUs.stats.experience.number}</span>
            <span className="stat-label">{t.whyUs.stats.experience.label}</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{t.whyUs.stats.students.number}</span>
            <span className="stat-label">{t.whyUs.stats.students.label}</span>
          </div>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12l2 2 4-4"/>
                <circle cx="12" cy="12" r="10"/>
              </svg>
            </div>
            <h4>{t.whyUs.features.quality.title}</h4>
            <p>{t.whyUs.features.quality.desc}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
            </div>
            <h4>{t.whyUs.features.support.title}</h4>
            <p>{t.whyUs.features.support.desc}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
              </svg>
            </div>
            <h4>{t.whyUs.features.price.title}</h4>
            <p>{t.whyUs.features.price.desc}</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio">
        <div className="section-header">
          <span className="section-tag">{t.portfolio.tag}</span>
          <h2>{t.portfolio.title}</h2>
        </div>
        <div className="portfolio-grid">
          <a href={t.portfolio.portfolioSite.url} target="_blank" rel="noopener noreferrer" className="portfolio-card">
            <div className="portfolio-preview p1">
              <div className="preview-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <h3 className="preview-title">{t.portfolio.portfolioSite.title}</h3>
              <span className="preview-link">
                Переглянути
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </span>
            </div>
            <div className="portfolio-info">
              <h4>{t.portfolio.portfolioSite.title}</h4>
              <span>{t.portfolio.portfolioSite.category}</span>
            </div>
          </a>
          <a href={t.portfolio.bondHookah.url} target="_blank" rel="noopener noreferrer" className="portfolio-card">
            <div className="portfolio-preview p2">
              <div className="preview-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
              </div>
              <h3 className="preview-title">{t.portfolio.bondHookah.title}</h3>
              <span className="preview-link">
                Переглянути
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </span>
            </div>
            <div className="portfolio-info">
              <h4>{t.portfolio.bondHookah.title}</h4>
              <span>{t.portfolio.bondHookah.category}</span>
            </div>
          </a>
          <a href={t.portfolio.stuc4you.url} target="_blank" rel="noopener noreferrer" className="portfolio-card">
            <div className="portfolio-preview p3">
              <div className="preview-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              <h3 className="preview-title">{t.portfolio.stuc4you.title}</h3>
              <span className="preview-link">
                Переглянути
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </span>
            </div>
            <div className="portfolio-info">
              <h4>{t.portfolio.stuc4you.title}</h4>
              <span>{t.portfolio.stuc4you.category}</span>
            </div>
          </a>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="process">
        <div className="section-header">
          <span className="section-tag">{t.process.tag}</span>
          <h2>{t.process.title}</h2>
        </div>
        <div className="process-steps">
          <div className="process-step">
            <div className="step-number">01</div>
            <h3>{t.process.step1.title}</h3>
            <p>{t.process.step1.desc}</p>
          </div>
          <div className="process-step">
            <div className="step-number">02</div>
            <h3>{t.process.step2.title}</h3>
            <p>{t.process.step2.desc}</p>
          </div>
          <div className="process-step">
            <div className="step-number">03</div>
            <h3>{t.process.step3.title}</h3>
            <p>{t.process.step3.desc}</p>
          </div>
          <div className="process-step">
            <div className="step-number">04</div>
            <h3>{t.process.step4.title}</h3>
            <p>{t.process.step4.desc}</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>{t.cta.title}</h2>
          <p>{t.cta.subtitle}</p>
          <button onClick={() => scrollToSection('contact')} className="btn-primary large">
            {t.cta.button}
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="section-header">
          <span className="section-tag">{t.contact.tag}</span>
          <h2>{t.contact.title}</h2>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <p>{t.contact.subtitle}</p>
            <div className="contact-methods">
              <a href="mailto:hello@techmode.ua" className="contact-method">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="M22 6l-10 7L2 6"/>
                </svg>
                techmore.ar@gmail.com
              </a>
              <a href="https://t.me/techmode" className="contact-method">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                </svg>
                @techmode
              </a>
              <div className="contact-method phone-method">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                <div className="phone-numbers">
                  {t.contact.phoneNumbers.map(function(phone, index) {
                    return (
                      <a key={index} href={'tel:' + phone.replace(/\s/g, '')}>{phone}</a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <input type="hidden" name="_subject" value="Нова заявка з сайту Tech Mode" />
            <input type="hidden" name="_template" value="table" />
            <input type="text" name="_honey" style={{display: 'none'}} />
            <div className="form-group">
              <input type="text" name="name" placeholder={t.contact.form.name} required />
            </div>
            <div className="form-group">
              <input type="email" name="email" placeholder={t.contact.form.email} required />
            </div>
            <div className="form-group">
              <textarea name="message" placeholder={t.contact.form.message} rows="4" required></textarea>
            </div>
            <button 
              type="submit" 
              className={'btn-primary' + (formStatus === 'success' ? ' success' : '') + (formStatus === 'error' ? ' error' : '')}
              disabled={formStatus === 'sending'}
            >
              {getButtonText()}
              {formStatus === 'idle' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                </svg>
              )}
              {formStatus === 'sending' && (
                <span className="spinner"></span>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-icon">TM</span>
              <span className="logo-text">Tech Mode</span>
            </div>
            <p>{t.footer.tagline}</p>
          </div>
          <div className="footer-links">
            <button onClick={() => scrollToSection('services')}>{t.nav.services}</button>
            <button onClick={() => scrollToSection('portfolio')}>{t.nav.portfolio}</button>
            <button onClick={() => scrollToSection('process')}>{t.nav.process}</button>
            <button onClick={() => scrollToSection('contact')}>{t.nav.contact}</button>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
