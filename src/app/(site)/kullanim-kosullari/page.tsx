import Link from 'next/link';
import { Contact, LegalDoc, Sec } from '@/components/LegalDoc';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Kullanım koşulları',
  description: 'ArapcaOgren sitesinin kullanım koşulları: hesap, paylaştığın içerik, sınıflar ve sitenin sorumluluk sınırları.',
  path: '/kullanim-kosullari'
});

export default function TermsPage() {
  return (
    <LegalDoc
      eyebrow="Koşullar"
      title="Kullanım koşulları"
      intro="ArapcaOgren ücretsiz bir Arapça öğrenme sitesidir. Siteyi kullanarak ya da hesap açarak aşağıdaki koşulları kabul etmiş olursun."
    >
      <Sec title="Hizmet">
        <p>Site; ders anlatımları, alıştırmalar, sözlük, kelime listeleri, sınıflar ve canlı yarışmalar sunar. Hizmet ücretsizdir ve olduğu gibi sunulur. Özellikler zamanla değişebilir, eklenebilir ya da kaldırılabilir.</p>
      </Sec>

      <Sec title="Hesabın">
        <ul>
          <li>Hesap açarken doğru bir e-posta adresi kullan ve şifreni kimseyle paylaşma.</li>
          <li>Başkası adına ya da başkasının e-posta adresiyle hesap açma.</li>
          <li>Hesabını istediğin an <Link href="/hesap">Hesabım</Link> sayfasından silebilirsin.</li>
        </ul>
      </Sec>

      <Sec title="Paylaştığın içerik">
        <p>Oluşturduğun kelime listeleri, sınıf duyuruları, yarışma takma adları ve hata bildirimleri senin sorumluluğundadır. Şunları paylaşma:</p>
        <ul>
          <li>hakaret, taciz, nefret söylemi ya da müstehcen içerik,</li>
          <li>başkalarının kişisel bilgileri,</li>
          <li>sahibinin izni olmadan kitap sayfası, ses ya da metin gibi telifli içerik,</li>
          <li>reklam, istenmeyen ileti ya da zararlı bağlantılar.</li>
        </ul>
        <p>Bu kurallara uymayan içerik haber verilmeden kaldırılabilir; kuralları tekrar tekrar çiğneyen hesaplar kapatılabilir.</p>
      </Sec>

      <Sec title="Sınıflar">
        <p>Sınıf açan öğretmen, sınıfa katılanların adını ve ödev ilerlemesini görür. Öğretmen sınıfını ve sınıfta paylaşılanları düzenlemekten sorumludur. Sınıftan istediğin an ayrılabilirsin.</p>
      </Sec>

      <Sec title="Siteyi kötüye kullanma">
        <p>Siteyi aşırı yükleyecek otomatik istekler gönderme, güvenlik önlemlerini aşmaya çalışma, başkalarının hesaplarına girmeye çalışma ve sitenin içeriğini toplu hâlde kopyalayıp başka yerde yayımlama yasaktır. Bir güvenlik açığı bulursan lütfen <Contact /> adresine bildir.</p>
      </Sec>

      <Sec title="İçeriğin doğruluğu">
        <p>Dersler ve sözlük özenle hazırlanır, ancak hata olabilir. Kelime bul özelliğinin sonuçları yapay zekâ ile üretilir ve yanlış olabilir. Bir hata görürsen ilgili sayfadaki hata bildir düğmesiyle haber ver. Site, içerikteki hatalardan doğabilecek zararlardan sorumlu tutulamaz.</p>
      </Sec>

      <Sec title="Fikrî haklar">
        <p>Sitenin tasarımı, dersleri, alıştırmaları ve ses kayıtları ArapcaOgren'e aittir. Kişisel öğrenme ve derste kullanma serbesttir; toplu kopyalama ve ticari kullanım için izin gerekir.</p>
      </Sec>

      <Sec title="Gizlilik">
        <p>Kişisel verilerinin nasıl işlendiği <Link href="/gizlilik">Gizlilik ve aydınlatma metni</Link> sayfasında anlatılır.</p>
      </Sec>

      <Sec title="Değişiklikler ve iletişim">
        <p>Bu koşullar değişirse güncel hâli bu sayfada yayımlanır. Sorular için <Contact /> adresine yazabilirsin.</p>
      </Sec>
    </LegalDoc>
  );
}
