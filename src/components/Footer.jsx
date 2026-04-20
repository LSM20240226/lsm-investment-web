import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--color-navy)', padding: '4rem 0 2rem', borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-white)', letterSpacing: '1px', marginBottom: '2rem' }}>
            LSM <span style={{ color: 'var(--color-gold)'}}>INVESTMENT</span>
          </h2>
          
          <div style={{ maxWidth: '800px', margin: '0 auto', fontSize: '0.8rem', color: 'var(--color-text-muted)', opacity: 0.6, lineHeight: 1.6, marginBottom: '2rem' }}>
            <p>
              This publication must not be copied, reproduced or transmitted in any form or by any means, either in whole or in part, without the prior written consent of writer. 
              The information contained in this publication has been obtained from sources generally regarded to be reliable. However, no representation is made, or warranty given, 
              in respect of the accuracy of this information. Writer would like to be informed of any inaccuracies so that writer may correct them. 
              Writer does not accept any liability in negligence or otherwise for any loss or damage suffered by any party resulting from reliance on this publication.
            </p>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', opacity: 0.8 }}>
            &copy; {new Date().getFullYear()} LSM INVESTMENT co., ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
