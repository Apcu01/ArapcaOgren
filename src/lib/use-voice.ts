import { useEffect, useRef, useState } from 'react';
import { recognizer, type SR } from './speech';

/** Söyleyerek arama: tarayıcının Arapça konuşma tanıması. can: tarayıcı destekliyor mu */
export function useVoice(onSaid: (text: string) => void, toast: (msg: string) => void) {
  const [can, setCan] = useState(false);
  const [listening, setListening] = useState(false);
  const rec = useRef<SR | null>(null);
  useEffect(() => { setCan(!!recognizer()); return () => { try { rec.current?.abort(); } catch { /* yok */ } }; }, []);
  function toggle() {
    if (listening) { try { rec.current?.stop(); } catch { /* yok */ } return; }
    const Rec = recognizer();
    if (!Rec) return;
    try { speechSynthesis.cancel(); } catch { /* yok */ }
    const r = new Rec();
    r.lang = 'ar-SA';
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.continuous = false;
    r.onresult = (e) => {
      const said = (e.results[0]?.[0]?.transcript || '').replace(/[.؟?!،,]/g, ' ').trim().slice(0, 40);
      if (said) onSaid(said);
    };
    r.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') toast('Mikrofon izni verilmedi. Tarayıcının adres çubuğundan izin verebilirsin.');
      else if (e.error === 'no-speech') toast('Ses duyulmadı. Mikrofona yakın konuşup tekrar dene.');
      else if (e.error === 'network') toast('Sesle arama için internet bağlantısı gerekiyor.');
    };
    r.onend = () => { setListening(false); rec.current = null; };
    rec.current = r;
    try { r.start(); setListening(true); } catch { setListening(false); }
  }
  return { can, listening, toggle };
}
