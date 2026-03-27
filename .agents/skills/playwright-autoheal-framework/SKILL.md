name: Playwright Autoheal Framework

description: Use when designing or maintaining resilient Playwright tests in this repository with self-heal helpers, failed-test reruns, quarantine metadata, and consolidated CI summaries.

# Playwright Autoheal Framework

Use this skill when you are working in the enhanced Playwright framework repo that demonstrates bounded self-healing rather than opaque retries.

## Core Workflow

1. Prefer stable role- or label-based locators first.
2. Add explicit fallback locator candidates only where selector drift is realistic and low risk.
3. Use the helpers in `utils/autoHeal.ts` instead of ad hoc retry code.
4. Let CI rerun only failed tests with `AUTO_HEAL=1`.
5. Review the generated summaries and `autoheal-suggestions.jsonl` file to decide whether a locator should be permanently updated.

## Files To Know

- `utils/autoHeal.ts`: bounded self-heal helpers and observation recording
- `utils/quarantine.ts`: quarantine manifest loading
- `tests/fixtures/base.fixture.ts`: injects per-test auto-heal context
- `scripts/ci/extract-failed-tests.js`: produces a Playwright rerun list
- `scripts/ci/build-run-summary.js`: writes summary artifacts and CI outputs
- `.github/workflows/playwright.yml`: main run plus rerun pipeline
- `docs/self-heal-strategy.md`: design philosophy and maintenance guidance

## Locator Candidate Pattern

Use ordered candidates with clear labels. Put the desired primary locator first and only add a few strong fallbacks.

Example:

```ts
await autoHealClick(page, [
  { label: 'primary role locator', locator: page.getByRole('button', { name: /^checkout$/i }) },
  { label: 'fallback text locator', locator: page.getByText(/^checkout$/i) },
]);
```

## CI Rerun Model

The main workflow should fail loudly only after:

- the normal run finishes
- failed tests are extracted
- the rerun with `AUTO_HEAL=1` also fails
- the summary marks those failures as needing manual intervention

## Quarantine Guidance

Quarantine entries are reporting metadata, not a hiding place. Keep entries specific, owned, and easy to remove.
