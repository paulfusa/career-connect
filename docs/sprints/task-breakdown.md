# Task Breakdown

Every user story is a GitHub issue, and the tasks below are copied from its **Tasks** section.
Whoever owns a story owns its tasks, unless a task names someone else.

**Legend**
- **Priority:** High / Medium / Low
- **Status:** Completed, In Review, In Progress or Not Started

## Summary by Member

| Member | GitHub | Sprint 1 Stories | Sprint 2 Stories | Sprint 3 Stories | Sprint 4 Stories | Sprint 1 Tasks | Sprint 2 Tasks | Sprint 3 Tasks | Sprint 4 Tasks |
|---|---|---|---|---|---|---|---|---|---|
| Paul Fourment | @paulfusa | US-01, US-02, US-16, US-04 | US-10, US-11 | US-24 | US-31, US-32, US-33 | T4, T5 | T12, T14 | T19, T20, T21, T24 | T29, T30, T31, T33, T34, T35 |
| Mohamad Alosta | @MAlos616 | - | US-03, US-05, US-14, US-15 (15.1) | US-28, US-19 | US-06, US-09, US-34 | T1, T2, T3, T4, T5, T6, T7, T8 | T9, T10, T11, T12, T13, T14, T15, T16 | T17 to T20, T22 to T25 | T26, T27, T29, T30, T35, T36 |
| Kimia Karimiyeganeh | @kimiakarimiy | - | US-20 | US-26 | - | T5 | T12, T14 | T19, T20, T24 | T28, T29, T32, T35, T37 |
| Maher Waez | @Maherwaez01 | - | US-07, US-08, US-17, US-15 (15.2 to 15.5) | US-27, US-21 | US-29, US-35, US-18 (dropped) | T5 | T12, T14 | T19, T20, T24 | T29, T30, T35 |
| Michael Derocher | @MichaelDerocher1551 | - | US-12, US-13 | US-25, US-30 | US-23 | T5 | T12, T14 | T19, T20, T24 | T29, T30, T35 |
| Andrew Rowe (dropped the course) | @an-rowe54 | - | - | - | - | T5 | - | - | - |

Some stories changed hands during Sprint 2. US-05 and US-14 went from Michael to Mohamad, US-12 and US-13 from Andrew to Michael, and US-10 and US-11 from Kimia to Paul. US-15 was split: Mohamad built the application table (15.1) and Maher built the rest (15.2 to 15.5), including the job seeker side that Michael was first assigned. Andrew Rowe dropped the course during Sprint 2, and Maher took over US-21.

