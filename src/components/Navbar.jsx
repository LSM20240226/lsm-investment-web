import React, { useState, useEffect, useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage } = useContext(LanguageContext);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 1000,
    padding: scrolled ? '1rem 0' : '1.5rem 0',
    backgroundColor: scrolled ? 'rgba(10, 17, 40, 0.95)' : 'transparent',
    backdropFilter: scrolled ? 'blur(10px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'transparent',
    transition: 'all 0.3s ease'
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem',
  };

  const logoStyle = {
    fontSize: '2.25rem',
    fontWeight: 700,
    color: 'var(--color-gold)',
    letterSpacing: '1px'
  };

  const linkWrapperStyle = {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center'
  };

  const linkStyle = {
    color: 'var(--color-white)',
    fontSize: '0.9rem',
    fontWeight: 500,
    opacity: 0.8,
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  };

  const langBtnStyle = {
    background: 'none',
    border: '1px solid var(--color-border)',
    color: 'var(--color-white)',
    padding: '0.4rem 0.8rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: 600,
    transition: 'all 0.2s',
    letterSpacing: '1px'
  };

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <a href="#" style={logoStyle}>LSM <span style={{ color: 'var(--color-gold)'}}>INVESTMENT</span></a>
        <div style={linkWrapperStyle} className="nav-links">
          <a href="#about" style={linkStyle}>{language === 'kr' ? 'About' : 'About'}</a>
          <a href="#philosophy" style={linkStyle}>{language === 'kr' ? 'Philosophy' : 'Philosophy'}</a>
          <a href="#services" style={linkStyle}>{language === 'kr' ? 'Services' : 'Services'}</a>
          <a href="#track-record" style={linkStyle}>{language === 'kr' ? 'Track Record' : 'Track Record'}</a>
          <a href="#contact" style={{...linkStyle, color: 'var(--color-gold)', opacity: 1}}>{language === 'kr' ? 'Contact' : 'Contact'}</a>
          <button style={langBtnStyle} onClick={toggleLanguage}>
            {language === 'kr' ? 'EN' : 'KR'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
