import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const InvestmentPhilosophy = () => {
  const { language } = useContext(LanguageContext);

  const text = {
    kr: {
      title: "Investment Philosophy",
      pre_1: "LSM Investment는 단순한 자산 매입이 아닌",
      pre_2: "‘실행 가능한 투자’",
      pre_3: "에 집중합니다.",
      items: [
        {
          title: "Disciplined Underwriting",
          desc: "철저한 시장분석과 보수적 가정을 기반으로 투자 의사결정"
        },
        {
          title: "Execution-Driven Asset Management",
          desc: "투자 이후 성과를 만들어내는 운용 역량"
        },
        {
          title: "Special Situations Expertise",
          desc: "구조조정, 임차인 재구성, 자산 정상화 경험"
        },
        {
          title: "Alignment with Investors",
          desc: "투자자와 동일한 방향의 리스크 관리 및 수익 추구"
        }
      ]
    },
    en: {
      title: "Investment Philosophy",
      pre_1: "LSM Investment focuses on",
      pre_2: "‘actionable and executable investments’",
      pre_3: " rather than simple asset acquisitions.",
      items: [
        {
          title: "Disciplined Underwriting",
          desc: "Making investment decisions based on rigorous market analysis and highly conservative assumptions."
        },
        {
          title: "Execution-Driven Asset Management",
          desc: "An asset management capability that consistently generates tangible post-investment performance."
        },
        {
          title: "Special Situations Expertise",
          desc: "Exceptional experience in corporate restructuring, tenant repopulation, and asset stabilization."
        },
        {
          title: "Alignment with Investors",
          desc: "Pursuing alpha and managing risks in complete alignment with our investors' interests."
        }
      ]
    }
  };

  const t = text[language];

  return (
    <section className="section-alt" id="philosophy">
      <div className="container">
        <h2 className="section-title" style={{ marginBottom: '2rem' }}>{t.title}</h2>
        <p style={{ textAlign: 'center', fontSize: '1.25rem', marginBottom: '4rem', color: 'var(--color-white)', lineHeight: 1.6, wordBreak: 'keep-all' }}>
          {t.pre_1}<br/>
          <span style={{ color: 'var(--color-gold)', fontWeight: 600 }}>{t.pre_2}</span>{t.pre_3}
        </p>
        <div className="grid grid-cols-2">
          {t.items.map((item, index) => (
            <div key={index} style={{
              padding: '2rem',
              borderLeft: '2px solid var(--color-gold)',
              backgroundColor: 'rgba(255,255,255,0.02)'
            }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--color-white)'}}>{item.title}</h3>
              <p style={{ opacity: 0.85, lineHeight: 1.7, wordBreak: 'keep-all' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InvestmentPhilosophy;
