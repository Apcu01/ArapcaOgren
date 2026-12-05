/* Veritabanı bağlantı ayarları: site, betikler ve testler aynı ayarla bağlanır (bu yüzden server-only değildir).

   Bağlantı TLS ile kurulur. MySQL 8.4 girişte caching_sha2_password kullanır: sunucu yeniden başlayınca ilk girişte
   şifre ya TLS üzerinden ya da sunucunun açık anahtarıyla gönderilir. mysql2 3.26'dan beri bu anahtar şifresiz
   bağlantıda istenmiyor (PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED); TLS olmadan site veritabanına bağlanamıyordu.
   Sertifikayı MySQL kendisi ürettiği için sertifika doğrulanmaz; şifre ve veriler yine de ağda şifreli gider. */
export const DB_SSL = { rejectUnauthorized: false };

/** mysql2 bağlantı ayarları: adres ve TLS */
export const dbConfig = (uri = process.env.DATABASE_URL!) => ({ uri, ssl: DB_SSL });
