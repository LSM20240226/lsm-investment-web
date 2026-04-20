import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const Hero = () => {
  const { language } = useContext(LanguageContext);

  const heroStyle = {
    height: '100vh',
    minHeight: '600px',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    backgroundImage: 'url(/hero-bg-futuristic.png)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to right, rgba(10, 17, 40, 0.85) 0%, rgba(10, 17, 40, 0.25) 100%)',
    zIndex: 1
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 2,
    maxWidth: '1200px'
  };

  const pStyle = {
    color: 'var(--color-gold)',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    fontWeight: 600,
    marginBottom: '1rem',
    fontSize: '1.35rem'
  };

  const h1Style = {
    fontSize: '3rem',
    maxWidth: '1000px',
    marginBottom: '1.5rem',
    lineHeight: 1.15,
    letterSpacing: '-1px'
  };

  const subtitleStyle = {
    fontSize: '1.2rem',
    color: 'var(--color-white)',
    opacity: 0.9,
    marginBottom: '3rem',
    fontWeight: 300,
    maxWidth: '900px',
    lineHeight: 1.6
  };

  const btnGroupStyle = {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap'
  };

  const text = {
    kr: {
      p: 'Leading Real Estate Investment Firm',
      h1: 'Cross-Border Real Estate Investment & Special Situations',
      sub: '국내 및 해외 부동산 투자 및 구조화, 자산 정상화, 자본구조 솔루션을 제공하는<br/>실행 중심의 투자운용사',
      btn1: 'Track Record 보기',
      btn2: 'Contact'
    },
    en: {
      p: 'Leading Real Estate Investment Firm',
      h1: 'Cross-Border Real Estate Investment & Special Situations',
      sub: 'An execution-focused investment manager providing domestic and global real estate investments,<br/>restructuring, asset stabilization, and capital solutions.',
      btn1: 'View Track Record',
      btn2: 'Contact'
    }
  };

  const t = text[language];

  return (
    <section style={heroStyle} id="home">
      <div style={overlayStyle}></div>
      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={contentStyle}>
          <p style={pStyle}>{t.p}</p>
          <h1 style={h1Style}>{t.h1}</h1>
          <p style={subtitleStyle} dangerouslySetInnerHTML={{ __html: t.sub }}></p>
          <div style={btnGroupStyle}>
            <a href="#track-record" className="btn">{t.btn1}</a>
            <a href="#contact" className="btn btn-outline">{t.btn2}</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
