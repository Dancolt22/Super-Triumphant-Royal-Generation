import React, { useState, useEffect, useRef } from 'react';
import { LIVING_SCRIPTURE_VERSES } from '../../constants/data';
import { Quote } from 'lucide-react';

export default function LivingScripture() {
  const [verses, setVerses] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animateKey, setAnimateKey] = useState(0); // Used to force re-render/re-animate text
  const timerRef = useRef(null);

  // Shuffle array on mount
  useEffect(() => {
    const shuffleArray = (array) => {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };
    
    setVerses(shuffleArray(LIVING_SCRIPTURE_VERSES));
  }, []);

  // Setup auto-rotation every 17 seconds
  useEffect(() => {
    if (verses.length === 0) return;

    const startTimer = () => {
      timerRef.current = setInterval(() => {
        handleNext();
      }, 17000);
    };

    startTimer();

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [verses, currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % verses.length);
    setAnimateKey((prev) => prev + 1);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + verses.length) % verses.length);
    setAnimateKey((prev) => prev + 1);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    setAnimateKey((prev) => prev + 1);
  };

  if (verses.length === 0) return null;

  const currentVerse = verses[currentIndex];
  const words = currentVerse.text.split(' ');

  // Dot navigation pagination logic: Show max 15 dots with ellipsis
  const renderDots = () => {
    const total = verses.length;
    const active = currentIndex;
    const maxVisible = 15;
    
    if (total <= maxVisible) {
      return verses.map((_, i) => (
        <button
          key={i}
          className={`scripture-dot ${i === active ? 'active' : ''}`}
          onClick={() => handleDotClick(i)}
          aria-label={`Go to scripture ${i + 1}`}
        />
      ));
    }

    const dots = [];
    
    // Always show first dot
    dots.push(
      <button
        key={0}
        className={`scripture-dot ${active === 0 ? 'active' : ''}`}
        onClick={() => handleDotClick(0)}
        aria-label="Go to scripture 1"
      />
    );

    let start = 1;
    let end = total - 2;

    if (active < 8) {
      // Near start
      end = 12;
      for (let i = start; i <= end; i++) {
        dots.push(
          <button
            key={i}
            className={`scripture-dot ${i === active ? 'active' : ''}`}
            onClick={() => handleDotClick(i)}
            aria-label={`Go to scripture ${i + 1}`}
          />
        );
      }
      dots.push(<span key="ellipsis-end" className="scripture-dot-ellipsis">&bull;&bull;&bull;</span>);
    } else if (active > total - 9) {
      // Near end
      start = total - 13;
      dots.push(<span key="ellipsis-start" className="scripture-dot-ellipsis">&bull;&bull;&bull;</span>);
      for (let i = start; i <= end; i++) {
        dots.push(
          <button
            key={i}
            className={`scripture-dot ${i === active ? 'active' : ''}`}
            onClick={() => handleDotClick(i)}
            aria-label={`Go to scripture ${i + 1}`}
          />
        );
      }
    } else {
      // Somewhere in the middle
      start = active - 5;
      end = active + 5;
      dots.push(<span key="ellipsis-start" className="scripture-dot-ellipsis">&bull;&bull;&bull;</span>);
      for (let i = start; i <= end; i++) {
        dots.push(
          <button
            key={i}
            className={`scripture-dot ${i === active ? 'active' : ''}`}
            onClick={() => handleDotClick(i)}
            aria-label={`Go to scripture ${i + 1}`}
          />
        );
      }
      dots.push(<span key="ellipsis-end" className="scripture-dot-ellipsis">&bull;&bull;&bull;</span>);
    }

    // Always show last dot
    dots.push(
      <button
        key={total - 1}
        className={`scripture-dot ${active === total - 1 ? 'active' : ''}`}
        onClick={() => handleDotClick(total - 1)}
        aria-label={`Go to scripture ${total}`}
      />
    );

    return dots;
  };

  return (
    <section id="living-scripture" className="scripture-section">
      <div className="scripture-radial-glow" />
      
      <div className="scripture-carousel-wrapper">
        {/* Category Badge */}
        <div className="scripture-badge-row">
          <span className="scripture-badge">
            {currentVerse.category}
          </span>
        </div>

        {/* Scripture Content Card */}
        <div className="scripture-card-body">
          {/* Filigree Corner Flourishes */}
          <div className="scripture-filigree filigree-tl" />
          <div className="scripture-filigree filigree-tr" />
          <div className="scripture-filigree filigree-bl" />
          <div className="scripture-filigree filigree-br" />

          {/* Word-by-word reveal text */}
          <div className="scripture-text-reveal" key={animateKey}>
            <p>
              {words.map((word, index) => (
                <span
                  key={`${index}-${animateKey}`}
                  className="reveal-word"
                  style={{ animationDelay: `${index * 0.04}s` }}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* Verse Reference */}
          <div className="scripture-ref-row">
            <div className="scripture-divider-dash" />
            <span className="scripture-ref">{currentVerse.ref}</span>
            <div className="scripture-divider-dash" />
          </div>
        </div>

        {/* Navigation & Controls */}
        <div className="scripture-nav-row">
          <div className="scripture-counter">
            {currentIndex + 1} / {verses.length}
          </div>
          
          <div className="scripture-dots">
            {renderDots()}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="action-pill-btn" onClick={handlePrev} style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
              &larr; Prev
            </button>
            <button className="action-pill-btn" onClick={handleNext} style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
              Next &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
