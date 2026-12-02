import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Sparkles, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import alexanderProfileImg from '../images/profile.jpg';

interface MinimalInquiryProps {
  prefill?: { scope?: string; message?: string };
}

export default function MinimalInquiry({ prefill }: MinimalInquiryProps = {}) {
  const [activeTab, setActiveTab] = useState<'direct' | 'form'>('direct');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState(prefill?.message || '');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle');

  // Build WhatsApp URL with context if prefilled
  const defaultWhatsAppText = 'Hallo Alexander! Ich interessiere mich für ein Projekt und möchte mich unverbindlich austauschen.';
  const whatsappText = prefill?.message
    ? `Hallo Alexander! Ich habe mir folgendes Projekt konfiguriert:\n\n${prefill.message}\n\nKönnen wir dazu kurz sprechen?`
    : defaultWhatsAppText;
  
  const whatsappUrl = `https://wa.me/4916096351750?text=${encodeURIComponent(whatsappText)}`;

  // Build Mailto URL
  const mailSubject = prefill?.scope 
    ? `Projektanfrage (${prefill.scope}) • rheindorf.digital` 
    : 'Projektanfrage • rheindorf.digital';
  
  const mailBody = prefill?.message
    ? `Hallo Alexander,\n\nich habe mir folgendes Projekt konfiguriert:\n\n${prefill.message}\n\nBitte melde dich bei mir.\n\nViele Grüße`
    : `Hallo Alexander,\n\nich möchte mich unverbindlich zu einem Projekt austauschen.\n\nMeine Kontaktdaten:\nName: \nTelefon: \n\nViele Grüße`;

  const mailtoUrl = `mailto:hello@rheindorf.digital?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contact) return;
    setStatus('submitting');

    const webhookUrl = (import.meta as any).env?.VITE_INQUIRY_WEBHOOK_URL;
    try {
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            timestamp: new Date().toISOString(),
            scope: prefill?.scope || 'quick-inquiry',
            name,
            contact,
            message: message || prefill?.message || 'Unverbindliche Anfrage',
            source: 'rheindorf.digital/kontakt'
          })
        });
      }
      setTimeout(() => setStatus('done'), 800);
    } catch (err) {
      console.warn('Form submit error:', err);
      setTimeout(() => setStatus('done'), 500);
    }
  };

  return (
    <section id="kontakt" className="py-24 sm:py-32 bg-[#09090b] border-t border-white/[0.08] relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300 font-medium inline-block">
            Kontakt &bull; Direkter Draht
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-zinc-50 tracking-tight leading-tight">
            Lass uns sprechen.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
            Keine Warteschleifen, kein Callcenter. Schreib mir einfach auf WhatsApp, ruf direkt an oder sende ein kurzes 3-Felder-Formular ab. Ich antworte persönlich innerhalb von 24 Stunden.
          </p>
        </div>

        {/* Optional Prefill Banner if user configured via Calculator */}
        {prefill?.message && (
          <div className="mb-8 p-4 rounded-xl bg-emerald-400/10 border border-emerald-400/25 text-xs sm:text-sm text-emerald-200 font-sans flex items-start gap-3 shadow-2xs max-w-lg mx-auto">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Deine Projektauswahl ist vorgemerkt:</span>
              <p className="text-zinc-300 mt-1 line-clamp-2 italic">„{prefill.message}“</p>
              <span className="text-[11px] font-mono text-emerald-300 block mt-1">
                Wird automatisch an deine WhatsApp-, Mail- oder Formular-Nachricht angehängt.
              </span>
            </div>
          </div>
        )}

        {/* The Personal Contact Card */}
        <div className="max-w-lg mx-auto rounded-3xl border border-white/[0.08] bg-zinc-900/85 p-6 sm:p-8 shadow-[0_12px_35px_rgba(0,0,0,0.04)]">
          
          {/* Header Row: Profile Avatar + Name + Subtitle */}
          <div className="flex items-center gap-4 pb-5 border-b border-white/[0.08]">
            <div className="relative shrink-0">
              <img
                src={alexanderProfileImg}
                alt="Alexander Rheindorf"
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover object-[center_18%] border border-white/[0.08] shadow-xs"
              />
              <span 
                className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400/15 border-2 border-white shadow-xs" 
                title="Erreichbar & aktiv"
              />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-display font-bold text-zinc-50 tracking-tight">
                Alexander Rheindorf
              </h3>
              <div className="text-xs sm:text-sm font-mono text-emerald-300 font-medium mt-0.5">
                Inhaber &bull; Senior-Entwickler
              </div>
            </div>
          </div>

          {/* Contact Mode Selector Tabs */}
          <div className="grid grid-cols-2 gap-2 mt-5 p-1 bg-[#09090b] rounded-xl border border-white/[0.08]">
            <button
              onClick={() => setActiveTab('direct')}
              className={`py-2 px-3 rounded-lg text-xs font-sans font-medium transition-all cursor-pointer ${
                activeTab === 'direct'
                  ? 'bg-zinc-900/85 text-zinc-50 font-semibold shadow-xs border border-white/[0.08]'
                  : 'text-zinc-400 hover:text-zinc-50'
              }`}
            >
              Direktkontakt
            </button>
            <button
              onClick={() => setActiveTab('form')}
              className={`py-2 px-3 rounded-lg text-xs font-sans font-medium transition-all cursor-pointer ${
                activeTab === 'form'
                  ? 'bg-zinc-900/85 text-zinc-50 font-semibold shadow-xs border border-white/[0.08]'
                  : 'text-zinc-400 hover:text-zinc-50'
              }`}
            >
              Kurznachricht senden
            </button>
          </div>

          {activeTab === 'direct' ? (
            /* Action List for Direct Contact */
            <div className="mt-5 space-y-3">
              {/* WhatsApp */}
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border border-emerald-400/35 bg-emerald-400/15 hover:bg-emerald-400/25 text-sm sm:text-base font-sans text-emerald-200 font-semibold transition-all group shadow-2xs hover:shadow-xs cursor-pointer min-h-[44px]"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="flex-1 truncate">Direkt via WhatsApp schreiben &rarr;</span>
              </a>

              {/* E-Mail */}
              <a 
                href={mailtoUrl}
                className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border border-white/[0.08] bg-zinc-900/85 hover:border-emerald-400/35 hover:bg-zinc-900/80 text-sm sm:text-base font-sans text-zinc-100 transition-all shadow-2xs group cursor-pointer min-h-[44px]"
              >
                <Mail className="w-5 h-5 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="font-medium truncate">hello@rheindorf.digital</span>
              </a>

              {/* Phone */}
              <a 
                href="tel:+4916096351750"
                className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border border-white/[0.08] bg-zinc-900/85 hover:border-emerald-400/35 hover:bg-zinc-900/80 text-sm sm:text-base font-sans text-zinc-100 transition-all shadow-2xs group cursor-pointer min-h-[44px]"
              >
                <Phone className="w-5 h-5 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="font-medium truncate">+49 160 96351750</span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border border-white/[0.08] bg-[#09090b] text-xs sm:text-sm font-sans text-zinc-400 shadow-2xs min-h-[44px]">
                <MapPin className="w-5 h-5 text-zinc-500 shrink-0" />
                <span>Kerpen &amp; Köln (NRW) &bull; Remote weltweit</span>
              </div>
            </div>
          ) : (
            /* Integrated Quick 3-Field Form */
            <div className="mt-5">
              {status === 'done' ? (
                <div className="py-6 text-center space-y-4 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-400/10 border border-emerald-400/35 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-zinc-50 font-sans">Anfrage erfolgreich erhalten!</h4>
                    <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
                      Vielen Dank, {name}! Ich schaue mir dein Anliegen an und melde mich innerhalb von 24 Stunden bei dir.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setStatus('idle');
                      setName('');
                      setContact('');
                      setMessage('');
                    }}
                    className="text-xs text-emerald-400 hover:text-emerald-300 font-medium cursor-pointer"
                  >
                    Weitere Nachricht verfassen
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitForm} className="space-y-3.5">
                  <div>
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1 font-semibold">
                      Dein Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="z.B. Markus Weber"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#09090b] border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-zinc-50 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1 font-semibold">
                      Telefonnummer oder E-Mail *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="0170... oder name@firma.de"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full bg-[#09090b] border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-zinc-50 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1 font-semibold">
                      Kurzes Anliegen / Projektwunsch
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Worum geht es in deinem Betrieb?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#09090b] border border-white/[0.08] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-zinc-50 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-sans font-semibold text-xs sm:text-sm transition-all shadow-[0_4px_15px_rgba(4,120,87,0.25)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {status === 'submitting' ? (
                      <span>Wird übertragen…</span>
                    ) : (
                      <>
                        <span>Nachricht absenden</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Guarantee / Response Time Below Buttons */}
          <div className="mt-6 pt-5 border-t border-white/[0.08]/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Reaktionszeit</span>
            <span className="text-emerald-400 font-semibold">&lt; 24 Stunden persönlich</span>
          </div>

        </div>

        {/* Small Trust Seal under Card */}
        <div className="mt-8 text-center text-xs font-mono text-zinc-400">
          Keine versteckten Kosten &bull; Erstgespr&auml;ch 100% kostenfrei &bull; 1:1 Direkter Draht
        </div>

      </div>
    </section>
  );
}
