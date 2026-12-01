# Code Review

## Purpose

Independent code reviews help the team catch defects, share knowledge, and keep CareerConnect maintainable. Sprint 4 Section 5.2 requires every Sprint 4 feature to be reviewed by at least one team member other than its author. Reviews must address correctness, maintainability, security, performance, testing, and documentation.

This guide expands the [coding standards](coding-standards.md), particularly Sections 7 and 8, and supports the [team process](process/team-process.md). It documents the process and review evidence for [issue #274](https://github.com/paulfusa/career-connect/issues/274).

## Code review criteria

Reviewers should examine the actual changed files and record meaningful, specific feedback against these criteria. Explain when a criterion is not applicable to the changes.

| Criterion | What to check |
|---|---|
| Correctness | The changes meet the issue's requirements and expected behavior, handle edge cases, and avoid regressions. |
| Maintainability | Code is readable, names are descriptive, organization follows project conventions, and duplication and complexity are justified. |
| Security | Authorization and input validation protect affected operations. Credentials, secrets, local environment files, and sensitive information are not exposed. |
| Performance | The changes avoid unnecessary operations, excessive database queries, and wasteful resource usage. |
| Testing | Relevant automated tests cover expected behavior, invalid inputs, edge cases, and access control. Check test results, coverage, and required CI results. Follow the existing testing standards, including the 80% line and branch coverage thresholds. |
| Documentation | Relevant documentation accurately describes the behavior and limitations, and the PR references its associated issue. |

## Review workflow

1. Create a dedicated branch from the latest `main`. Use the existing `feature/`, `fix/`, or `docs/` convention, keep the task focused, and never push directly to `main`.
2. Open a PR referencing its associated GitHub issue. Use `Closes #number` only when the PR completes all required work for that issue; use `Refs #number` for a partial contribution.
3. Describe the changes and provide relevant validation results. Include testing, coverage, and CI information, explaining any checks not run or not applicable. Follow the coding standards for the checks relevant to the change.
4. Request an independent human reviewer: at least one teammate other than the author. The author must not approve their own PR. Automated review tools can assist, but do not satisfy this requirement. The team aims to review PRs within **2 days**.
5. The reviewer reads the actual changed files and relevant context, assesses all six criteria above, and submits meaningful, specific feedback. Identify affected files or behavior, explain concerns and their impact, and note criteria that are not applicable. Use **Request changes** when blocking issues are found.
6. The author addresses feedback and resolves blocking issues, records validation of the updates, and requests another review when necessary. The reviewer checks that the concerns have been addressed before approving.
7. Merge only after at least one independent human approval, resolution of all blocking review feedback, and successful required CI checks.
8. Close the linked issue only when all its required work is complete. A partial contribution must leave the issue open for the remaining work.

The [pull request template](../.github/pull_request_template.md) provides author fields and a reviewer checklist. An author's completed checklist is not an independent review; the independent reviewer must submit their own review.

## Post-merge reviews

Additional reviews of already merged PRs must be explicitly labeled **post-merge reviews** and record the actual review date, including the time zone where timing matters. Link the review to the original PR. Do not alter historical reviews, backdate reviews, or represent retrospective reviews as pre-merge approvals. Record any discovered problems as follow-up GitHub issues linked to the PR.

A post-merge review can identify improvements, but cannot establish that independent approval existed before merging.

## Sprint 4 review history

Verified against GitHub on **November 30, 2026**. The historical snapshot covers PRs opened from **November 17 through November 30, 2026** and inspected through **PR #273**, matching the starting date used in the team's Sprint 4 contribution log.

[PR #272](https://github.com/paulfusa/career-connect/pull/272) is excluded from the counted historical table because it was closed without merging and superseded by [PR #276](https://github.com/paulfusa/career-connect/pull/276). Newer [PR #275](https://github.com/paulfusa/career-connect/pull/275) and PR #276 are outside the original inspection scope. Both were verified on GitHub as open and unmerged on **November 30, 2026**; neither is included in the snapshot totals.

The [GitHub PR records](https://github.com/paulfusa/career-connect/pulls?q=is%3Apr+created%3A2026-11-17..2026-11-30) and submitted review records were checked for PR status, author, reviewer, outcome, submission time, and merge time. Human reviewers below are team members other than the author. Review outcomes link directly to their submitted reviews; repeated approvals by the same reviewer are summarized once. Automated accounts, including Copilot and GitHub Advanced Security, are excluded from independent human review evidence. An automated comment or an unsuccessful automated review attempt does not satisfy the human review requirement.

| PR | Description | Author | Human reviewers and outcomes | PR status |
|---|---|---|---|---|
| [#206](https://github.com/paulfusa/career-connect/pull/206) | CI/CD and ESLint fixes | Paul | Mohamad — [Approved](https://github.com/paulfusa/career-connect/pull/206#pullrequestreview-5947667078) | Merged |
| [#207](https://github.com/paulfusa/career-connect/pull/207) | US-06 Feature suggestions | Mohamad | Kimia — [Approved](https://github.com/paulfusa/career-connect/pull/207#pullrequestreview-5983619491) | Merged |
| [#211](https://github.com/paulfusa/career-connect/pull/211) | Unit test coverage | Paul | Maher — [Approved](https://github.com/paulfusa/career-connect/pull/211#pullrequestreview-5984729022) | Merged |
| [#212](https://github.com/paulfusa/career-connect/pull/212) | Seed data and documentation | Paul | Maher — [Approved](https://github.com/paulfusa/career-connect/pull/212#pullrequestreview-5984793451) | Merged |
| [#213](https://github.com/paulfusa/career-connect/pull/213) | Button icons and spacing | Paul | Maher — [Approved](https://github.com/paulfusa/career-connect/pull/213#pullrequestreview-5985188749) | Merged |
| [#215](https://github.com/paulfusa/career-connect/pull/215) | US-09 and US-34 | Mohamad | Maher — [Approved](https://github.com/paulfusa/career-connect/pull/215#pullrequestreview-6015862306) | Merged |
| [#219](https://github.com/paulfusa/career-connect/pull/219) | AI job matching | Paul | Maher — [Approved](https://github.com/paulfusa/career-connect/pull/219#pullrequestreview-6028383068) | Merged |
| [#220](https://github.com/paulfusa/career-connect/pull/220) | Home dashboard | Maher | No human review submission found | Closed without merge |
| [#221](https://github.com/paulfusa/career-connect/pull/221) | Home dashboard and responsive UI | Maher | No human review submission found | Closed without merge |
| [#230](https://github.com/paulfusa/career-connect/pull/230) | Home dashboard | Maher | Kimia — [Commented](https://github.com/paulfusa/career-connect/pull/230#pullrequestreview-6047532486); Paul — [Approved](https://github.com/paulfusa/career-connect/pull/230#pullrequestreview-6079985007) | Merged |
| [#231](https://github.com/paulfusa/career-connect/pull/231) | Sprint 4 first meeting minutes | Kimia | Mohamad — [Approved](https://github.com/paulfusa/career-connect/pull/231#pullrequestreview-6081541228) | Merged |
| [#242](https://github.com/paulfusa/career-connect/pull/242) | Paul's AI logs | Paul | Kimia — [Approved](https://github.com/paulfusa/career-connect/pull/242#pullrequestreview-6080391748) | Merged |
| [#243](https://github.com/paulfusa/career-connect/pull/243) | Archived applications dashboard fix | Maher | Paul — [Approved](https://github.com/paulfusa/career-connect/pull/243#pullrequestreview-6081537077) | Merged |
| [#245](https://github.com/paulfusa/career-connect/pull/245) | Sprint 4 second meeting minutes | Kimia | Mohamad — [Approved](https://github.com/paulfusa/career-connect/pull/245#pullrequestreview-6104663117) | Merged |
| [#246](https://github.com/paulfusa/career-connect/pull/246) | Mohamad's AI log | Mohamad | Michael — [Approved before merge](https://github.com/paulfusa/career-connect/pull/246#pullrequestreview-6104856170); Maher — [Approved after merge (post-merge review)](https://github.com/paulfusa/career-connect/pull/246#pullrequestreview-6105772267) | Merged |
| [#249](https://github.com/paulfusa/career-connect/pull/249) | US-23 Job seeker search | Michael | Maher — [Approved](https://github.com/paulfusa/career-connect/pull/249#pullrequestreview-6106097047) | Merged |
| [#250](https://github.com/paulfusa/career-connect/pull/250) | UI optimization | Maher | Michael — [Approved](https://github.com/paulfusa/career-connect/pull/250#pullrequestreview-6105966728) | Closed without merge |
| [#254](https://github.com/paulfusa/career-connect/pull/254) | UI optimization | Maher | No human review submission found | Closed without merge |
| [#257](https://github.com/paulfusa/career-connect/pull/257) | UI optimization | Maher | Mohamad — [Approved](https://github.com/paulfusa/career-connect/pull/257#pullrequestreview-6107043107) | Merged |
| [#265](https://github.com/paulfusa/career-connect/pull/265) | Notification inbox maintenance | Kimia | Mohamad — [Approved](https://github.com/paulfusa/career-connect/pull/265#pullrequestreview-6116107122) | Merged |
| [#270](https://github.com/paulfusa/career-connect/pull/270) | Kimia's Sprint 4 AI log | Kimia | Mohamad — [Approved](https://github.com/paulfusa/career-connect/pull/270#pullrequestreview-6116127349) | Merged |
| [#271](https://github.com/paulfusa/career-connect/pull/271) | Repository organization and coding standards | Kimia | Mohamad — [Approved](https://github.com/paulfusa/career-connect/pull/271#pullrequestreview-6117395752) | Merged |
| [#273](https://github.com/paulfusa/career-connect/pull/273) | AI limitations and privacy documentation | Paul | Maher — [Approved](https://github.com/paulfusa/career-connect/pull/273#pullrequestreview-6119717238) | Merged |

With #272 excluded, the historical snapshot contains **23 PRs: 19 merged and 4 closed without merging**. All 19 merged PRs had recorded independent human approval before merging. The four closed without merging are #220, #221, #250, and #254. No human review submission was found for #220, #221, or #254; #250 had an approval but was not merged. These are evidence gaps on unmerged PRs, not missing pre-merge approvals on the 19 merged PRs.

For #246, Michael approved on **November 29, 2026 at 21:20:14 UTC**, before the merge on **November 30, 2026 at 00:57:12 UTC**. Maher's additional approval was submitted on **November 30, 2026 at 00:57:36 UTC**, so it is recorded as a post-merge review and is not counted as pre-merge approval.

The recorded approvals establish reviewer identity, outcome, and timing. They do not demonstrate that every historical review explicitly assessed all six criteria; most approval submissions have no review body. Kimia's comment on #230 provides specific feedback about archived applications, but does not establish complete coverage of all six criteria either. The detailed review strategy above formalizes expectations for subsequent reviews. Any additional retrospective review must follow the post-merge rules above.
