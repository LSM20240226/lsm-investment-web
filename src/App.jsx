import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CompanyOverview from './components/CompanyOverview';
import InvestmentPhilosophy from './components/InvestmentPhilosophy';
import WhatWeDo from './components/WhatWeDo';
import Leadership from './components/Leadership';
import TrackRecord from './components/TrackRecord';
import InvestmentStructure from './components/InvestmentStructure';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <LanguageProvider>
      <div className="app-container">
        <Navbar />
        <main>
          <Hero />
          <CompanyOverview />
          <InvestmentPhilosophy />
          <WhatWeDo />
          <Leadership />
          <TrackRecord />
          <InvestmentStructure />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
