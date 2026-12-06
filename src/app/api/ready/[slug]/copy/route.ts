import { getSessionUser } from '@/lib/auth';
import { fail, ok } from '@/lib/api';
import { countLists, createList } from '@/lib/lists';
import { freshTitle, readyList, unitNewWords } from '@/lib/ready-lists';
import { LISTS_MAX } from '@/lib/study';
import { readyWords } from '@/lib/words';

type Ctx = { params: Promise<{ slug: string }> };

// Hazır listeyi kendi listelerine kopyala (hesap gerekir); kopya bağımsızdır.
// ?yeni=1: kitap ünite listesinin yalnızca bu ünitede ilk kez geçen kelimeleri kopyalanır
export async function POST(req: Request, { params }: Ctx) {
  const user = await getSessionUser();
  if (!user) return fail('Kopyalamak için giriş yapmalısın.', 401);
  const l = readyList((await params).slug);
  if (!l) return fail('Liste bulunamadı.', 404);
  if ((await countLists(user.id)) >= LISTS_MAX) return fail(`En fazla ${LISTS_MAX} liste oluşturabilirsin.`);
  const fresh = new URL(req.url).searchParams.get('yeni') === '1' ? unitNewWords(l) : null;
  const words = await readyWords(fresh ?? l.words);
  const title = fresh ? freshTitle(l) : l.title;
  const description = fresh ? `${l.description} Önceki ünitelerde geçen kelimeler çıkarıldı.`.slice(0, 300) : l.description;
  const id = await createList(user.id, title, description, words.map((w) => ({ ar: w.ar, tl: w.tl, tr: w.tr, note: '' })));
  return ok({ id });
}
