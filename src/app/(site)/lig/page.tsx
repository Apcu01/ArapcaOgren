import LeagueView from '@/components/LeagueView';
import { NOINDEX } from '@/lib/seo';

export const metadata = {
  title: 'Haftalık lig',
  description: 'Ders okudukça, etkinlik bitirdikçe ve kelime listelerini çalıştıkça puan kazan; haftanın sıralamasında yerini gör.',
  robots: NOINDEX
};

export default function LeaguePage() {
  return <LeagueView />;
}
