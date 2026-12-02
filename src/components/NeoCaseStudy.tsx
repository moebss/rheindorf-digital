import React, { useState } from 'react';
import { ArrowUpRight, Zap, Sparkles, Hammer } from 'lucide-react';
import smokyHeroImg from '../images/smoky_headshop.jpg';
import handwerkerDemoImg from '../images/handwerker_demo.jpg';
import nagelstudioDemoImg from '../images/nagelstudio_demo.jpg';

interface NeoCaseStudyProps {
  onOpenContact: () => void;
}

type ProjectKey = 'smoky' | 'handwerker' | 'nagelstudio';

export default function NeoCaseStudy({ onOpenContact }: NeoCaseStudyProps) {
  const [activeProject, setActiveProject] = useState<ProjectKey>('smoky');

  const projects = {
    smoky: {
      type: 'Echtes Kundenprojekt • Live im Netz',
      title: 'Smoky Head & Shisha Shop',
      subtitle: 'Kerpen-Horrem • Lokales Ladenlokal',
      image: smokyHeroImg,
      location: 'Bahnhofstraße 20, 50169 Kerpen',
      liveUrl: 'https://smoky-headshop.de/',
      isLive: true,
      stats: [
        { value: '< 0.35s', label: 'Ladezeit Mobil', highlight: true },
        { value: 'Top #1', label: 'Google Maps Kerpen', highlight: false },
        { value: '100/100', label: 'Google PageSpeed', highlight: true },
        { value: '0 € Abo', label: 'Keine Plugin-Kosten', highlight: false },
      ],
      blueprint: [
        'Mobil-Speed (< 0.35s)',
        'Google Maps Platz #1',
        'Digitales Sortiment',
        'WhatsApp Vorbestellung',
      ],
      challenge:
        'Das Ladenlokal an der Bahnhofstraße in Kerpen-Horrem verfügte über keine eigene Homepage. Lokale Google-Suchen liefen ins Leere, und wiederkehrende Sortimentsfragen banden im Tagesgeschäft viel Zeit.',
      solution:
        'Entwicklung einer blitzschnellen Web-Plattform im Dark-Smoke-Design. Vollständige Schema.org-Integration für Google Maps, interaktiver Produktkatalog sowie Vorbestell-Workflows zur Entlastung des Personals.',
      testimonial: {
        quote:
          '„Kunden finden uns jetzt sofort über Google Maps, und die meisten Fragen klären sich über die Website von selbst. Alles lädt blitzschnell auf jedem Handy, sieht extrem hochwertig aus und wir stehen im Erftkreis ganz oben.“',
        author: 'Alexander K.',
        role: 'Inhaber • Smoky Headshop',
      },
    },
    handwerker: {
      type: 'Branchen-Demo • Aus Website-Generator',
      title: 'Rheinland Bedachungen & Sanierung',
      subtitle: 'Meisterbetrieb • Bedachung & Notdienst',
      image: handwerkerDemoImg,
      location: 'Musterbetrieb • Rhein-Erft-Kreis & Köln',
      liveUrl: null,
      isLive: false,
      stats: [
        { value: '< 0.30s', label: 'Ladezeit auf Baustelle', highlight: true },
        { value: '1-Klick', label: 'WhatsApp Notdienst', highlight: false },
        { value: '100% DSGVO', label: 'Rechtssicher § 5 DDG', highlight: true },
        { value: '0 Zettel', label: 'Direkt im Meisterhandy', highlight: false },
      ],
      blueprint: [
        'Baustellen-Speed (< 0.30s)',
        '1-Klick Notdienst-Knopf',
        'Schadens-Foto via WhatsApp',
        'Kalender-Ablage',
      ],
      challenge:
        'Wenn nach einem Unwetter das Dach leckt, sucht der Kunde auf dem Smartphone nach einem Dachdecker. Lädt die Seite länger als 3 Sekunden, ruft der Kunde sofort den nächsten Betrieb an.',
      solution:
        'Schlanke, extrem schnelle Website mit prominentem 1-Klick-Notdienst. Schadensfotos kommen direkt per WhatsApp inklusive Adresse und Telefonnummer auf das Smartphone des Meisters.',
      testimonial: {
        quote:
          '„Schluss mit Zettelwirtschaft im Transporter: Wenn ein Kunde anfragt, habe ich Adresse, Fotos und Kontaktdaten direkt auf dem Handy. Das spart mir und meinem Team jeden Tag mindestens eine Stunde Schreibkram.“',
        author: 'Praxis-Szenario',
        role: 'Typischer Ablauf für Handwerksbetriebe',
      },
    },
    nagelstudio: {
      type: 'Branchen-Demo • Aus Website-Generator',
      title: 'Studio Lumière Nails & Pflege',
      subtitle: 'Boutique-Studio • Maniküre & Shellac',
      image: nagelstudioDemoImg,
      location: 'Musterbetrieb • Kerpen & Umgebung',
      liveUrl: null,
      isLive: false,
      stats: [
        { value: '< 0.28s', label: 'Sofortige Ladezeit', highlight: true },
        { value: 'Vorlagen', label: 'Foto-Wunsch via WhatsApp', highlight: false },
        { value: '0 Spams', label: 'Kein Cookie-Zwang', highlight: true },
        { value: '24h Alarm', label: 'Automatische Erinnerung', highlight: false },
      ],
      blueprint: [
        'Studio-Design (< 0.28s)',
        'Vorher-Nachher-Galerie',
        'Vorlagen via WhatsApp',
        'Terminerinnerung',
      ],
      challenge:
        'Kundinnen möchten vor der Buchung echte Arbeitsergebnisse sehen und unkompliziert Termine vereinbaren, ohne während der laufenden Behandlung anrufen zu müssen.',
      solution:
        'Ästhetisches Studio-Design mit gestochen scharfen Galerien, transparenter Preisübersicht und 1-Klick-Terminanfrage per WhatsApp inklusive Foto-Upload für Wunschdesigns.',
      testimonial: {
        quote:
          '„Kundinnen schicken ihr Wunsch-Design vorab einfach per WhatsApp mit. Keine Telefon-Unterbrechungen mehr während der Behandlung und Terminerinnerungen laufen völlig lautlos im Hintergrund.“',
        author: 'Praxis-Szenario',
        role: 'Typischer Ablauf für Nagel- & Kosmetikstudios',
      },
    },
  };

  const current = projects[activeProject];

  return (
    <section id="portfolio" className="border-b border-white/[0.08] bg-[#0c0c10] py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div className="max-w-xl">
            <span className="text-xs font-mono text-emerald-400 tracking-wide">
              02 / Praxis &amp; Referenzen
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-display font-bold tracking-tight text-zinc-50 leading-tight">
              Echte Kunden &amp; Branchen-Lösungen.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            Ob verifiziertes Ladenlokal im Erftkreis oder passgenaue Systeme für Handwerker und Studios – so sieht es in der Praxis aus.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
          <button
            onClick={() => setActiveProject('smoky')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-sans font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 active:scale-[0.98] ${
              activeProject === 'smoky'
                ? 'bg-emerald-400 text-zinc-950 font-semibold shadow-[0_0_24px_-6px_rgba(52,211,153,0.65)]'
                : 'bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:bg-zinc-800'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${activeProject === 'smoky' ? 'bg-zinc-950' : 'bg-emerald-400'}`} />
            <span>1. Smoky Headshop (Echt &bull; Live)</span>
          </button>

          <button
            onClick={() => setActiveProject('handwerker')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-sans font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 active:scale-[0.98] ${
              activeProject === 'handwerker'
                ? 'bg-emerald-400 text-zinc-950 font-semibold shadow-[0_0_24px_-6px_rgba(52,211,153,0.65)]'
                : 'bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:bg-zinc-800'
            }`}
          >
            <Hammer className="w-3.5 h-3.5" />
            <span>2. Rheinland Bedachungen (Handwerker-Demo)</span>
          </button>

          <button
            onClick={() => setActiveProject('nagelstudio')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-sans font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 active:scale-[0.98] ${
              activeProject === 'nagelstudio'
                ? 'bg-emerald-400 text-zinc-950 font-semibold shadow-[0_0_24px_-6px_rgba(52,211,153,0.65)]'
                : 'bg-zinc-900/80 border border-white/[0.08] text-zinc-300 hover:bg-zinc-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>3. Studio Lumière (Nagelstudio-Demo)</span>
          </button>
        </div>

        {/* 4 Highlight Metrics - Clean Architectural Hairline Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-y border-white/[0.08] divide-y md:divide-y-0 md:divide-x divide-white/[0.08] mb-10">
          {current.stats.map((stat, idx) => (
            <div key={idx} className="py-5 px-4 first:pl-0 min-w-0">
              <div
                className={`text-2xl sm:text-3xl font-bold font-display tracking-tight truncate tabular-nums ${
                  stat.highlight ? 'text-emerald-400' : 'text-zinc-50'
                }`}
              >
                {stat.value}
              </div>
              <div className="text-[11px] font-mono text-zinc-500 uppercase mt-1 truncate">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-3xl overflow-hidden border border-white/[0.1] bg-zinc-900 relative group">
              <div className="relative overflow-hidden aspect-[16/10] bg-zinc-950">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/85 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl bg-zinc-950/85 backdrop-blur-md border border-white/[0.12] text-xs font-mono text-zinc-200 flex items-center gap-2 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{current.location}</span>
                </div>
              </div>
            </div>

            {/* Architecture Pipeline */}
            <div className="p-4 rounded-2xl studio-panel">
              <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-medium">
                <Zap className="w-3.5 h-3.5 text-emerald-400" />
                <span>Eingebaute Funktionen:</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                {current.blueprint.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-white/[0.08] text-zinc-200">
                      {step}
                    </span>
                    {idx < current.blueprint.length - 1 && (
                      <span className="text-emerald-400 font-bold">&rarr;</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
              {current.isLive && current.liveUrl ? (
                <a
                  href={current.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-white/[0.12] bg-zinc-900 text-zinc-100 hover:border-emerald-400/40 hover:text-emerald-300 font-sans font-medium text-sm transition-all active:scale-[0.98] cursor-pointer group min-h-[44px]"
                >
                  <span>Live-Website öffnen</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              ) : (
                <button
                  onClick={onOpenContact}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-400/35 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/20 font-sans font-medium text-sm transition-all active:scale-[0.98] cursor-pointer group min-h-[44px]"
                >
                  <span>Gleiches System anfragen</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}

              <span className="text-xs font-mono text-zinc-500 text-center sm:text-right">
                {current.type}
              </span>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 studio-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-mono text-emerald-400 block mb-1 font-medium">
                {current.subtitle}
              </span>
              <h3 className="font-display text-2xl font-bold text-zinc-50 tracking-tight">
                {current.title}
              </h3>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="bg-zinc-950/75 rounded-2xl p-4 border border-white/[0.06] space-y-1.5">
                <span className="text-[11px] font-mono uppercase text-zinc-400 block tracking-wider">
                  Ausgangslage:
                </span>
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                  {current.challenge}
                </p>
              </div>

              <div className="bg-zinc-950/75 rounded-2xl p-4 border border-white/[0.06] space-y-1.5">
                <span className="text-[11px] font-mono uppercase text-zinc-400 block tracking-wider">
                  Umsetzung &amp; Nutzen:
                </span>
                <p className="text-zinc-200 text-xs sm:text-sm leading-relaxed">
                  {current.solution}
                </p>
              </div>

              <div className="bg-emerald-400/[0.07] rounded-2xl p-4 border border-emerald-400/25 space-y-2.5">
                <p className="text-zinc-200 text-xs sm:text-sm italic leading-relaxed">
                  {current.testimonial.quote}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-emerald-400/20 text-[11px] font-mono text-emerald-300">
                  <span className="font-semibold">{current.testimonial.author}</span>
                  <span className="text-zinc-400">{current.testimonial.role}</span>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={onOpenContact}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-sans font-semibold text-sm px-5 py-3 rounded-xl transition-all active:scale-[0.98] cursor-pointer min-h-[46px]"
              >
                <span>Projekt unverbindlich besprechen</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
