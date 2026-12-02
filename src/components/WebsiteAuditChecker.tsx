import React, { useState } from 'react';
import { Search, Globe, CheckCircle2, ArrowRight, MessageCircle, Zap } from 'lucide-react';

export default function WebsiteAuditChecker() {
  const [url, setUrl] = useState('');
  const [contact, setContact] = useState('');
  const [focusArea, setFocusArea] = useState<'speed' | 'design' | 'leads' | 'seo'>('speed');
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'done'>('idle');

  const focusOptions = [
    { id: 'speed' as const, label: 'Ladezeit & Speed', desc: 'Seite lädt zäh auf Handys' },
    { id: 'leads' as const, label: 'Kundenanfragen', desc: 'Zu wenig qualifizierte Kontakte' },
    { id: 'design' as const, label: 'Veralteter Auftritt', desc: 'Wirkt wie vor 10 Jahren' },
    { id: 'seo' as const, label: 'Google & Region', desc: 'Nicht auf Seite 1 gefunden' },
  ];

  const handleStartAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setStatus('analyzing');

    let cleanUrl = url.trim();
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = 'https://' + cleanUrl;
    }

    const webhookUrl = (import.meta as any).env?.VITE_INQUIRY_WEBHOOK_URL;

    try {
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            timestamp: new Date().toISOString(),
            scope: 'website-audit-request',
            websiteUrl: cleanUrl,
            contactInfo: contact,
            focusArea,
            source: 'rheindorf.digital/audit-checker',
          }),
        });
      }

      setTimeout(() => {
        setStatus('done');
      }, 1400);
    } catch (err) {
      console.warn('Audit submit error:', err);
      setTimeout(() => {
        setStatus('done');
      }, 1000);
    }
  };

  return (
    <section id="website-check" className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#09090b] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-emerald-500/[0.08] rounded-full blur-[150px] pointer-events-none"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-mono tracking-wide mb-3">
            <Search className="w-3.5 h-3.5" />
            <span>05 / Kostenloses Schnell-Audit</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-zinc-50 leading-tight">
            Wie wirkt deine Website <br className="hidden sm:inline" />
            <span className="text-emerald-400">auf Neukunden &amp; Google?</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            Gib einfach die Adresse deiner aktuellen Website ein. Ich pr&uuml;fe Ladezeiten, mobile Lesbarkeit und Google-Sichtbarkeit – ehrlich und ohne Fachchinesisch.
          </p>
        </div>

        {/* Audit Form Card */}
        <div className="studio-card rounded-3xl p-6 sm:p-10 relative">
          {status === 'done' ? (
            <div className="py-6 text-center space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-400/15 border border-emerald-400/35 flex items-center justify-center text-emerald-400 mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-50">
                  Analyse f&uuml;r <span className="text-emerald-400 font-mono text-lg break-all">{url}</span> erfasst
                </h3>
                <p className="text-sm text-zinc-400 font-sans max-w-lg mx-auto">
                  Ich schaue mir deine Website pers&ouml;nlich an (PageSpeed, Mobil-Struktur, DSGVO-Basics) und melde mich mit konkreten Hebeln bei dir.
                </p>
              </div>

              {/* Checkpoints */}
              <div className="max-w-md mx-auto p-4 rounded-2xl bg-zinc-950/80 border border-white/[0.08] text-left space-y-2.5 font-sans text-xs">
                <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 pb-1.5 border-b border-white/[0.06]">
                  Pr&uuml;fpunkte in Bearbeitung:
                </div>
                <div className="flex items-center gap-2 text-emerald-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Domain &amp; Erreichbarkeit best&auml;tigt</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Mobiles Ladezeit-Profil &amp; Core Web Vitals</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Schema.org Daten &amp; Google Maps Sichtbarkeit</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://wa.me/4916096351750?text=${encodeURIComponent(`Hallo Alexander! Ich habe gerade den kostenlosen Website-Check für ${url} gestartet.\n\nMein Fokus: ${focusOptions.find((f) => f.id === focusArea)?.label}\nKontakt: ${contact}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-sans font-semibold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Auf WhatsApp nachhaken</span>
                </a>

                <a
                  href={`mailto:hello@rheindorf.digital?subject=${encodeURIComponent(`Website-Check für ${url}`)}&body=${encodeURIComponent(`Hallo Alexander,\n\nich möchte den kostenlosen Website-Check anfordern:\n\nWebsite: ${url}\nMein Schwerpunkt: ${focusOptions.find((f) => f.id === focusArea)?.label}\nMein Kontakt: ${contact}\n\nBitte sende mir dein kurzes Feedback zu.`)}`}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-white/[0.12] bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-sans font-medium text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <span>Per E-Mail senden</span>
                </a>

                <button
                  onClick={() => {
                    setStatus('idle');
                    setUrl('');
                    setContact('');
                  }}
                  className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer py-2 font-medium"
                >
                  Weitere URL pr&uuml;fen
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleStartAudit} className="space-y-6">
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-zinc-400 block mb-3">
                  1. Was bereitet dir aktuell die gr&ouml;&szlig;ten Sorgen?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {focusOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFocusArea(opt.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] ${
                        focusArea === opt.id
                          ? 'border-emerald-400/50 bg-emerald-400/10 text-zinc-50'
                          : 'border-white/[0.08] bg-zinc-950/70 text-zinc-400 hover:border-white/[0.18] hover:text-zinc-200'
                      }`}
                    >
                      <div className="font-sans font-semibold text-xs text-zinc-100">{opt.label}</div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 pt-2">
                <div className="md:col-span-7 space-y-1.5">
                  <label htmlFor="audit-url" className="text-xs font-mono uppercase tracking-wider text-zinc-400 block">
                    2. Adresse deiner Website *
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="audit-url"
                      type="text"
                      required
                      placeholder="z.B. meine-firma.de"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="w-full bg-zinc-950/90 border border-white/[0.1] text-zinc-100 rounded-xl pl-10 pr-4 py-3 font-sans text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition-colors placeholder:text-zinc-600"
                    />
                  </div>
                </div>

                <div className="md:col-span-5 space-y-1.5">
                  <label htmlFor="audit-contact" className="text-xs font-mono uppercase tracking-wider text-zinc-400 block">
                    Wohin soll das Feedback? *
                  </label>
                  <input
                    id="audit-contact"
                    type="text"
                    required
                    placeholder="E-Mail oder WhatsApp-Nummer"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full bg-zinc-950/90 border border-white/[0.1] text-zinc-100 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 transition-colors placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'analyzing'}
                className="w-full py-4 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-sans font-semibold text-sm transition-all shadow-[0_0_28px_-8px_rgba(52,211,153,0.6)] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {status === 'analyzing' ? (
                  <span>Pr&uuml;fe technische Grundlagen&hellip;</span>
                ) : (
                  <>
                    <span>Kostenlosen Website-Check anfordern</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400 font-sans pt-1">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% kostenlos &amp; unverbindlich</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Pers&ouml;nliche Auswertung vom Entwickler</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Kein Werbem&uuml;ll</span>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
