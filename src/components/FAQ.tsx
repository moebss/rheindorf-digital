import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Wie lange dauert die Umsetzung eines Projekts?',
      a: 'In der Regel steht dein erster interaktiver Klick-Prototyp innerhalb von 7 Tagen im Browser. Der vollständige Go-Live erfolgt nach maximal 14 bis 21 Tagen. Durch den direkten Draht zu mir entfallen wochenlange Agentur-Schleifen.',
    },
    {
      q: 'Gibt es versteckte Folgekosten oder Abos?',
      a: 'Nein, zu 100% nicht. Ich arbeite ausschließlich mit transparenten Festpreisen. Der gesamte Quellcode und alle Inhalte gehören nach Projektabschluss vollständig dir. Es gibt keinen Vendor-Lock-in.',
    },
    {
      q: 'Ab welchem Budget starten Projekte?',
      a: 'Onepages starten ab 490 €, vollwertige mehrseitige Firmen-Websites ab ca. 890 € und Workflows/Automation ab 390 €. Im unverbindlichen Erstgespräch klären wir deinen genauen Bedarf und du bekommst ein verbindliches Festpreis-Angebot – ohne Überraschungen.',
    },
    {
      q: 'Was muss ich als Kunde vorbereiten? Was ist, wenn ich keine Texte habe?',
      a: 'Du musst keine fertigen Texte liefern! Wenn du Notizen, ein Logo oder alte Unterlagen hast, reicht das völlig. Wir besprechen dein Angebot in 30 Minuten und ich formuliere verständliche, überzeugende Texte für dich. Bei Bedarf erstelle ich auch passende visuelle Assets.',
    },
    {
      q: 'Kannst du eine bestehende, alte Website modernisieren?',
      a: 'Ja. Wir übernehmen bestehende Texte, Bilder, Domains und gewonnene Google-Rankings und überführen sie in eine saubere, blitzschnelle Architektur. Das Ergebnis: sofortige Ladezeiten und mehr Kundenanfragen – ohne Ranking-Verlust.',
    },
    {
      q: 'Wie funktioniert die Prozess-Automatisierung?',
      a: 'Ich analysiere deine aktuellen Software-Tools. Über schlanke Workflow-Pipelines werden wiederkehrende manuelle Schritte (Lead-Intake, Belegablage, Terminsynchronisation) lautlos und fehlerfrei automatisiert. Du merkst es vor allem daran, dass Aufgaben einfach erledigt sind – ohne dass jemand tippen musste.',
    },
    {
      q: 'Ist die Website DSGVO-konform?',
      a: 'Ja, kompromisslos. Alle Schriftarten werden lokal gehostet – kein Google-Fonts-Ping in die USA. Ich verzichte auf invasive Tracking-Cookies, wodurch deine Besucher kein nerviges Cookie-Banner wegklicken müssen.',
    },
  ];

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#0c0c10] border-t border-white/[0.08]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-14 space-y-3">
          <span className="text-xs font-mono text-emerald-400 tracking-wide block">
            04 / Transparenz
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-zinc-50 tracking-tight">
            H&auml;ufige Fragen.
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx}>
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-5 text-left flex items-center justify-between gap-4 transition-colors group cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span
                    className={`font-sans font-medium text-base transition-colors ${
                      isOpen ? 'text-emerald-300 font-semibold' : 'text-zinc-100 group-hover:text-emerald-300'
                    }`}
                  >
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 transition-all duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-emerald-400' : 'text-zinc-500 group-hover:text-zinc-300'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    className="pb-5 font-sans text-sm text-zinc-400 leading-relaxed"
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
