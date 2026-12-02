import React from 'react';
import { Check, X, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

interface DualOfferingProps {
  onOpenContact: () => void;
}

export default function DualOffering({ onOpenContact }: DualOfferingProps) {
  const noGos = [
    'Keine überladenen WordPress-Themes mit 40 anfälligen Plugins',
    'Keine Baukästen mit monatlichen Zwangskosten',
    'Keine wechselnden Agentur-Junioren – immer 1:1 mit mir',
    'Keine endlosen Abstimmungsrunden ohne fertigen Code',
  ];

  return (
    <section id="angebot" className="py-24 sm:py-32 border-b border-white/[0.07] bg-[#0c0c10] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
            <div className="max-w-xl">
              <span className="text-xs font-mono text-emerald-400 tracking-wide">
                01 / Leistungen
              </span>
              <h2 className="mt-2.5 text-3xl sm:text-5xl font-display font-bold tracking-tight text-zinc-50">
                Was ich f&uuml;r deinen Betrieb baue.
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
              Zwei eigenst&auml;ndige Bausteine – einzeln buchbar oder als schlüsselfertiges Komplettsystem f&uuml;r planbare Neukunden und ruhige B&uuml;roabl&auml;ufe.
            </p>
          </div>
        </Reveal>

        {/* Clean 2-Column Architectural Cards (No nested box-in-box clutter) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* 01: Websites */}
          <Reveal className="lg:col-span-6 flex" delayMs={60}>
            <div className="studio-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between w-full">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs text-emerald-400 tracking-wider">
                    01 &bull; WEBAUFTRITT
                  </span>
                  <span className="font-mono text-xs text-zinc-500">React &bull; Local SEO</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-zinc-50 tracking-tight">
                  Websites, die Kunden &uuml;berzeugen
                </h3>
                <p className="mt-3.5 text-zinc-400 font-sans text-sm sm:text-base leading-relaxed">
                  Handgeschriebener Code ohne Plugin-Ballast. L&auml;dt in 0.3 Sekunden auf dem Smartphone und ist f&uuml;r lokale Google-Suchen optimiert.
                </p>

                <div className="mt-8 space-y-4 pt-6 border-t border-white/[0.07]">
                  <div className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                      <strong className="text-zinc-100">Sofortige Ladezeit mobil:</strong> Besucher springen nicht ab, sondern rufen direkt an.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                      <strong className="text-zinc-100">Lokale Google-Einbindung:</strong> Saubere Schema.org-Daten f&uuml;r Kerpen, K&ouml;ln und Umkreis.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                      <strong className="text-zinc-100">100 % dein Eigentum:</strong> Der gesamte Quellcode geh&ouml;rt dir – null Mietgeb&uuml;hren.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/[0.07] flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-zinc-500">Ab 490 &euro; Festpreis</span>
                <button
                  onClick={onOpenContact}
                  className="inline-flex items-center justify-center gap-1.5 border border-white/[0.12] bg-zinc-900 hover:border-emerald-400/40 hover:text-emerald-300 text-zinc-100 font-sans font-medium text-sm px-4 py-2.5 rounded-xl transition-all active:scale-[0.98] cursor-pointer min-h-[44px]"
                >
                  <span>Website anfragen</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* 02: Workflows */}
          <Reveal className="lg:col-span-6 flex" delayMs={120}>
            <div className="studio-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between w-full bg-gradient-to-b from-emerald-950/25 to-zinc-950/90 border-emerald-400/20">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs text-emerald-300 tracking-wider">
                    02 &bull; B&Uuml;RO-PROZESSE
                  </span>
                  <span className="font-mono text-xs text-zinc-500">n8n &bull; APIs</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-zinc-50 tracking-tight">
                  Workflows, die dir Stunden sparen
                </h3>
                <p className="mt-3.5 text-zinc-400 font-sans text-sm sm:text-base leading-relaxed">
                  Ich verbinde Website, WhatsApp, E-Mail, Kalender und Buchhaltung. Kein h&auml;ndisches Abtippen mehr, sobald eine Anfrage reinkommt.
                </p>

                <div className="mt-8 space-y-4 pt-6 border-t border-white/[0.07]">
                  <div className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                      <strong className="text-zinc-100">Sofortmeldung aufs Smartphone:</strong> Name, Telefon und Anliegen landen strukturiert bei dir.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                      <strong className="text-zinc-100">Kalender ohne Doppelbuchung:</strong> Termine werden automatisch gepr&uuml;ft und reserviert.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                      <strong className="text-zinc-100">Bestehende Tools nutzen:</strong> Anbindung an WhatsApp, Gmail, Outlook oder SevDesk.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/[0.07] flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-zinc-500">Reaktionszeit &lt; 1 Sekunde</span>
                <button
                  onClick={onOpenContact}
                  className="inline-flex items-center justify-center gap-1.5 bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-sans font-semibold text-sm px-4 py-2.5 rounded-xl transition-all active:scale-[0.98] cursor-pointer min-h-[44px]"
                >
                  <span>Workflows anfragen</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Clean No-Go Strip without heavy outer box */}
        <div className="mt-12 pt-8 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {noGos.map((item, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-400 font-sans leading-relaxed">
              <X className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
