import PlacementTest from '@/components/PlacementTest';

export const metadata = {
  title: 'Arapça seviye testi',
  description: 'Arapça seviyeni 20 soruda öğren: Başlangıç, Temel, Orta ya da İleri. Ücretsiz, kayıt gerektirmez; sonuca göre hangi derslerden başlayacağını gösterir.',
  alternates: { canonical: '/seviye-testi' }
};

export default function PlacementPage() {
  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 pt-10 pb-20 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold tracking-[.12em] uppercase text-lab">Nereden başlamalıyım?</span>
        <h1 className="m-0 text-[34px] sm:text-[44px] leading-tight font-bold tracking-tight">Seviye testi</h1>
      </div>
      <PlacementTest />
    </div>
  );
}
