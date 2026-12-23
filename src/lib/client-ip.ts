import { BlockList, isIP } from 'node:net';

/* Cloudflare'ın IP aralıkları (https://www.cloudflare.com/ips/). Site Cloudflare ve Traefik arkasında:
   Traefik X-Forwarded-For'a kendisine bağlanan adresi yazar, bu da Cloudflare'ın sunucusudur. Ziyaretçinin
   gerçek adresi CF-Connecting-IP'dedir; ancak bu başlığa yalnızca istek gerçekten Cloudflare'dan geldiyse güvenilir,
   yoksa sunucuya doğrudan bağlanan biri başlığı istediği gibi yazıp hız sınırlarını atlatabilirdi. */
const CF_V4 = [
  '173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22', '141.101.64.0/18', '108.162.192.0/18',
  '190.93.240.0/20', '188.114.96.0/20', '197.234.240.0/22', '198.41.128.0/17', '162.158.0.0/15', '104.16.0.0/13',
  '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22'
];
const CF_V6 = ['2400:cb00::/32', '2606:4700::/32', '2803:f800::/32', '2405:b500::/32', '2405:8100::/32', '2a06:98c0::/29', '2c0f:f248::/32'];

const cf = new BlockList();
for (const r of CF_V4) { const [a, n] = r.split('/'); cf.addSubnet(a, Number(n), 'ipv4'); }
for (const r of CF_V6) { const [a, n] = r.split('/'); cf.addSubnet(a, Number(n), 'ipv6'); }

/** "::ffff:1.2.3.4" gibi IPv6 içine gömülü IPv4 adreslerini düz IPv4'e çevirir; geçersizse null */
function normIp(s: string | null | undefined) {
  const v = (s || '').trim().replace(/^::ffff:(?=\d+\.\d+\.\d+\.\d+$)/i, '');
  return isIP(v) ? v : null;
}

export function isCloudflare(ip: string) {
  const v = normIp(ip);
  if (!v) return false;
  return cf.check(v, isIP(v) === 6 ? 'ipv6' : 'ipv4');
}

/** İstemcinin IP adresi. X-Forwarded-For'un SON değeri bize bağlanan adrestir (ilk değerleri istemci yazabilir);
    o adres Cloudflare'a aitse ziyaretçinin adresi CF-Connecting-IP'den alınır. */
export function clientIp(req: Request) {
  const h = req.headers;
  const xff = h.get('x-forwarded-for');
  const peer = normIp(xff ? xff.split(',').pop() : h.get('x-real-ip'));
  if (!peer) return 'yerel';
  if (isCloudflare(peer)) return normIp(h.get('cf-connecting-ip')) ?? peer;
  return peer;
}

/** IPv6 adresinin ait olduğu /64 ağ ("2a02:ff0:1:2::/64") */
function net64(ip: string) {
  const [head, tail] = ip.toLowerCase().split('%')[0].split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  // Sondaki IPv4 yazımı (::1.2.3.4) iki bölüm yer tutar
  const size = left.length + right.length + (ip.includes('.') ? 1 : 0);
  const all = tail === undefined ? left : [...left, ...Array<string>(Math.max(0, 8 - size)).fill('0'), ...right];
  return all.slice(0, 4).map((x) => x.replace(/^0+(?=.)/, '')).join(':') + '::/64';
}

/** Hız sınırlarının anahtarı. IPv6'da her ev ve telefon en az bir /64 ağ alır ve içindeki adreslerin (2^64) hepsini kullanabilir:
    tam adrese göre sınırlamak, adresini her istekte değiştiren birini hiç sınırlamazdı. Bu yüzden IPv6'da ağın kendisi sayılır. */
export function limitKey(req: Request) {
  const ip = clientIp(req);
  return isIP(ip) === 6 ? net64(ip) : ip;
}
