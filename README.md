# Playwright Auto-Heal Framework

An enhanced Playwright automation framework with bounded self-healing, failed-test reruns, quarantine-aware reporting, and reusable patterns for scalable test automation.

## Table of Contents

- [Features](#features)
- [Framework Structure](#framework-structure)
- [Quick Start](#quick-start)
- [Auto-Heal Mode](#auto-heal-mode)
- [Running Tests](#running-tests)
- [Configuration](#configuration)
- [CI/CD Integration](#cicd-integration)
- [Best Practices](#best-practices)

---

## Features

### 🩹 Auto-Healing Locators
Bounded self-heal helpers that try multiple fallback locators when primary selectors drift or break.

### 🔄 Failed Test Reruns
CI workflow automatically reruns failed tests with auto-heal enabled.

### 🚫 Quarantine System
Manifest-based test quarantine for managing known-flaky or intentionally skipped tests.

### 📊 Intelligent Reporting
Failure intelligence reporter captures error context, screenshots, traces, and page sources.

### 🧪 Multi-Layer Testing
- UI Tests (browser automation)
- API Tests (direct HTTP validation)
- Hybrid Tests (API + UI combined)
- Accessibility Tests (Axe-core integration)
- Visual Regression (screenshot baselines)
- Performance Tests (lightweight timing assertions)

---

## Framework Structure

```text
playwright-autoheal-framework/
├── .github/workflows/           # CI/CD pipelines
├── .agents/skills/              # Framework skill documentation
├── assets/files/                # Static test files
├── config/                      # Test configuration
│   └── quarantine-tests.json     # Quarantine manifest
├── docs/                        # Documentation
├── pageobjects/                 # Page object models
│   └── auth/
│       ├── login.page.ts
│       ├── register.page.ts
│       └── forgot-password.page.ts
├── reporters/                   # Custom reporters
│   └── failure-intelligence-reporter.ts
├── scripts/ci/                  # CI helper scripts
├── src/domain/                   # API clients
│   ├── notesApi/
│   │   ├── notes.api.ts
│   │   └── notes.schemas.ts
│   └── jsonPlaceholderApi/
├── tests/
│   ├── api/                     # Direct API tests
│   ├── accessibility/           # Axe accessibility checks
│   ├── fixtures/               # Shared test fixtures
│   ├── hybrid/                # API + UI workflows
│   ├── performance/            # Timing assertions
│   ├── ui/
│   │   ├── auth/              # Authentication tests
│   │   ├── components/         # Component behavior
│   │   ├── dynamic/           # Dynamic content
│   │   ├── files/             # Upload/download
│   │   └── workflows/         # E2E workflows
│   └── visual/                # Screenshot baselines
├── utils/                      # Framework utilities
│   ├── autoHeal.ts            # Self-healing helpers
│   ├── quarantine.ts           # Quarantine management
│   ├── logger.ts              # Logging utilities
│   └── loadEnv.ts             # Environment loading
├── playwright.config.ts         # Playwright configuration
└── README.md
```

---

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install --with-deps
```

### 3. Setup Environment

```bash
cp .env.example .env
```

Edit `.env` with your target URLs and credentials:

```env
PRACTICE_BASE_URL=https://practice.expandtesting.com
NOTES_API_BASE_URL=https://practice.expandtesting.com/notes/api
VALID_LOGIN_USERNAME=practice
VALID_LOGIN_PASSWORD=SuperSecretPassword!
```

### 4. Run Tests

```bash
# Run all tests
npm test

# Run by category
npm run test:ui
npm run test:api
npm run test:hybrid
npm run test:a11y
npm run test:visual
npm run test:performance

# Run specific tags
npm run test:smoke
npm run test:regression
npm run test:critical
```

---

## Auto-Heal Mode

### How Auto-Heal Works

Auto-heal provides **bounded fallback locators** - when a primary selector fails, it tries alternative selectors in sequence. This makes tests resilient to minor UI changes without hiding real failures.

### Auto-Heal Functions

```typescript
import { autoHealClick, autoHealFill, autoHealWaitVisible } from '../utils/autoHeal';

// Example: Resilient login flow
await autoHealFill(page, [
  { label: 'legacy username placeholder', locator: page.getByPlaceholder('Enter username') },
  { label: 'username label', locator: page.getByLabel('Username') },
  { label: 'username input name', locator: page.locator('input[name="username"]') },
], 'testuser');

await autoHealClick(page, [
  { label: 'login button', locator: page.getByRole('button', { name: /^login$/i }) },
  { label: 'form submit', locator: page.locator('button[type="submit"]') },
]);
```

### Enabling Auto-Heal

#### Local Development

**Option 1: Environment Variable**
```bash
# Windows
set AUTO_HEAL=1 && npm test

# Linux/Mac
AUTO_HEAL=1 npm test
```

**Option 2: Add to .env**
```env
AUTO_HEAL=1
```

#### CI/CD (GitHub Actions)

In your workflow file (`.github/workflows/playwright.yml`):

```yaml
jobs:
  main_shards:
    env:
      AUTO_HEAL: '0'  # Disabled for first run (clean results)
    
  auto_heal_rerun:
    env:
      AUTO_HEAL: '1'  # Enabled for rerun (heals flaky failures)
```

### Auto-Heal Output

When enabled, auto-heal generates:
- `autoheal-suggestions.jsonl` - Log of locator fallback usage
- Logs show which fallback was used: `Auto-heal used fallback locator "username label"`

---

## Running Tests

### Command Reference

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:ui` | UI tests only (chromium) |
| `npm run test:api` | API tests only |
| `npm run test:hybrid` | Hybrid API + UI tests |
| `npm run test:a11y` | Accessibility tests |
| `npm run test:visual` | Visual regression tests |
| `npm run test:performance` | Performance tests |
| `npm run test:smoke` | Smoke tests only |
| `npm run test:regression` | Regression tests |
| `npm run test:critical` | Critical path tests |

### Run Specific Test File

```bash
npx playwright test tests/ui/auth/login.spec.ts --project=chromium
```

### Run by Test Name

```bash
npx playwright test --grep "valid user can log in"
```

### Debug Mode

```bash
npx playwright test --debug
```

---

## Configuration

### playwright.config.ts

Key configuration options:

```typescript
export default defineConfig({
  timeout: 90_000,
  retries: 0,  // CI sets to 1
  reporter: [
    ['list'],
    ['./reporters/failure-intelligence-reporter.ts'],
    ['html', { outputFolder: reportDir, open: 'never' }],
    ['json', { outputFile: resultsJsonPath }],
  ],
  use: {
    baseURL: process.env.PRACTICE_BASE_URL,
    viewport: { width: 1440, height: 960 },
    screenshot: { mode: 'only-on-failure', fullPage: true },
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'api', testMatch: /api/ },
  ],
});
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `AUTO_HEAL` | Enable auto-heal mode | `0` |
| `PRACTICE_BASE_URL` | Target application URL | `https://practice.expandtesting.com` |
| `NOTES_API_BASE_URL` | Notes API base URL | (set in .env) |
| `VALID_LOGIN_USERNAME` | Test username | `practice` |
| `VALID_LOGIN_PASSWORD` | Test password | `SuperSecretPassword!` |
| `PW_WORKERS` | Number of parallel workers | (default) |
| `PW_RETRIES` | Retry count for failed tests | `0` (CI: `1`) |
| `PW_GREP` | Filter tests by pattern | (none) |

### Quarantine Configuration

Edit `config/quarantine-tests.json`:

```json
{
  "version": 1,
  "tests": [
    {
      "id": "flaky-download-test",
      "titlePattern": "downloads a known text file",
      "reason": "Intermittent network timeout",
      "owner": "@qa-team",
      "issue": "JIRA-1234",
      "enabled": true
    }
  ]
}
```

---

## CI/CD Integration

### GitHub Actions Workflow

The framework includes a complete CI pipeline in `.github/workflows/playwright.yml`:

```
┌─────────────────┐
│  prepare_shared │  Prepare shared auth state
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  main_shards    │  Run tests (AUTO_HEAL=0)
│  (2 parallel)   │  Extract failed tests
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  prepare_rerun  │  Combine failed lists
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  auto_heal_rerun│  Rerun with AUTO_HEAL=1
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  merge_reports  │  Merge blob reports
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  regression_    │  Generate summary
│  summary        │  Report manual intervention needed
└─────────────────┘
```

### Manual Workflow Dispatch

Trigger from GitHub Actions with subset selection:
- `full` - All tests
- `smoke` - Smoke tests only (`@smoke`)
- `regression` - Regression tests (`@regression`)
- `critical` - Critical path (`@critical`)

### Local CI Simulation

```bash
# Run full suite locally
npm run test:ci:main

# Run with specific shard
npm run test:ci:shard -- --shard=1/2
```

---

## Best Practices

### 1. Use Page Objects for Reusable Selectors

```typescript
// pageobjects/auth/login.page.ts
export class LoginPage {
  constructor(private page: Page) {
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
  }
}
```

### 2. Use Fixtures for Shared Setup

```typescript
// tests/fixtures/base.fixture.ts
export const test = baseTest.extend({
  notesApi: async ({ request }, use) => {
    const api = new NotesApi(request);
    await use(api);
  },
});
```

### 3. Design Tests for Data Independence

```typescript
test('creates a note via API', async ({ notesApi }) => {
  const note = await notesApi.createNote({
    title: `Test Note ${Date.now()}`,  // Unique data
    description: 'Test description',
  });
  expect(note.id).toBeDefined();
});
```

### 4. Use Appropriate Test Layer

| Scenario | Test Type |
|----------|-----------|
| Form validation | UI |
| API contracts | API |
| Backend state + UI sync | Hybrid |
| Keyboard navigation | UI (accessibility) |
| Visual regressions | Visual |
| Response times | Performance |

### 5. Mark Flaky Tests Appropriately

```typescript
// Skip known flaky tests
test.fixme('flaky due to race condition', async () => {
  // ...
});

// Tag for selective runs
test('@smoke @critical login works', async () => {
  // ...
});
```

---

## Tech Stack

- **Playwright** 1.58.2 - Browser automation
- **TypeScript** 5.9.3 - Type safety
- **Zod** 4.3.6 - Schema validation
- **dotenv** 16.6.1 - Environment management
- **@axe-core/playwright** 4.11.0 - Accessibility testing
- **@faker-js/faker** 9.9.0 - Test data generation

---

## License

MIT

## Target Application

This framework is configured to test `https://practice.expandtesting.com` - a public demo site for automation practice.

For production use, update `.env` with your application's URLs and credentials.
