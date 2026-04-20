import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const InvestmentStructure = () => {
  const { language } = useContext(LanguageContext);

  const text = {
    kr: {
      title: "Investment Structure",
      desc: "LSM Investment는 기관투자자의 이익을 대변하는 최우선 파트너로서, 체계적이고 안정적인 기관전용 사모집합투자기구 펀드 구조를 설계하여 운영합니다.",
      gp: "무한책임사원 (GP)",
      gp_name: "LSM INVESTMENT",
      gp_l1: "투자기구 설립 및 펀드레이징",
      gp_l2: "투자운용 책임",
      lp: "유한책임사원 (LP)",
      lp_name: "기관투자자 및 이에 준하는 기관",
      lp_l1: "출자액에 대해서만 책임",
      lp_l2: "투자기구 지분 의결권행사금지, GP업무 관여 금지",
      arrow1: "↓ 출자",
      arrow2: "| 운용보수, 배당 ↑",
      arrow3: "| 배당 ↑",
      fund: "기관전용 사모집합투자기구",
      fund_sub: "사원총수 100인 이하 (1인 이상의 GP + 1인 이상의 LP)",
      arrow4: "↓ 지분투자",
      arrow5: "| 배당수익 ↑",
      spc: "투자목적회사의 지분증권",
      spc_sub: "(주식회사 또는 유한회사)",
      arrow6: "↓ 매입",
      arrow7: "| 임대수익, 매각차익 ↑",
      asset: "투자대상",
      asset_sub: "ex) 부동산, 기업 등"
    },
    en: {
      title: "Investment Structure",
      desc: "As a priority partner representing the interests of institutional investors, LSM Investment designs and manages systematic and stable institutional private equity fund structures.",
      gp: "General Partner (GP)",
      gp_name: "LSM INVESTMENT",
      gp_l1: "Fund establishment and capital raising",
      gp_l2: "Full responsibility for investment management",
      lp: "Limited Partners (LP)",
      lp_name: "Institutional Investors and equivalents",
      lp_l1: "Liability limited to capital commitment",
      lp_l2: "No voting rights; prohibited from GP's daily operations",
      arrow1: "↓ Commits",
      arrow2: "| Mgt Fee, Distribution ↑",
      arrow3: "| Distributions ↑",
      fund: "Institutional Private Equity Fund",
      fund_sub: "Maximum 100 partners (At least 1 GP + 1 LP)",
      arrow4: "↓ Equity Invest",
      arrow5: "| Dividend Yield ↑",
      spc: "Special Purpose Company (SPC) Equity Securities",
      spc_sub: "(Corporation or LLC)",
      arrow6: "↓ Acquires",
      arrow7: "| Rent, Capital Gain ↑",
      asset: "Target Assets",
      asset_sub: "e.g., Real Estate, Corporates, etc."
    }
  };

  const t = text[language];

  return (
    <section className="section-alt" id="structure">
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 className="section-title">{t.title}</h2>
        <p style={{ marginBottom: '4rem', fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto 4rem', wordBreak: 'keep-all' }}>
          {t.desc}
        </p>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative',
          wordBreak: 'keep-all'
        }}>
          {/* Top Level: GP & LP */}
          <div style={{ display: 'flex', gap: '2rem', width: '100%' }}>
            <div className="card" style={{ flex: 1, backgroundColor: 'rgba(198, 168, 124, 0.1)', border: '2px solid var(--color-gold)' }}>
              <h4 style={{ color: 'var(--color-gold)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{t.gp}</h4>
              <p style={{ color: 'var(--color-white)', fontWeight: 600, marginBottom: '1rem' }}>{t.gp_name}</p>
              <ul style={{ textAlign: 'left', fontSize: '0.9rem', lineHeight: 1.6, paddingLeft: '1rem' }}>
                <li>{t.gp_l1}</li>
                <li>{t.gp_l2}</li>
              </ul>
            </div>
            
            <div className="card" style={{ flex: 1, backgroundColor: 'var(--color-charcoal)', border: '2px solid var(--color-border)' }}>
              <h4 style={{ color: 'var(--color-white)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{t.lp}</h4>
              <p style={{ color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: '1rem' }}>{t.lp_name}</p>
              <ul style={{ textAlign: 'left', fontSize: '0.9rem', lineHeight: 1.6, paddingLeft: '1rem' }}>
                <li>{t.lp_l1}</li>
                <li>{t.lp_l2}</li>
              </ul>
            </div>
          </div>

          {/* Arrows */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10rem', color: 'var(--color-gold)', fontSize: '1.2rem', fontWeight: 'bold' }}>
            <span>{t.arrow1} <span style={{opacity:0.3}}>{t.arrow2.charAt(0)}</span> {t.arrow2.substring(2)}</span>
            <span>{t.arrow1} <span style={{opacity:0.3}}>{t.arrow3.charAt(0)}</span> {t.arrow3.substring(2)}</span>
          </div>

          {/* Fund Level */}
          <div className="card" style={{ width: '100%', backgroundColor: 'var(--color-navy)', border: '3px solid var(--color-border)' }}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--color-white)' }}>{t.fund}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>{t.fund_sub}</p>
          </div>

          <div style={{ color: 'var(--color-gold)', fontSize: '1.2rem', fontWeight: 'bold' }}>
            <span>{t.arrow4} <span style={{opacity:0.3}}>{t.arrow5.charAt(0)}</span> {t.arrow5.substring(2)}</span>
          </div>

          {/* SPC Level */}
          <div className="card" style={{ width: '80%', backgroundColor: 'rgba(255,255,255,0.02)', padding: '1.5rem', border: '2px solid var(--color-border)' }}>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--color-white)' }}>{t.spc}</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>{t.spc_sub}</p>
          </div>

          <div style={{ color: 'var(--color-gold)', fontSize: '1.2rem', fontWeight: 'bold' }}>
            <span>{t.arrow6} <span style={{opacity:0.3}}>{t.arrow7.charAt(0)}</span> {t.arrow7.substring(2)}</span>
          </div>

          {/* Asset Level */}
          <div className="card" style={{ width: '70%', backgroundColor: 'var(--color-charcoal)', padding: '1.5rem', border: '2px solid var(--color-gold)' }}>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--color-white)' }}>{t.asset}</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>{t.asset_sub}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestmentStructure;
