import Link from 'next/link';
import { Contact, LegalDoc, Sec } from '@/components/LegalDoc';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Gizlilik ve aydınlatma metni',
  description: 'ArapcaOgren hangi kişisel verileri, hangi amaçla ve ne kadar süre tutar; KVKK kapsamındaki hakların ve hesabını nasıl silebileceğin.',
  path: '/gizlilik'
});

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Gizlilik"
      title="Gizlilik ve aydınlatma metni"
      intro="Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında ArapcaOgren sitesini kullanırken hangi verilerinin işlendiğini açıklar. Siteyi hesap açmadan da kullanabilirsin; hesap açtığında yalnızca ilerlemeni saklamak ve sitenin özelliklerini sunmak için gereken veriler tutulur."
    >
      <Sec title="Veri sorumlusu">
        <p>Veri sorumlusu ArapcaOgren sitesinin yöneticisidir. Bu metinle ya da verilerinle ilgili her soru ve başvuru için <Contact /> üzerinden ulaşabilirsin.</p>
      </Sec>

      <Sec title="Hangi verileri tutuyoruz?">
        <ul>
          <li><b>Hesap bilgileri:</b> adın, e-posta adresin ve şifrenin geri çevrilemez özeti (şifrenin kendisi saklanmaz). Google ile girersen Google'ın verdiği adın, e-posta adresin ve hesap numaran.</li>
          <li><b>Öğrenme kayıtları:</b> tamamladığın dersler ve alıştırmalar, yanlış yaptığın sorular, çalışma günlerin, puanların, rozetlerin ve oluşturduğun kelime listeleri.</li>
          <li><b>Sınıf ve yarışma bilgileri:</b> katıldığın sınıflar, sınıfta paylaşılan duyurular ve ödevler, canlı yarışmalardaki takma adın ve sonuçların.</li>
          <li><b>Site kullanım kayıtları:</b> hangi sayfaları ve dersleri açtığın, kelime bul aramaların ve hata bildirimlerin. Hesabın yoksa bunlar tarayıcında rastgele üretilen bir numarayla tutulur, adınla eşleşmez.</li>
          <li><b>Güvenlik kayıtları:</b> giriş, kayıt ve şifre denemelerinde IP adresin ve yazdığın e-posta adresi. Bunlar yalnızca kaba kuvvet saldırılarını durdurmak için tutulur.</li>
          <li><b>Bildirim aboneliği:</b> bildirimleri açarsan tarayıcının verdiği abonelik adresi.</li>
        </ul>
      </Sec>

      <Sec title="Neden tutuyoruz? (hukuki sebepler)">
        <ul>
          <li>Hesabını açmak, girişini sağlamak, ilerlemeni saklamak ve sınıf, lig, liste gibi özellikleri sunmak için. Bunlar, kullandığın hizmetin sunulması için zorunludur (KVKK madde 5/2-c).</li>
          <li>Siteyi saldırılara karşı korumak, hataları bulmak ve dersleri iyileştirmek için (en çok yanlış yapılan sorular gibi). Bunlar sitenin meşru menfaatine dayanır (KVKK madde 5/2-f).</li>
          <li>Bildirimler yalnızca sen açarsan gönderilir ve istediğin an kapatabilirsin.</li>
        </ul>
        <p>Verilerin reklam için kullanılmaz, satılmaz ve pazarlama amacıyla kimseyle paylaşılmaz.</p>
      </Sec>

      <Sec title="Kimler görebilir?">
        <ul>
          <li><b>Haftalık lig:</b> adın kısaltılarak (ör. "Ahmet Y.") ve puanınla görünür. <Link href="/lig">Haftalık lig</Link> sayfasından genel ligde görünmemeyi seçebilirsin (sınıf ligi hariç).</li>
          <li><b>Sınıflar:</b> bir sınıfa katılırsan sınıfın öğretmeni adını ve o sınıftaki ödev ilerlemeni görür.</li>
          <li><b>Paylaşılan listeler:</b> bir listeyi paylaşırsan bağlantıyı bilen herkes listeyi görebilir.</li>
        </ul>
      </Sec>

      <Sec title="Yardımcı hizmetler ve yurt dışı">
        <p>Sitenin çalışması için bazı hizmetlerden yararlanılır. Bunların bir kısmının sunucuları yurt dışındadır:</p>
        <ul>
          <li><b>Cloudflare:</b> siteye gelen bütün istekler hız ve güvenlik için Cloudflare ağı üzerinden geçer; bu sırada IP adresin ve tarayıcı bilgin işlenir. İletişim adresine yazdığın e-postalar da Cloudflare üzerinden iletilir.</li>
          <li><b>Google:</b> yalnızca Google ile girişi seçersen kimliğini doğrulamak için.</li>
          <li><b>Yapay zekâ hizmeti (OpenRouter):</b> kelime bul aramalarında yazdığın kelime, anlamını bulmak için gönderilir. Adın, e-posta adresin ya da hesap bilgin gönderilmez.</li>
          <li><b>Tarayıcı bildirim hizmetleri:</b> bildirimleri açarsan tarayıcının üreticisinin (Google, Mozilla, Apple vb.) bildirim sunucusu üzerinden.</li>
          <li><b>Ziyaretçi istatistikleri:</b> kaç kişinin hangi sayfaları açtığını saymak için çerez kullanmayan, kişiyi tanımayan sayaçlar (kendi sayacımız ve Cloudflare Web Analytics) kullanılır.</li>
        </ul>
        <p>Bu aktarımlar, hizmetin sunulması için zorunlu olan en az veriyle sınırlıdır.</p>
      </Sec>

      <Sec title="Çerezler ve tarayıcı depolaması">
        <p>Site reklam ya da takip çerezi kullanmaz. Yalnızca girişini açık tutan oturum çerezi kullanılır. Tema, yazı boyutu gibi tercihlerin, hesabın yoksa ilerlemen ve çevrimdışı kullanım için indirilen sayfalar tarayıcının kendi depolamasında, yani yalnızca senin cihazında tutulur.</p>
      </Sec>

      <Sec title="Ne kadar süre tutuyoruz?">
        <ul>
          <li>Hesap bilgilerin ve öğrenme kayıtların, hesabını silene kadar.</li>
          <li>Oturumlar en fazla 30 gün; güvenlik kayıtları (IP adresi ve deneme kayıtları) 1 gün.</li>
          <li>Site kullanım kayıtları: sayfa açılışları en fazla 6 ay, ders, alıştırma ve kelime arama kayıtları en fazla 1 yıl.</li>
          <li>Hesabını sildiğinde hesap bilgilerin, ilerlemen, listelerin, sınıf üyeliklerin ve bildirim aboneliğin hemen silinir. Site kullanım kayıtları ve hata bildirimleri adından ve e-posta adresinden ayrılmış olarak istatistik için kalabilir.</li>
        </ul>
      </Sec>

      <Sec title="Hakların">
        <p>KVKK madde 11 uyarınca verilerinin işlenip işlenmediğini öğrenme, işleniyorsa bilgi isteme, amacını ve kimlere aktarıldığını öğrenme, eksik ya da yanlışsa düzeltilmesini, silinmesini isteme, itiraz etme ve zarara uğradıysan giderilmesini isteme hakların var.</p>
        <p>Adını ve şifreni <Link href="/hesap">Hesabım</Link> sayfasından değiştirebilir, hesabını aynı sayfadan kendin silebilirsin. Diğer istekler için <Contact /> adresine yaz; en geç 30 gün içinde yanıt verilir.</p>
      </Sec>

      <Sec title="Yaş">
        <p>18 yaşından küçüksen siteyi anne, baba ya da velinin bilgisiyle kullan. Okulda sınıfça kullanılıyorsa öğretmenin de bu metni bilir.</p>
      </Sec>

      <Sec title="Değişiklikler">
        <p>Bu metin değişirse güncel hâli bu sayfada yayımlanır ve üstteki tarih güncellenir. Önemli bir değişiklik olursa Yenilikler sayfasında da duyurulur.</p>
      </Sec>
    </LegalDoc>
  );
}
