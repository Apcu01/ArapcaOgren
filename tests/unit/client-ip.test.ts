import { describe, expect, it } from 'vitest';
import { clientIp, isCloudflare, limitKey } from '@/lib/client-ip';

const req = (h: Record<string, string>) => new Request('https://arapcaogren.com/api/x', { headers: h });

describe('clientIp', () => {
  it('Cloudflare üzerinden gelen istekte ziyaretçinin adresini kullanır', () => {
    expect(clientIp(req({ 'x-forwarded-for': '104.23.172.5', 'cf-connecting-ip': '88.230.1.2' }))).toBe('88.230.1.2');
    expect(clientIp(req({ 'x-forwarded-for': '2a06:98c0:3600::103', 'cf-connecting-ip': '2a02:ff0::1' }))).toBe('2a02:ff0::1');
  });

  it('istemcinin yazdığı ilk X-Forwarded-For değerine güvenmez', () => {
    expect(clientIp(req({ 'x-forwarded-for': '1.1.1.1, 104.23.172.5', 'cf-connecting-ip': '88.230.1.2' }))).toBe('88.230.1.2');
    expect(clientIp(req({ 'x-forwarded-for': '9.9.9.9, 85.10.20.30' }))).toBe('85.10.20.30');
  });

  it('Cloudflare dışından gelen istekte CF-Connecting-IP yok sayılır', () => {
    expect(clientIp(req({ 'x-forwarded-for': '85.10.20.30', 'cf-connecting-ip': '7.7.7.7' }))).toBe('85.10.20.30');
  });

  it('geçersiz başlıklarda bağlanan adrese ya da "yerel"e döner', () => {
    expect(clientIp(req({ 'x-forwarded-for': '104.23.172.5', 'cf-connecting-ip': 'bozuk' }))).toBe('104.23.172.5');
    expect(clientIp(req({ 'x-forwarded-for': '::ffff:85.10.20.30' }))).toBe('85.10.20.30');
    expect(clientIp(req({ 'x-real-ip': '85.10.20.30' }))).toBe('85.10.20.30');
    expect(clientIp(req({}))).toBe('yerel');
  });
});

describe('limitKey', () => {
  const key = (ip: string) => limitKey(req({ 'x-forwarded-for': '104.23.172.5', 'cf-connecting-ip': ip }));
  it("IPv4'te adresin kendisi", () => {
    expect(key('88.230.1.2')).toBe('88.230.1.2');
    expect(limitKey(req({}))).toBe('yerel');
  });
  it("IPv6'da aynı evin ya da telefonun bütün adresleri tek anahtar", () => {
    const same = ['2a02:ff0:12:34::1', '2a02:ff0:12:34:abcd:1:2:3', '2A02:0FF0:0012:0034::ffff', '2a02:ff0:12:34:0:0:0:9'];
    expect(new Set(same.map(key))).toEqual(new Set(['2a02:ff0:12:34::/64']));
    expect(key('2a02:ff0:12:35::1')).not.toBe(key(same[0]));
  });
  it('kısaltılmış yazımları doğru açar', () => {
    expect(key('2001:db8::1')).toBe('2001:db8:0:0::/64');
    expect(key('2001:db8:0:0:1::')).toBe('2001:db8:0:0::/64');
    expect(key('::1')).toBe('0:0:0:0::/64');
  });
});

describe('isCloudflare', () => {
  it('Cloudflare aralıklarını tanır', () => {
    for (const ip of ['104.23.172.1', '172.70.46.9', '172.71.95.3', '162.158.1.1', '2606:4700::1']) expect(isCloudflare(ip)).toBe(true);
    for (const ip of ['104.239.83.113', '8.8.8.8', '2a02:ff0::1', 'abc']) expect(isCloudflare(ip)).toBe(false);
  });
});
