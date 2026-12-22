import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      // Sunucuya özel modüller testte boş modüle bağlanır
      'server-only': path.resolve(import.meta.dirname, 'tests/stubs/empty.ts'),
      // Yazı tipi yükleyicileri yalnızca Next derlemesinde çalışır
      'next/font/google': path.resolve(import.meta.dirname, 'tests/stubs/next-font-google.ts'),
      'next/font/local': path.resolve(import.meta.dirname, 'tests/stubs/next-font-local.ts')
    }
  },
  test: {
    include: ['tests/unit/**/*.test.ts', 'tests/components/**/*.test.tsx'],
    environment: 'node',
    setupFiles: ['tests/setup.ts']
  }
});
