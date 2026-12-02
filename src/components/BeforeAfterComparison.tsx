import React, { useState } from 'react';
import {
  CheckCircle2,
  Zap,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  SlidersHorizontal,
} from 'lucide-react';

interface MetricItem {
  category: string;
  before: {
    title: string;
    description: string;
    badge: string;
    score?: string;
  };
  after: {
    title: string;
    description: string;
    badge: string;
    score?: string;
  };
}

export default function BeforeAfterComparison() {
  const [activeTab, setActiveTab] = useState<'all' | 'speed' | 'dsgvo' | 'leads'>('all');

  const metrics: MetricItem[] = [
    {
      category: 'speed',
      before: {
        title: '6.4 Sekunden Ladezeit',
        description:
          'Überladenes WordPress-Theme, 42 Plugins, unkomprimierte Bilder. Besucher springen genervt ab, bevor die erste Zeile gelesen ist.',
        badge: '68% Absprungrate',
        score: '34/100',
      },
      after: {
        title: '0.35 Sekunden Ladezeit',
        description:
          'Handgeschriebener, sauberer Code ohne Plugin-Ballast. Lädt auf jedem Smartphone im Bruchteil eines Wimpernschlags.',
        badge: 'Sofort einsatzbereit',
        score: '100/100',
      },
    },
    {
      category: 'dsgvo',
      before: {
        title: 'Aggressives Cookie-Monster',
        description:
          'Ein riesiges Banner blockiert den gesamten Bildschirm auf dem Smartphone. 28 Drittanbieter-Tracker (US-Server) gefährden deine Rechtssicherheit.',
        badge: 'Abmahnrisiko hoch',
      },
      after: {
        title: '100 % DSGVO ohne Banner-Zwang',
        description:
          'Keine US-Tracker, lokal gehostete Schriftarten, datenschutzkonforme Infrastruktur. Besucher sehen sofort dein Angebot – ohne Klick-Hürde.',
        badge: 'Rechtssicher § 5 DDG',
      },
    },
    {
      category: 'leads',
      before: {
        title: '12-teiliges Pflicht-Formular',
        description:
          'Unübersichtliche Kontaktseiten ohne Sofortkontakt. Eingehende Anfragen landen als unformatierte E-Mail im Spam-Ordner.',
        badge: 'Kaum Rückläufer',
      },
      after: {
        title: '1-Klick WhatsApp & Direkt-Anruf',
        description:
          'Klar strukturierte Kontaktpfade. Eingehende Anfragen landen in Sekundenschnelle mit allen Infos direkt als Meldung auf deinem Smartphone.',
        badge: 'Mehr Termine & Kunden',
      },
    },
    {
      category: 'leads',
      before: {
        title: '90 – 150 € monatliche Pflichtkosten',
        description:
          'Teure Plugin-Abonnements, ständige Wartungsverträge aus Angst vor Sicherheitslücken und Abstürzen nach WordPress-Updates.',
        badge: 'Laufende Kostenfalle',
      },
      after: {
        title: '0 € Zwangskosten – Dein Eigentum',
        description:
          'Vollständige Unabhängigkeit. Du erhältst den gesamten Quellcode, kein Agentur-Lock-in und zahlst nur dann für Support, wenn du ihn wirklich brauchst.',
        badge: '100% Volle Kontrolle',
      },
    },
  ];

  const filteredMetrics = activeTab === 'all' ? metrics : metrics.filter((m) => m.category === activeTab);

  const filterTabs = [
    { id: 'all' as const, label: 'Alle 4 Säulen' },
    { id: 'speed' as const, label: 'Ladezeit & Speed' },
    { id: 'dsgvo' as const, label: 'DSGVO & Banner' },
    { id: 'leads' as const, label: 'Anfragen & Kosten' },
  ];

  return (
    <section id="vergleich" className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#09090b] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark opacity-45 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <span className="text-xs font-mono text-emerald-400 tracking-wide">
              02 / Handwerk vs. Baukasten
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-display font-bold tracking-tight text-zinc-50 leading-tight">
              Warum schnelle Websites Kunden bringen – und Baukästen Geld kosten.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            Die meisten Betriebe verlieren 60 % ihrer mobilen Besucher in den ersten 3 Sekunden. Der direkte technische Vergleich im Klartext.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs font-mono text-zinc-500 mr-2 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Fokus:</span>
          </span>
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer active:scale-[0.98] ${
                activeTab === tab.id
                  ? 'bg-emerald-400 text-zinc-950 font-semibold shadow-[0_0_20px_-6px_rgba(52,211,153,0.7)]'
                  : 'bg-zinc-900/80 text-zinc-400 border border-white/[0.08] hover:text-zinc-100 hover:border-white/[0.16]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: WordPress / Baukasten */}
          <div className="rounded-3xl border border-white/[0.08] bg-zinc-950/75 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400">
                    <TrendingDown className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-display font-bold text-zinc-200 text-sm sm:text-base">
                    Typische Baukasten- / WP-Seite
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-zinc-900 text-zinc-400 border border-white/[0.08]">
                  Status Quo
                </span>
              </div>

              <div className="mt-6 space-y-6">
                {filteredMetrics.map((item, idx) => (
                  <div key={idx} className="space-y-1.5 pb-5 border-b border-white/[0.06] last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-sans font-semibold text-zinc-200 text-sm sm:text-base flex items-start gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0 mt-1.5" />
                        <span>{item.before.title}</span>
                      </h4>
                      <span className="text-[11px] font-mono text-rose-300 bg-rose-500/10 border border-rose-500/25 px-2 py-0.5 rounded shrink-0">
                        {item.before.score || item.before.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed pl-4.5">
                      {item.before.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/[0.07] text-xs font-mono text-zinc-500">
              Ergebnis: Hohe Absprungraten, laufende Abokosten, frustrierte Besucher
            </div>
          </div>

          {/* RIGHT: Rheindorf Digital */}
          <div className="rounded-3xl border border-emerald-400/35 bg-gradient-to-b from-emerald-950/35 via-zinc-950/90 to-zinc-950 p-6 sm:p-8 flex flex-col justify-between shadow-[0_20px_60px_-20px_rgba(16,185,129,0.2)] relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-emerald-400/20">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-400 text-zinc-950 flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-display font-bold text-zinc-50 text-sm sm:text-base">
                    Rheindorf Digital (Handcodiert)
                  </span>
                </div>
                <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-md bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                  Moderne Lösung
                </span>
              </div>

              <div className="mt-6 space-y-6">
                {filteredMetrics.map((item, idx) => (
                  <div key={idx} className="space-y-1.5 pb-5 border-b border-white/[0.07] last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-sans font-semibold text-zinc-50 text-sm sm:text-base flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item.after.title}</span>
                      </h4>
                      <span className="text-[11px] font-mono text-emerald-300 bg-emerald-400/10 border border-emerald-400/25 px-2 py-0.5 rounded shrink-0">
                        {item.after.score || item.after.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed pl-6">
                      {item.after.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-emerald-400/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <span className="text-xs font-mono text-emerald-300">
                Ergebnis: Maximale Conversion, blitzschnell, 100 % dein Eigentum
              </span>
              <a
                href="#website-check"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
              >
                <span>Deine Seite prüfen</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Check Banner */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl studio-panel flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/25 flex items-center justify-center text-emerald-400 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-zinc-100 font-sans">
                Neugierig, wie deine aktuelle Website technisch dasteht?
              </div>
              <div className="text-xs text-zinc-400 font-sans mt-0.5">
                Nutze den kostenlosen Schnell-Audit weiter unten – inklusive Ladezeiten- und DSGVO-Check.
              </div>
            </div>
          </div>

          <a
            href="#website-check"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 text-xs sm:text-sm font-sans font-semibold transition-all active:scale-[0.98] min-h-[44px] flex items-center gap-2"
          >
            <span>Zum Speed-Check</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
