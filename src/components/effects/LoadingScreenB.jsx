import React, { useEffect, useState } from 'react';
import { CHURCH } from '../../constants/data';

export default function LoadingScreenB() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade out after 1.5 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 1500);

    // Completely remove from DOM after fade animation is done (2.1s total)
    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 2100);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`loading-screen-b ${fadeOut ? 'fade-out' : ''}`}>
      <div className="loader-content">
        <div className="loader-logo-wrapper">
          <div className="loader-ring"></div>
          <span className="loader-cross">✝</span>
        </div>
        <h1 className="loader-title">{CHURCH.name}</h1>
        <p className="loader-subtitle">{CHURCH.subtitle}</p>
        <p className="loader-scripture">
          "{CHURCH.themeScripture.text}" <br />
          <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>
            — {CHURCH.themeScripture.book} {CHURCH.themeScripture.chapter}:{CHURCH.themeScripture.verse}
          </span>
        </p>
      </div>
    </div>
  );
}
