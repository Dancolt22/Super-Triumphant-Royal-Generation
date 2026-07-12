import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Heart, Mail, Phone, MapPin } from 'lucide-react';
import Home from './components/Home';
import CursorGlitter from './components/effects/CursorGlitter';
import LoadingScreenB from './components/effects/LoadingScreenB';
import { CHURCH, SOCIAL_LINKS } from './constants/data';
import './App.css';

function App() {
  const [theme, setTheme] = useState('dark');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
  const [visitSuccess, setVisitSuccess] = useState(false);
  const [visitName, setVisitName] = useState('');
  const [comingSoonFeature, setComingSoonFeature] = useState(null);

  // Sync theme selection to document class list
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleVisitSubmit = (e) => {
    e.preventDefault();
    if (!visitName.trim()) return;
    setVisitSuccess(true);
  };

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      // Small offset for fixed navbar
      const navbarHeight = 90;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const openComingSoon = (feature) => {
    setIsMobileMenuOpen(false);
    setComingSoonFeature(feature);
  };

  return (
    <div className="app-container">
      {/* Option B Loading Screen Overlay */}
      <LoadingScreenB />

      {/* Golden Mouse Trail Particle Effect */}
      <CursorGlitter />

      {/* Floating Glass Navbar */}
      <nav className="navbar">
        <div className="nav-brand" onClick={() => scrollToSection('hero')}>
          <svg className="nav-logo" width="20" height="30" viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: 'var(--accent-primary)', marginRight: '8px' }}>
            <path d="M10 2C10 0.9 10.9 0 12 0C13.1 0 14 0.9 14 2V10H20C21.1 10 22 10.9 22 12C22 13.1 21.1 14 20 14H14V34C14 35.1 13.1 36 12 36C10.9 36 10 35.1 10 34V14H4C2.9 14 2 13.1 2 12C2 10.9 2.9 10 4 10H10V2Z" fill="currentColor"/>
          </svg>
          <span className="font-serif">Triumphant Royal</span>
        </div>

        <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <button className="nav-item" onClick={() => scrollToSection('hero')}>
            Home
          </button>
          <button className="nav-item" onClick={() => scrollToSection('about')}>
            About
          </button>
          <button className="nav-item" onClick={() => scrollToSection('vision')}>
            Vision
          </button>
          <button className="nav-item" onClick={() => scrollToSection('leadership')}>
            Leadership
          </button>
          <button className="nav-item" onClick={() => scrollToSection('services')}>
            Services
          </button>
          <button className="nav-item" onClick={() => scrollToSection('departments')}>
            Departments
          </button>
          <button className="nav-item text-accent-nav" onClick={() => openComingSoon('Sermons')}>
            Sermons
          </button>
          <button className="nav-item text-accent-nav" onClick={() => openComingSoon('Giving')}>
            Giving
          </button>
          <button className="nav-item" onClick={() => scrollToSection('contact')}>
            Contact
          </button>
        </div>

        <div className="nav-right">
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Main Single Page Content */}
      <main className="main-content">
        <Home 
          scrollToSection={scrollToSection}
          openComingSoon={openComingSoon}
          openVisitModal={() => { setIsVisitModalOpen(true); setVisitSuccess(false); setVisitName(''); }} 
        />
      </main>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="font-serif">Triumphant Royal</h3>
            <p>Grace and Faith Tabernacle. A community of believers dedicated to true holiness, preaching the uncompromising word of God, and preparing a heaven-bound generation.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>Home Welcome</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About Our Story</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services & Schedule</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); openComingSoon('Giving'); }}>Online Giving</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Info</h4>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={14} style={{ color: 'var(--accent-primary)' }} /> {CHURCH.address}
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={14} style={{ color: 'var(--accent-primary)' }} /> {CHURCH.email}
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={14} style={{ color: 'var(--accent-primary)' }} /> {CHURCH.phone[0]} / {CHURCH.phone[1]}
            </p>
          </div>
          <div className="footer-col">
            <h4>Weekly Newsletter</h4>
            <p>Subscribe to stay up to date with events, community updates, and weekly reflections.</p>
            <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert("Successfully subscribed to newsletter! (Mock submit)"); e.target.reset(); }}>
              <input type="email" placeholder="Your email..." required className="form-input" />
              <button className="btn-primary" type="submit">Join</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {CHURCH.name}. All rights reserved.</p>
          <div className="footer-socials" style={{ display: 'flex', gap: '12px' }}>
            <a href={SOCIAL_LINKS.telegram.url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>Telegram</a>
            <a href={SOCIAL_LINKS.whatsapp.url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>WhatsApp</a>
            <a href="#" className="social-inactive" onClick={e => e.preventDefault()} style={{ opacity: 0.4, cursor: 'not-allowed' }}>FB</a>
            <a href="#" className="social-inactive" onClick={e => e.preventDefault()} style={{ opacity: 0.4, cursor: 'not-allowed' }}>IG</a>
            <a href="#" className="social-inactive" onClick={e => e.preventDefault()} style={{ opacity: 0.4, cursor: 'not-allowed' }}>YT</a>
          </div>
        </div>
      </footer>

      {/* Coming Soon Glassmorphic Modal */}
      {comingSoonFeature && (
        <div className="modal-overlay" onClick={() => setComingSoonFeature(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setComingSoonFeature(null)}>
              <X size={20} />
            </button>
            <div className="modal-header" style={{ textAlign: 'center', padding: '10px 0' }}>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', color: 'var(--accent-primary)', marginBottom: '12px' }}>
                Coming Soon
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '24px' }}>
                The <strong>{comingSoonFeature}</strong> feature for Triumphant Royal Generation Christian Centre is currently under development. Check back soon for updates!
              </p>
              <button 
                className="btn-primary" 
                onClick={() => setComingSoonFeature(null)}
                style={{ width: '100%' }}
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Plan Your Visit Modal Popup */}
      {isVisitModalOpen && (
        <div className="modal-overlay" onClick={() => setIsVisitModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsVisitModalOpen(false)}>
              <X size={20} />
            </button>
            <div className="modal-header">
              <h3>Plan Your Visit</h3>
              <p style={{ fontSize: '0.85rem' }}>Let us know you're coming so we can welcome you!</p>
            </div>
            <div className="modal-body">
              {!visitSuccess ? (
                <form onSubmit={handleVisitSubmit}>
                  <div className="form-group">
                    <label className="form-label">First & Last Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={visitName}
                      onChange={(e) => setVisitName(e.target.value)}
                      placeholder="Jane Doe"
                      required
                      style={{ width: '100%' }}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="janedoe@example.com"
                      required
                      style={{ width: '100%' }}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Select Service Time</label>
                    <select className="form-select">
                      <option>Sunday school at 8:00 AM</option>
                      <option>Tuesday Bible Study at 6:00 PM</option>
                      <option>Thursday Hour of Freedom at 9:00 AM</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Bringing children? (Ages 0-11)</label>
                    <select className="form-select">
                      <option>No children</option>
                      <option>1 child</option>
                      <option>2 children</option>
                      <option>3 or more children</option>
                    </select>
                  </div>

                  <button className="btn-primary" type="submit" style={{ width: '100%', marginTop: '12px' }}>
                    Confirm Visit Plans
                  </button>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <Heart size={48} style={{ color: 'var(--accent-primary)', marginBottom: '16px' }} />
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>We Can't Wait to Meet You, {visitName}!</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                    Your visit details have been recorded. Stop by the **Welcome Center** in the main lobby when you arrive to pick up a free welcome gift bag we have prepared for you.
                  </p>
                  <button 
                    className="btn-secondary" 
                    onClick={() => setIsVisitModalOpen(false)}
                    style={{ width: '100%', marginTop: '24px' }}
                  >
                    Close Window
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
