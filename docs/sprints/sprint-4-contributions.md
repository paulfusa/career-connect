# Sprint 4 - Team Member Contributions

This log is based on our GitHub history (commits, pull requests, reviews and issues) since November 17, the day after the last Sprint 3 docs were merged, and on the Sprint 4 meeting minutes.

## Summary

| Member | GitHub | Commits | Merged PRs | Open PRs | Reviews approved | PRs merged for others | Issues created | Time spent |
|---|---|---|---|---|---|---|---|---|
| Mohamad Alosta | @MAlos616 | 7 | 0 | 1 (#207) | 1 (#206) | 1 | 0 | ? h |
| Paul Fourment | @paulfusa | 2 | 1 (#206) | 0 | 0 | 0 | 3 (#202 to #204) | ? h |
| Maher Waez | @Maherwaez01 | 0 | 0 | 0 | 0 | 0 | 0 | ? h |
| Michael Derocher | @MichaelDerocher1551 | 0 | 0 | 0 | 0 | 0 | 0 | ? h |
| Kimia Karimiyeganeh | @kimiakarimiy | 0 | 0 | 0 | 0 | 0 | 0 | ? h |

Note: The counts are from November 18. Commit counts don't include merge commits, and include commits on branches that are still in review. "PRs merged for others" counts teammates' pull requests that the member merged. Each member fills in their own time spent, in hours, here and next to each activity below. Meeting attendance gets added with the first Sprint 4 minutes.

## Mohamad Alosta

- Made the Sprint 4 milestone on November 17 and put US-06, US-09, US-18, US-23 and US-29 in it. Took over US-09 (company reviews) from Maher. (? h)
- **Implemented US-06 (feature suggestions)** in PR #207, still in review. Job seekers and recruiters can send a feature idea, follow its status and delete it while it's still New. Admins, a new role that can only be given from Supabase, review the ideas on their own page, set a status or delete them, and can switch between the job seeker and recruiter views. Added 34 unit tests. (? h)
- Found and fixed a security problem while building US-06: anyone could change their own role through Better Auth's update-user API. Sign-up now only accepts job seeker or recruiter, and role changes through the API are ignored (PR #207). (? h)
- Added the new criteria and tasks to US-06 (#11), and fixed US-16's priority in #29. (? h)
- Reviewed, approved and merged Paul's CI/CD pull request (#206) once the production build was fixed. (? h)
- Wrote the Sprint 4 plan, the Sprint 4 task breakdown and this contribution log, and updated the README for Sprint 4. (? h)

**Total time spent: ? h**

## Paul Fourment

- Wrote US-31 (AI job matching), US-32 (unit test coverage) and US-33 (CI/CD pipeline) on November 17 (#202 to #204). (? h)
- **Implemented US-33 (CI/CD pipeline)** in PR #206, merged November 17. Every pull request now runs ESLint, the type check, the tests with an 80% coverage minimum and a production build, plus CodeQL static analysis, and every merge to `main` publishes the built app. He also fixed the ESLint problems it found and the build failing without a `.env`, and wrote `docs/ci-cd.md`. (? h)

**Total time spent: ? h**

## Maher Waez

- Working on US-29 (personalized home dashboard), with no pull request yet. (? h)

**Total time spent: ? h**

## Michael Derocher

- No Sprint 4 work on GitHub yet. US-23 (#79, searching job seekers) is his. (? h)

**Total time spent: ? h**

## Kimia Karimiyeganeh

- No Sprint 4 work on GitHub yet, and no Sprint 4 story yet. (? h)

**Total time spent: ? h**
