# Sprint 4 - Team Member Contributions

This log is based on our GitHub history (commits, pull requests, reviews and issues) since November 17, and on the Sprint 4 meeting minutes.

## Summary

| Member | GitHub | Commits | Merged PRs | Open PRs | Reviews approved | PRs merged for others | Issues created | Time spent |
|---|---|---|---|---|---|---|---|---|
| Mohamad Alosta | @MAlos616 | 7 | 0 | 1 (#207) | 1 (#206) | 1 | 2 (#209, #210) | ? h |
| Paul Fourment | @paulfusa | 2 | 1 (#206) | 0 | 0 | 0 | 3 (#202 to #204) | ? h |
| Maher Waez | @Maherwaez01 | 0 | 0 | 0 | 0 | 0 | 0 | ? h |
| Michael Derocher | @MichaelDerocher1551 | 0 | 0 | 0 | 0 | 0 | 0 | ? h |
| Kimia Karimiyeganeh | @kimiakarimiy | 0 | 0 | 0 | 0 | 0 | 0 | ? h |

Note: The counts are from November 17. Commit counts don't include merge commits, and include commits on branches that are still in review. "PRs merged for others" counts teammates' pull requests that the member merged. Each member fills in their own time spent, in hours, here and next to each activity below. We'll add meeting attendance once we have the first Sprint 4 minutes.

## Mohamad Alosta

- Made the Sprint 4 milestone on November 17 and added US-06, US-09, US-18, US-23 and US-29 to it. Took US-09 (company reviews) over from Maher. (? h)
- **Implemented US-06 (feature suggestions)** in PR #207, which is still in review. Job seekers and recruiters can send an idea for a feature, see its status, and delete it as long as it's still New. Also added an admin role, which can only be set from Supabase. Admins get a page to go through the suggestions and change their status or delete them, plus a switch to see the site as a job seeker or as a recruiter. Added 34 unit tests. Wrote acceptance tests #209 and #210. (? h)
- While building US-06, found that anyone could change their own role through Better Auth's update-user API. Fixed it in PR #207, so sign-up only accepts job seeker or recruiter, and the API ignores any role change. (? h)
- Added the new criteria and tasks to US-06 (#11), and fixed the priority of US-16 (#29). (? h)
- Reviewed, approved and merged Paul's CI/CD pull request (#206) after the production build was fixed. (? h)
- Wrote the Sprint 4 plan, the Sprint 4 task breakdown and this contribution log, and updated the README for Sprint 4. (? h)

**Total time spent: ? h**

## Paul Fourment

- Wrote US-31 (AI job matching), US-32 (unit test coverage) and US-33 (CI/CD pipeline) on November 17 (#202 to #204). (? h)
- **Implemented US-33 (CI/CD pipeline)** in PR #206, merged November 17. Every pull request now goes through ESLint, the type check, the tests (with at least 80% coverage), a production build and CodeQL, and each merge to `main` uploads the built app. The same PR fixes the ESLint errors the pipeline found and the build failing when there's no `.env`, and adds `docs/ci-cd.md`. (? h)

**Total time spent: ? h**

## Maher Waez

- Started US-29 (personalized home dashboard). No pull request yet. (? h)

**Total time spent: ? h**

## Michael Derocher

- Nothing on GitHub for Sprint 4 yet. Has US-23 (#79, searching job seekers). (? h)

**Total time spent: ? h**

## Kimia Karimiyeganeh

- Nothing on GitHub for Sprint 4 yet, and no Sprint 4 story assigned yet. (? h)

**Total time spent: ? h**
