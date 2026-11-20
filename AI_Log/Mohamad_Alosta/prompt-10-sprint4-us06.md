# Prompt 10 - US-06 Submit Feature Suggestion (Sprint 4)

- **Tool**: Claude
- **Date**: November 17 - 19, 2026
- **Purpose of AI Use**: Building US-06 (#11) and its unit tests, plus the admin role and View as switch I wanted, a security fix we found on the way, and getting the PR ready.
- **Chat Link or Prompt/Response**: No shareable link. My main requests are in the appendix below.
- **AI-Suggested Content**: The AI drafted the code, the SQL and the tests, and explained how things worked whenever I asked. The ideas and decisions were mine. I wanted one admin account that could see both sides, I chose to make admin a normal role, I asked for deadline reminders to work for admins too, and I asked for a way to delete suggestions. I ran the SQL, made the admin test account and tested everything with three accounts, and made change when needed.
- **Validation**: pnpm check (0 errors), pnpm test (34 tests for US-06, 348 total), ESLint, coverage and the build before the PR.
- **Decision**: Used it after testing, with my changes (admin as a role, reminders for admins and deleting).
- **Reflection**: I almost skipped over the AI's warning about users "turning themselves into another role" because I didn't get what it meant. Asking about it turned into a real security fix for the whole app. Testing with three accounts open at once also helped me see how each side looks.
- **Responsible Person**: Mohamad Alosta

## Development and Understanding Process

The AI made the first version: the Suggest a feature page, your own suggestions with their status, and a Review suggestions page for the team. After that I tested it with three accounts and kept asking for changes to work on together. Some of the things I asked about:

- What it meant that users could turn themselves into another role. It turned out Better Auth has an update-user address that any logged-in user could call from the browser console to change their own role.
- Whether to merge Paul's CI/CD PR (#206) first. The AI found its build was failing, so I waited until Paul fixed it, then approved and merged it.
- If one admin could have the views of both users. Showing both at once would mean changing every role check, so the AI suggested a View as switch, and I went with that.
- If I needed a new user story for the admin. Reviewing suggestions was already part of US-06, so we added the new criteria and tasks to #11 instead.
- Whether the unit tests covered everything. They didn't fully, so I asked for the missing ones.

## Work Done (by step)

| Step                               | What was done                                                                                       | Who did what                                                                                                                     |
| ---------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 1. Suggestions table and form      | Title, description and "How would it help you?", a confirmation, and a list of your own suggestions | The AI drafted it and the SQL and explained them. I ran the SQL in Supabase                                                      |
| 2. Review suggestions page         | The team sees all suggestions, filters them and changes their status                                | The AI drafted it and walked me through it                                                                                       |
| 3. View as switch                  | One admin account can use the app as a job seeker or as a recruiter                                 | My idea was one admin with both views. The AI explained why both at once wouldn't work and suggested the switch, and I picked it |
| 4. Admin role and the security fix | Admin is a role like the others, and nobody can change their own role through the auth API anymore  | The AI found the problem and explained it. I decided admin should just be a role, and the AI drafted the fix                     |
| 5. Deadline reminders for admins   | Postings made by an admin in the recruiter view get reminders too                                   | The AI mentioned admins would miss them, I asked for it, and the AI drafted it                                                   |
| 6. Deleting suggestions            | You can delete your own while it's New, and admins can delete any                                   | My idea. The AI drafted it and explained the rules                                                                               |
| 7. More tests                      | Tests for the real login hook, the real auth config and the field limits (34 in total)              | I asked if the tests were enough and for the missing ones, and the AI wrote them                                                 |
| 8. Pull request #207               | The PR description                                                                                  | The AI did the update and drafted the description, and I created the PR                                                          |
| Acceptance tests (#209, #210)      | Two tests                                                                                           | The AI drafted them, and I ran them and posted and edited them                                                                   |

## Errors and Bugs Found During Testing

- The first time I ran the SQL I left the example email in, so no account became admin. The AI checked the database and told me what to run instead.
- The admin test account wouldn't log in. The password I typed when registering was different, so I deleted the account and registered it again.
- While adding delete, the AI saw that the review page showed an admin's suggestions as "Job seeker", and changed it to "Admin".
- With admin as a role, deadline reminders skipped admin postings.

## Validation and Testing

- `pnpm check`: 0 errors. `pnpm test`: 34 tests for US-06, 348 in total. Before opening the PR, ESLint, the tests with coverage (89% of lines) and the build all passed on the new `main`.
- Tested by hand with a job seeker, a recruiter and an admin:
  - Sending suggestions from both sides, with each person only seeing their own.
  - The admin changing a status and filtering, and the user seeing the new status.
  - Deleting your own New suggestion, and the admin deleting any of them.
  - The View as switch changing the menu.
  - A normal account getting "not found" on the review page.
- Acceptance tests #209 and #210 passed on November 18.
- Kimia approved PR #207 and merged it on November 19.

## Code Drafted by the AI

- The AI drafted the US-06 code, the 34 unit tests and the SQL, from my ideas and fixes. I ran the SQL and tested everything before using it and made my own edits.

## Code Walkthrough from the AI

When I asked how things worked, this is what the AI explained, in short:

| Part                              | What it does                                                                                                                                                                                                         |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| View as switch                    | The app treats the admin as the role they picked in one place, the login hook, so the rest of the app didn't need changes. Only admins can switch, only to job seeker or recruiter, and it's remembered for 30 days. |
| Role protection (`role-guard.ts`) | Better Auth's update-user address used to accept `role`. Now sign-up only allows job seeker or recruiter, and role changes sent to the API are ignored.                                                              |
| Review page                       | Only for admins. Anyone else gets the normal "not found" page.                                                                                                                                                       |
| Deleting                          | Only your own suggestion and only while it's New. The server checks it too, so a fake request can't delete someone else's.                                                                                           |
| Row level security                | It blocks Supabase's public API from the new table. Our server connects to the database directly, so the app still works.                                                                                            |
| Tests                             | The form checks, the pages with a fake database, and the real login hook and auth config, so they fail if someone removes the role protection.                                                                       |

## Appendix - Main Prompts

> now let us start with US-06

> what do u mean by turn themselves to another role like they go to profile and change roles

> for the admin role can i simply create the admin in a way that combines views of both users

> yeah the switch idea sounds good

> u know what let us not do that, we should just add admin as a role like the others

> should i try to suggest from both ends

> let us add delete suggestions?

> are the unit tests exhaustive
