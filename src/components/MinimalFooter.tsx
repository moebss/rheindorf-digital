import React from 'react';
import { Mail, Phone } from 'lucide-react';

interface MinimalFooterProps {
  onOpenImpressum: () => void;
  onOpenDatenschutz: () => void;
}

export default function MinimalFooter({ onOpenImpressum, onOpenDatenschutz }: MinimalFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 bg-[#09090b] border-t border-white/[0.08] text-zinc-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-display font-bold text-zinc-50 tracking-tight text-lg">
                rheindorf.digital
              </span>
            </div>
            <p className="mt-1.5 text-sm font-sans text-zinc-400">
              Alexander Rheindorf &bull; Webdesign &amp; Intelligente Prozesse &bull; Kerpen, K&ouml;ln &amp; NRW
            </p>

            <div className="mt-4 space-y-2">
              <a
                href="mailto:hello@rheindorf.digital"
                className="flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-emerald-300 transition-colors w-fit"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>hello@rheindorf.digital</span>
              </a>
              <a
                href="tel:+4916096351750"
                className="flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-emerald-300 transition-colors w-fit"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>+49 160 96351750</span>
              </a>
            </div>
          </div>

          {/* Legal Navigation */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-xs font-sans">
            <button
              onClick={onOpenImpressum}
              className="text-zinc-400 hover:text-zinc-100 font-medium transition-colors cursor-pointer"
            >
              Impressum
            </button>
            <button
              onClick={onOpenDatenschutz}
              className="text-zinc-400 hover:text-zinc-100 font-medium transition-colors cursor-pointer"
            >
              Datenschutz
            </button>
            <button
              onClick={scrollToTop}
              className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors cursor-pointer"
              aria-label="Nach oben scrollen"
            >
              Nach oben &uarr;
            </button>
          </div>
        </div>

        {/* Bottom Baseline */}
        <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-zinc-500 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Alexander Rheindorf. Alle Rechte vorbehalten.
          </div>
          <div className="font-mono text-[11px] text-zinc-500">
            Handcodiert &bull; 0% Tracking &bull; Kerpen / Rheinland
          </div>
        </div>
      </div>
    </footer>
  );
}
