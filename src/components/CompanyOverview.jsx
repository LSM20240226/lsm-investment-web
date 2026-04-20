import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const CompanyOverview = () => {
  const { language } = useContext(LanguageContext);

  const t = {
    kr: {
      title: "Company Overview",
      org: "엘에스엠인베스트먼트",
      p1: "엘에스엠인베스트먼트는 2024년 2월 설립된 부동산 투자 및 자산운용 전문 회사입니다.",
      p2: "당사는 2024년 6월 금융위원회에 기관전용 사모집합투자기구의 업무집행사원(GP)으로 등록되어, 투자기구 설립, 펀드레이징, 투자집행 및 운용 전반을 수행하고 있습니다.",
      p3: "국내외 오피스, 리테일, 호텔, 물류 등 실물자산 투자뿐만 아니라 자산 정상화, 재구조화 및 자본구조 자문을 통해 투자자에게 안정적인 수익과 리스크 관리 솔루션을 제공합니다.",
      biz: "주요 사업 영역",
      l1: "기관전용 사모집합투자기구 결성 및 업무 집행",
      l2: "국내 및 해외 실물 부동산 투자",
      l3: "창업자, 벤처기업 및 중소기업에 대한 투자업 대신 Distressed Asset 투자기회 발굴 및 솔루션 제공", // Wait I need to use the exact replacement before
      l4: "투자 및 자금 유치 컨설팅업"
    },
    en: {
      title: "Company Overview",
      org: "LSM Investment",
      p1: "Founded in February 2024, LSM Investment is a specialized real estate investment and asset management firm.",
      p2: "Registered as a General Partner (GP) for institutional private equity funds with the Financial Services Commission in June 2024, we oversee fund establishment, fundraising, investment execution, and comprehensive asset management.",
      p3: "We offer stable returns and risk management solutions to our investors through direct investments in domestic and global real estate assets—including office, retail, hotel, and logistics sectors—as well as through asset stabilization, restructuring, and capital structure advisory.",
      biz: "Core Business Areas",
      l1: "Formation and execution of institutional private equity funds",
      l2: "Domestic and global physical real estate investment",
      l3: "Discovering distressed asset investment opportunities and providing solutions",
      l4: "Investment and capital raising advisory"
    }
  };

  // Adjusting the l3 correctly based on the previous edit that the user asked for:
  t.kr.l3 = "Distressed Asset 투자기회 발굴 및 솔루션 제공";

  const current = t[language];

  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="section-title">{current.title}</h2>
        
        <div className="grid grid-cols-2" style={{ alignItems: 'center' }}>
          <div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: 'var(--color-gold)' }}>{current.org}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--color-white)', opacity: 0.85 }}>
              <p>{current.p1}</p>
              <p>{current.p2}</p>
              <p>{current.p3}</p>
            </div>
          </div>

          <div className="card" style={{ backgroundColor: 'transparent', border: '1px solid var(--color-border)' }}>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--color-white)'}}>{current.biz}</h4>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-gold)', borderRadius: '50%', flexShrink: 0}}></div>
                {current.l1}
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-gold)', borderRadius: '50%', flexShrink: 0}}></div>
                {current.l2}
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-gold)', borderRadius: '50%', flexShrink: 0}}></div>
                {current.l3}
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-gold)', borderRadius: '50%', flexShrink: 0}}></div>
                {current.l4}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyOverview;
