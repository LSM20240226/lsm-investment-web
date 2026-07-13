import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const Leadership = () => {
  const { language } = useContext(LanguageContext);

  const text = {
    kr: {
      title: "Leadership",
      l1_role: "CEO / 대표이사",
      l1_name: "이상민 (CFA, FRM)",
      l1_h_title: "주요 경력",
      l1_history: [
        "엘에스엠인베스트먼트 대표이사 (현재)",
        "BNK자산운용 본부장",
        "MDM자산운용 본부장",
        "인마크자산운용 본부장",
        "신영증권",
        "새마을금고중앙회"
      ],
      l1_e_title: "주요 투자·운용 경험",
      l1_exp: [
        "국내/외 오피스: 미국 샌프란시스코 Wells Fargo HQ, 영국 JP모건 HQ, 파리 노바티스 HQ, 미국 브루클린 BOA 빌딩, 미국 뉴저지 UBS WM HQ 등",
        "여의도 오피스: HP HQ 본사, BNK타워 매입",
        "해외 리테일: 호주 시드니 Woolworths HQ, 영국 버밍햄 리테일 갤러거쇼핑파크 매입",
        "국내 물류센터: 인천 북항 물류센터 선매입 및 임차인 100% 유치",
        "해외 부동산 투자 및 국내 개발 프로젝트 투자를 위한 각각 블라인드 펀드 설정 및 운용"
      ],
      l2_role: "Executive Director / 전무",
      l2_name: "황규복 (건축기사, 건설안전기사)",
      l2_h_title: "주요 경력",
      l2_history: [
        "엘에스엠인베스트먼트 전무이사 (현재)",
        "현대자산운용 PF1본부 본부장/상무",
        "국제자산운용 리츠사업본부 본부장/상무",
        "제이알투자운용 리츠사업1본부 본부장/이사",
        "코리아에셋투자증권 구조화금융본부 이사",
        "유진자산운용 부동산투자팀 팀장",
        "CBRE Asset Service 매니저"
      ],
      l2_e_title: "주요 투자·운용 경험",
      l2_exp: [
        "마포 상수동 도시형생활주택 개발사업 Bridge Loan",
        "고척동 주상복합 개발사업 Bridge Loan",
        "신설동 한화생명사옥 매입",
        "호텔/리테일: 쉐라톤호텔 디큐브시티, 현대백화점 디큐브시티점, 청담 피엔폴루스, 호텔스카이파크 명동",
        "동탄현대아이파크 개발신탁 후순위토지대금 구조화 대출",
        "구로 신라스테이 호텔 선매입",
        "수원 센터빌딩 매입 및 리모델링 프로젝트",
        "여의도 미래에셋생명빌딩 재건축 PF 펀드 설정 외 다수 PF 펀드설정"
      ]
    },
    en: {
      title: "Leadership",
      l1_role: "CEO",
      l1_name: "Sangmin Lee (CFA, FRM)",
      l1_h_title: "Career Highlights",
      l1_history: [
        "CEO, LSM Investment (Present)",
        "Division Head, BNK Asset Management",
        "Division Head, MDM Asset Management",
        "Division Head, Inmark Asset Management",
        "Shinyoung Securities / KFCC"
      ],
      l1_e_title: "Key Investment Experience",
      l1_exp: [
        "Global Offices: Wells Fargo HQ (SF), JP Morgan HQ (UK), Novartis HQ (Paris), BOA Building (Brooklyn), UBS WM HQ (NJ)",
        "Domestic Offices: HP HQ (Yeouido), BNK Tower (Yeouido)",
        "Global Retail: Woolworths HQ (Sydney), Birmingham Retail (UK)",
        "Logistics: Incheon North Port Logistics Center"
      ],
      l2_role: "Executive Director",
      l2_name: "Kyubok Hwang",
      l2_h_title: "Career Highlights",
      l2_history: [
        "Executive Director, LSM Investment (Present)",
        "Head of Alternative Investments, Astra Asset Management",
        "CEO, Livingstone Investment",
        "Head of Investments, AIM Asset Management",
        "Team Leader of REITs Biz Team 1, JR AMC",
        "Jisan City Development / KFCC"
      ],
      l2_e_title: "Key Investment Experience",
      l2_exp: [
        "Offices: Samsung Electronics US HQ, Korean Bar Assoc. Tower, D-Cube City Office",
        "Retail/Hotel: Sheraton D-Cube City, Hyundai Dept. Store D-Cube City, Pi N Polus, Hotel Skypark Myeongdong",
        "Logistics/Housing: Gimpo TJ Logistics, Hwaseong/Incheon REITs (Housing)",
        "Development: Hanam Misa, Songdo Time Space Commercial Developments"
      ]
    }
  };

  const t = text[language];

  return (
    <section className="section-alt" id="team">
      <div className="container">
        <h2 className="section-title">{t.title}</h2>
        
        <div className="grid grid-cols-2">
          {/* 이상민 대표 */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(198, 168, 124, 0.3)' }}>
              <p style={{ color: 'var(--color-gold)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{t.l1_role}</p>
              <h3 style={{ fontSize: 'clamp(1.05rem, 3.2vw, 1.5rem)', color: 'var(--color-white)', whiteSpace: 'nowrap' }}>{t.l1_name}</h3>
            </div>
            
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ color: 'var(--color-white)', fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="icon">💼</span> {t.l1_h_title}
              </h4>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.7, wordBreak: 'keep-all' }}>
                {t.l1_history.map((item, idx) => <li key={idx} style={{ marginBottom: '0.5rem' }}>{item}</li>)}
              </ul>
            </div>
            
            <div>
              <h4 style={{ color: 'var(--color-white)', fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="icon">🏢</span> {t.l1_e_title}
              </h4>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.7, wordBreak: 'keep-all' }}>
                {t.l1_exp.map((item, idx) => <li key={idx} style={{ marginBottom: '0.5rem' }}>{item}</li>)}
              </ul>
            </div>
          </div>

          {/* 신희용 전무 */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(198, 168, 124, 0.3)' }}>
              <p style={{ color: 'var(--color-gold)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{t.l2_role}</p>
              <h3 style={{ fontSize: 'clamp(1.05rem, 3.2vw, 1.5rem)', color: 'var(--color-white)', whiteSpace: 'nowrap' }}>{t.l2_name}</h3>
            </div>
            
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ color: 'var(--color-white)', fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="icon">💼</span> {t.l2_h_title}
              </h4>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.7, wordBreak: 'keep-all' }}>
                {t.l2_history.map((item, idx) => <li key={idx} style={{ marginBottom: '0.5rem' }}>{item}</li>)}
              </ul>
            </div>
            
            <div>
              <h4 style={{ color: 'var(--color-white)', fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="icon">🏢</span> {t.l2_e_title}
              </h4>
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.7, wordBreak: 'keep-all' }}>
                {t.l2_exp.map((item, idx) => <li key={idx} style={{ marginBottom: '0.5rem' }}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
