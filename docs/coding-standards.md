# CareerConnect _ Coding Standards

## 1. Purpose
These guidelines establish consistent coding, testing, documentation, and collaboration practices for the CareerConnect project. All team members should follow the agreed standards when contributing to the repository.

## 2. Project Structure
- `src/routes/`: SvelteKit pages and routes.
- `src/lib/`: Shared application logic and reusable components.
- `src/lib/server/`: Server-side logic and database services.
- `tests/`: Automated unit and integration-style tests.
- `tests/unit/lib/`: Unit tests for shared application logic, mirroring `src/lib/`.
- `tests/unit/lib/server/`: Unit tests for server modules, mirroring `src/lib/server/`.
- `tests/helpers/`: Shared test fakes and request helpers.
- `docs/`: Technical documentation, sprint records, and meeting minutes.
- `AI_Log/`: Individual AI usage logs.
- `scripts/`: Development and maintenance scripts.
- `.github/workflows/`: CI/CD and automation workflows.

Keep production code in `src/` and automated test files in `tests/`.

### Sprint 4 section 5.1 organization check

Section 5.1 requires separate locations for production code, tests, documentation, meeting minutes, AI logs, configuration files, workflows, backend services, frontend components, and supporting scripts. The repository uses the following locations:

| Category | Repository location | Verification |
|---|---|---|
| Production code | `src/` | Application source only; all `.test.ts` files are in `tests/`. |
| Frontend components | `src/lib/components/`, `src/routes/**/+page.svelte`, `src/routes/**/+layout.svelte` | Reusable components and route views follow SvelteKit conventions; `static/` holds public assets. |
| Backend services | `src/lib/server/`, `src/lib/server/db/`, `src/hooks.server.ts`, `src/routes/**/+page.server.ts`, `src/routes/**/+layout.server.ts`, `src/routes/**/+server.ts` | Server services, database schema and access, request hooks, actions, loads, and endpoints retain SvelteKit's server boundaries. |
| Tests | `tests/*.test.ts`, `tests/unit/lib/**/*.test.ts`, `tests/helpers/` | All 50 test files are separate from production code: 33 existing top-level files and 17 relocated unit test files. Both test scripts discover `tests/**/*.test.ts` recursively. |
| Documentation | `docs/` | Technical guides, `docs/sprints/`, `docs/process/`, `docs/user-stories/`, and `docs/submissions/` have dedicated locations. |
| Meeting minutes | `docs/meeting-minutes/` | Dated meeting records are separate from technical guides. |
| AI logs | `AI_Log/` | Logs are grouped by contributor, with sprint subdirectories where used. |
| Configuration files | Repository root | `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `.npmrc`, `tsconfig.json`, `vite.config.ts`, `drizzle.config.ts`, and `eslint.config.js` remain at their conventional tool locations; `.env.example` documents environment settings. |
| Workflows | `.github/workflows/` | `ci.yml`, `codeql.yml`, and `deadline-reminders.yml` separate automation from application code. |
| Supporting scripts | `scripts/` | `seed.ts` and `deadline-reminders.ts` are separate from the application and tests. |

These locations satisfy section 5.1 without introducing separate frontend or backend roots. SvelteKit keeps route views beside their server handlers by design; preserve the framework's file names and server-only directories.

## 3. Naming Conventions
- Use `camelCase` for variables and functions.
- Use `PascalCase` for types, interfaces, and Svelte component filenames.
- Use `kebab-case` for ordinary filenames and directories, following existing conventions.
- Use descriptive names that communicate the purpose of each element.
- Preserve SvelteKit's required file naming conventions.

## 4. Formatting and Static Analysis
- Use consistent indentation, spacing, and formatting.
- Run `pnpm lint` to check ESLint rules.
- Run `pnpm check` for Svelte and TypeScript validation.
- Avoid unrelated formatting changes in feature pull requests.
- Prettier is a personal editor tool only, such as a local VS Code extension. It is not a project dependency or part of the repository configuration; do not install or configure it for the project.

## 5. Comments and Documentation
- Write comments to explain non-obvious decisions, assumptions, and limitations.
- Avoid unnecessary comments that simply repeat the code.
- Update relevant documentation when changing a feature or its behavior.
- Keep technical documentation in `docs/`.

## 6. Testing
- Write tests using Node.js's built-in test runner and assertions.
- Name test files using the `.test.ts` suffix.
- Place all automated tests in `tests/`. Put module unit tests in `tests/unit/lib/` or `tests/unit/lib/server/`, mirroring their source paths; existing route and integration-style tests remain directly under `tests/`.
- Keep reusable fakes in `tests/helpers/`. Use relative imports that resolve from each test's location to the production module or helper.
- Both `pnpm test` and `pnpm test:coverage` discover `.test.ts` files recursively under `tests/` only. See [testing](testing.md) for the structure and migration record.
- Test expected behavior, invalid inputs, edge cases, and relevant access-control conditions.
- Use fakes or mocks rather than calling real external services.
- Run `pnpm test` and `pnpm test:coverage` before submitting significant code changes.
- Maintain the project's existing 80% line and branch coverage thresholds.

## 7. Branches and Commits
- Never push changes directly to `main`.
- Create a branch from the latest `main` for each task.
- Use `feature/` for new functionality, `fix/` for bug fixes, and `docs/` for documentation updates.
- Write concise, descriptive commit messages, such as `docs: add coding standards`.
- Keep unrelated changes in separate commits or pull requests.

## 8. Pull Requests and Code Reviews
- Reference the associated GitHub issue in the pull request.
- Describe the changes and provide relevant validation results.
- Ensure that no credentials, secrets, or local environment files are committed.
- Request a review from at least one teammate other than the author.
- Address review feedback and ensure required CI checks pass before merging.
- Close the associated issue only when all its required work is completed.

See the [code review guide](code-review.md) for the detailed workflow, six review criteria, independent human approval requirement, and Sprint 4 review history.

## 9. Maintenance
Coding standards should be updated when the team adopts new tools or workflows. Significant changes should be reviewed and agreed upon through the team's GitHub pull request process.
