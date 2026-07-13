import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const Contact = () => {
  const { language } = useContext(LanguageContext);

  const text = {
    kr: {
      title: "Contact Us",
      get_in_touch: "Get in touch",
      desc: "부동산 투자 및 자산운용과 관련하여 문의사항이 있으시면 아래 연락처로 연락 주시기 바랍니다.",
      l1_name: "이상민 대표 / 대표운용역",
      l2_name: "황규복 전무 / 책임운용역",
      form_title: "Send a Message",
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Submit Inquiry",
      address_company: "엘에스엠 인베스트먼트",
      address_detail: "서울특별시 영등포구 여의나루로 53-1 (대오빌딩 4층)"
    },
    en: {
      title: "Contact Us",
      get_in_touch: "Get in touch",
      desc: "If you have any inquiries regarding real estate investment or asset management, please contact us below.",
      l1_name: "Sangmin Lee, CEO / Lead Portfolio Manager",
      l2_name: "Kyubok Hwang, Executive Director / Portfolio Manager",
      form_title: "Send a Message",
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Submit Inquiry",
      address_company: "LSM Investment",
      address_detail: "4F Daeo Bldg, 53-1, Yeouinaru-ro, Yeongdeungpo-gu, Seoul, Republic of Korea"
    }
  };

  const t = text[language];

  return (
    <section className="section" id="contact">
      <div className="container">
        <h2 className="section-title">{t.title}</h2>
        <div className="grid grid-cols-2" style={{ gap: '4rem' }}>
          
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--color-white)'}}>{t.get_in_touch}</h3>
            <p style={{ marginBottom: '3rem', fontSize: '1.1rem', lineHeight: 1.6, wordBreak: 'keep-all' }}>
              {t.desc}
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h4 style={{ color: 'var(--color-gold)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{t.l1_name}</h4>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <span style={{opacity: 0.5}}>E</span> <a href="mailto:sangmin.lee@lsminvest.com" style={{ color: 'var(--color-text-muted)' }}>sangmin.lee@lsminvest.com</a>
                </p>
              </div>

              <div>
                <h4 style={{ color: 'var(--color-gold)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{t.l2_name}</h4>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <span style={{opacity: 0.5}}>E</span> <a href="mailto:kyubok.hwang@lsminvest.com" style={{ color: 'var(--color-text-muted)' }}>kyubok.hwang@lsminvest.com</a>
                </p>
              </div>
            </div>

            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <h4 style={{ color: 'var(--color-gold)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{t.address_company}</h4>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, wordBreak: 'keep-all', display: 'flex', alignItems: 'flex-start' }}>
                <span className="icon" style={{marginRight: '0.5rem'}}>📍</span>
                <span>{t.address_detail}</span>
              </p>
            </div>
          </div>

          <form className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h4 style={{ color: 'var(--color-white)', fontSize: '1.2rem', marginBottom: '1rem' }}>{t.form_title}</h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem' }}>{t.name}</label>
              <input type="text" style={{ padding: '0.8rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: '2px', color: 'var(--color-white)',  fontFamily: 'inherit'}} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem' }}>{t.email}</label>
              <input type="email" style={{ padding: '0.8rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: '2px', color: 'var(--color-white)', fontFamily: 'inherit'}} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem' }}>{t.message}</label>
              <textarea rows="4" style={{ padding: '0.8rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: '2px', color: 'var(--color-white)', fontFamily: 'inherit', resize: 'vertical' }}></textarea>
            </div>

            <button type="button" className="btn" style={{ marginTop: '1rem' }}>{t.submit}</button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
