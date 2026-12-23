import 'server-only';
import { hash, verify } from '@node-rs/bcrypt';
import { BUSY, inTurn } from './turns';

/* Şifre özetleri (bcrypt). Hesap ayrı iş parçacığında yapılır: her deneme ~250 ms işlemci ister, ana iş parçacığında yapılsaydı
   aynı anda gelen girişler sitedeki bütün istekleri bekletirdi. En fazla ikisi birden yürür, dosya okuma gibi işlere yer kalır. */
const COST = 12;
const AT_ONCE = 2;

/** Sunucu çok yoğunken atılır (sırada yüzlerce deneme varken) */
export class BusyError extends Error {}

async function run<T>(work: () => Promise<T>) {
  const r = await inTurn('bcrypt', AT_ONCE, work);
  if (r === BUSY) throw new BusyError('Şifre sırası dolu');
  return r;
}

export const hashPassword = (password: string) => run(() => hash(password, { cost: COST }));

let dummy: Promise<string> | null = null;
/** Şifre doğru mu. Özet yoksa (hesap yok ya da yalnızca Google ile giriyor) yine de aynı süre harcanır: yanıt süresinden hesabın varlığı anlaşılmasın */
export async function checkPassword(password: string, stored: string | null | undefined) {
  const h = stored || (await (dummy ??= hashPassword('arapcaogren-dummy').catch((e) => { dummy = null; throw e; })));
  const good = await run(() => verify(password, h));
  return !!stored && good;
}
