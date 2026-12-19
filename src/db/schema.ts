import { sql } from 'drizzle-orm';
import {
  bigint, boolean, char, customType, datetime, double, index, int, json, mysqlEnum, mysqlTable, primaryKey, text, timestamp, uniqueIndex, varchar
} from 'drizzle-orm/mysql-core';
import type { Item, LookupResult, Mistake, Question, ReportContext, Section, Word } from '@/lib/types';
import type { LiveReport } from '@/lib/live-report';
import type { ReadingQ, Sentence } from '@/lib/readings';

// Ses dosyaları veritabanında saklanır (her barındırmada çalışsın, ayrı dosya depolaması gerekmesin)
const mediumBlob = customType<{ data: Buffer }>({ dataType: () => 'mediumblob' });

export const users = mysqlTable('users', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 80 }).notNull(),
  email: varchar('email', { length: 190 }).notNull().unique(),
  // Yalnızca Google ile giriş yapan hesaplarda şifre olmayabilir
  passwordHash: varchar('password_hash', { length: 100 }),
  googleSub: varchar('google_sub', { length: 64 }).unique(),
  role: mysqlEnum('role', ['user', 'admin']).notNull().default('user'),
  lastTopic: varchar('last_topic', { length: 64 }),
  // Haftalık ligde adı görünmesin (sınıf ligi hariç)
  leagueHidden: boolean('league_hidden').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  lastSeenAt: timestamp('last_seen_at')
});

