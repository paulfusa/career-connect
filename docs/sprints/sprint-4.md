# Sprint 4

**Dates:** November 16 - November 30, 2026
**Team:** Paul Fourment, Mohamad Alosta, Michael Derocher, Kimia Karimiyeganeh, Maher Waez

## Sprint Goal

This is the last sprint, so it's mostly about quality: finishing and testing what we already have, adding static analysis and real code reviews, cleaning up the repository, and getting everything ready for the final demo. The one big feature left is a second generative AI feature, AI job matching (US-31), since the guidelines ask for at least two.

## Sprint 4 Scope

| Requirement | What covers it | Status |
|---|---|---|
| Core features 1 to 5 finished and tested (accounts and profiles, job search, applications, recruiter dashboard, notifications and analytics) | Built in Sprints 1 to 3. US-32 (#203) adds tests for the code that still has none | In Progress |
| At least two generative AI features | US-24 from Sprint 3 (resume review and profile autofill) and US-31 (#202, AI job matching) | In Progress |
| CI/CD pipeline | US-33 (#204): lint, type check, tests with coverage, CodeQL and a build on every pull request (PR #206) | Completed |
| Static analysis | ESLint and CodeQL run in the pipeline. What they find still has to be written down and fixed, with the fixes linked to the reports | In Progress |
| Code review | Every Sprint 4 pull request gets reviewed by someone other than the author | In Progress |
| Repository organization and coding standards | Tests are split between `tests/` and `src/`, and there's no coding standards doc yet | Not Started |
| AI feature validation | A doc for each AI feature: purpose, inputs, prompts, expected output, how we checked it, limits, privacy and failures | Not Started |

We're also doing some of our own stories: US-06 (#11, feature suggestions, with an admin role to review them), US-29 (#184, personalized home dashboard), US-18 (#97, recruiter verification), US-23 (#79, searching job seekers) and US-09 (#14, company reviews). The guidelines say team-proposed features have to be approved by the TA, so we're showing them at the first Sprint 4 lab.

## Team Capacity

We're five people for two weeks. With our usual **4-5 hours per person per week**, that's **40-50 hours**, or about **20-25 story points**. The stories below add up to 42 points, which is more than that. US-33 is already done and US-06 is in review, so about 34 points are actually left, and US-09, US-18 and US-23 are the first ones we'd drop.

## Effort Estimation

Same **story points** as in Sprints 2 and 3:

| Points | Size | Roughly | Example |
|---|---|---|---|
| 1 | Tiny | Under 2 h | A text or style fix, like the long words fix (PR #177) |
| 2 | Small | 2-4 h | A small page or form change |
| 3 | Medium | 4-6 h | US-33: CI/CD pipeline |
| 5 | Large | 8-12 h | US-06: Feature suggestions |
| 8 | Very large | 15-20 h | US-31: AI job matching |
| 13 | Too big | --- | Split into smaller stories |

**Velocity:** Sprint 1 finished 12 points, Sprint 2 finished 50 and Sprint 3 finished 40. So far in Sprint 4, US-33 (3 points) is done.

## Product Backlog

| Priority | Issue | User Story | Points | Status |
|---|---|---|---|---|
| High | #5 | US-01: Account registration | 3 | Completed (Sprint 1) |
| High | #6 | US-02: Login and logout | 3 | Completed (Sprint 1) |
| Medium | #29 | US-16: First-login onboarding | 3 | Completed (Sprint 1) |
| High | #9 | US-04: Profile Management | 3 | Completed (Sprint 1) |
| High | #13 | US-08: Account email verification | 3 | Completed (Sprint 2) |
| High | #15 | US-10: Resume Upload | 5 | Completed (Sprint 2) |
| High | #16 | US-11: Resume Management | 3 | Completed (Sprint 2) |
| High | #17 | US-12: Recruiter Job Posting Creation | 5 | Completed (Sprint 2) |
| High | #18 | US-13: Recruiter Job Posting Management | 3 | Completed (Sprint 2) |
| Medium | #90 | US-17: Forgot password | 5 | Completed (Sprint 2) |
| High | #10 | US-05: Browse and view job offers | 5 | Completed (Sprint 2) |
| High | #19 | US-14: Job Search Filters | 3 | Completed (Sprint 2) |
| High | #20 | US-15: Apply for a Job | 5 | Completed (Sprint 2) |
| High | #107 | US-20: Application Status Tracking | 5 | Completed (Sprint 2) |
| High | #12 | US-07: Recruiter company profile | 3 | Completed (Sprint 2) |
| High | #8 | US-03: Clear Application Outcome Message | 5 | Completed (Sprint 2) |
| High | #91 | US-24: Resume AI autofill and review | 8 | Completed (Sprint 3) |
| High | #160 | US-25: Application analytics and history dashboard | 5 | Completed (Sprint 3) |
| High | #161 | US-26: Notifications and reminders | 8 | Completed (Sprint 3) |
| High | #163 | US-27: Job offer emails | 3 | Completed (Sprint 3) |
| Medium | #166 | US-28: Job filter additions | 3 | Completed (Sprint 3) |
| Low | #80 | US-19: Recruiters and job seekers can follow each other | 5 | Completed (Sprint 3) |
| Low | #82 | US-21: Dark mode | 3 | Completed (Sprint 3) |
| High | #188 | US-30: Archive postings and filter applications | 5 | Completed (Sprint 3) |
| High | #204 | US-33: CI/CD pipeline | 3 | Completed (Sprint 4) |
| High | #202 | US-31: AI job matching suggestions | 8 | Not Started |
| High | #203 | US-32: Unit test coverage for all code | 5 | In Progress |
| Low | #11 | US-06: Submit feature suggestion | 5 | In Review |
| - | #184 | US-29: Personalized home dashboard | 5 | In Progress |
| Medium | #97 | US-18: Recruiter verification and approval | 8 | Not Started |
| Low | #79 | US-23: Search job seekers as recruiter | 3 | Not Started |
| Low | #14 | US-09: Company reviews | 5 | Not Started |
| Low | #81 | US-22: Messaging between job seekers and recruiters | - | Not planned |

**How we prioritized:** most of the Sprint 4 grade is about quality (tests, CI, static analysis, reviews, repository organization), so US-32 and US-33 are High along with the second AI feature. Our own stories come after that, and they're the ones we cut if we run out of time.

**What changed since Sprint 3:** Paul wrote US-31, US-32 and US-33 on November 17 and finished US-33 the same day. US-06, US-09, US-18, US-23 and US-29 moved from "not planned" into Sprint 4, and US-09 went from Maher to Mohamad. US-06 grew while we built it: it now has an admin role, a "View as" switch for admins and deleting suggestions, and the tasks were added to #11. Kimia doesn't have a Sprint 4 story yet. US-22 (messaging) is hers, but it isn't in the Sprint 4 milestone.

The tasks for each story are in its GitHub issue, and who owns what is in [task-breakdown.md](task-breakdown.md).

## Risks

| Risk | Impact | Mitigation |
|---|---|---|
| **Short sprint:** two weeks, at the end of the term when other courses get busy too | High | Finish the High stories first and drop US-09, US-18 or US-23 if we're behind. |
| **Most of the grade is quality now:** static analysis, reviews, repository organization and coding standards are 30 of the 100 points | High | Give each of them a task with an owner, and keep pull requests small so reviews are real. |
| **Team-proposed features need TA approval** before they're built | Medium | Show US-06, US-09, US-18, US-23 and US-29 to the TA at the first Sprint 4 lab. |
| **Branch protection isn't on yet,** so a pull request can be merged without checks or a review | Medium | Paul turns on the required checks and one approving review for `main`. |
| **The 80% coverage minimum in CI** can block a pull request | Medium | Write the tests in the same pull request as the feature. |
| **AI job matching depends on the AI service** (speed, cost and made-up answers) | High | Only accept real job ids from the AI's answer, show a clear message when it fails, and write down its limits. |
| **Breaking the shared database:** US-06 added an admin role and a new table, and more stories will add tables | High | Review database changes in a pull request first, then run them in the Supabase SQL editor instead of `pnpm db:push`. |
| **AI mistakes** | Medium | Check everything AI suggests before using it, and log every use in `AI_Log/`. |

## Work Plan (Appendix A)

| Issue | Title | Type | Responsible | Target Date | Priority | Status |
|---|---|---|---|---|---|---|
| #204 | US-33: CI/CD pipeline | User Story | Paul | Nov 17 | High | Completed |
| #202 | US-31: AI job matching suggestions | User Story | Paul | Nov 29 | High | Not Started |
| #203 | US-32: Unit test coverage for all code | User Story | Not assigned | Nov 29 | High | In Progress |
| #11 | US-06: Submit feature suggestion | User Story | Mohamad | Nov 20 | Low | In Review (PR #207) |
| #184 | US-29: Personalized home dashboard | User Story | Maher | Nov 29 | - | In Progress |
| #97 | US-18: Recruiter verification and approval | User Story | Maher | Nov 29 | Medium | Not Started |
| #79 | US-23: Search job seekers as recruiter | User Story | Michael | Nov 29 | Low | Not Started |
| #14 | US-09: Company reviews | User Story | Mohamad | Nov 29 | Low | Not Started |
| - | Acceptance tests, at least one per Sprint 4 story | Task | Everyone | Nov 29 | High | Not Started |
| - | Write down and fix what ESLint and CodeQL find | Task | Everyone | Nov 29 | High | Not Started |
| - | Turn on branch protection for `main` | Task | Paul | Nov 20 | High | Not Started |
| - | Reorganize the repository and write the coding standards | Task | Not assigned | Nov 29 | Medium | Not Started |
| - | AI feature validation docs (US-24 and US-31) | Task | Paul | Nov 29 | High | Not Started |
| - | GitHub project board for Sprint 4 | Task | Paul | Nov 18 | High | In Progress |
| - | Sprint 4 plan, task breakdown and contribution log | Task | Mohamad | Nov 22 | High | In Progress |
| - | Update the README for Sprint 4 | Task | Mohamad | Nov 22 | Medium | In Progress |
| - | Sprint 4 meeting minutes | Task | Mohamad | Every meeting | Medium | Not Started |
| - | Sprint 4 AI usage logs | Task | Everyone | Nov 30 | High | Not Started |
| - | Sprint 4 summary report | Task | Mohamad | Nov 30 | High | Not Started |

## Rubric

| Done | Category | Weight (/100) |
|:---:|:---|:---|
| [ ] | Features Implementation | 20 |
| [ ] | Contribution by Team Members | 10 |
| [ ] | Acceptance/Unit Tests | 10 |
| [ ] | Continuous Integration Pipeline | 10 |
| [ ] | Repository Organization | 5 |
| [ ] | Code Review | 10 |
| [ ] | Coding Standards | 5 |
| [ ] | Meeting Minutes | 5 |
| [ ] | Static Analysis and Maintenance | 10 |
| [ ] | Detailed Contribution/AI Logs | 5 |
| [ ] | Project Management | 10 |
| **Total** | | **100 (5% of the course grade)** |
