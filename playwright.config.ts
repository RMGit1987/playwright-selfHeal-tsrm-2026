import fs from 'fs';
import path from 'path';
import { defineConfig, devices } from '@playwright/test';
import { loadEnv } from './utils/loadEnv';
import { logInfo } from './utils/logger';
import { getEnabledQuarantineEntries } from './utils/quarantine';
import { getNotesStorageStatePath } from './utils/sharedNotesUser';

loadEnv();

function parseIntegerEnv(name: string): number | undefined {
  const value = process.env[name];
  if (!value) return undefined;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : undefined;
}

const runId = process.env.PW_RUN_ID || new Date().toISOString().replace(/[:.]/g, '-');
const runDir = process.env.PW_RUN_DIR || path.join(process.cwd(), 'test-results', `run-${runId}`);
const reportDir = path.join(runDir, 'report');
const blobReportDir = path.join(runDir, 'blob-report');
const resultsJsonPath = path.join(runDir, 'results.json');
const artifactsDir = path.join(runDir, 'artifacts');
const logsDir = path.join(runDir, 'logs');
const autoHealEnabled = ['1', 'true', 'yes'].includes((process.env.AUTO_HEAL || '').toLowerCase());
const quarantineEntries = getEnabledQuarantineEntries();
const grep = process.env.PW_GREP;
const grepInvert = process.env.PW_GREP_INVERT;

process.env.PW_RUN_ID = runId;
process.env.PW_RUN_DIR = runDir;
process.env.PW_RESULTS_JSON = resultsJsonPath;
process.env.PW_ARTIFACTS_DIR = artifactsDir;
process.env.PW_LOGS_DIR = logsDir;
process.env.PW_REPORT_DIR = reportDir;

fs.mkdirSync(runDir, { recursive: true });
const marker = path.join(runDir, '.run-logged');
if (!fs.existsSync(marker)) {
  fs.writeFileSync(marker, 'logged\n', 'utf8');
  logInfo(`Playwright report dir: ${reportDir}`);
  logInfo(`Playwright blob report dir: ${blobReportDir}`);
  logInfo(`Playwright logs dir: ${logsDir}`);
  logInfo(`Playwright misc artifacts dir: ${artifactsDir}`);
  logInfo(`Auto-heal mode: ${autoHealEnabled ? 'enabled' : 'disabled'}`);
  logInfo(`Quarantine entries loaded: ${quarantineEntries.length}`);
  if (grep) logInfo(`Playwright grep filter: ${grep}`);
  if (grepInvert) logInfo(`Playwright grep invert filter: ${grepInvert}`);
}

const workers = parseIntegerEnv('PW_WORKERS');
const retries = parseIntegerEnv('PW_RETRIES') ?? (process.env.CI ? 1 : 0);
const apiSpecMatch = /[\\/]api[\\/].*\.spec\.ts$/;
const visualSpecMatch = /[\\/]visual[\\/].*\.spec\.ts$/;
const authSetupMatch = /[\\/]auth\.setup\.ts$/;
const authenticatedUiMatch = /[\\/]ui[\\/]authenticated[\\/].*\.spec\.ts$/;
const baseReporters: any[] = [
  ['list'],
  ['./reporters/failure-intelligence-reporter.ts'],
  ['html', { outputFolder: reportDir, open: 'never' }],
  ['json', { outputFile: resultsJsonPath }],
];

if (process.env.CI) {
  baseReporters.push(['blob', { outputDir: blobReportDir }]);
}

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  forbidOnly: !!process.env.CI,
  retries,
  ...(workers ? { workers } : {}),
  ...(grep ? { grep: new RegExp(grep) } : {}),
  ...(grepInvert ? { grepInvert: new RegExp(grepInvert) } : {}),
  outputDir: artifactsDir,
  globalSetup: './global-setup',
  globalTeardown: './global-teardown',
  metadata: {
    autoHeal: autoHealEnabled,
    quarantineEntryCount: quarantineEntries.length,
  },
  reporter: baseReporters,
  use: {
    baseURL: process.env.PRACTICE_BASE_URL || 'https://practice.expandtesting.com',
    headless: true,
    viewport: { width: 1440, height: 960 },
    actionTimeout: 20_000,
    navigationTimeout: 45_000,
    ignoreHTTPSErrors: true,
    screenshot: { mode: 'only-on-failure', fullPage: true },
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'setup',
      testMatch: authSetupMatch,
      use: {
        ...devices['Desktop Chrome'],
        channel: process.env.PW_CHANNEL || 'chromium',
        storageState: undefined,
      },
    },
    {
      name: 'authenticated-chromium',
      testMatch: authenticatedUiMatch,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        channel: process.env.PW_CHANNEL || 'chromium',
        storageState: getNotesStorageStatePath(),
      },
    },
    {
      name: 'chromium',
      testIgnore: [apiSpecMatch, authSetupMatch, authenticatedUiMatch],
      use: {
        ...devices['Desktop Chrome'],
        channel: process.env.PW_CHANNEL || 'chromium',
      },
    },
    {
      name: 'firefox',
      testIgnore: [apiSpecMatch, visualSpecMatch, authSetupMatch, authenticatedUiMatch],
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'api',
      testMatch: apiSpecMatch,
      testIgnore: authSetupMatch,
    },
  ],
});
