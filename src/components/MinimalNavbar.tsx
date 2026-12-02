import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';

interface MinimalNavbarProps {
  onOpenContact: () => void;
}

export default function MinimalNavbar({ onOpenContact }: MinimalNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'angebot', label: 'Leistungen' },
    { id: 'portfolio', label: 'Referenz' },
    { id: 'rechner', label: 'Preisfinder' },
    { id: 'faq', label: 'FAQ' },
    { id: 'kontakt', label: 'Kontakt' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#09090b]/85 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-[0_12px_32px_rgba(0,0,0,0.5)]'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Name */}
        <a href="#" className="group flex flex-col focus:outline-none">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
            </span>
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-zinc-100 group-hover:text-emerald-300 transition-colors">
              rheindorf.digital
            </span>
          </div>
          <span className="text-[11px] font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors pl-4.5">
            Web &amp; Automation &bull; Kerpen
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Hauptnavigation" className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.08] bg-zinc-900/60 backdrop-blur-md px-2 py-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="px-3 py-1.5 rounded-full text-xs font-sans font-medium text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href="tel:+4916096351750"
            className="hidden lg:inline-flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-emerald-300 py-2 px-3 rounded-xl border border-white/[0.08] bg-zinc-900/70 hover:border-emerald-400/40 transition-all"
            title="Direkt anrufen: 0160 96351750"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>0160 96351750</span>
          </a>

          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-1.5 bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-sans font-semibold text-xs sm:text-sm px-4 lg:px-5 py-2.5 rounded-xl transition-all shadow-[0_0_25px_-6px_rgba(52,211,153,0.6)] hover:shadow-[0_0_30px_-4px_rgba(52,211,153,0.8)] active:scale-[0.98] cursor-pointer min-h-[42px]"
          >
            <span>Projekt anfragen</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Call Icon + Menu Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="tel:+4916096351750"
            aria-label="Direkt anrufen: 0160 96351750"
            className="min-h-[42px] min-w-[42px] flex items-center justify-center p-2 rounded-xl bg-emerald-400/10 border border-emerald-400/30 text-emerald-300 active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-zinc-300 hover:text-white rounded-xl active:bg-white/10 focus:outline-none"
            aria-label="Navigation umschalten"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bottom-0 bg-[#09090b]/98 backdrop-blur-2xl border-t border-white/[0.08] px-6 py-8 flex flex-col justify-between overflow-y-auto z-50">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left py-3.5 px-3 min-h-[44px] text-lg font-display font-medium text-zinc-200 hover:text-emerald-300 hover:bg-white/[0.04] rounded-xl flex items-center justify-between border-b border-white/[0.06]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-500" />
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-white/[0.08] pb-16 sm:pb-0 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="tel:+4916096351750"
                className="py-3 px-3 rounded-xl border border-white/[0.1] bg-zinc-900 text-zinc-200 font-sans text-xs flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>Anrufen</span>
              </a>
              <a
                href="https://wa.me/4916096351750?text=Hallo%20Alexander,%20ich%20m%C3%B6chte%20ein%20Projekt%20besprechen."
                target="_blank"
                rel="noreferrer"
                className="py-3 px-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 font-sans text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full py-3.5 min-h-[44px] rounded-xl bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-sans font-semibold text-sm text-center flex items-center justify-center transition-colors"
            >
              Projekt anfragen
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