export const sessions = mysqlTable('sessions', {
  // Çerezdeki rastgele belirtecin SHA-256 özeti; belirtecin kendisi saklanmaz
  id: char('id', { length: 64 }).primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  expiresAt: datetime('expires_at').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [index('sessions_user_idx').on(t.userId)]);

export const topics = mysqlTable('topics', {
  id: varchar('id', { length: 64 }).primaryKey(),
  n: int('n').notNull().default(0),
  level: varchar('level', { length: 20 }).notNull().default('Başlangıç'),
  glyph: varchar('glyph', { length: 32 }).notNull().default(''),
  ar: varchar('ar', { length: 191 }).notNull().default(''),
  name: varchar('name', { length: 191 }).notNull(),
  description: text('description').notNull(),
  long: text('long'),
  tags: text('tags'),
  readMins: int('read_mins').notNull().default(10),
  intro: text('intro').notNull(),
  lesson: json('lesson').$type<Section[]>().notNull(),
  keyPoints: json('key_points').$type<string[]>().notNull(),
  mistakes: json('mistakes').$type<Mistake[]>().notNull(),
  words: json('words').$type<Word[]>().notNull(),
  summaryNarr: text('summary_narr'),
  published: boolean('published').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow()
});

export const activities = mysqlTable('activities', {
  id: int('id').autoincrement().primaryKey(),
  topicId: varchar('topic_id', { length: 64 }).notNull().references(() => topics.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  position: int('position').notNull().default(0),
  type: varchar('type', { length: 16 }).notNull(),
  mode: varchar('mode', { length: 8 }),
  title: varchar('title', { length: 191 }).notNull(),
  description: text('description').notNull(),
  glyph: varchar('glyph', { length: 64 }).notNull().default(''),
  keepOrder: boolean('keep_order').notNull().default(false),
  items: json('items').$type<Item[] | null>(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow()
}, (t) => [index('activities_topic_idx').on(t.topicId, t.position)]);

export const topicProgress = mysqlTable('topic_progress', {
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  topicId: varchar('topic_id', { length: 64 }).notNull(),
  lessonRead: boolean('lesson_read').notNull().default(false),
  readAt: timestamp('read_at').notNull().defaultNow()
}, (t) => [primaryKey({ columns: [t.userId, t.topicId] })]);

export const activityProgress = mysqlTable('activity_progress', {
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  topicId: varchar('topic_id', { length: 64 }).notNull(),
  actKey: varchar('act_key', { length: 64 }).notNull(),
  best: double('best').notNull().default(0),
  last: double('last').notNull().default(0),
  done: boolean('done').notNull().default(false),
  tries: int('tries').notNull().default(0),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow()
}, (t) => [primaryKey({ columns: [t.userId, t.topicId, t.actKey] })]);

export const studyDays = mysqlTable('study_days', {
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  day: char('day', { length: 10 }).notNull(),
  // O gün okunan ders ve bitirilen etkinlik sayısı (çalışma takvimi için)
  n: int('n').notNull().default(1)
}, (t) => [primaryKey({ columns: [t.userId, t.day] })]);

// Site istatistikleri: sayfa görüntüleme, ders okuma ve etkinlik bitirme (misafirler dahil)
export const events = mysqlTable('events', {
  id: bigint('id', { mode: 'number' }).autoincrement().primaryKey(),
  type: varchar('type', { length: 16 }).notNull(),
  userId: int('user_id'),
  anonId: varchar('anon_id', { length: 64 }),
  path: varchar('path', { length: 255 }),
  topicId: varchar('topic_id', { length: 64 }),
  actKey: varchar('act_key', { length: 64 }),
  score: double('score'),
  // Yalnızca sekmenin ilk sayfa görüntülemesinde: ziyaretçinin geldiği yer (bkz. src/lib/traffic.ts)
  ref: varchar('ref', { length: 120 }),
  createdAt: timestamp('created_at').notNull().default(sql`CURRENT_TIMESTAMP`)
}, (t) => [index('events_created_idx').on(t.createdAt), index('events_type_idx').on(t.type, t.createdAt), index('events_anon_idx').on(t.anonId)]);


// Kullanıcının yanlış yaptığı sorular ("Hatalarım"); soru, oynatılabilir biçimde saklanır
export const mistakes = mysqlTable('mistakes', {
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  mkey: varchar('mkey', { length: 64 }).notNull(),
  topicId: varchar('topic_id', { length: 64 }).notNull(),
  question: json('question').$type<Question>().notNull(),
  count: int('count').notNull().default(1),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow()
}, (t) => [primaryKey({ columns: [t.userId, t.mkey] })]);

// Soru bazında toplu istatistik (misafirler dahil)
export const questionStats = mysqlTable('question_stats', {
  topicId: varchar('topic_id', { length: 64 }).notNull(),
  actKey: varchar('act_key', { length: 64 }).notNull(),
  qkey: varchar('qkey', { length: 64 }).notNull(),
  label: varchar('label', { length: 255 }).notNull(),
  attempts: int('attempts').notNull().default(0),
  correct: int('correct').notNull().default(0),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow()
}, (t) => [primaryKey({ columns: [t.topicId, t.actKey, t.qkey] })]);

// Yönetim panelinden yüklenen ya da kaydedilen sesler; Arapça metnin harekesiz biçimiyle eşleşir
export const audio = mysqlTable('audio', {
  id: int('id').autoincrement().primaryKey(),
  textKey: varchar('text_key', { length: 191 }).notNull().unique(),
  text: varchar('text', { length: 500 }).notNull(),
  mime: varchar('mime', { length: 64 }).notNull(),
  size: int('size').notNull(),
  data: mediumBlob('data').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow()
});

// Kaba kuvvet koruması için giriş/kayıt denemeleri
export const authAttempts = mysqlTable('auth_attempts', {
  id: bigint('id', { mode: 'number' }).autoincrement().primaryKey(),
  kind: varchar('kind', { length: 16 }).notNull(),
  ip: varchar('ip', { length: 64 }).notNull(),
  email: varchar('email', { length: 190 }),
  ok: boolean('ok').notNull().default(false),
  createdAt: timestamp('created_at').notNull().default(sql`CURRENT_TIMESTAMP`)
}, (t) => [index('auth_ip_idx').on(t.ip, t.createdAt), index('auth_email_idx').on(t.email, t.createdAt)]);

// Ders anlatımı sesleri; anahtar = model + ses + metnin SHA-256 özeti (metin değişince ses geçersiz olur)
export const narrationAudio = mysqlTable('narration_audio', {
  id: int('id').autoincrement().primaryKey(),
  nkey: char('nkey', { length: 64 }).notNull().unique(),
  topicId: varchar('topic_id', { length: 64 }).notNull(),
  mime: varchar('mime', { length: 64 }).notNull(),
  size: int('size').notNull(),
  data: mediumBlob('data').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [index('narration_topic_idx').on(t.topicId)]);

// Kullanıcıların bildirdiği içerik hataları (soru, kelime ya da ders bölümü)
export const reports = mysqlTable('reports', {
  id: int('id').autoincrement().primaryKey(),
  topicId: varchar('topic_id', { length: 64 }).notNull(),
  kind: varchar('kind', { length: 16 }).notNull(),
  reason: varchar('reason', { length: 40 }).notNull(),
  message: text('message'),
  context: json('context').$type<ReportContext>().notNull(),
  userId: int('user_id').references(() => users.id, { onDelete: 'set null' }),
  anonId: varchar('anon_id', { length: 64 }),
  status: mysqlEnum('status', ['open', 'done']).notNull().default('open'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  resolvedAt: timestamp('resolved_at')
}, (t) => [index('reports_status_idx').on(t.status, t.createdAt), index('reports_topic_idx').on(t.topicId)]);

// Yapay zekâ ile kelime arama sonuçları (önbellek): aynı arama tekrar sorulunca modele gidilmez
export const lookups = mysqlTable('lookups', {
  id: int('id').autoincrement().primaryKey(),
  qkey: varchar('qkey', { length: 120 }).notNull().unique(),
  query: varchar('query', { length: 80 }).notNull(),
  model: varchar('model', { length: 120 }).notNull(),
  result: json('result').$type<LookupResult>().notNull(),
  hits: int('hits').notNull().default(1),
  cost: double('cost').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  lastAt: timestamp('last_at').notNull().defaultNow()
}, (t) => [index('lookups_created_idx').on(t.createdAt)]);

// Kelime bul yerleşik sözlüğü: burada bulunan kelimeler yapay zekâya sorulmaz (scripts/lexicon-data.ts, npm run db:lexicon)
export const lexicon = mysqlTable('lexicon', {
  id: int('id').autoincrement().primaryKey(),
  // Veritabanında utf8mb4_bin: harekeye duyarlı (عَالِم âlim ile عَالَم dünya ayrı kelimeler)
  ar: varchar('ar', { length: 120 }).notNull().unique(),
  tl: varchar('tl', { length: 120 }).notNull(),
  tr: varchar('tr', { length: 300 }).notNull(),
  en: varchar('en', { length: 200 }).notNull().default(''),
  type: varchar('type', { length: 4 }).notNull(),
  variants: json('variants').$type<string[]>().notNull(),
  muAr: varchar('mu_ar', { length: 120 }),
  muTl: varchar('mu_tl', { length: 120 }),
  note: varchar('note', { length: 400 }),
  // Sözlük dosyasındaki bölüm başlığı (Sağlık, Okul ve sınıf...): "Bu kelime nerede geçiyor?" eşleştirmesi
  topic: varchar('topic', { length: 80 })
});

// Günlük sayaçlar (yönetim panelindeki 14 günlük grafik): dinlenen ders anlatımı, dinlenen kelime sesi, kelime bul araması, doğru ve yanlış cevap
export const dailyMetrics = mysqlTable('daily_metrics', {
  day: char('day', { length: 10 }).notNull(),
  metric: varchar('metric', { length: 24 }).notNull(),
  n: int('n').notNull().default(0)
}, (t) => [primaryKey({ columns: [t.day, t.metric] })]);

// Kişisel kelime listeleri (Listelerim): yalnızca sahibi görür
export const wordLists = mysqlTable('word_lists', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 80 }).notNull(),
  description: varchar('description', { length: 300 }).notNull().default(''),
  // Oyunlardaki en iyi sonuçlar: eşleştirme süresi (ms), blast / bloklar / tılsım puanı
  best: json('best').$type<Partial<Record<'match' | 'blast' | 'blocks' | 'charms', number>>>().notNull(),
  studiedAt: timestamp('studied_at'),
  // Paylaşım bağlantısı (/liste/[token]); null ise paylaşım kapalı. copies: bağlantıdan kaç kez kopyalandı
  shareToken: varchar('share_token', { length: 32 }).unique(),
  copies: int('copies').notNull().default(0),
  // Listelerim sayfasında gruplama: klasör adı (boşsa klasörsüz) ve en fazla 6 etiket
  folder: varchar('folder', { length: 40 }).notNull().default(''),
  tags: json('tags').$type<string[]>(),
  // Paylaşılan bir listeden kopyalandıysa asıl liste ve asıl listedeki değişikliklerin en son gözden geçirildiği an
  // (asıl liste silinince bağ kopar: ON DELETE SET NULL, veritabanında tanımlı)
  sourceListId: int('source_list_id'),
  syncedAt: timestamp('synced_at', { fsp: 3 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow()
}, (t) => [index('word_lists_user_idx').on(t.userId, t.updatedAt)]);

// Listedeki kelimeler ve her kelimenin çalışma durumu (Kartlar, Öğren ve Test cevaplarıyla güncellenir; oyunlar sayılmaz)
export const wordListItems = mysqlTable('word_list_items', {
  id: int('id').autoincrement().primaryKey(),
  listId: int('list_id').notNull().references(() => wordLists.id, { onDelete: 'cascade' }),
  position: int('position').notNull().default(0),
  ar: varchar('ar', { length: 120 }).notNull(),
  tl: varchar('tl', { length: 120 }).notNull().default(''),
  tr: varchar('tr', { length: 300 }).notNull(),
  note: varchar('note', { length: 300 }).notNull().default(''),
  starred: boolean('starred').notNull().default(false),
  correct: int('correct').notNull().default(0),
  wrong: int('wrong').notNull().default(0),
  // Art arda doğru sayısı: son iki cevap doğruysa "öğrenildi"
  streak: int('streak').notNull().default(0),
  seenAt: timestamp('seen_at'),
  // Kopyadaki kelimenin asıl listedeki karşılığı; ekleme ve düzeltme anları değişiklikleri bulmak için
  sourceItemId: int('source_item_id'),
  createdAt: timestamp('created_at', { fsp: 3 }).notNull().default(sql`CURRENT_TIMESTAMP(3)`),
  updatedAt: timestamp('updated_at', { fsp: 3 }).notNull().default(sql`CURRENT_TIMESTAMP(3)`).onUpdateNow()
}, (t) => [index('word_list_items_list_idx').on(t.listId, t.position)]);

// Kelime bul aramalarının günlüğü (yönetim paneli): her arama, nereden bulunduğuyla birlikte
// source: lesson (derslerde), lexicon (yerleşik sözlük), cache (yapay zekâ önbelleği), ai (yapay zekâya soruldu),
// login (ücretsiz kaynakta yok, misafir olduğu için yapay zekâya gidilemedi), none (yapay zekâ da bulamadı), error
export const lookupLog = mysqlTable('lookup_log', {
  id: bigint('id', { mode: 'number' }).autoincrement().primaryKey(),
  query: varchar('query', { length: 80 }).notNull(),
  // "Bu kelime nerede geçiyor?" bağlamı (verildiyse)
  context: varchar('context', { length: 120 }),
  qkey: varchar('qkey', { length: 120 }).notNull(),
  source: varchar('source', { length: 12 }).notNull(),
  near: boolean('near').notNull().default(false),
  resultAr: varchar('result_ar', { length: 120 }),
  resultTr: varchar('result_tr', { length: 300 }),
  userId: int('user_id'),
  anonId: varchar('anon_id', { length: 64 }),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [index('lookup_log_created_idx').on(t.createdAt), index('lookup_log_qkey_idx').on(t.qkey)]);

// Canlı yarışma sonuçları: giriş yapmış öğretmenin açtığı yarışmalar bitince saklanır ("Geçmiş yarışmalarım")
export const liveResults = mysqlTable('live_results', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 120 }).notNull(),
  questions: int('questions').notNull(),
  players: int('players').notNull(),
  // Ortalama doğru oranı (0-1)
  accuracy: double('accuracy').notNull().default(0),
  report: json('report').$type<LiveReport>().notNull(),
  startedAt: timestamp('started_at').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [index('live_results_user_idx').on(t.userId, t.createdAt)]);

// Haftalık lig puanları: gün başına toplanır (Türkiye saatiyle gün; hafta pazartesi başlar)
export const xpLog = mysqlTable('xp_log', {
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  day: char('day', { length: 10 }).notNull(),
  xp: int('xp').notNull().default(0)
}, (t) => [primaryKey({ columns: [t.userId, t.day] }), index('xp_log_day_idx').on(t.day)]);

// Sınıflar: öğretmen sınıf açar, öğrenciler kodla katılır, öğretmen ders / okuma / liste ödevi verir
export const classes = mysqlTable('classes', {
  id: int('id').autoincrement().primaryKey(),
  ownerId: int('owner_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 80 }).notNull(),
  code: char('code', { length: 6 }).notNull().unique(),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [index('classes_owner_idx').on(t.ownerId)]);

export const classMembers = mysqlTable('class_members', {
  classId: int('class_id').notNull().references(() => classes.id, { onDelete: 'cascade' }),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  joinedAt: timestamp('joined_at').notNull().defaultNow()
}, (t) => [primaryKey({ columns: [t.classId, t.userId] }), index('class_members_user_idx').on(t.userId)]);

// kind: topic (ders kimliği), reading (okuma metni slug), list (öğretmenin kelime listesi numarası); due: son gün (YYYY-AA-GG)
export const classTasks = mysqlTable('class_tasks', {
  id: int('id').autoincrement().primaryKey(),
  classId: int('class_id').notNull().references(() => classes.id, { onDelete: 'cascade' }),
  kind: varchar('kind', { length: 10 }).notNull(),
  ref: varchar('ref', { length: 64 }).notNull(),
  title: varchar('title', { length: 120 }).notNull(),
  due: char('due', { length: 10 }),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [index('class_tasks_class_idx').on(t.classId, t.createdAt)]);

// Okuma metinleri (/okuma): yönetim panelinden düzenlenir; sentences kelime kelime [Arapça, Türkçe]
// ai: yapay zekâ taslağı olarak oluşturuldu (yayınlanmadan önce gözden geçirilmeli)
export const readings = mysqlTable('readings', {
  slug: varchar('slug', { length: 64 }).primaryKey(),
  position: int('position').notNull().default(0),
  title: varchar('title', { length: 120 }).notNull(),
  ar: varchar('ar', { length: 191 }).notNull(),
  level: varchar('level', { length: 20 }).notNull().default('Başlangıç'),
  topic: varchar('topic', { length: 64 }),
  description: varchar('description', { length: 400 }).notNull().default(''),
  sentences: json('sentences').$type<Sentence[]>().notNull(),
  questions: json('questions').$type<ReadingQ[]>().notNull(),
  published: boolean('published').notNull().default(false),
  ai: boolean('ai').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow()
}, (t) => [index('readings_pos_idx').on(t.published, t.position)]);

// Sınıf duyuruları: öğretmen yazar, öğrenciler sınıf sayfasında görür
export const classPosts = mysqlTable('class_posts', {
  id: int('id').autoincrement().primaryKey(),
  classId: int('class_id').notNull().references(() => classes.id, { onDelete: 'cascade' }),
  body: varchar('body', { length: 1000 }).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [index('class_posts_class_idx').on(t.classId, t.createdAt)]);

// Web bildirimleri: cihaz başına abonelik ve hangi hatırlatmaları istediği
export const pushSubscriptions = mysqlTable('push_subscriptions', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  endpoint: varchar('endpoint', { length: 512 }).notNull().unique(),
  p256dh: varchar('p256dh', { length: 200 }).notNull(),
  auth: varchar('auth', { length: 100 }).notNull(),
  kinds: json('kinds').$type<string[]>().notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [index('push_subscriptions_user_idx').on(t.userId)]);

// Gönderilen hatırlatmalar: aynı gün aynı hatırlatma ikinci kez gönderilmez (sunucu yeniden başlasa da)
export const pushSends = mysqlTable('push_sends', {
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  kind: varchar('kind', { length: 16 }).notNull(),
  day: char('day', { length: 10 }).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [primaryKey({ columns: [t.userId, t.kind, t.day] })]);

// Yenilikler: sitedeki güncellemelerin kısa duyuruları; yönetim panelinden yazılır, /yenilikler sayfasında görünür
export const news = mysqlTable('news', {
  id: int('id').autoincrement().primaryKey(),
  title: varchar('title', { length: 120 }).notNull(),
  body: varchar('body', { length: 2000 }).notNull().default(''),
  // Site içi bağlantı (ör. /okuma); yazının altında düğme olarak görünür
  link: varchar('link', { length: 200 }),
  published: boolean('published').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [index('news_pub_idx').on(t.published, t.createdAt)]);

// Kitap sayfaları: yalnızca giriş koduyla açılan /kitap sayfasında görünür; görüntüler depoya değil veritabanına konur
export const bookPages = mysqlTable('book_pages', {
  id: int('id').autoincrement().primaryKey(),
  book: varchar('book', { length: 40 }).notNull(),
  unit: int('unit').notNull(),
  position: int('position').notNull(),
  // Kitapta basılı sayfa numarası (yoksa null)
  pageNo: int('page_no'),
  mime: varchar('mime', { length: 32 }).notNull(),
  width: int('width').notNull(),
  height: int('height').notNull(),
  data: mediumBlob('data').notNull(),
  thumb: mediumBlob('thumb').notNull(),
  // Telefon boyu (1200 px genişlik); yoksa tam boyut verilir
  mid: mediumBlob('mid'),
  createdAt: timestamp('created_at').notNull().defaultNow()
}, (t) => [uniqueIndex('book_pages_pos_uq').on(t.book, t.position)]);

// Sitenin tek değerlik ayarları (ör. kitap giriş kodunun özeti)
export const siteSettings = mysqlTable('site_settings', {
  k: varchar('k', { length: 40 }).primaryKey(),
  v: varchar('v', { length: 500 }).notNull()
});

// Yazı atölyesi: üyenin yazım denetiminde karıştırdığı harfler; misafirlerde tarayıcıda tutulur.
// pair harf kodlarıyla yazılır ("0639>0627": ayn yerine elif), Arapça harfler sıralama kuralına takılmasın (bkz. src/lib/writing.ts)
export const writingConfusions = mysqlTable('writing_confusions', {
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  pair: varchar('pair', { length: 12 }).notNull(),
  n: int('n').notNull().default(0),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow()
}, (t) => [primaryKey({ columns: [t.userId, t.pair] })]);
