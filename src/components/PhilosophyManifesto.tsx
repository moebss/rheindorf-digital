import React from 'react';
import aboutMeImg from '../images/about-me.jpg';

export default function PhilosophyManifesto() {
  const principles = [
    {
      index: '01',
      tag: 'Klarheit',
      title: 'Klartext statt Klickibunti.',
      desc: 'Keine wirren Effekte, die von deinem Angebot ablenken. Wenn ein Kunde auf deine Website kommt, muss er in 3 Sekunden verstehen, was du tust – und mit einem Klick anrufen oder per WhatsApp schreiben können.',
    },
    {
      index: '02',
      tag: 'Stabilität',
      title: 'Handgeschriebener Code statt Plugin-Friedhof.',
      desc: 'Kein überladenes WordPress mit 40 Plugins, das nach jedem Update abstürzt oder Sicherheitslücken aufreißt. Sauberer Code lädt in 0.3 Sekunden, läuft jahrelang stabil und verursacht null Pflicht-Abo-Kosten.',
    },
    {
      index: '03',
      tag: 'Entlastung',
      title: 'Automatisieren statt Zettelwirtschaft.',
      desc: 'Wenn ein Kunde ein Formular ausfüllt, soll die Benachrichtigung sofort auf deinem Smartphone landen und die Daten im System sein. Du musst abends nicht mehr stundenlang Mails abtippen oder Termine nachtragen.',
    },
    {
      index: '04',
      tag: 'Verlässlichkeit',
      title: 'Fester Partner vor Ort im Rheinland.',
      desc: 'Ich sitze in Kerpen bei Köln und bin greifbar. Kein Agentur-Wasserkopf, keine wechselnden Junioren, keine anonymen Ticket-Systeme. Du hast meine direkte Handynummer und sprichst immer mit dem Menschen, der deinen Code schreibt.',
    },
  ];

  return (
    <section id="prinzipien" className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#0c0c10] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <span className="text-xs font-mono text-emerald-400 tracking-wide block">
              06 / Haltung &amp; Anspruch
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-zinc-50 leading-[1.1] text-balance">
              Software muss deinen Betrieb entlasten – nicht besch&auml;ftigen.
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
              Keine k&uuml;nstlichen Buzzwords, keine Marketing-Floskeln. Ich baue Werkzeuge f&uuml;r Inhaber, die keine Zeit f&uuml;r Technik-Theater haben.
            </p>

            <div className="pt-2">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/[0.1] bg-zinc-900 group">
                <img
                  src={aboutMeImg}
                  alt="Alexander Rheindorf – Entwickler & Inhaber"
                  className="w-full h-full object-cover object-[center_28%] group-hover:scale-103 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-2xl bg-zinc-950/85 backdrop-blur-md border border-white/[0.1] text-xs font-sans text-zinc-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-semibold text-zinc-50">Alexander Rheindorf</span>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-400">Inhaber &bull; Entwickler</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Thesis Stream */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {principles.map((p) => (
              <div key={p.index} className="py-8 sm:py-10 first:pt-4 last:pb-4 group transition-colors">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-medium text-emerald-300 bg-emerald-400/10 border border-emerald-400/25 px-2 py-0.5 rounded-md">
                      {p.index}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      {p.tag}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-zinc-500 group-hover:text-emerald-400 transition-colors">
                    Praxis
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-50 group-hover:text-emerald-300 transition-colors leading-snug">
                  {p.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
