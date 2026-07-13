import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const InvestmentPhilosophy = () => {
  const { language } = useContext(LanguageContext);

  const text = {
    kr: {
      title: "Investment Philosophy",
      pre_1: "LSM Investment는 경험이 쌓은 통찰로,",
      pre_2: "글로벌 자산의 본질적 가치를",
      pre_3: "발굴합니다.",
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
      ],
      closing: "LSM Investment를 이끄는 이상민 대표와 황규복 전무는 각각 25년간 국내외 부동산 시장을 두루 경험하며 전문성을 쌓아온 시니어 투자 전문가입니다. 이들은 숫자보다 자산의 본질적 가치를 꿰뚫어보는 안목을 우선시하며, 깊은 통찰과 신중한 판단으로 투자 의사결정과 자산운용을 이끌어가고 있습니다."
    },
    en: {
      title: "Investment Philosophy",
      pre_1: "Through decades of accumulated insight,",
      pre_2: "LSM Investment uncovers",
      pre_3: "the intrinsic value of global assets.",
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
      ],
      closing: "Sangmin Lee, CEO, and Kyubok Hwang, Executive Director, are senior investment professionals who have each built deep expertise over 25 years across real estate markets at home and abroad. Prioritizing insight into the intrinsic value of an asset over surface-level numbers, they lead every investment decision and asset management process with seasoned judgment and disciplined conviction."
    }
  };

  const t = text[language];

  return (
    <section className="section-alt" id="philosophy">
      <div className="container">
        <h2 className="section-title" style={{ marginBottom: '2rem' }}>{t.title}</h2>
        <p style={{ textAlign: 'center', fontSize: '1.25rem', marginBottom: '4rem', color: 'var(--color-white)', lineHeight: 1.6, wordBreak: 'keep-all' }}>
          {t.pre_1}<br/>
          <span style={{ color: 'var(--color-gold)', fontWeight: 600 }}>{t.pre_2}</span> {t.pre_3}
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
        <p style={{ maxWidth: '860px', margin: '4rem auto 0', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: 1.8, wordBreak: 'keep-all' }}>
          {t.closing}
        </p>
      </div>
    </section>
  );
};

export default InvestmentPhilosophy;
