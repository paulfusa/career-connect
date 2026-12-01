# Sprint 4 - Team Member Contributions

This log is based on our GitHub history (commits, pull requests, reviews and issues) since November 17, and the minutes from our November 19 and November 26 meetings.

## Summary

| Member              | GitHub               | Commits | Merged PRs                               | Open PRs | Reviews approved                                   | PRs merged for others                              | Issues created                                                    | Nov 19 meeting | Nov 26 meeting | Time spent |
| ------------------- | -------------------- | ------- | ---------------------------------------- | -------- | -------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------- | -------------- | -------------- | ---------- |
| Mohamad Alosta      | @MAlos616            | 44      | 4 (#207, #215, #246, #276)               | 0        | 8 (#206, #231, #245, #257, #265, #270, #271, #275) | 8 (#206, #231, #245, #257, #265, #270, #271, #275) | 17 (#208 to #210, #214, #216 to #218, #259 to #264, #266 to #269) | Present        | Present        | 57.5 h     |
| Paul Fourment       | @paulfusa            | 13      | 7 (#206, #211 to #213, #219, #242, #273) | 0        | 2 (#230, #243)                                     | 2 (#230, #243)                                     | 11 (#202 to #204, #234 to #241)                                   | Present        | Present        | 25.5 h     |
| Maher Waez          | @Maherwaez01         | 20      | 3 (#230, #243, #257)                     | 0        | 8 (#211 to #213, #215, #219, #246, #249, #273)     | 8 (#211 to #213, #215, #219, #246, #249, #273)     | 14 (#222 to #229, #251 to #253, #255, #256, #258)                 | Present        | Present        | 60.5 h     |
| Michael Derocher    | @MichaelDerocher1551 | 5       | 1 (#249)                                 | 0        | 2 (#246, #250)                                     | 0                                                  | 2 (#247, #248)                                                    | Present        | Present        | 9.5 h      |
| Kimia Karimiyeganeh | @kimiakarimiy        | 10      | 6 (#231, #245, #265, #270, #271, #275)   | 0        | 3 (#207, #242, #276)                               | 2 (#207, #242)                                     | 4 (#232, #233, #244, #274)                                        | Present        | Present        | 7.5 h      |

Note: The counts go from November 17 to November 30. Merge commits aren't counted, but commits on branches that aren't merged yet are. "PRs merged for others" means a teammate's PR that the member merged. Maher closed #220, #221, #250 and #254 and redid them as #230 and #257, so those four don't count as merged. Mohamad closed #272 and redid it as #276. Everyone fills in their own hours, here and next to each item below. **Maintenance** means fixing or improving something we already had, not a new story.

## Mohamad Alosta

- Made the Sprint 4 milestone on November 17 and put US-06, US-09, US-18, US-23 and US-29 in it. Took US-09 (company reviews) over from Maher. (0.5 h)
- **Implemented US-06 (feature suggestions)** in PR #207, which Kimia merged on November 19. Job seekers and recruiters can suggest a feature, see what happened to it, and delete it while it's still New. Also added an admin role (only set from Supabase) with a page to review the suggestions, and a switch to see the site as a job seeker or a recruiter. 34 unit tests, and acceptance tests #209 and #210. (11 h)
- **Maintenance:** while working on US-06, found that anyone could change their own role through Better Auth's update-user API. Fixed it in the same PR, so sign-up only takes job seeker or recruiter and the API ignores role changes. (2 h)
- **Implemented US-09 (company reviews)** in PR #215, which Maher merged on November 22. Job seekers can rate a company out of 5 (half stars and 0 work too), and edit or delete their review from the company page or from My reviews. Jobs show the company's stars. Recruiters can't write reviews, and only see the ones about their own companies, on Company reviews. 38 unit tests, and acceptance tests #208 and #216. (14 h)
- **Implemented US-34 (recruiters with several companies)** in the same PR as US-09 (#215). Wrote the story (#214) on November 19, after testing US-09 showed reviews landing on the recruiter's one company profile instead of the company on the job. Recruiters can have more than one company now, add and edit them on Company Profile, and pick one of their own when posting a job. Old jobs got their own company profiles, and renaming a company updates its jobs too. Acceptance tests #217 and #218. (7 h)
- **Maintenance:** caught the #215 branch up with `main` and fixed 4 tests from #211 that expected one company per recruiter. (3 h)
- Added the new criteria and tasks to #11 and #14, and fixed the priority on US-16 (#29). (1 h)
- Reviewed and merged Paul's CI/CD PR (#206) once the build was fixed. (0.5 h)
- Reviewed and merged Kimia's two sets of minutes (#231 and #245) and Maher's UI changes (#257). (0.5 h)
- Reviewed and merged Kimia's notification filters (#265), AI log (#270), repo cleanup (#271) and code review guide (#275) on November 30. (1 h)
- Wrote up the static analysis results in `docs/static-analysis.md` (#268): what ESLint found, which commit fixed each one, and CodeQL (no alerts). (2 h)
- Opened #259 for the Sprint 4 docs and #260 for everyone's AI logs. On November 30, also opened issues for the tasks that didn't have one yet, like the summary report, static analysis and the coding standards (#261 to #264 and #266 to #269). (1 h)
- Wrote the Sprint 4 plan, task breakdown and this log, and updated the README (#259 and #262). Went back through all of them on November 30 to add everything merged after November 20. (8 h)
- Sprint 4 AI log for US-06, US-09 and US-34, merged in PR #246. (3 h)
- Emailed the TA to check that our own stories were okay, and asked about the category filter and the wiki. He said both were fine, and asked for the README and a bit more about each sprint on the wiki, so that's up now too. (1 h)
- Wrote the Sprint 4 summary report (#261). It's in `docs/submissions/submission-4/`. (2 h)

**Total time spent: 57.5 h**

## Paul Fourment

- Wrote US-31, US-32 and US-33 on November 17 (#202 to #204). (1 h)
- **Implemented US-33 (CI/CD pipeline)** in PR #206, merged November 17. Every PR now runs ESLint, the type check, the tests with at least 80% coverage, a production build and CodeQL, and each merge to `main` uploads the built app. Also wrote `docs/ci-cd.md`. (5 h)
- **Maintenance:** in the same PR, fixed the ESLint errors the pipeline found and the build failing without a `.env` file. (1 h)
- **Implemented US-32 (unit test coverage)** in PR #211, merged November 19. Added tests for the code that didn't have any, and `docs/testing.md`. (2 h)
- Added the demo data script and `docs/seed-data.md` (#212). (2 h)
- **Maintenance:** icons and spacing fixes for the buttons and sidebar (#213). (1 h)
- **Implemented US-31 (AI job matching)**, our second AI feature, in PR #219, which Maher merged on November 23. The new Job matches page suggests open jobs that fit the job seeker's profile (or a resume they pick), says why, and lists the skills they're missing. It uses the AI client from US-24. The same PR updated `docs/ai-setup.md` and moved the sidebar and buttons around. (8 h)
- Wrote acceptance tests #234 to #241, two each for US-16, US-31, US-32 and US-33. (2 h)
- Reviewed and merged Maher's dashboard PRs (#230 and #243) on November 26. (1 h)
- Sprint 4 AI log, in PR #242. (1 h)
- Made the four CI checks (lint and type check, unit tests, build and CodeQL) required on `main`, so a PR can't be merged until they pass (#267, November 30). (0.5 h)
- Added a Validation section to `docs/ai-setup.md` for both AI features: purpose, inputs, prompts, expected output, testing, limits, privacy and failures (#264, PR #273, merged November 30). (1 h)

**Total time spent: 25.5 h**

## Maher Waez

- **Implemented US-29** (home dashboard) in PR #230, which Paul merged on November 26. The Home page displays a personalized dashboard for each role, including application statistics, recent applications, active job postings, upcoming deadlines, items requiring attention and quick actions. Added unit tests and acceptance tests #222 to #227. #220 and #221 were earlier versions of this PR. (15 h)
- **Wrote and implemented US-35** (mobile UI, #228) on November 23. Improved mobile navigation, dashboard layouts, job search controls, notification dropdowns and responsiveness across both light and dark themes. Acceptance test #229. (9 h)
- **Maintenance:** fixed archived job postings appearing in the dashboard's latest applicants list and improved tablet layouts in PR #243, merged November 26. (3 h)
- **Maintenance** (#251): improved the overall user interface in PR #257, including light theme readability, visual consistency across pages, mobile layouts, application progress indicators, profile strength and checklist, personalized dashboard greeting, and Active jobs filtering. Mohamad merged it on November 29. #250 and #254 were earlier versions. (12 h)
- **Maintenance** (#252): implemented company profile deletion with ownership validation, deletion confirmation, protection for companies with associated job postings, and automated tests. Acceptance test #253. (4 h)
- **Maintenance** (#255): implemented visual formatting for job descriptions and requirements, supporting bold, italic, underline, headings and lists without introducing additional dependencies. Acceptance test #256. (5 h)
- **Maintenance** (#258): restored company logos following US-34, improved company profile appearance, corrected logo fallback behavior and updated the relevant automated tests. (3 h)
- Reviewed and merged seven PRs: Paul's #211 to #213 and #219, Mohamad's #215 and #246, and Michael's #249. (2 h)
- Reviewed and merged Paul's AI validation docs (#273) on November 30. (0.5 h)
- Prepared AI logs for US-29, US-35 and maintenance tasks, including UI optimization, company deletion, job posting formatting and company logo improvements. (3 h)
- Performed final integration and regression testing on main, tested authentication and email functionality, and improved demonstration data, including company profiles, job postings, company logos and application rejection messages. Archived an unnecessary test job posting while preserving its associated application. (4 h)

**Total time spent: 60.5 h**

## Michael Derocher

- **Implemented US-23 (searching job seekers)** in PR #249, which Maher merged on November 29. It's on the Recruiters / Job seekers page from US-19: recruiters can search by keyword, desired role and location, and only job seekers with Open to work turned on show up. Unit tests (plus a lint fix that CI caught), acceptance tests #247 and #248, and an AI log. (9 h)
- Approved Mohamad's AI log (#246) and Maher's first UI PR (#250). (0.5 h)

**Total time spent: 9.5 h**

## Kimia Karimiyeganeh

- Took and documented the minutes at both Sprint 4 meetings, November 19 (#232, PR #231) and November 26 (#244, PR #245). (2 h)
- **Maintenance (#233):** added All, Unread and Reminders filters to the notification inbox, with automated tests (PR #265, merged November 30). (1 h)
- **Repository organization (#266):** audited the repository against Sprint 4 Section 5.1, relocated 17 test files from src/ into tests/unit/, corrected imports, updated test discovery commands, excluded the local pnpm cache, and updated testing documentation. Validated all 518 automated tests across 50 test files, coverage thresholds, ESLint, type checking and production build (PR #271, merged November 30). (1.5 h)
- **Coding standards (#266):** established project-wide guidelines for naming, formatting, comments, documentation, testing, branches, commits and pull requests. Created docs/coding-standards.md and updated README documentation links (PR #271). (0.5 h)
- Reviewed and merged US-06 (#207) and Paul’s AI log (#242). (0.5 h)
- Reviewed and approved the Sprint 4 docs, summary report and static analysis write-up (#276). (0.5 h)
- Reviewed Maher’s dashboard PR (#230) and identified an issue involving archived job postings appearing in the latest applicants list. Maher addressed this in PR #243. (0.5 h)
- **Code review strategy (#274):** documented the six review criteria required by Sprint 4 Section 5.2, established the independent review workflow, verified 24 historical pull requests and their review records, distinguished pre-merge and post-merge reviews, created a reusable pull request template, and integrated the review guide with the existing coding standards and README (PR #275, merged November 30). (0.5 h)
- Prepared and submitted the Sprint 4 AI usage log (PR #270, merged November 30). (0.5 h)

**Total time spent: 7.5 h**
