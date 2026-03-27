# Self-Heal Strategy

This framework uses a bounded self-healing strategy rather than an unconstrained retry model.

## Philosophy

- Prefer stable primary locators first.
- Allow a small, explicit fallback chain when selectors drift.
- Record every fallback use as telemetry.
- Escalate repeated failures to manual intervention instead of hiding them.

## What Self-Heal Means Here

The framework does not attempt to rewrite tests or mutate locators automatically. Instead, it offers controlled fallback helpers:

- `autoHealWaitVisible`
- `autoHealFill`
- `autoHealClick`
- `recordAutoHealObservation`

These helpers live in [utils/autoHeal.ts](../utils/autoHeal.ts) and accept ordered locator candidates. The first working visible candidate is used. If a fallback locator is used, the run records a JSONL suggestion entry under the run artifacts folder.

## CI Flow

The default CI workflow runs in two passes:

1. Main regression run with `AUTO_HEAL=0`
2. Failed-test extraction from `results.json`
3. Targeted rerun of only failed tests with `AUTO_HEAL=1`
4. Consolidated summary showing:
   - test totals
   - flaky results
   - auto-heal fallback counts
   - tests still requiring manual intervention

This gives a portfolio-ready story: the framework is resilient, but transparent about where resilience stops.

## Quarantine Manifest

The file [config/quarantine-tests.json](../config/quarantine-tests.json) stores known-problem metadata. It is used for reporting context, not to silently suppress failures.

Typical reasons to add an entry:

- unstable third-party dependency
- known environment issue
- intentionally brittle demo case used to showcase recovery logic

## When To Use It

Use the self-heal helpers only when the UI has a realistic risk of benign selector drift and the fallback candidates are still semantically trustworthy.

Good examples:

- a button label changed from `Login` to `Sign in`
- a field moved from placeholder-based selection to accessible label-based selection
- a component switched from data attribute to role-based markup

Bad examples:

- using broad text matches that could hit the wrong feature
- masking real workflow regressions with generic retries
- adding many fallback candidates without ownership or review

## Maintenance Guidance

- Keep the first candidate as the intended primary locator.
- Keep fallback chains short and explicit.
- Review `autoheal-suggestions.jsonl` after rerun passes.
- If the same fallback is used repeatedly, fix the test or page object instead of normalizing drift.
- Treat manual intervention output as backlog input for framework maintenance.
