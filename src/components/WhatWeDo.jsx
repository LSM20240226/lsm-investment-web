import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const WhatWeDo = () => {
  const { language } = useContext(LanguageContext);

  const text = {
    kr: {
      title: "What We Do",
      items: [
        {
          id: "01",
          name: "Real Estate Investment",
          desc: "국내외 우량 오피스, 리테일, 호텔, 물류센터 등 코어(Core)부터 밸류애드(Value-Add) 자산까지 폭넓은 실물자산 에쿼티 투자 및 운용 수익 창출."
        },
        {
          id: "02",
          name: "Lending & Financing",
          desc: "안정적인 선순위/중순위 대출 투자, 개발사업 브릿지론/본PF 참여 구조화 등 다운사이드를 보호하면서도 매력적인 Yield를 확보하는 대출형 구조화 투자."
        },
        {
          id: "03",
          name: "Restructuring & Advisory",
          desc: "NPL 및 자본잠식 자산의 구조조정(Workout), 부실자산 정상화 자문, 최적의 자본구조 재편(Recapitalization) 등 맞춤형 턴어라운드 솔루션."
        }
      ]
    },
    en: {
      title: "What We Do",
      items: [
        {
          id: "01",
          name: "Real Estate Investment",
          desc: "Comprehensive physical asset equity investments and asset management ranging from Core to Value-Add strategies across global prime offices, retail, hotels, and logistics centers."
        },
        {
          id: "02",
          name: "Lending & Financing",
          desc: "Structured debt investments including stable senior/mezzanine loan investments and development bridge/project financing structures to secure attractive yields with strict downside protection."
        },
        {
          id: "03",
          name: "Restructuring & Advisory",
          desc: "Bespoke turnaround solutions spanning from NPL and distressed asset workouts to impaired asset stabilization advisory, and optimal capital recapitalizations."
        }
      ]
    }
  };

  const t = text[language];

  return (
    <section className="section" id="services">
      <div className="container">
        <h2 className="section-title">{t.title}</h2>
        <div className="grid grid-cols-3">
          {t.items.map((item, index) => (
            <div className="card" key={index}>
              <div style={{ color: 'var(--color-gold)', fontSize: '2.5rem', fontWeight: 300, marginBottom: '1rem', fontFamily: 'serif' }}>{item.id}</div>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--color-white)', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>{item.name}</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, wordBreak: 'keep-all' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
