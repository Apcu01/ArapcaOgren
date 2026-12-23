/* Canlı yarışmada tahtaya yansıyan adlar: küfür içeren ad kabul edilmez. Gerçek adlar yanlışlıkla takılmasın diye (Amina, Sıtkı,
   Götürk) kısa sözcükler yalnızca tek başına yazıldığında, uzun olanlar ad içinde nerede geçerse geçsin aranır. */

/** Tek başına bir sözcük olarak yazılırsa */
const WORDS = new Set(('amk aq amq oc pic got gotu gotum sik siki sikik sikim sikis yarak amcik sokuk penis vajina ibne pust kaltak kahpe gavat '
  + 'yavsak oruspu dalyarak seks sex porno fuck shit bitch dick nigger nigga hitler').split(' '));

/** Ad içinde herhangi bir yerde (araya boşluk, nokta ya da sayı konsa da) */
const PARTS = ('orospu orosbu orusbu siktir sikeyim sikerim siktim yarrak amcik aminakoy aminako pezevenk pezeveng gotveren gotlek fahise serefsiz '
  + 'gerizekali fuck porno pussy whore').split(' ');

const LEET: Record<string, string> = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a', '$': 's', '!': 'i' };
const plain = (s: string) => s.toLocaleLowerCase('tr').replace(/[0134570@$!]/g, (c) => LEET[c] ?? c)
  .replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Tahtada gösterilemeyecek ad mı */
export function badName(name: string) {
  const p = plain(name);
  if (p.split(/[^a-z]+/).some((w) => WORDS.has(w) || WORDS.has(w.replace(/(.)\1+/g, '$1')))) return true;
  const joined = p.replace(/[^a-z]/g, '');
  const squeezed = joined.replace(/(.)\1+/g, '$1');
  // Harf harf yazılmış kısa sözcük: "a m k"
  if (/^(?:[a-z][^a-z]+){1,4}[a-z]$/.test(p) && WORDS.has(joined)) return true;
  return PARTS.some((x) => joined.includes(x) || squeezed.includes(x.replace(/(.)\1+/g, '$1')));
}
