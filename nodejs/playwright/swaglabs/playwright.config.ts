import path from 'node:path';
import { fileURLToPath } from 'node:url';

import dotenv from 'dotenv';
import { defineConfig } from '@playwright/test';

import { applyTestRelicStagingEnv } from '../../../scripts/apply-testrelic-staging-env.mjs';

dotenv.config({
  path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../.env'),
});
applyTestRelicStagingEnv();

// Swag Labs (Sauce Labs' public demo store) is the hosted app under test.
// All three values are env-overridable with the published demo defaults.
const baseURL = process.env.SAASDEMO_BASE_URL ?? 'https://www.saucedemo.com';
const storageStatePath = '.auth/swaglabs-state.json';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 0,
  workers: 1,
  use: {
    baseURL,
    headless: true,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    trace: 'on',
    screenshot: 'on',
    video: 'on',
  },
  projects: [
    // Runs first: one login, once per run, saves the authenticated session.
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    // The login flow itself — no stored session (it tests the login).
    {
      name: 'login',
      testMatch: /login\.spec\.ts/,
    },
    // Authenticated specs reuse the saved storageState — no second login.
    {
      name: 'logged-in',
      dependencies: ['setup'],
      testMatch: /cart\.spec\.ts/,
      use: { storageState: storageStatePath },
    },
  ],
  reporter: [
    ['list'],
    ['@testrelic/playwright-analytics', {
      outputPath: './test-results/analytics-timeline.json',
      includeStackTrace: true,
      includeCodeSnippets: true,
      includeNetworkStats: true,
      openReport: true,
      metadata: { example: 'swaglabs' },
      cloud: {
        apiKey: process.env.TESTRELIC_API_KEY,
        upload: 'both',
        uploadArtifacts: true,
        artifactMaxSizeMb: 10,
        timeout: 30_000,
      },
    }],
  ],
});
