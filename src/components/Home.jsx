import React, { useState, useEffect } from 'react';
import { 
  Clock, MapPin, Compass, ArrowRight, Star, Users, Flame, 
  BookOpen, User, Heart, Droplet, Camera, Music, Shield, 
  Mail, Phone, Send, MessageCircle 
} from 'lucide-react';
import LivingScripture from './sections/LivingScripture';
import { CHURCH, SOCIAL_LINKS } from '../constants/data';

// Custom SVG Cross component for premium visuals
const SVGCross = ({ className, size = 48 }) => (
  <svg 
    width={size} 
    height={size * 1.5} 
    viewBox="0 0 24 36" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path 
      d="M10 2C10 0.9 10.9 0 12 0C13.1 0 14 0.9 14 2V10H20C21.1 10 22 10.9 22 12C22 13.1 21.1 14 20 14H14V34C14 35.1 13.1 36 12 36C10.9 36 10 35.1 10 34V14H4C2.9 14 2 13.1 2 12C2 10.9 2.9 10 4 10H10V2Z" 
      fill="currentColor"
    />
  </svg>
);

export default function Home({ scrollToSection, openComingSoon, openVisitModal }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Calculate time remaining to the next Sunday at 8:00 AM (Sunday School)
  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date();
      const nextSunday = new Date();
      
      const daysToSunday = (7 - now.getDay()) % 7;
      nextSunday.setDate(now.getDate() + daysToSunday);
      nextSunday.setHours(8, 0, 0, 0);

      // If Sunday 8 AM has passed today, move to next Sunday
      if (now.getDay() === 0 && now.getHours() >= 10) {
        nextSunday.setDate(nextSunday.getDate() + 7);
      }

      const difference = nextSunday.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      
      {/* ==================== SECTION 1: HERO ==================== */}
      <section id="hero" className="triumphant-hero">
        {/* Glow Orbs */}
        <div className="glow-orb glow-orb-gold" style={{ top: '10%', left: '15%' }} />
        <div className="glow-orb glow-orb-red" style={{ bottom: '20%', right: '10%' }} />

        {/* Floating cross */}
        <div className="hero-cross-container">
          <SVGCross className="hero-cross-graphic" size={60} />
        </div>

        <p className="hero-header-subtitle">{CHURCH.subtitle}</p>
        <h1 className="hero-header-title">
          Triumphant Royal Generation 
          <span>Christian Centre</span>
        </h1>
        <p className="hero-tagline">"{CHURCH.tagline}"</p>
        <p className="hero-about-text">{CHURCH.about}</p>

        <div className="cta-group" style={{ zIndex: 2 }}>
          <button className="btn-primary btn-lg" onClick={() => scrollToSection('services')}>
            Fellowship Schedule
          </button>
          <button className="btn-secondary btn-lg" onClick={openVisitModal}>
            Plan Your Visit
          </button>
        </div>

        <div className="hero-fade-overlay" />
      </section>

      {/* ==================== COUNTDOWN SECTION ==================== */}
      <section className="countdown-section" style={{ margin: '40px 0' }}>
        <div className="glass-card">
          <div className="countdown-container">
            <div className="countdown-info">
              <h3>Join Our Next Fellowship</h3>
              <p>
                <Clock size={16} className="text-accent" /> Sunday at 8:00 AM &bull; Sunday School & Worship
              </p>
            </div>
            <div className="countdown-timer">
              <div className="timer-box">
                <span className="timer-num">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="timer-label">Days</span>
              </div>
              <div className="timer-box">
                <span className="timer-num">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="timer-label">Hrs</span>
              </div>
              <div className="timer-box">
                <span className="timer-num">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="timer-label">Mins</span>
              </div>
              <div className="timer-box accent-box">
                <span className="timer-num">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="timer-label">Secs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: ABOUT ("OUR STORY") ==================== */}
      <section id="about" className="welcome-grid section-bg" style={{ padding: '60px 24px', borderRadius: '16px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '48px', alignItems: 'center' }}>
        <div className="about-left">
          <div className="about-left-header">
            <SVGCross className="about-cross-icon" size={28} />
            <div>
              <p className="hero-header-subtitle" style={{ margin: 0, fontSize: '0.85rem' }}>About Us</p>
              <h2 style={{ fontSize: '2.2rem', marginTop: '4px' }}>Our Story</h2>
            </div>
          </div>
          
          <p style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
            We are a Bible-believing church set on a mandate to raise a triumphant generation. Through the preaching of the raw, undiluted word of faith and grace, we prepare souls for heaven while helping them walk in earthly victory.
          </p>
          <p className="about-statement" style={{ borderLeft: '3px solid var(--accent-primary)', paddingLeft: '16px', margin: '20px 0', fontStyle: 'italic', color: 'var(--accent-primary)' }}>
            "{CHURCH.communityStatement}"
          </p>
          <p style={{ marginTop: '20px', color: 'var(--text-secondary)' }}>
            We welcome everyone who seeks to know Jesus Christ more, grow in faith, and serve in holiness. Join us this week for any of our services and experience the difference that true grace makes.
          </p>
        </div>

        {/* Right side utilizing space beautifully with Declaration and Service Snapshot */}
        <div className="about-right" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Declaration Card */}
          <div className="declaration-card" style={{ padding: '24px', borderRadius: '16px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', backdropFilter: 'var(--glass-blur)' }}>
            <div className="declaration-title" style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '1.3rem', marginBottom: '8px' }}>"{CHURCH.declaration}"</div>
            <div className="declaration-scripture-ref" style={{ color: 'var(--text-secondary)', opacity: 0.8, fontSize: '0.85rem', marginBottom: '10px' }}>— {CHURCH.themeScripture.ref}</div>
            <div className="declaration-scripture-text" style={{ fontStyle: 'italic', lineHeight: '1.6', fontSize: '0.98rem' }}>
              "{CHURCH.themeScripture.text}"
            </div>
          </div>

          {/* Quick Schedule Snapshot */}
          <div className="schedule-snapshot-card" style={{ padding: '24px', borderRadius: '16px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', backdropFilter: 'var(--glass-blur)' }}>
            <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Clock size={18} style={{ color: 'var(--accent-primary)' }} /> Fellowship Snapshot
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '8px' }}>
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Sunday School</span>
                <span style={{ color: 'var(--accent-primary)', fontSize: '0.95rem', fontWeight: '600' }}>8:00 AM</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '8px' }}>
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Tuesday Bible Study</span>
                <span style={{ color: 'var(--accent-primary)', fontSize: '0.95rem', fontWeight: '600' }}>6:00 PM</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>Thursday Hour of Freedom</span>
                <span style={{ color: 'var(--accent-primary)', fontSize: '0.95rem', fontWeight: '600' }}>9:00 AM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: VISION ==================== */}
      <section id="vision" className="highlights-section" style={{ padding: '60px 0' }}>
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p className="hero-header-subtitle" style={{ fontSize: '0.85rem' }}>Our Mandate</p>
          <h2 style={{ fontSize: '2.2rem' }}>Our Vision</h2>
          <div className="section-divider" />
        </div>

        <div className="vision-grid">
          <div className="vision-card">
            <div className="vision-icon-box">
              <BookOpen size={24} />
            </div>
            <h3>Uncompromising Truth</h3>
            <p style={{ fontSize: '0.98rem', lineHeight: '1.6' }}>
              To ensure the truth we are mandated to preach from the Bible is preserved without dilution, guiding believers in righteousness.
            </p>
          </div>

          <div className="vision-card">
            <div className="vision-icon-box">
              <Star size={24} />
            </div>
            <h3>Heaven Conscious Living</h3>
            <p style={{ fontSize: '0.98rem', lineHeight: '1.6' }}>
              To remain among the end time churches that stay Heaven conscious, preaching holiness and preparing souls for the coming of our Lord.
            </p>
          </div>
        </div>

        {/* Holiness Banner */}
        <div className="holiness-banner-row">
          <div className="holiness-pill">
            "{CHURCH.importantMessage}"
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4: LEADERSHIP ==================== */}
      <section id="leadership" style={{ padding: '60px 0' }}>
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p className="hero-header-subtitle" style={{ fontSize: '0.85rem' }}>Shepherds of the House</p>
          <h2 style={{ fontSize: '2.2rem' }}>Our Leadership</h2>
          <div className="section-divider" />
        </div>

        {/* Unified Pastors Card Layout */}
        <div className="unified-leadership-card glass-card">
          <div className="pastors-image-container">
            <img src="/pastors.jpg" alt="Pastor & Pastor Mrs. Christian C. Nwachukwu" className="pastors-image" />
            <div className="pastors-image-glow" />
          </div>
          
          <div className="pastors-details">
            <div className="pastor-detail-item">
              <h3>{CHURCH.leadership.overseer.name}</h3>
              <span className="pastor-role">{CHURCH.leadership.overseer.role}</span>
              <p className="pastor-bio">
                {CHURCH.leadership.overseer.bio}
              </p>
            </div>
            
            <div className="pastor-divider" />
            
            <div className="pastor-detail-item">
              <h3>{CHURCH.leadership.coPastor.name}</h3>
              <span className="pastor-role">{CHURCH.leadership.coPastor.role}</span>
              <p className="pastor-bio">
                {CHURCH.leadership.coPastor.bio || CHURCH.leadership.coPastor.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 5: LIVING SCRIPTURE ==================== */}
      <LivingScripture />

      {/* ==================== SECTION 6: SERVICE SCHEDULE ==================== */}
      <section id="services" style={{ padding: '60px 0' }}>
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p className="hero-header-subtitle" style={{ fontSize: '0.85rem' }}>Fellowship Times</p>
          <h2 style={{ fontSize: '2.2rem' }}>Service Schedule</h2>
          <div className="section-divider" />
        </div>

        <div className="schedule-grid">
          {/* Weekly Services */}
          <div className="schedule-column">
            <h3>Weekly Services</h3>
            <div className="schedule-card-list">
              {CHURCH.services.weekly.map((service, index) => (
                <div className="schedule-card-item" key={index}>
                  <div className="schedule-card-info">
                    <h4>{service.title}</h4>
                    <p>{service.day}</p>
                  </div>
                  <span className="schedule-card-time">{service.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Services */}
          <div className="schedule-column">
            <h3>Monthly Services</h3>
            <div className="schedule-card-list">
              {CHURCH.services.monthly.map((service, index) => (
                <div className="schedule-card-item monthly-service" key={index}>
                  <div className="schedule-card-info">
                    <h4>{service.title}</h4>
                    {service.subtitle && <p>{service.subtitle}</p>}
                  </div>
                  <span className="schedule-card-occurrence">{service.occurrence}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 7: DEPARTMENTS ==================== */}
      <section id="departments" style={{ padding: '60px 0' }}>
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p className="hero-header-subtitle" style={{ fontSize: '0.85rem' }}>Ways to Serve</p>
          <h2 style={{ fontSize: '2.2rem' }}>Our Departments</h2>
          <div className="section-divider" />
        </div>

        <div className="departments-grid">
          {CHURCH.departments.map((dept) => {
            let IconComponent = Shield; // Default fallback
            if (dept.icon === 'Heart') IconComponent = Heart;
            else if (dept.icon === 'Droplet') IconComponent = Droplet;
            else if (dept.icon === 'Camera') IconComponent = Camera;
            else if (dept.icon === 'Music') IconComponent = Music;
            else if (dept.icon === 'Shield') IconComponent = Shield;

            return (
              <div className="department-card" key={dept.id}>
                <div className="department-header">
                  <div className="department-icon-wrapper">
                    <IconComponent size={22} />
                  </div>
                  <h3>{dept.name}</h3>
                </div>
                <p className="department-desc" style={{ color: 'var(--text-secondary)' }}>
                  {dept.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Highlights Grid (Action Cards) */}
        <div style={{ marginTop: '50px', textAlign: 'center' }}>
          <h3 className="font-serif" style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Grow in Grace</h3>
          <div className="features-grid">
            {/* Leadership Shortcut */}
            <div className="glass-card feature-card" style={{ padding: '24px' }}>
              <div className="feature-icon-box" style={{ margin: '0 auto 16px' }}>
                <Users size={20} />
              </div>
              <h3>Leadership</h3>
              <p style={{ fontSize: '0.85rem' }}>Meet the shepherds called to raise a heaven-bound generation.</p>
              <div className="feature-link" onClick={() => scrollToSection('leadership')}>
                View Shepherds <ArrowRight size={14} />
              </div>
            </div>

            {/* Sermons Coming Soon */}
            <div className="glass-card feature-card" style={{ padding: '24px' }}>
              <div className="feature-icon-box" style={{ margin: '0 auto 16px' }}>
                <Star size={20} />
              </div>
              <h3>Sermons</h3>
              <p style={{ fontSize: '0.85rem' }}>Listen to spirit-filled audio podcasts of our weekly messages.</p>
              <div className="feature-link" onClick={() => openComingSoon('Sermons')}>
                Listen to Sermons (Coming Soon) <ArrowRight size={14} />
              </div>
            </div>

            {/* Giving Coming Soon */}
            <div className="glass-card feature-card" style={{ padding: '24px' }}>
              <div className="feature-icon-box" style={{ margin: '0 auto 16px' }}>
                <Flame size={20} />
              </div>
              <h3>Online Giving</h3>
              <p style={{ fontSize: '0.85rem' }}>Support our missions campaign and help spread the gospel.</p>
              <div className="feature-link" onClick={() => openComingSoon('Giving')}>
                Support Missions (Coming Soon) <ArrowRight size={14} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 8: CONTACT ==================== */}
      <section id="contact" style={{ padding: '60px 0' }}>
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p className="hero-header-subtitle" style={{ fontSize: '0.85rem' }}>Get in Touch</p>
          <h2 style={{ fontSize: '2.2rem' }}>Contact Us</h2>
          <div className="section-divider" />
        </div>

        {/* 3 Clickable Contact Info Cards */}
        <div className="contact-info-grid">
          <a href={`tel:${CHURCH.phone[0]}`} className="contact-info-card">
            <Phone className="contact-card-icon" size={32} />
            <h4>Call Us</h4>
            <p>{CHURCH.phone[0]}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--accent-hover)', marginTop: '4px' }}>Tap to call direct</p>
          </a>

          <a href={`mailto:${CHURCH.email}`} className="contact-info-card">
            <Mail className="contact-card-icon" size={32} />
            <h4>Email Us</h4>
            <p>{CHURCH.email}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--accent-hover)', marginTop: '4px' }}>Tap to send email</p>
          </a>

          <a href={`https://maps.google.com/?q=${encodeURIComponent(CHURCH.address)}`} target="_blank" rel="noopener noreferrer" className="contact-info-card">
            <MapPin className="contact-card-icon" size={32} />
            <h4>Visit Us</h4>
            <p>{CHURCH.address}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--accent-hover)', marginTop: '4px' }}>Open in Google Maps</p>
          </a>
        </div>

        {/* Row of 5 Floating Action Pills */}
        <div className="action-buttons-row">
          <a href={`tel:${CHURCH.phone[0]}`} className="action-pill-btn">
            <Phone size={16} /> Call Direct
          </a>
          <a href={`mailto:${CHURCH.email}`} className="action-pill-btn">
            <Mail size={16} /> Email Office
          </a>
          {SOCIAL_LINKS.telegram.active && (
            <a href={SOCIAL_LINKS.telegram.url} target="_blank" rel="noopener noreferrer" className="action-pill-btn pill-telegram">
              <Send size={16} /> Telegram Channel
            </a>
          )}
          {SOCIAL_LINKS.whatsapp.active && (
            <a href={SOCIAL_LINKS.whatsapp.url} target="_blank" rel="noopener noreferrer" className="action-pill-btn pill-whatsapp">
              <MessageCircle size={16} /> WhatsApp Chat
            </a>
          )}
          <a href={`https://maps.google.com/?q=${encodeURIComponent(CHURCH.address)}`} target="_blank" rel="noopener noreferrer" className="action-pill-btn">
            <Compass size={16} /> Directions
          </a>
        </div>

        {/* Interactive Location Section Map */}
        <div className="location-section glass-card" style={{ marginTop: '50px' }}>
          <div className="location-details">
            <h2>Our Tabernacle Location</h2>
            <p style={{ marginBottom: '24px' }}>Join us this weekend for an unforgettable encounter with the Holy Spirit. We look forward to welcoming you!</p>
            
            <div className="location-item">
              <MapPin size={24} />
              <div>
                <h4>Sanctuary Address</h4>
                <p>{CHURCH.address}</p>
              </div>
            </div>

            <div className="location-item">
              <Clock size={24} />
              <div>
                <h4>Main Gathering</h4>
                <p>Sundays: 8:00 AM (Sunday School) &bull; 9:00 AM (Main Service)</p>
                <p>Thursdays: 9:00 AM (Hour of Freedom)</p>
              </div>
            </div>
          </div>

          <div className="location-map-mock">
            <div className="map-grid-pattern"></div>
            <div className="map-pin-container">
              <MapPin className="map-marker" />
              <div className="map-card-popup">
                <h5>Grace & Faith Tabernacle</h5>
                <p>19 Akinbi Close, Ojokoro, Lagos</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
