import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const bddTestDir = defineBddConfig({
  features: 'features/produtos/**/*.feature',
  steps: ['steps/**/*.ts', 'src/**/*.steps.ts', 'src/fixtures/test.fixtures.ts'],
  outputDir: '.features-gen',
});

export default defineConfig({
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'ui',
      testDir: bddTestDir,
      use: {
        baseURL: 'https://front.serverest.dev',
      },
    },
    {
      name: 'api',
      testDir: 'src/tests',
      use: {
        baseURL: 'https://serverest.dev',
      },
    },
  ],
});