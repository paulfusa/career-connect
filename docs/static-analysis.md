# Static Analysis

We use two static analysis tools, ESLint and CodeQL. Both run in CI on every pull request (see [CI/CD pipeline](ci-cd.md)), so nothing gets merged without them.

| Tool | What it looks for | Where it runs | Where to see the results |
|---|---|---|---|
| ESLint | Bugs and code smells in our TypeScript and Svelte, like unused variables, lists without keys, risky regexes and common Svelte mistakes | `pnpm lint`, in the "Lint and type check" job in `.github/workflows/ci.yml` | The CI log of each PR. A PR with ESLint errors fails the check |
| CodeQL | Security problems like injection or unsafe data flow, plus code quality issues (we use the `security-and-quality` queries) | `.github/workflows/codeql.yml`, on every PR and push to `main`, and every Monday | **Security → Code scanning** on GitHub |

`eslint.config.js` uses the recommended rules from ESLint, typescript-eslint and eslint-plugin-svelte. We turned off three of them on purpose:

- `no-undef`: TypeScript already catches undefined names, and typescript-eslint says to turn this one off.
- `svelte/no-navigation-without-resolve`: it only matters when the app runs under a sub-path, and ours runs from the root.
- `@typescript-eslint/no-explicit-any`, in test files only: the test fakes stand in for SvelteKit and Better Auth objects.

## What ESLint found

When Paul added ESLint to the pipeline on November 17, it flagged a few things in code we already had, and he fixed them in the same PR. Anything that came up after that got fixed in the PR where it showed up.

| Date | What it flagged (rule) | Where | What we did | Fix |
|---|---|---|---|---|
| Nov 17 | `{#each}` blocks without a key (`svelte/require-each-key`) | Resume picker on the job page, theme buttons in Settings | Added keys (`resume.id`, `option.value`) | [8883068](https://github.com/paulfusa/career-connect/commit/8883068) in [#206](https://github.com/paulfusa/career-connect/pull/206) |
| Nov 17 | `{' · '}` where plain text would do (`svelte/no-useless-mustaches`) | Resumes page | Switched to plain text | [8883068](https://github.com/paulfusa/career-connect/commit/8883068) in [#206](https://github.com/paulfusa/career-connect/pull/206) |
| Nov 17 | Same rule, but here the braces keep a space Svelte would otherwise drop | `ProfileView.svelte`, the resume import page | Kept them and added a comment saying why | [8883068](https://github.com/paulfusa/career-connect/commit/8883068) in [#206](https://github.com/paulfusa/career-connect/pull/206) |
| Nov 17 | Control characters in a regex (`no-control-regex`) | `notification-ui.ts`, `notifications.ts` | That one's on purpose, since it blocks links with control characters. Kept it with a comment | [8883068](https://github.com/paulfusa/career-connect/commit/8883068) in [#206](https://github.com/paulfusa/career-connect/pull/206) |
| Nov 17 | Plain `Set` and `Map` in a `.svelte.ts` file (`svelte/prefer-svelte-reactivity`) | `suggest.svelte.ts`, 3 places | They're just for lookups, not state. Kept them with comments | [8883068](https://github.com/paulfusa/career-connect/commit/8883068) in [#206](https://github.com/paulfusa/career-connect/pull/206) |
| Nov 17 | Several spaces in a row inside a regex (`no-regex-spaces`) | `tests/deadline-reminders.test.ts` | Used `{2}`, `{4}` and so on instead | [8883068](https://github.com/paulfusa/career-connect/commit/8883068) in [#206](https://github.com/paulfusa/career-connect/pull/206) |
| Nov 23 | An unused variable and unused imports (`@typescript-eslint/no-unused-vars`) | `hasAdvancedFilters` on the jobs page, `gte` and `lte` in the profile page | Deleted them | [9c17489](https://github.com/paulfusa/career-connect/commit/9c17489) in [#230](https://github.com/paulfusa/career-connect/pull/230) |
| Nov 23 | Tailwind class warnings (from the Tailwind editor extension, not ESLint) | `NotificationBell.svelte` | Used the standard classes `wrap-anywhere` and `-outline-offset-2` | [9c17489](https://github.com/paulfusa/career-connect/commit/9c17489) in [#230](https://github.com/paulfusa/career-connect/pull/230) |
| Nov 29 | Lint errors in the new US-23 test, where the page's result could be undefined | `tests/people-search.test.ts` | The test checks the result first now | [f994682](https://github.com/paulfusa/career-connect/commit/f994682) in [#249](https://github.com/paulfusa/career-connect/pull/249) |

As of November 30, `pnpm lint` doesn't find anything on `main`.

## What CodeQL found

Nothing so far. CodeQL has run on every PR since it was added in [#206](https://github.com/paulfusa/career-connect/pull/206) on November 17, as well as on every push to `main` and once a week. **Security → Code scanning** shows 0 open and 0 closed alerts (we checked on November 30), so there wasn't anything to fix. Every PR also gets a "CodeQL" check with its own result.

## How the fixes link to the reports

- **ESLint:** the errors show up in the PR's CI log, and the fix goes in that same PR, so the report and the fix end up in one place. The table above links each one to its commit.
- **CodeQL:** if an alert ever shows up, the fix goes in a PR that links to it, and GitHub closes the alert on its own once the fix is merged into `main`.

## Running them yourself

```bash
pnpm lint    # ESLint
pnpm check   # Svelte and TypeScript type check
```

CodeQL only runs on GitHub.
