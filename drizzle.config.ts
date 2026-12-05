import { config } from 'dotenv';
import { defineConfig } from 'drizzle-kit';
import { DB_SSL } from './src/db/connection';

config({ path: '.env.local' });
config();

// drizzle-kit yalnızca adres alır: TLS ayarı adrese eklenir (bkz. src/db/connection.ts)
const url = new URL(process.env.DATABASE_URL!);
url.searchParams.set('ssl', JSON.stringify(DB_SSL));

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'mysql',
  dbCredentials: { url: url.toString() }
});
