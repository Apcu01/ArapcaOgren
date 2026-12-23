// Kaba kuvvet koruması kuralları (saf fonksiyonlar; veritabanından bağımsız test edilebilir)
export type AttemptKind = 'login' | 'register' | 'password' | 'report' | 'lookup' | 'book' | 'writing';

export type Rule = {
  windowMin: number;
  /** Aynı ağdan aynı e-postaya */
  perPair?: number;
  /** Aynı e-postaya, nereden gelirse gelsin */
  perEmail?: number;
  /** Aynı ağdan, hangi e-posta olursa olsun */
  perIp?: number;
  /** Bütün sitede */
  total?: number;
  /** Başarılı denemeler de sayılır */
  countOk?: boolean;
};

export const RULES: Record<AttemptKind, Rule> = {
  // Aynı ağdan aynı e-postaya 15 dakikada 5, aynı ağdan toplam 20 hatalı giriş. E-postanın genel sınırı daha geniştir:
  // dar olsaydı bir başkası beş yanlış denemeyle hesabın sahibini de dışarıda bırakabilirdi
  login: { windowMin: 15, perPair: 5, perEmail: 30, perIp: 20 },
  // Aynı ağdan saatte 45 yeni hesap (başarılı kayıtlar da sayılır): okulda bütün sınıf aynı adresten çıkar, 40 kişi bir derste kayıt olabilmeli
  register: { windowMin: 60, perIp: 45, countOk: true },
  // Şifre değiştirme / hesap silme: hesap başına 15 dakikada 5 hatalı şifre
  password: { windowMin: 15, perEmail: 5 },
  // Hata bildirimi: aynı IP'den saatte 20 bildirim
  report: { windowMin: 60, perIp: 20, countOk: true },
  // Yapay zekâ ile kelime arama (sözlükten ve önbellekten gelenler sayılmaz): hesap başına saatte 60, aynı IP'den 120
  lookup: { windowMin: 60, perEmail: 60, perIp: 120, countOk: true },
  // Kitap giriş kodu: aynı IP'den 15 dakikada 8, bütün siteden 60 hatalı deneme (kod tek olduğu için ağ değiştirerek denenemesin)
  book: { windowMin: 15, perIp: 8, total: 60 },
  // Yazı atölyesi yapay zekâ değerlendirmesi: hesap başına saatte 15, aynı IP'den saatte 40
  writing: { windowMin: 60, perEmail: 15, perIp: 40, countOk: true }
};

export type AttemptRow = { email: string | null; ip: string; ok: boolean; createdAt: Date };

/**
 * Pencere içindeki denemelere bakarak engel olup olmadığını söyler.
 * Engel varsa kaç saniye sonra tekrar denenebileceğini döndürür, yoksa 0.
 */
export function blockedFor(kind: AttemptKind, rows: AttemptRow[], email: string | null, ip: string, now = new Date()): number {
  const r = RULES[kind];
  const since = now.getTime() - r.windowMin * 60e3;
  const counted = rows.filter((x) => x.createdAt.getTime() > since && (r.countOk || !x.ok));
  const check = (list: AttemptRow[], limit?: number) => {
    if (!limit || list.length < limit) return 0;
    // En eski sayılan deneme pencereden çıkınca engel kalkar
    const sorted = list.map((x) => x.createdAt.getTime()).sort((a, b) => a - b);
    const unlock = sorted[list.length - limit] + r.windowMin * 60e3;
    return Math.max(1, Math.ceil((unlock - now.getTime()) / 1000));
  };
  const byEmail = email ? check(counted.filter((x) => x.email === email), r.perEmail) : 0;
  const byPair = email ? check(counted.filter((x) => x.email === email && x.ip === ip), r.perPair) : 0;
  const byIp = check(counted.filter((x) => x.ip === ip), r.perIp);
  return Math.max(byEmail, byPair, byIp, check(counted, r.total));
}

export function waitMessage(seconds: number) {
  const min = Math.ceil(seconds / 60);
  return `Çok fazla deneme yapıldı. Güvenliğin için ${min} dakika sonra tekrar dene.`;
}
