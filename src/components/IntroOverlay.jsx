import React, { useEffect, useState } from 'react';

const INTRO_KEY = 'introShown';
const INTRO_DURATION_MS = 3200;

const IntroOverlay = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const introWasShown = sessionStorage.getItem(INTRO_KEY) === 'true';

    if (introWasShown) {
      return;
    }

    setIsVisible(true);

    const leaveTimer = window.setTimeout(() => {
      setIsLeaving(true);
    }, INTRO_DURATION_MS - 700);

    const hideTimer = window.setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem(INTRO_KEY, 'true');
    }, INTRO_DURATION_MS);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`intro-overlay ${isLeaving ? 'intro-overlay--leave' : ''}`}>
      <div className="intro-overlay__background"></div>
      <div className="intro-overlay__beam"></div>

      <div className="intro-overlay__content">
        <p className="intro-overlay__label">Portafolio</p>
        <h1 className="intro-overlay__title">Jose Pablo Pereira</h1>
        <p className="intro-overlay__subtitle">Desarrollador .NET · QA funcional</p>
      </div>
    </div>
  );
};

export default IntroOverlay;
