# Sprint 4 - Team Member Contributions

This log is based on our GitHub history (commits, pull requests, reviews and issues) since November 17, and on the Sprint 4 meeting minutes.

## Summary

| Member              | GitHub               | Commits | Merged PRs             | Open PRs | Reviews approved | PRs merged for others | Issues created                       | Time spent |
| ------------------- | -------------------- | ------- | ---------------------- | -------- | ---------------- | --------------------- | ------------------------------------ | ---------- |
| Mohamad Alosta      | @MAlos616            | 37      | 1 (#207)               | 1 (#215) | 1 (#206)         | 1 (#206)              | 7 (#208 to #210, #214, #216 to #218) | ? h        |
| Paul Fourment       | @paulfusa            | 8       | 4 (#206, #211 to #213) | 0        | 0                | 0                     | 3 (#202 to #204)                     | ? h        |
| Maher Waez          | @Maherwaez01         | 0       | 0                      | 0        | 3 (#211 to #213) | 3 (#211 to #213)      | 0                                    | ? h        |
| Michael Derocher    | @MichaelDerocher1551 | 0       | 0                      | 0        | 0                | 0                     | 0                                    | ? h        |
| Kimia Karimiyeganeh | @kimiakarimiy        | 0       | 0                      | 0        | 1 (#207)         | 1 (#207)              | 0                                    | ? h        |

Note: The counts are from November 17 to November 20. Commit counts don't include merge commits, and include commits on branches that are still in review. "PRs merged for others" counts teammates' pull requests that the member merged. Each member fills in their own time spent, in hours, here and next to each activity below. We'll add meeting attendance once we have the first Sprint 4 minutes.

## Mohamad Alosta

- Made the Sprint 4 milestone on November 17 and added US-06, US-09, US-18, US-23 and US-29 to it. Took US-09 (company reviews) over from Maher. (? h)
- **Implemented US-06 (feature suggestions)** in PR #207, which Kimia reviewed and merged on November 19. Job seekers and recruiters can send an idea for a feature, see its status, and delete it as long as it's still New. Also added an admin role, which can only be set from Supabase. Admins get a page to go through the suggestions and change their status or delete them, plus a switch to see the site as a job seeker or as a recruiter. Added 34 unit tests. Wrote acceptance tests #209 and #210. (? h)
- While building US-06, found that anyone could change their own role through Better Auth's update-user API. Fixed it in PR #207, so sign-up only accepts job seeker or recruiter, and the API ignores any role change. (? h)
- **Implemented US-09 (company reviews)** in PR #215, still in review. Job seekers can rate a company from 0 to 5 stars (half stars too) and write one review per company, then edit or delete it on the company page or on a new My reviews page. Jobs show the company's average stars. Recruiters can't write reviews, and only see the ones about their own companies, on a Company reviews page. Added 38 unit tests and wrote acceptance tests #208 and #216. (? h)
- While testing US-09, noticed reviews were going to the recruiter's one company profile instead of the company on the job. Wrote **US-34 (recruiters with several companies, #214)** on November 19 to fix it, and built it in the same PR. Recruiters can now have more than one company, can only post jobs for their own, and renaming a company updates their jobs too. Wrote acceptance tests #217 and #218. (? h)
- Brought the PR #215 branch up to date with `main` and fixed 4 tests from #211 that assumed one company per recruiter. (? h)
- Added the new criteria and tasks to US-06 (#11) and US-09 (#14), and fixed the priority of US-16 (#29). (? h)
- Reviewed, approved and merged Paul's CI/CD pull request (#206) after the production build was fixed. (? h)
- Wrote the Sprint 4 plan, the Sprint 4 task breakdown and this contribution log, and updated the README for Sprint 4. (? h)
- Wrote my Sprint 4 AI log for US-06, US-09 and US-34 (prompts 10 to 12 in `AI_Log/Mohamad_Alosta/`). (? h)

**Total time spent: ? h**

## Paul Fourment

- Wrote US-31 (AI job matching), US-32 (unit test coverage) and US-33 (CI/CD pipeline) on November 17 (#202 to #204). (? h)
- **Implemented US-33 (CI/CD pipeline)** in PR #206, merged November 17. Every pull request now goes through ESLint, the type check, the tests (with at least 80% coverage), a production build and CodeQL, and each merge to `main` uploads the built app. The same PR fixes the ESLint errors the pipeline found and the build failing when there's no `.env`, and adds `docs/ci-cd.md`. (? h)
- **Implemented US-32 (unit test coverage)** in PR #211, merged November 19. It adds tests for the code that had none and `docs/testing.md`. (? h)
- Added a script that fills the database with demo data and wrote `docs/seed-data.md` (PR #212), and added icons and fixed spacing on the buttons and sidebar (PR #213). Both were merged November 19. (? h)
- Started the Sprint 4 AI logs on the `docs/ai-log-pf` branch. (? h)

**Total time spent: ? h**

## Maher Waez

- Reviewed, approved and merged Paul's PRs #211, #212 and #213 on November 19. (? h)
- Started US-29 (personalized home dashboard). No pull request yet. (? h)

**Total time spent: ? h**

## Michael Derocher

- Nothing on GitHub for Sprint 4 yet. Has US-23 (#79, searching job seekers). (? h)

**Total time spent: ? h**

## Kimia Karimiyeganeh

- Reviewed, approved and merged Mohamad's US-06 pull request (#207) on November 19. (? h)
- No Sprint 4 story assigned yet. (? h)

**Total time spent: ? h**
