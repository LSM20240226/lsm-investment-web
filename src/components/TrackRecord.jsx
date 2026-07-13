import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const TrackRecord = () => {
  const { language } = useContext(LanguageContext);

  const text = {
    kr: {
      title: "Track Record Highlights",
      records: [
        {
          name: "Woolworths HQ",
          location: "Sydney, Australia",
          type: "Office",
          year: "2016",
          desc: "호주 리테일 1위 기업 본사 오피스 매입\n(약 2,902억원)",
          image: "/assets/img_p5_1.png"
        },
        {
          name: "UBS WM HQ",
          location: "New Jersey, USA",
          type: "Office",
          year: "2021",
          desc: "글로벌 금융사 미국 본사 오피스 매입\n(약 2,584억원)",
          image: "/assets/img_p6_2.png"
        },
        {
          name: "미래에셋생명빌딩",
          location: "여의도",
          type: "Development Finance",
          year: "2014",
          desc: "미래에셋생명빌딩 재건축사업 PF 한도대출 830억 조성 및 성공적 EXIT",
          image: "/assets/mirae_asset_life_bldg.png"
        },
        {
          name: "D-Cube City",
          location: "Seoul, Korea",
          type: "Mixed-use (Office/Retail/Hotel)",
          year: "2013-2020",
          desc: "복합 상업시설 선도적 매입 및 성공적 Exit\n(총 6,000억원 규모)",
          image: "/assets/img_p8_1.png"
        },
        {
          name: "Europe Office Re-structuring",
          location: "Europe",
          type: "Special Situations",
          year: "2024",
          desc: "Covid-19발 가치 하락 및 EOD 사유 발생 자산의 Rescue Financing 및 재구조화 진행",
          image: "/assets/img_p12_1.png"
        },
        {
          name: "U.S Office Stabilization",
          location: "USA (NJ, Dallas)",
          type: "Special Situations",
          year: "2025",
          desc: "대출 만기 도래 및 임대차 만료 대상 자산의 현지 운용사 JV 세팅 및 자본구조 정상화 진행",
          image: "/assets/img_p13_1.png"
        }
      ]
    },
    en: {
      title: "Track Record Highlights",
      records: [
        {
          name: "Woolworths HQ",
          location: "Sydney, Australia",
          type: "Office",
          year: "2016",
          desc: "Acquisition of HQ office for Australia's leading retail corporation\n(Approx. KRW 290.2 billion)",
          image: "/assets/img_p5_1.png"
        },
        {
          name: "UBS WM HQ",
          location: "New Jersey, USA",
          type: "Office",
          year: "2021",
          desc: "Acquisition of US HQ office for a global financial institution\n(Approx. KRW 258.4 billion)",
          image: "/assets/img_p6_2.png"
        },
        {
          name: "Mirae Asset Life Building",
          location: "Yeouido, Seoul",
          type: "Development Finance",
          year: "2014",
          desc: "Arranged a KRW 83.0 billion PF credit facility for the Mirae Asset Life Building redevelopment project and completed a successful exit",
          image: "/assets/mirae_asset_life_bldg.png"
        },
        {
          name: "D-Cube City",
          location: "Seoul, Korea",
          type: "Mixed-use (Office/Retail/Hotel)",
          year: "2013-2020",
          desc: "Leading acquisition of a mixed-use commercial complex and successful exit\n(Total size: KRW 600 billion)",
          image: "/assets/img_p8_1.png"
        },
        {
          name: "Europe Office Re-structuring",
          location: "Europe",
          type: "Special Situations",
          year: "2024",
          desc: "Rescue financing and ongoing capital restructuring for assets experiencing value depreciation and EOD triggers due to Covid-19",
          image: "/assets/img_p12_1.png"
        },
        {
          name: "U.S Office Stabilization",
          location: "USA (NJ, Dallas)",
          type: "Special Situations",
          year: "2025",
          desc: "Establishment of an operational JV and ongoing capital structure stabilization for properties facing loan and lease expirations",
          image: "/assets/img_p13_1.png"
        }
      ]
    }
  };

  const t = text[language];

  return (
    <section className="section" id="track-record">
      <div className="container">
        <h2 className="section-title">{t.title}</h2>
        <div className="grid grid-cols-3">
          {t.records.map((record, idx) => (
            <div className="card" key={idx} style={{ padding: '0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ height: '220px', backgroundImage: `url(${record.image})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: '#1a233a' }}></div>
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ padding: '0.3rem 0.8rem', backgroundColor: 'rgba(198, 168, 124, 0.1)', color: 'var(--color-gold)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, display: 'inline-block', width: 'fit-content', marginBottom: '1.5rem' }}>
                  {record.type}
                </div>
                <h3 style={{ fontSize: '1.4rem', color: 'var(--color-white)', marginBottom: '0.5rem', wordBreak: 'keep-all' }}>{record.name}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="icon">📍</span> {record.location} <span style={{ opacity: 0.5 }}>|</span> {record.year}
                </p>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.6, marginTop: 'auto', wordBreak: 'keep-all', whiteSpace: 'pre-line' }}>
                  {record.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrackRecord;
