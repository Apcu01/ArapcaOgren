/* Seviyeler: derslerin ve okuma metinlerinin seviyesi. Ana sayfadaki seviye yolu, filtreler, yönetim paneli ve seviye testi
   buradan okur. Sıra önemlidir: kolaydan zora. Avrupa dil çerçevesindeki karşılığı yalnızca yol gösterir. */

export const LEVELS = ['Başlangıç', 'Temel', 'Orta', 'İleri'] as const;
export type Level = (typeof LEVELS)[number];

export const LEVEL_INFO: Record<Level, { cefr: string; who: string; goal: string }> = {
  'Başlangıç': { cefr: 'A1', who: 'Harfleri yeni öğrenenler', goal: 'Kendini tanıtmak, evini, aileni ve gününü basit cümlelerle anlatmak.' },
  'Temel': { cefr: 'A2', who: 'Okuyabilen, basit cümle kurabilenler', goal: 'Fiili bütün şahıslarla çekmek, olumsuz, emir, geçmiş ve gelecek cümleler kurmak.' },
  'Orta': { cefr: 'B1', who: 'Dil bilgisinin temelini bilenler', goal: 'Fiil kalıplarını, masdarı ve türemiş isimleri tanımak, bağlı ve şartlı cümleler kurmak.' },
  'İleri': { cefr: 'B2', who: 'Metin okumak isteyenler', goal: 'İ\'rabı anlamak, haber ve özgün metinleri sözlükle okuyabilmek.' }
};

/** Bilinmeyen seviye en sona */
export const levelRank = (l: string) => {
  const i = LEVELS.indexOf(l as Level);
  return i < 0 ? LEVELS.length : i;
};

/** Seviye testinin istatistik kayıtlarındaki konu adı (events) */
export const LEVEL_TOPIC = 'seviye-testi';
