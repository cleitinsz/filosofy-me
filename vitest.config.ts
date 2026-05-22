import { defineConfig } from 'vitest/config';
// Per-file environment is set via `// @vitest-environment jsdom` docblock
// in tests that need jsdom (e.g. tests/unit/storage.test.ts).
export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
});
