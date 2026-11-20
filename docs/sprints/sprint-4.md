# Sprint 4

**Dates:** November 16 - November 30, 2026
**Team:** Paul Fourment, Mohamad Alosta, Michael Derocher, Kimia Karimiyeganeh, Maher Waez

## Sprint Goal

This is our last sprint, so we're mostly working on quality. That means more tests, static analysis, reviewing each other's PRs and cleaning up the repo before the final demo. The only big feature left is AI job matching (US-31), since we need at least two AI features and we only have one so far.

## Sprint 4 Scope

| Requirement                                                                                                                                  | What covers it                                                                                                                                 | Status      |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Core features 1 to 5 finished and tested (accounts and profiles, job search, applications, recruiter dashboard, notifications and analytics) | Built in Sprints 1 to 3. US-32 (#203) added tests where there weren't any yet, in PR #211                                                      | Completed   |
| At least two generative AI features                                                                                                          | US-24 from Sprint 3 (resume review and autofill), and US-31 (#202, AI job matching)                                                            | In Progress |
| CI/CD pipeline                                                                                                                               | US-33 (#204), done in PR #206. Every PR runs lint, the type check, the tests with coverage, CodeQL and a build                                 | Completed   |
| Static analysis                                                                                                                              | ESLint and CodeQL already run in the pipeline. We still have to write down what they find, fix it and link the fixes to the reports            | In Progress |
| Code review                                                                                                                                  | Someone other than the author reviews every Sprint 4 PR. So far #206, #207 and #211 to #213 were all approved by someone other than the author | In Progress |
| Repository organization and coding standards                                                                                                 | Right now the tests are split between `tests/` and `src/`, and we don't have a coding standards doc                                            | Not Started |
| AI feature validation                                                                                                                        | One doc per AI feature: what it's for, inputs, prompts, expected output, how we tested it, limits, privacy and what happens when it fails      | Not Started |

We also picked some of our own stories: US-06 (#11, feature suggestions, plus an admin role to review them), US-29 (#184, a personalized home dashboard), US-18 (#97, recruiter verification), US-23 (#79, searching job seekers) and US-09 (#14, company reviews). US-34 (#214, recruiters with several companies) was added on November 19. Since these are our own ideas, the TA has to approve them first, so we're bringing them to the first Sprint 4 lab.

## Team Capacity

We're five people for two weeks. At our usual **4-5 hours per person per week**, that's **40-50 hours**, or about **20-25 story points**. The stories below add up to 45 points, so on paper it's too much. US-33, US-32 and US-06 are done and US-09 and US-34 are in review, which leaves about 24. If we fall behind, US-09, US-18 and US-23 get dropped first.

## Effort Estimation

We kept the same **story points** as in Sprints 2 and 3:

| Points | Size       | Roughly   | Example                                                |
| ------ | ---------- | --------- | ------------------------------------------------------ |
| 1      | Tiny       | Under 2 h | A text or style fix, like the long words fix (PR #177) |
| 2      | Small      | 2-4 h     | A small page or form change                            |
| 3      | Medium     | 4-6 h     | US-33: CI/CD pipeline                                  |
| 5      | Large      | 8-12 h    | US-06: Feature suggestions                             |
| 8      | Very large | 15-20 h   | US-31: AI job matching                                 |
| 13     | Too big    | ---       | Split into smaller stories                             |

**Velocity:** Sprint 1 finished 12 points, Sprint 2 finished 50 and Sprint 3 finished 40. In Sprint 4 so far, US-33 (3), US-32 (5) and US-06 (5) are done, so 13 points, and US-09 (5) and US-34 (3) are in review.

## Product Backlog

| Priority | Issue | User Story                                              | Points | Status               |
| -------- | ----- | ------------------------------------------------------- | ------ | -------------------- |
| High     | #5    | US-01: Account registration                             | 3      | Completed (Sprint 1) |
| High     | #6    | US-02: Login and logout                                 | 3      | Completed (Sprint 1) |
| Medium   | #29   | US-16: First-login onboarding                           | 3      | Completed (Sprint 1) |
| High     | #9    | US-04: Profile Management                               | 3      | Completed (Sprint 1) |
| High     | #13   | US-08: Account email verification                       | 3      | Completed (Sprint 2) |
| High     | #15   | US-10: Resume Upload                                    | 5      | Completed (Sprint 2) |
| High     | #16   | US-11: Resume Management                                | 3      | Completed (Sprint 2) |
| High     | #17   | US-12: Recruiter Job Posting Creation                   | 5      | Completed (Sprint 2) |
| High     | #18   | US-13: Recruiter Job Posting Management                 | 3      | Completed (Sprint 2) |
| Medium   | #90   | US-17: Forgot password                                  | 5      | Completed (Sprint 2) |
| High     | #10   | US-05: Browse and view job offers                       | 5      | Completed (Sprint 2) |
| High     | #19   | US-14: Job Search Filters                               | 3      | Completed (Sprint 2) |
| High     | #20   | US-15: Apply for a Job                                  | 5      | Completed (Sprint 2) |
| High     | #107  | US-20: Application Status Tracking                      | 5      | Completed (Sprint 2) |
| High     | #12   | US-07: Recruiter company profile                        | 3      | Completed (Sprint 2) |
| High     | #8    | US-03: Clear Application Outcome Message                | 5      | Completed (Sprint 2) |
| High     | #91   | US-24: Resume AI autofill and review                    | 8      | Completed (Sprint 3) |
| High     | #160  | US-25: Application analytics and history dashboard      | 5      | Completed (Sprint 3) |
| High     | #161  | US-26: Notifications and reminders                      | 8      | Completed (Sprint 3) |
| High     | #163  | US-27: Job offer emails                                 | 3      | Completed (Sprint 3) |
| Medium   | #166  | US-28: Job filter additions                             | 3      | Completed (Sprint 3) |
| Low      | #80   | US-19: Recruiters and job seekers can follow each other | 5      | Completed (Sprint 3) |
| Low      | #82   | US-21: Dark mode                                        | 3      | Completed (Sprint 3) |
| High     | #188  | US-30: Archive postings and filter applications         | 5      | Completed (Sprint 3) |
| High     | #204  | US-33: CI/CD pipeline                                   | 3      | Completed (Sprint 4) |
| High     | #202  | US-31: AI job matching suggestions                      | 8      | Not Started          |
| High     | #203  | US-32: Unit test coverage for all code                  | 5      | Completed (Sprint 4) |
| Low      | #11   | US-06: Submit feature suggestion                        | 5      | Completed (Sprint 4) |
| -        | #184  | US-29: Personalized home dashboard                      | 5      | In Progress          |
| Medium   | #97   | US-18: Recruiter verification and approval              | 8      | Not Started          |
| Low      | #79   | US-23: Search job seekers as recruiter                  | 3      | Not Started          |
| Low      | #14   | US-09: Company reviews                                  | 5      | In Review            |
| Low      | #214  | US-34: Recruiters with several companies                | 3      | In Review            |
| Low      | #81   | US-22: Messaging between job seekers and recruiters     | -      | Not planned          |

**How we prioritized:** most of the Sprint 4 marks are for quality (tests, CI, static analysis, reviews and how the repo is organized), so US-32 and US-33 are High, and so is the second AI feature. Our own stories come after, and they're what we cut if we run out of time.

**What changed since Sprint 3:** Paul wrote US-31, US-32 and US-33 on November 17, and US-33 was done the same day. US-06, US-09, US-18, US-23 and US-29 were under "not planned" before and are now in Sprint 4. US-09 went from Maher to Mohamad. US-06 got bigger while Mohamad was building it, because someone had to be able to review the suggestions, so it now has an admin role, a "View as" switch for admins and a way to delete suggestions. Those tasks were added to #11. Kimia doesn't have a Sprint 4 story yet. US-22 (messaging) is hers, but it's not in the Sprint 4 milestone. Paul did US-32 in PR #211 on November 19, along with demo data (#212) and button icons (#213).

US-09 grew a lot while Mohamad was testing it. Half stars, 0 stars, a My reviews page and recruiters only seeing their own companies' reviews all got added to #14. Testing also showed reviews landing on the recruiter's one company profile instead of the company on the job. Fixing that meant letting recruiters have more than one company, which is really its own story, so Mohamad wrote US-34 (#214) on November 19. Both are in PR #215.

The tasks for each story are in its GitHub issue, and who owns what is in [task-breakdown.md](task-breakdown.md).

## Risks

| Risk                                                                                                                        | Impact | Mitigation                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------- |
| Only two weeks, right at the end of the term when every course is busy                                                      | High   | Do the High stories first, and drop US-09, US-18 or US-23 if we're behind.                                |
| Most of the grade is quality now. Static analysis, reviews, repo organization and coding standards are 30 of the 100 points | High   | Give each one a task and an owner, and keep PRs small so the reviews actually mean something.             |
| Our own stories need the TA's approval before we build them                                                                 | Medium | Show US-06, US-09, US-18, US-23 and US-29 at the first Sprint 4 lab.                                      |
| The CI checks aren't required on `main` yet, so a PR can still be merged when they fail                                     | Medium | Paul makes the checks required for `main`.                                                                |
| The 80% coverage minimum in CI can block a PR                                                                               | Medium | Write the tests in the same PR as the feature.                                                            |
| AI job matching depends on the AI service, which can be slow, cost money or make things up                                  | High   | Only keep job ids that really exist, show a clear message when it fails, and write down its limits.       |
| Breaking the shared database. US-06 added an admin role and a new table, and other stories will add more tables             | High   | Review database changes in a PR first, then run them in the Supabase SQL editor, not with `pnpm db:push`. |
| AI mistakes                                                                                                                 | Medium | Check everything AI suggests before using it, and log it in `AI_Log/`.                                    |

## Work Plan (Appendix A)

| Issue | Title                                              | Type       | Responsible  | Target Date   | Priority | Status              |
| ----- | -------------------------------------------------- | ---------- | ------------ | ------------- | -------- | ------------------- |
| #204  | US-33: CI/CD pipeline                              | User Story | Paul         | Nov 17        | High     | Completed           |
| #202  | US-31: AI job matching suggestions                 | User Story | Paul         | Nov 29        | High     | Not Started         |
| #203  | US-32: Unit test coverage for all code             | User Story | Paul         | Nov 29        | High     | Completed (PR #211) |
| #11   | US-06: Submit feature suggestion                   | User Story | Mohamad      | Nov 20        | Low      | Completed (PR #207) |
| #184  | US-29: Personalized home dashboard                 | User Story | Maher        | Nov 29        | -        | In Progress         |
| #97   | US-18: Recruiter verification and approval         | User Story | Maher        | Nov 29        | Medium   | Not Started         |
| #79   | US-23: Search job seekers as recruiter             | User Story | Michael      | Nov 29        | Low      | Not Started         |
| #14   | US-09: Company reviews                             | User Story | Mohamad      | Nov 29        | Low      | In Review (PR #215) |
| #214  | US-34: Recruiters with several companies           | User Story | Mohamad      | Nov 29        | Low      | In Review (PR #215) |
| -     | Acceptance tests, at least one per Sprint 4 story  | Task       | Everyone     | Nov 29        | High     | In Progress         |
| -     | Write down and fix what ESLint and CodeQL find     | Task       | Everyone     | Nov 29        | High     | Not Started         |
| -     | Turn on branch protection for `main`               | Task       | Paul         | Nov 20        | High     | Not Started         |
| -     | Clean up the repo and write the coding standards   | Task       | Not assigned | Nov 29        | Medium   | Not Started         |
| -     | AI feature validation docs (US-24 and US-31)       | Task       | Paul         | Nov 29        | High     | Not Started         |
| -     | GitHub project board for Sprint 4                  | Task       | Paul         | Nov 18        | High     | In Progress         |
| -     | Sprint 4 plan, task breakdown and contribution log | Task       | Mohamad      | Nov 22        | High     | In Progress         |
| -     | Update the README for Sprint 4                     | Task       | Mohamad      | Nov 22        | Medium   | In Progress         |
| -     | Sprint 4 meeting minutes                           | Task       | Mohamad      | Every meeting | Medium   | Not Started         |
| -     | Sprint 4 AI usage logs                             | Task       | Everyone     | Nov 30        | High     | In Progress         |
| -     | Sprint 4 summary report                            | Task       | Mohamad      | Nov 30        | High     | Not Started         |

## Rubric

|   Done    | Category                        | Weight (/100)                    |
| :-------: | :------------------------------ | :------------------------------- |
|    [ ]    | Features Implementation         | 20                               |
|    [ ]    | Contribution by Team Members    | 10                               |
|    [ ]    | Acceptance/Unit Tests           | 10                               |
|    [ ]    | Continuous Integration Pipeline | 10                               |
|    [ ]    | Repository Organization         | 5                                |
|    [ ]    | Code Review                     | 10                               |
|    [ ]    | Coding Standards                | 5                                |
|    [ ]    | Meeting Minutes                 | 5                                |
|    [ ]    | Static Analysis and Maintenance | 10                               |
|    [ ]    | Detailed Contribution/AI Logs   | 5                                |
|    [ ]    | Project Management              | 10                               |
| **Total** |                                 | **100 (5% of the course grade)** |
