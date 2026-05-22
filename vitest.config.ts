import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environmentMatchGlobs: [['tests/unit/storage.test.ts', 'jsdom']],
    environment: 'node',
  },
});
