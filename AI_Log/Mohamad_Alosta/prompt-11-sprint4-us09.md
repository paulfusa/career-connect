# Prompt 11 - US-09 Company Reviews (Sprint 4)

- **Tool**: Claude
- **Date**: November 18 - 20, 2026
- **Purpose of AI Use**: Building US-09 (#14) and its unit tests, the changes I asked for while testing, and figuring out why reviews were showing up on the wrong company.
- **Chat Link or Prompt/Response**: No shareable link. My main requests are in the appendix below.
- **AI-Suggested Content**: The AI drafted the code, the SQL and the tests, and explained them when I asked. Most of the changes came from me testing it. I asked for stars on the job postings, a My reviews page, real Edit and Delete buttons, half star ratings like 0.5 and 1.5, and 0 stars. I also decided only job seekers should write reviews, and that recruiters should only see their own companies' reviews. And I found the bug where rating Intel changed the stars on other companies' jobs.
- **Validation**: pnpm check (0 errors), pnpm test (38 tests for US-09, 459 total after merging main), ESLint, coverage (95% of lines, 91.5% of branches).
- **Decision**: Used it after testing, with my changes.
- **Reflection**: The unit tests all passed while the reviews were going to the wrong company, since the code was doing exactly what it was written to do. I only caught it by rating one company and then opening a job from another one. Using the app like a real user found most of what we changed.
- **Responsible Person**: Mohamad Alosta

## Development and Understanding Process

The AI made the first version: a company page with its reviews and average, a star rating form, and editing or deleting your own review. At first anyone signed in could write a review. Then I tested it with Find jobs, Hiring company, Hire2 and the admin, and asked for changes. Some things I asked about:

- Why the Home page gave me a 500 error. It was the admin account on a branch that didn't have the US-06 admin code yet, not the reviews.
- If we should add a page that lists every company. I went with stars under the company name on each job instead.
- If recruiters had a page with the reviews of their companies. They didn't, so I asked for one that only shows the companies they're part of.
- If the tests for US-06 and US-09 covered most of the code, and which missing ones actually mattered.
- Why "TEST Reminder TEST" and Lionfish both showed Intel, and whether it was because a recruiter can only be part of one company.

## Work Done (by step)

| Step                                | What was done                                                                                 | Who did what                                                                                                                          |
| ----------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Reviews table                    | One review per person per company, with stars and text                                        | The AI drafted it and the SQL and explained them. I ran the SQL in Supabase                                                           |
| 2. Company page                     | The company's profile, average, reviews, and a note that we don't check reviews               | The AI drafted it and walked me through it                                                                                            |
| 3. Editing and deleting             | Edit or delete your own review, with a confirm before deleting                                | The AI drafted it                                                                                                                     |
| 4. Stars on job postings            | Average stars under the company name on the job list and the job page, linking to the reviews | My idea, and I asked for a button instead of a "See reviews" link. The AI built it                                                    |
| 5. My reviews page                  | All your reviews in one place, with Edit and Delete buttons                                   | My idea, including the direct buttons. The AI built it                                                                                |
| 6. Half stars                       | Averages like 3.5 show half a star, and you can pick half stars                               | I asked for 0.5, 1.5, 2.5 and so on, then saw the picker still only did whole stars. The AI explained what had to change and built it |
| 7. Only job seekers write reviews   | Recruiters can read reviews but not write them                                                | My call. The AI updated the rules and the tests                                                                                       |
| 8. Company reviews for recruiters   | Recruiters only see the reviews of their own companies, on a Company reviews page             | I asked for the page and the limit. The AI built it                                                                                   |
| 9. 0 stars and the rating message   | A 0 button before the stars, and the "pick a rating" popup now points at the stars            | I found both while testing. The AI explained why the popup was in the wrong place and fixed both                                      |
| 10. Reviews follow the company name | Reviews are saved under the company on the job, so all the Intel jobs share them              | I found that rating Intel changed other jobs' stars. The AI traced it to the recruiter's one company profile and drafted the fix      |

## Errors and Bugs Found During Testing

- The Home page crashed with a 500 for the admin account. That branch didn't have the US-06 admin code yet, so I tested on a branch with both stories.
- Averages showed half stars, but you couldn't pick one. I pointed it out, and the AI made each half of a star clickable and gave me a small SQL change to run.
- You couldn't give 0 stars, and the browser's "Please select one of these options" popup showed up above the stars. I pointed out both. The AI said the popup was attaching to hidden buttons sitting in a 1-pixel spot, and fixed it.
- Rating Intel also showed up on the Lionfish and "TEST Reminder TEST" jobs, because reviews were tied to the recruiter's one company profile. The AI changed reviews to use the company name on the job, and the rest of the fix became US-34.
- Some later 500 errors were just from having several dev servers running at once, which used up the database connections. Running only one fixed it.

## Validation and Testing

- `pnpm check`: 0 errors. `pnpm test`: 38 tests for US-09, and all 459 pass after merging the latest `main` (95% of lines, 91.5% of branches). ESLint is clean.
- Tested by hand with Find jobs, Hiring company, Hire2 and the admin in the job seeker view:
  - Posting, editing and deleting a review, and checking the average each time.
  - Half stars, 0 stars, and only one review per company.
  - Stars on the job list and the job pages.
  - My reviews, and Company reviews for recruiters.
  - Hire2 not being able to see Intel's reviews.
- Acceptance tests #208 and #216 passed on November 20.
- PR #215 (US-09 and US-34) is waiting for a review.

## Code Drafted by the AI

- The AI drafted the US-09 code, the 38 unit tests and the SQL, from my ideas and fixes. I ran the SQL and tested everything before using it.

## Code Walkthrough from the AI

I asked the AI to go over everything we did so I'd understand the whole feature. In short:

| Part                                | What it does                                                                                                                                                                                                                                 |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Company name in the URL             | "Lionfish Cyber Security" becomes `lionfish-cyber-security`. The code and the SQL use the same rule, for the page address and to match reviews to a company.                                                                                 |
| Review rules (`company-reviews.ts`) | Checks the rating (0 to 5, half stars allowed) and the text (10 to 2000 characters), and decides who can write a review (job seekers, not for their own company) and who can see them (job seekers, and recruiters for their own companies). |
| Company page                        | Finds the company from its profile, a job or an old review, checks who's allowed to see it, and handles posting, editing and deleting. Edit and delete only touch your own review.                                                           |
| Star picker                         | A 0 button, then two invisible buttons on each star (left half and right half), placed right on the stars so the browser's popup points at them.                                                                                             |
| Stars on jobs                       | The average and the number of reviews come from the same query as the job list, so it doesn't run an extra query for each job.                                                                                                               |
| My reviews and Company reviews      | Your reviews with Edit and Delete, and for recruiters, their companies with their stars.                                                                                                                                                     |
| Database                            | One review per person per company, and the rating has to be 0 to 5 in steps of 0.5.                                                                                                                                                          |
| Tests                               | The rules by themselves, and the pages with a fake database, including a recruiter not getting another company's stars.                                                                                                                      |

## Other AI Use During This Period

- Adding the new criteria and tasks to #14.
- Drafting the US-09 acceptance tests and the steps to go through for each one. I ran them before posting.
- Checking the database while I tested, when something didn't look right.

## Appendix - Main Prompts

> ok before doing that let us first do company reviews

> maybe we should just add an avg for stars under the company name on the outside and the inside of the job offer also instead of See reviews of Intel → make it  button?

> what abt see my reviews page

> instead of Edit or delete → let us do direct buttons to edit and delete

> also for rating can we make it possible to display 0.5 1.5 2.5 etc stars

> also recruiters shouldnt be able to talk abt the company only view ratings

> the rating still doesnt show half a star highlighted for 0.5 1.5 2.5 3.5 4.5 stars

> we should let recruiters have a page where they can see all the reviews on their companies?

> yes but make sure it allows recruiters to only see the ratings of companies they are part of

> do the tests for US-6 and 9 cover most or all of the implementation

> 0 should be added and we should fix the location of the message regarding the star rating not filled as it is pointing above them not at them.

> there is a problem when u give a rating it seems like you are rating the recruiter rather than the company for intel for some reson all three of TEST Reminder, TEST, and Lionfish display intel as the company

> can u give me an explanation of everything we did so i can ensure an overall understanding of the work
