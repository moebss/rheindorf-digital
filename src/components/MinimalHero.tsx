import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import heroPortrait from '../images/hero_rheindorf.jpg';

interface MinimalHeroProps {
  onOpenContact: () => void;
}

export default function MinimalHero({ onOpenContact }: MinimalHeroProps) {
  return (
    <section className="relative min-h-[86dvh] flex items-center pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-[#09090b] border-b border-white/[0.07]">
      {/* Architectural Grid with Radial Fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-dark opacity-60 pointer-events-none [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_40%,transparent_100%)]"
      />

      {/* Calm Emerald Ambient Light */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/4 w-[720px] h-[440px] bg-emerald-500/[0.09] rounded-full blur-[180px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Main Statement */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono text-zinc-400 mb-6 sm:mb-8 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              <span>Alexander Rheindorf &bull; Kerpen, K&ouml;ln &amp; Remote</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[4.35rem] font-display font-bold tracking-[-0.035em] text-zinc-50 leading-[1.02] text-balance">
              Websites, die Kunden gewinnen.{' '}
              <span className="text-emerald-400">
                Workflows, die Zeit sparen.
              </span>
            </h1>

            <p className="mt-6 sm:mt-8 text-base sm:text-xl text-zinc-400 font-sans leading-relaxed max-w-xl text-pretty">
              Handcodierte React-Plattformen und lautlose Prozess-Automatisierung f&uuml;r Handwerk, Praxen und Mittelstand. Pers&ouml;nlich 1:1 umgesetzt – ohne Agentur-Wasserkopf.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenContact}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-sans text-sm font-semibold transition-all shadow-[0_0_32px_-8px_rgba(52,211,153,0.6)] active:scale-[0.98] min-h-[48px] cursor-pointer"
              >
                <span>Projekt unverbindlich anfragen</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="#rechner"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-zinc-300 hover:text-emerald-300 font-sans text-sm font-medium transition-colors min-h-[48px]"
              >
                <span>Preisfinder &amp; Rechner</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>

            {/* Subtle Relief Notes */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-sans text-zinc-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Texte inklusive</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Relaunch ohne Google-Verlust</span>
              </span>
              <a
                href="#portfolio"
                className="text-emerald-300 hover:text-emerald-200 font-medium underline underline-offset-4 decoration-emerald-400/35"
              >
                Referenzen ansehen &rarr;
              </a>
            </div>
          </div>

          {/* Right Column: Clean Editorial Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm">
              <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-zinc-900 border border-white/[0.1] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]">
                <img
                  src={heroPortrait}
                  alt="Alexander Rheindorf – Entwickler & Studio-Inhaber"
                  className="w-full h-full object-cover object-[center_55%] scale-[1.22] origin-[50%_42%] transition-transform duration-700 hover:scale-[1.25]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/15 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-3 rounded-2xl bg-zinc-950/75 backdrop-blur-xl border border-white/[0.1]">
                  <div>
                    <div className="text-sm font-display font-semibold text-zinc-50">
                      Alexander Rheindorf
                    </div>
                    <div className="text-[11px] font-mono text-emerald-400">
                      Senior Fullstack &amp; Automation
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300 bg-emerald-400/10 border border-emerald-400/25 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Verf&uuml;gbar</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Architectural Telemetry Strip */}
        <div className="mt-16 sm:mt-24 pt-8 border-t border-white/[0.07] grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-zinc-50 tabular-nums">
              &lt; 0.4s
            </div>
            <div className="text-xs font-mono text-zinc-500 mt-1">Ladezeit Mobil &bull; 100/100 Score</div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-emerald-400 tabular-nums">
              0 &euro; Abo
            </div>
            <div className="text-xs font-mono text-zinc-500 mt-1">Keine Plugin- oder Mietfallen</div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-zinc-50 tabular-nums">
              100% DSGVO
            </div>
            <div className="text-xs font-mono text-zinc-500 mt-1">&sect; 5 DDG &bull; Ohne Cookie-Zwang</div>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-emerald-400 tabular-nums">
              14 Tage
            </div>
            <div className="text-xs font-mono text-zinc-500 mt-1">Schl&uuml;sselfertig im Browser</div>
          </div>
        </div>
      </div>
    </section>
  );
}