In Sprint 3, US-19 went from Kimia to Mohamad and US-22 from Paul to Kimia. The AI feature (#91) became US-24. US-30 came in on November 15, and Michael took it. Maher's US-29 was briefly in Sprint 3 too.

In Sprint 4, US-09 went from Maher to Mohamad, and Paul wrote US-31, US-32 and US-33 on November 17. Paul did US-32 in PR #211, since nobody had it. Mohamad wrote US-34 on November 19, after testing US-09. Maher wrote US-35 on November 23. Kimia didn't take a Sprint 4 story, and did the minutes, the maintenance work and the repo cleanup instead. US-18 got dropped for good.

US-22 (messaging) was Kimia's, but it got taken out of the backlog at the end of Sprint 4 and its issue (#81) was deleted.

## Sprint 1 Documentation Tasks

| ID | Task | Type | Owner | Priority | Due | Status |
|---|---|---|---|---|---|---|
| T1 | Sprint 1 work plan (backlog, priorities, risks, effort estimation, capacity) | Task | Mohamad | High | Sep 27 | Completed |
| T2 | Detailed log of each team member's contribution | Task | Mohamad | High | Sep 27 | Completed |
| T3 | Team process definition (workflow, branching, PR process, code review, Definition of Ready, Definition of Done) | Task | Mohamad | High | Sep 27 | Completed |
| T4 | README setup instructions and GitHub repo link | Task | Mohamad and Paul | High | Sep 28 | Completed |
| T5 | AI Usage Log PDF in `AI_Log/<Name>/` | Task | Everyone | High | Sep 27 | Completed |
| T6 | "Team-Generated-stories" section | Task | Mohamad | High | Sep 28 | Completed |
| T7 | Meeting minutes folder and cleanup of empty issues #2 | Task | Mohamad | Low | Sep 27 | Completed |
| T8 | Sprint 1 submission document (cover page, README, repo link) | Task | Mohamad | High | Sep 27 | Completed |

## Sprint 1 - Completed User Stories (Demo)

Each heading is written as **Title - Priority - Assignee - Sprint**.

### US-01: Account registration (#5) - High - Paul - Sprint 1
| Task | Description | Owner | Status |
|---|---|---|---|
| 1.1 | Choose the database/auth approach and design the `users` schema (id, email, password hash, role, created_at) | Paul | Completed |
| 1.2 | Implement the signup endpoint/form action with server-side validation and password hashing | Paul | Completed |
| 1.3 | Build the registration page UI in SvelteKit with client-side validation | Paul | Completed |
| 1.4 | Write tests for valid signup, duplicate email, and weak password | Paul | Completed |

Acceptance tests: #153, #154.

### US-02: Login and logout (#6) - High - Paul - Sprint 1
| Task | Description | Owner | Status |
|---|---|---|---|
| 2.1 | Implement session handling (e.g. in `hooks.server.ts`) | Paul | Completed |
| 2.2 | Build the login page and logout action | Paul | Completed |
| 2.3 | Add route guards for authenticated pages and role-based pages | Paul | Completed |
| 2.4 | Write tests for login success, login failure, and protected-route redirects | Paul | Completed |

Acceptance tests: #155, #156.

### US-16: First-login onboarding (#29) - Medium - Paul - Sprint 1
| Task | Description | Owner | Status |
|---|---|---|---|
| 16.1 | Add the onboarding columns to user (SQL for Supabase) | Paul | Completed |
| 16.2 | Build the modal UI (native `<dialog>`, keyboard-accessible, glass style) | Paul | Completed |
| 16.3 | Add the save and skip form actions | Paul | Completed |
| 16.4 | Show the saved answers on the home page and test that the modal only appears once | Paul | Completed |

### US-04: Profile Management (#9) - High - Paul - Sprint 1
| Task | Description | Owner | Status |
|---|---|---|---|
| 4.1 | Design a profile database table linked to the user account | Paul | Completed |
| 4.2 | Implement loading and updating the signed-in user’s profile | Paul | Completed |
| 4.3 | Build the profile view and edit form | Paul | Completed |
| 4.4 | Test saving, validation, and access control | Paul | Completed |

Acceptance tests: #157, #158.

## Sprint 2 Documentation and Setup Tasks

| ID | Task | Type | Owner | Priority | Due | Status |
|---|---|---|---|---|---|---|
| T9 | Sprint 2 meeting minutes, October 1 (#83) | Task | Mohamad | Medium | Oct 2 | Completed |
| T10 | Sprint 2 meeting minutes, October 8 (#94) | Task | Mohamad | Medium | Oct 9 | Completed |
| T11 | CI pipeline that runs the type check and tests on every PR (#102) | Task | Mohamad | High | Oct 15 | Completed |
| T12 | Acceptance tests, at least two per Sprint 1 and Sprint 2 user story (#103) | Task | Everyone | High | Oct 22 | In Progress |
| T13 | Sprint 2 plan, task breakdown and contribution log (#104) | Task | Mohamad | High | Oct 24 | Completed |
| T14 | Sprint 2 AI usage logs (#105) | Task | Everyone | High | Oct 25 | Completed |
| T15 | Sprint 2 summary report (#106) | Task | Mohamad | High | Oct 25 | Completed |
| T16 | Sprint 2 meeting minutes, October 22 (#120) | Task | Mohamad | Medium | Oct 23 | Completed |

## Sprint 2 - User Stories

Each heading is written as **Title - Priority - Assignee - Sprint**.

### US-08: Account email verification (#13) - High - Maher - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 8.1 | Send a verification email after registration | Maher | Completed |
| 8.2 | Store whether the user's email is verified | Maher | Completed |
| 8.3 | Block application access for unverified users | Maher | Completed |
| 8.4 | Allow verification links to activate accounts | Maher | Completed |
| 8.5 | Add a resend verification option | Maher | Completed |
| 8.6 | Test verified and unverified accounts access | Maher | Completed |

Acceptance tests: #140, #141.

### US-10: Resume Upload (#15) - High - Paul - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 10.1 | Create resume database/storage model | Paul | Completed |
| 10.2 | Implement resume upload API | Paul | Completed |
| 10.3 | Build resume upload UI | Paul | Completed |
| 10.4 | Validate file type and size | Paul | Completed |

Acceptance tests: #134, #135.

### US-11: Resume Management (#16) - High - Paul - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 11.1 | Create resume list page | Paul | Completed |
| 11.2 | Implement resume replacement feature | Paul | Completed |
| 11.3 | Implement resume deletion feature | Paul | Completed |
| 11.4 | Add confirmation dialog for deletion | Paul | Completed |

Acceptance tests: #136, #137.

### US-12: Recruiter Job Posting Creation (#17) - High - Michael - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 12.1 | Design job posting schema | Michael | Completed |
| 12.2 | Build job creation form | Michael | Completed |
| 12.3 | Create backend API | Michael | Completed |
| 12.4 | Add input validation | Michael | Completed |

Acceptance tests: #149, #150.

### US-13: Recruiter Job Posting Management (#18) - High - Michael - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 13.1 | Implement edit functionality | Michael | Completed |
| 13.2 | Implement delete functionality | Michael | Completed |
| 13.3 | Add authorization checks | Michael | Completed |
| 13.4 | Write tests | Michael | Completed |

Acceptance tests: #151, #152.

### US-17: Forgot password (#90) - Medium - Maher - Sprint 2
Done in PR #96: the forgot-password and reset-password pages, the email with the reset code, and tests. The issue doesn't have separate tasks yet. Acceptance tests: #144, #145, #146.

### US-05: Browse and view job offers (#10) - High - Mohamad - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 5.1 | Retrieve published job postings and their application status | Mohamad | Completed |
| 5.2 | Build the job offers list with a visible status for each job | Mohamad | Completed |
| 5.3 | Build the job details page | Mohamad | Completed |
| 5.4 | Calculate and display the acceptance rate if final application decisions were made | Mohamad | Completed |
| 5.5 | Prevent new applications when a job is not Open | Mohamad | Completed |
| 5.6 | Test open, closed, unpublished, and no decision taken features | Mohamad | Completed |

Status: Completed. Most of it went in with PR #100 on October 17, and the acceptance rate (5.4) came later with US-03 in PR #123. Acceptance tests: #108, #109.

### US-14: Job Search Filters (#19) - High - Mohamad - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 14.1 | Implement search API | Mohamad | Completed |
| 14.2 | Add filter UI components | Mohamad | Completed |
| 14.3 | Create database queries | Mohamad | Completed |
| 14.4 | Write integration tests | Mohamad | Completed (unit tests and acceptance tests #110, #111) |

Status: Completed, merged on October 17 in PR #116. Acceptance tests: #110, #111.

### US-15: Apply for a Job (#20) - High - Mohamad, Maher - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 15.1 | Create application model | Mohamad | Completed |
| 15.2 | Implement apply button workflow | Maher | Completed |
| 15.3 | Link resumes to applications | Maher | Completed |
| 15.4 | Create success notification | Maher | Completed |
| 15.5 | Display applications to the recruiter who owns the posting, with links to the applicants' resumes | Maher | Completed |

Status: Completed. Maher's PR #118 was merged on October 22. After testing it, Mohamad fixed the success message, blocked applying after the deadline and added the withdraw messages (PR #123). Acceptance tests: #128, #142, #143.

### US-20: Application Status Tracking (#107) - High - Kimia - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 20.1 | Add a status column to the application table, starting at Applied | Kimia | Completed |
| 20.2 | Add a status control to the recruiter's list of applications for a posting | Kimia | Completed |
| 20.3 | Allow only the recruiter who owns the posting to change the status | Kimia | Completed |
| 20.4 | Build the job seeker's "My applications" page | Kimia | Completed |
| 20.5 | Test status changes, permissions, and the My applications page | Kimia | Completed |

Status: Completed with PR #122 on October 25. Offered and Rejected are set by US-03 when the recruiter sends a decision (PR #123). Acceptance tests: #131, #132.

### US-07: Recruiter company profile (#12) - High - Maher - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 7.1 | Create a company profile table | Maher | Completed |
| 7.2 | build a company profile form | Maher | Completed |
| 7.3 | Add edit functionality | Maher | Completed |
| 7.4 | Display company details on job postings | Maher | Completed |
| 7.5 | Test recruiter permissions | Maher | Completed |

Acceptance tests: #138, #139.

### US-03: Clear Application Outcome Message (#8) - High - Mohamad - Sprint 2
| Task | Description | Owner | Status |
|---|---|---|---|
| 3.1 | Design and store outcome messages linked to applications | Mohamad | Completed |
| 3.2 | Build the offer or rejection form that displays a mandatory detailed response from the recruiter | Mohamad | Completed |
| 3.3 | Display the message and notification to the applicant | Mohamad | Completed |
| 3.4 | Add a reminder to remind recruiters to respond to pending applications | Mohamad | Completed |
| 3.5 | Test authorization, matching status, and delivery features | Mohamad | Completed |

Status: Completed in PR #123. Acceptance tests: #126, #127.

## Sprint 3 Documentation and Setup Tasks

| ID | Task | Type | Owner | Priority | Due | Status |
|---|---|---|---|---|---|---|
| T17 | Sprint 3 meeting minutes, November 5 (#159) | Task | Mohamad | Medium | Nov 6 | Completed |
| T18 | Sprint 3 meeting minutes, November 12 (#164) | Task | Mohamad | Medium | Nov 13 | Completed |
| T19 | Sprint 3 acceptance tests, two per story (#162) | Task | Everyone | High | Nov 15 | In Progress |
| T20 | Unit tests for every Sprint 3 story, running in CI | Task | Everyone | High | Nov 15 | Completed |
| T21 | GitHub project board for the backlog and Sprint 3 | Task | Paul | High | Nov 14 | Completed |
| T22 | Sprint 3 plan, task breakdown and contribution log (#168) | Task | Mohamad | High | Nov 15 | Completed |
| T23 | Update the README for Sprint 3 | Task | Mohamad | Medium | Nov 15 | Completed |
| T24 | Sprint 3 AI usage logs (#169) | Task | Everyone | High | Nov 16 | Completed |
| T25 | Sprint 3 summary report, one page (#170) | Task | Mohamad | High | Nov 16 | Completed |

## Sprint 3 - User Stories

Each heading is written as **Title - Priority - Assignee - Sprint**.

### US-24: Resume AI Autofill & Review (#91) - High - Paul - Sprint 3
| Task | Description | Owner | Status |
|---|---|---|---|
| 24.1 | Build the AI client (local Ollama or a free hosted tier, chosen in `.env`) and write the setup steps for the team | Paul | Completed |
| 24.2 | Get the text out of uploaded PDF resumes | Paul | Completed |
| 24.3 | Build the AI resume review, which can be tailored to a job posting and is saved per resume | Paul | Completed |
| 24.4 | Fill in the profile from a resume, with a checklist before anything is added | Paul | Completed |
| 24.5 | Write tests for the AI client, the checks on what the AI returns and the import rules | Paul | Completed |

This is our AI feature. Paul built it on the `feature/ai-resume` branch, and it was merged in PR #176 on November 14. We finish it in Sprint 4. The tasks only got added to the issue on November 15. Acceptance tests: #192, #193.

### US-25: Application Analytics and History Dashboard (#160) - High - Michael - Sprint 3
| Task | Description | Owner | Status |
|---|---|---|---|
| 25.1 | Get the signed-in job seeker's applications with their job and company details | Michael | Completed |
| 25.2 | Build a page with the application history and current statuses | Michael | Completed |
| 25.3 | Show the status breakdown and a chart of applications sent over time | Michael | Completed |
| 25.4 | Test the history and numbers, access control, and the empty page | Michael | Completed |

Status: Completed. Michael's PR #173 was merged on November 14. Acceptance tests: #171, #172.

### US-26: Notifications and Reminders (#161) - High - Kimia - Sprint 3
| Task | Description | Owner | Status |
|---|---|---|---|
| 26.1 | Design the notification table | Kimia | Completed |
| 26.2 | Create, load and mark notifications as read on the server | Kimia | Completed |
| 26.3 | Notify recruiters about new applications | Kimia | Completed |
| 26.4 | Notify applicants about status changes and interview invitations | Kimia | Completed |
| 26.5 | Notify applicants about offers and rejections | Kimia | Completed |
| 26.6 | Remind users about upcoming deadlines | Kimia | Completed |
| 26.7 | Remind recruiters about applications waiting for an answer | Kimia | Completed |
| 26.8 | Build the notification bell and inbox | Kimia | Completed |
| 26.9 | Write the acceptance tests and unit tests | Kimia | Completed |

Status: Completed in PR #167 (merged November 14), and Kimia closed the issue on November 16. For 26.7 we used the reminder from US-03, so recruiters see applications that have waited too long on their applicants page, not in the notification inbox. Acceptance tests: #196, #197.

### US-27: Job Offer Emails (#163) - High - Maher - Sprint 3
| Task | Description | Owner | Status |
|---|---|---|---|
| 27.1 | Write the job offer email: congratulations and a link to the application, with no offer details | Maher | Completed |
| 27.2 | Send the email to the applicant's registered address when the recruiter sends an offer | Maher | Completed |
| 27.3 | Send no email for rejections, and never a second one for the same offer | Maher | Completed |
| 27.4 | Keep the offer saved even if the email fails to send | Maher | Completed |
| 27.5 | Write unit tests for the email and the sending rules | Maher | Completed |
| 27.6 | Write the acceptance test | Maher | Completed |

Status: Completed in PR #165, merged November 12. When a recruiter sends an offer, the applicant gets an email with a link to see it on CareerConnect. The tasks were added to the issue on November 15, based on what PR #165 built. Acceptance test: #186.

### US-28: Job Filter Additions (#166) - Medium - Mohamad - Sprint 3
| Task | Description | Owner | Status |
|---|---|---|---|
| 28.1 | Read the new filters and sort option from the URL and ignore bad values | Mohamad | Completed |
| 28.2 | Add the new filters and sort options to the job list query | Mohamad | Completed |
| 28.3 | Add the new fields to the search form | Mohamad | Completed |
| 28.4 | Add company and city suggestions to the search form | Mohamad | Completed |
| 28.5 | Write unit tests for the new filters and run them in CI | Mohamad | Completed |
| 28.6 | Write the acceptance tests | Mohamad | Completed |

It builds on US-14, so it's a sub-issue of #19.

Status: Completed in PR #175, merged November 14. A small fix for long words with no spaces, which used to run past the edge of their boxes, went in right after it in PR #177. Acceptance tests: #180, #181.

### US-19: Recruiters And Job Seekers can Follow Each Other (#80) - Low - Mohamad - Sprint 3
| Task | Description | Owner | Status |
|---|---|---|---|
| 19.1 | Create a follow table (follower, followed user, date) | Mohamad | Completed |
| 19.2 | Add the Follow / Unfollow button to profile pages | Mohamad | Completed |
| 19.3 | Build the Following page | Mohamad | Completed |
| 19.4 | Add a "From people I follow" filter to the job list | Mohamad | Completed |
| 19.5 | Test following, unfollowing, and the duplicate and self-follow rules | Mohamad | Completed |
| 19.6 | Build the Recruiters / Job seekers page with a search | Mohamad | Completed |
| 19.7 | Show profile photos on job postings and the applicants list, linked to the profile | Mohamad | Completed |
| 19.8 | Write the acceptance tests | Mohamad | Completed |

Status: Completed, merged on November 14 in PR #174. Acceptance tests: #178, #179.

### US-21: Dark Mode (#82) - Low - Maher - Sprint 3
| Task | Description | Owner | Status |
|---|---|---|---|
| 21.1 | Define dark versions of the app's colours | Maher | Completed |
| 21.2 | Add the theme toggle to the navigation bar | Maher | Completed |
| 21.3 | Save the user's choice and apply it when a page loads | Maher | Completed |
| 21.4 | Check every page in both themes for readability | Maher | Completed |

Status: Completed in PR #183, merged November 15. The Light, Dark and System choice went on the Settings page instead of the navigation bar, and it's saved in the browser. Acceptance test: #185.

### US-30: Archive Postings and Filter Applications (#188) - High - Michael - Sprint 3
| Task | Description | Owner | Status |
|---|---|---|---|
| 30.1 | Add an archived flag to job postings | Michael | Completed |
| 30.2 | Add Archive and Unarchive buttons to the recruiter's postings | Michael | Completed |
| 30.3 | Hide archived postings from job seekers and block new applications to them | Michael | Completed |
| 30.4 | Add an Active / Archived switch and the number of applications to "Your postings" | Michael | Completed |
| 30.5 | Add the status and date filters to the applicants page | Michael | Completed |
| 30.6 | Write unit tests and run them in CI | Michael | Completed |
| 30.7 | Write the acceptance tests | Michael | Completed |

It's a sub-story of US-13 (#18) for the parts of feature 1 we didn't have yet. Status: Completed. Michael's PR #191 was merged on November 15, the same day the story was written. Recruiters can filter a posting's applications by status and by when they were sent (last 7 days, last 30 days or any time). Acceptance tests: #189, #190.

## Sprint 4 Documentation and Setup Tasks

| ID | Task | Type | Owner | Priority | Due | Status |
|---|---|---|---|---|---|---|
| T26 | Sprint 4 plan, task breakdown and contribution log (#259) | Task | Mohamad | High | Nov 22 | Completed |
| T27 | Update the README for Sprint 4 (#262) | Task | Mohamad | Medium | Nov 22 | Completed |
| T28 | Sprint 4 meeting minutes, November 19 (#232) and November 26 (#244) | Task | Kimia | Medium | Every meeting | Completed |
| T29 | Acceptance tests, at least one per Sprint 4 story (#269) | Task | Everyone | High | Nov 29 | Completed |
| T30 | Write down and fix what ESLint and CodeQL find, and link the fixes to the reports (#268) | Task | Mohamad, Paul, Maher, Michael | High | Nov 29 | Completed |
| T31 | Turn on branch protection for `main`, with required checks and one review (#267) | Task | Paul | High | Nov 20 | Completed |
| T32 | Clean up the repo and write the coding standards (#266) | Task | Kimia | Medium | Nov 29 | Completed |
| T33 | AI feature validation docs for US-24 and US-31 (#264) | Task | Paul | High | Nov 29 | Completed |
| T34 | GitHub project board for Sprint 4 (#263) | Task | Paul | High | Nov 18 | Completed |
| T35 | Sprint 4 AI usage logs (#260) | Task | Everyone | High | Nov 30 | Completed |
| T36 | Sprint 4 summary report (#261) | Task | Mohamad | High | Nov 30 | Completed |
| T37 | Code review guide and PR template (#274) | Task | Kimia | - | Nov 30 | Completed |

Kimia ended up taking the minutes at both meetings (PRs #231 and #245), so T28 is hers now. Every story we finished has at least one acceptance test. `main` needs a PR with one approval, and on November 30 Paul made the four CI checks required too (lint and type check, unit tests, build and CodeQL), which finished T31. Paul finished T33 in PR #273 with a Validation section in `docs/ai-setup.md` for both AI features. All five Sprint 4 AI logs are on `main` now (Kimia's went in last, in PR #270). The tasks that didn't have an issue got one on November 30 (#261 to #264 and #266 to #269). T32 was assigned to Mohamad and Kimia, and Kimia ended up doing it in PR #271, moving the last 17 tests from `src/` to `tests/unit/` and writing `docs/coding-standards.md`. For T30, Mohamad wrote `docs/static-analysis.md` with what ESLint found and the commits that fixed it. CodeQL never raised an alert. Kimia took T37 on November 30 (#274) and finished it in PR #275. It writes down how we review PRs and who reviewed each one this sprint, and adds a PR template with a checklist for the reviewer.

## Sprint 4 - Maintenance

Fixes and improvements to things we already had. Most of them have their own issue.

| Issue | Task | Owner | PR | Status |
|---|---|---|---|---|
| - | Recruiter dashboard still listed applicants from archived postings, and the tablet layout was off | Maher | #243 | Completed |
| #251 | UI cleanup: light theme, more consistent pages, mobile fixes, progress bar, profile strength checklist, dashboard greeting, Active jobs filter | Maher | #257 | Completed |
| #252 | Delete a company that has no jobs (acceptance test #253) | Maher | #257 | Completed |
| #255 | Formatting in job descriptions and requirements (acceptance test #256) | Maher | #257 | Completed |
| #258 | Company logos after US-34 | Maher | #257 | Completed |
| #233 | All, Unread and Reminders filters in the notification inbox | Kimia | #265 | Completed |
| - | Users could change their own role through Better Auth's API | Mohamad | #207 | Completed |
| - | ESLint errors from the new pipeline, and the build failing without a `.env` | Paul | #206 | Completed |
| - | Button icons and spacing | Paul | #213 | Completed |
| - | 4 tests from #211 that expected one company per recruiter | Mohamad | #215 | Completed |

Kimia's filters were merged in PR #265 on November 30.

## Sprint 4 - User Stories

Each heading is written as **Title - Priority - Assignee - Sprint**.

### US-33: CI/CD Pipeline (#204) - High - Paul - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 33.1 | Add the lint, coverage and build steps to the CI workflow | Paul | Completed |
| 33.2 | Turn on branch protection for `main` with the required checks | Paul | Completed |
| 33.3 | Deploy every merge to `main` automatically, with a preview for each pull request | Paul | Not planned |

Status: Completed. PR #206 was merged on November 17, and now every pull request runs ESLint, the type check, the tests with at least 80% coverage, CodeQL and a production build (see `docs/ci-cd.md`). We don't have hosting, so instead of a real deploy, each merge to `main` uploads the built app as a download. `main` is protected now, but the checks still aren't required (T31). The issue numbers these tasks 34.1 to 34.3 by mistake. Acceptance tests: #240, #241.

### US-32: Unit Test Coverage for All Code (#203) - High - Paul - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 32.1 | Add the coverage script and record the starting coverage of each file | Paul | Completed |
| 32.2 | Fix or remove the old tests, and make sure `pnpm test` runs every test file | Paul | Completed |
| 32.3 | Add unit tests for the server code and form actions that don't have any | Paul | Completed |
| 32.4 | Agree on a coverage target and reach it | Paul | Completed |

Status: Completed. PR #206 added `pnpm test:coverage`, and CI fails if lines or branches go under 80%. Paul's PR #211, merged November 19, added tests for everything that didn't have any, made `pnpm test` also run the tests in `src/`, and added `docs/testing.md`. The issue numbers these tasks 33.1 to 33.4 by mistake. Acceptance tests: #238, #239.

### US-31: AI Job Matching Suggestions (#202) - High - Paul - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 31.1 | Get the job seeker's profile and chosen resume, and the open job postings to match against | Paul | Completed |
| 31.2 | Do the matching with the AI client from US-24, and check its answer (only real job ids, levels from a fixed list) | Paul | Completed |
| 31.3 | Save the suggestions for each job seeker and let them refresh | Paul | Completed |
| 31.4 | Build the suggestions page with match levels, reasons, missing skills and links to each job | Paul | Completed |
| 31.5 | Write the acceptance tests and unit tests | Paul | Completed |

This is our second AI feature. Sprint 4 needs at least two. Status: Completed in PR #219 (merged November 23). It's a new Job matches page. The AI only sees open jobs you haven't applied to, and never your name, email or phone. Matches get checked again when you open the page, so closed jobs drop off. Acceptance tests: #236, #237.

### US-06: Submit Feature Suggestion (#11) - Low - Mohamad - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 6.1 | Create a form for suggested features | Mohamad | Completed |
| 6.2 | Store each suggestion with its submission date and user | Mohamad | Completed |
| 6.3 | Show confirmation after submission | Mohamad | Completed |
| 6.4 | Create a way for the team to review suggestions | Mohamad | Completed |
| 6.5 | Test form validation and permission for accessing submitted suggestions | Mohamad | Completed |
| 6.6 | Add an admin role that can only be given from Supabase | Mohamad | Completed |
| 6.7 | Add the View as switch for admins | Mohamad | Completed |
| 6.8 | Let users delete their own New suggestions, and admins delete any suggestion | Mohamad | Completed |
| 6.9 | Write the acceptance tests | Mohamad | Completed |

Status: Completed. Kimia reviewed and merged PR #207 on November 19. Tasks 6.6 to 6.8 were added to #11 on November 17, when we realized someone had to be able to review the suggestions. While adding the admin role we found that anyone could change their own role through Better Auth's API, so the PR fixes that too. Acceptance tests: #209, #210.

### US-29: Personalized Home Dashboard (#184) - No priority yet - Maher - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 29.1 | Show a dashboard on the Home page that depends on the user's role | Maher | Completed |
| 29.2 | Get the dashboard numbers and recent activity from the database | Maher | Completed |
| 29.3 | Build shared pieces for the stat cards, recent applications and quick actions | Maher | Completed |
| 29.4 | Build the job seeker dashboard: application numbers, recent applications and links | Maher | Completed |
| 29.5 | Build the recruiter dashboard: posting numbers, new applicants and applications waiting for review | Maher | Completed |
| 29.6 | Add a section for things that need attention, like waiting applications and close deadlines | Maher | Completed |
| 29.7 | Add quick-action buttons that lead to the rest of the site | Maher | Completed |
| 29.8 | Show messages for empty, loading and error states | Maher | Completed |
| 29.9 | Make it work in light and dark mode and on small screens | Maher | Completed |
| 29.10 | Keep onboarding working, and only show each user their own data | Maher | Completed |
| 29.11 | Test the numbers, recent activity, links, access rules, empty states, screen sizes and themes | Maher | Completed |

Status: Completed in PR #230, merged November 26 (#220 and #221 were earlier versions). Kimia spotted in a review that the latest applicants list still showed archived postings, and Maher fixed it right after in #243. Acceptance tests: #222 to #227.

### US-35: Mobile UI Optimization (#228) - No priority yet - Maher - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 35.1 | Make the dashboard and its stat cards fit on a phone | Maher | Completed |
| 35.2 | Fix the latest applications list on mobile | Maher | Completed |
| 35.3 | Make Attention required and Quick actions fit small screens | Maher | Completed |
| 35.4 | Check the dashboard buttons and links work on mobile | Maher | Completed |
| 35.5 | Check it in light and dark mode, and keep the desktop layout the same | Maher | Completed |

Status: Completed. Maher wrote it on November 23 and did it in the US-29 PR (#230). On the issue the tasks are just called Task 1 to 5. Acceptance test: #229.

### US-18: Recruiter Verification and Approval (#97) - Medium - Maher - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 18.1 | Create a database table to store recruiter verification requests and their status | Maher | Dropped |
| 18.2 | Add a Request Verification button to recruiter profiles | Maher | Dropped |
| 18.3 | Create an admin-only Verification Requests section with a pending request counter | Maher | Dropped |
| 18.4 | Allow admins to open and review recruiter profiles from the requests list | Maher | Dropped |
| 18.5 | Implement Approve and Reject functionality with appropriate access restrictions | Maher | Dropped |
| 18.6 | Display a blue verified badge on approved recruiter profiles | Maher | Dropped |
| 18.7 | Allow recruiters to view their status and resubmit rejected requests | Maher | Dropped |
| 18.8 | Test verification requests, approval, rejection, database updates, and authorization | Maher | Dropped |

Status: Dropped. We didn't get to it in Sprint 4, and we're not going to build it later either. It needs a new table for the requests, and we don't want to keep changing the database everyone uses.

### US-23: Search Job Seekers as Recruiter (#79) - Low - Michael - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 23.1 | Write the search query over job seeker profiles | Michael | Completed |
| 23.2 | Build the candidate search page and form | Michael | Completed |
| 23.3 | Restrict the page to recruiters | Michael | Completed |
| 23.4 | Test the filters, the Open to work rule, and access control | Michael | Completed |

Status: Completed in PR #249 (merged November 29). Michael put the search on the Recruiters / Job seekers page from US-19 instead of making a new page. Recruiters search by keyword, desired role and location, and only people with Open to work turned on show up. Acceptance tests: #247, #248.

### US-09: Company Reviews (#14) - Low - Mohamad - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 9.1 | Create a company reviews table in the database | Mohamad | Completed |
| 9.2 | Create a form for submitting reviews | Mohamad | Completed |
| 9.3 | Display reviews on the company page | Mohamad | Completed |
| 9.4 | Calculate and display the average rating | Mohamad | Completed |
| 9.5 | Allow users to edit or delete their own reviews | Mohamad | Completed |
| 9.6 | Test review submission, ownership, and validation | Mohamad | Completed |
| 9.7 | Show the company's stars on job postings, half stars included | Mohamad | Completed |
| 9.8 | Add a My reviews page where job seekers can edit or delete their reviews | Mohamad | Completed |
| 9.9 | Write the acceptance tests | Mohamad | Completed |
| 9.10 | Let recruiters see only their own companies' reviews on a Company reviews page | Mohamad | Completed |
| 9.11 | Save reviews under the company on the job, not the recruiter's profile | Mohamad | Completed |

Status: Completed in PR #215 with US-34, merged November 22. Tasks 9.7 to 9.11 were added after testing it. Ratings go from 0 to 5 in half stars, and only job seekers can write reviews. Acceptance tests: #208, #216.

### US-34: Recruiters with Several Companies (#214) - Low - Mohamad - Sprint 4
| Task | Description | Owner | Status |
|---|---|---|---|
| 34.1 | Allow several company profiles per recruiter | Mohamad | Completed |
| 34.2 | Create profiles for the companies on old jobs | Mohamad | Completed |
| 34.3 | Show all your companies on Company Profile, with Add and Edit | Mohamad | Completed |
| 34.4 | Pick the company from a list of your companies when posting a job | Mohamad | Completed |
| 34.5 | Rename the company on your jobs and fix the About box | Mohamad | Completed |
| 34.6 | Test adding, duplicate names, posting and renaming | Mohamad | Completed |

Status: Completed in PR #215, merged November 22. Mohamad wrote it on November 19. Testing US-09 showed that recruiters only had one company profile but could post jobs for any company, so those jobs showed the wrong reviews and About box. This also changes the US-07 company profile pages and the job posting form. Later on, Maher added a way to delete a company (#252) and fixed the logos (#258) in PR #257. Acceptance tests: #217, #218.

## Removed User Stories

This one sat in the backlog and never made it into a sprint, so we took it out at the end of Sprint 4. Its issue (#81) is gone, and the tasks are just here for the record.

### US-22: Messaging between Job Seekers & Recruiters (#81) - Low - Kimia - Removed
| Task | Description | Owner | Status |
|---|---|---|---|
| 22.1 | Create the conversation and message tables | Kimia | Removed |
| 22.2 | Build the inbox page | Kimia | Removed |
| 22.3 | Build the conversation page with a send form | Kimia | Removed |
| 22.4 | Restrict conversations to their two participants | Kimia | Removed |
| 22.5 | Test sending, privacy, the unread marker, and validation | Kimia | Removed |
