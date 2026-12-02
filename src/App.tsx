import React, { useState, useEffect } from 'react';
import MinimalNavbar from './components/MinimalNavbar';
import MinimalHero from './components/MinimalHero';
import DualOffering from './components/DualOffering';
import NeoCaseStudy from './components/NeoCaseStudy';
import RoiCalculator from './components/RoiCalculator';
import FAQ from './components/FAQ';
import MinimalInquiry from './components/MinimalInquiry';
import MinimalFooter from './components/MinimalFooter';
import LegalModals from './components/LegalModals';

export default function App() {
  const [legalModal, setLegalModal] = useState<'impressum' | 'datenschutz' | null>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<{ scope?: string; message?: string }>({});

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#impressum') {
        setLegalModal('impressum');
      } else if (hash === '#datenschutz') {
        setLegalModal('datenschutz');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleCloseModal = () => {
    setLegalModal(null);
    if (window.location.hash === '#impressum' || window.location.hash === '#datenschutz') {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
  };

  const scrollToContact = (scope?: string, message?: string) => {
    if (scope || message) {
      setInquiryPrefill({ scope, message });
    }
    const el = document.getElementById('kontakt');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col font-sans selection:bg-emerald-400 selection:text-zinc-950 overflow-x-hidden relative">
      {/* Subtle Studio Film Grain Overlay */}
      <div aria-hidden="true" className="fixed inset-0 bg-noise pointer-events-none z-50 opacity-60" />

      {/* Skip to content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-emerald-400 focus:text-zinc-950 focus:font-semibold focus:text-sm"
      >
        Zum Inhalt springen
      </a>

      {/* Navigation */}
      <MinimalNavbar onOpenContact={() => scrollToContact()} />

      {/* Main Content: Focused 6-Section Studio Flow */}
      <main id="main-content" className="flex-grow">
        <MinimalHero onOpenContact={() => scrollToContact()} />
        <DualOffering onOpenContact={() => scrollToContact()} />
        <NeoCaseStudy onOpenContact={() => scrollToContact()} />
        <RoiCalculator onOpenContact={scrollToContact} />
        <FAQ />
        <MinimalInquiry prefill={inquiryPrefill} />
      </main>

      {/* Footer */}
      <MinimalFooter
        onOpenImpressum={() => setLegalModal('impressum')}
        onOpenDatenschutz={() => setLegalModal('datenschutz')}
      />

      {/* Legal Modals */}
      <LegalModals type={legalModal} onClose={handleCloseModal} />
    </div>
  );
}
