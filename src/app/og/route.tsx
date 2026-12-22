import { ogImage, ogWordImage } from '@/lib/og';
import { GENDER, nameBySlug } from '@/lib/names';
import { verbBySlug } from '@/lib/verbs';
import { getTopics } from '@/lib/topics';
import { getWord } from '@/lib/words';

const CACHE = 'public, max-age=86400, stale-while-revalidate=604800';

// /og?id=saatler: dersin sosyal medya önizleme görseli; /og?w=kitab: kelime sayfasının, /og?i=fatma: isim sayfasının, /og?f=ketebe: fiil çekimi sayfasının görseli
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const slug = q.get('w');
  const word = slug ? await getWord(slug) : null;
  if (word) {
    const img = await ogWordImage(word);
    img.headers.set('Cache-Control', CACHE);
    return img;
  }
  const person = nameBySlug(q.get('i') ?? '');
  if (person) {
    const img = await ogWordImage({ ar: person.ar, tl: person.tl, tr: `${person.name} isminin Arapça yazılışı`, type: GENDER[person.g] });
    img.headers.set('Cache-Control', CACHE);
    return img;
  }
  const verb = verbBySlug(q.get('f') ?? '');
  if (verb) {
    const img = await ogWordImage({ ar: `${verb.ar} ${verb.mu}`, tl: `${verb.tl} · ${verb.muTl}`, tr: `${verb.tr}: fiil çekimi`, type: 'fiil' });
    img.headers.set('Cache-Control', CACHE);
    return img;
  }
  const id = q.get('id');
  const t = id ? (await getTopics()).find((x) => x.id === id) : undefined;
  const img = t
    ? await ogImage({ kicker: `Ders ${t.n} · ${t.level}`, title: t.name, sub: t.desc.replace(/\{\{|\}\}|<[^>]+>/g, '').replace(/[؀-ۿ]+/g, '').replace(/\s+/g, ' ').trim().slice(0, 120) })
    : await ogImage({ kicker: 'Ücretsiz Arapça dersleri', title: 'Arapça Öğren', sub: 'Konu anlatımı, örnekler ve etkinliklerle adım adım: saatler, zamirler, sıfatlar ve daha fazlası.' });
  img.headers.set('Cache-Control', CACHE);
  return img;
}
