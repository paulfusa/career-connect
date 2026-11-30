# Prompt 12 - US-34 Recruiters with Several Companies (Sprint 4)

- **Tool**: Claude
- **Date**: November 19 - 20, 2026
- **Purpose of AI Use**: Writing US-34 (#214) after testing US-09 showed reviews on the wrong company, drafting the code, SQL and tests, and getting PR #215 ready.
- **Chat Link or Prompt/Response**: No shareable link. My main requests are in the appendix below.
- **AI-Suggested Content**: US-34 was my idea. While testing US-09, I asked if the problem was that a recruiter can only be in one company, and suggested letting recruiters have several companies and only post jobs for those. The AI gave me a few options, and I picked several company profiles per recruiter and making profiles for the old jobs. The AI then drafted the user story, the code, the SQL and the tests, and explained how each part works.
- **Validation**: pnpm check (0 errors), pnpm test (459 total, including tests for adding companies, duplicate names, posting and renaming), ESLint.
- **Decision**: Used it after testing. It's in the same PR as US-09 (#215), because the US-09 fix needs it.
- **Responsible Person**: Mohamad Alosta

## Development and Understanding Process

While working on US-09, I asked if recruiters can't work at two or three different companies. The AI said that since US-07 each recruiter could only have one company profile, and explained what that meant for reviews. Later, when I saw Intel's stars on other companies' jobs, it explained the whole cause. A recruiter had one profile but could type any company name on a job, so all their jobs pointed to that one profile. Some things I asked about:

- If the problem was just that a recruiter can only be part of one company.
- If a new rule, where recruiters can be in several companies and only post jobs for them, would fix it.
- If this should be a new user story. The AI suggested US-34 and drafted it, and I posted it as #214.
- For an explanation of everything we did, so I understood all of it.

## Work Done (by step)

| Step                               | What was done                                                                                                                    | Who did what                                                                                                           |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1. Several companies per recruiter | "One profile per recruiter" became "no two companies with the same name"                                                         | My idea, and I chose several profiles per recruiter. The AI drafted the SQL and explained it, and I ran it in Supabase |
| 2. Profiles for old jobs           | Old jobs at a company the recruiter didn't have a profile for got one                                                            | I chose this option, and the AI wrote the SQL                                                                          |
| 3. Company Profile page            | All your companies with their stars, plus Add and Edit                                                                           | The AI drafted it                                                                                                      |
| 4. Company list on the job form    | You pick one of your companies, and the server checks it too                                                                     | Part of my rule. The AI drafted it and explained why the server has to check it as well                                |
| 5. Renaming and the About box      | Renaming a company renames it on your jobs, and the About box shows the job's own company                                        | The AI drafted it                                                                                                      |
| 6. Tests                           | Tests for adding companies, duplicate names, posting and renaming, plus 4 of Paul's tests from #211 updated after merging `main` | The AI drafted them and I tested and made alterations when needed                                                      |
| Acceptance tests (#217, #218)      | Two tests                                                                                                                        | The AI drafted them, and I ran them and posted them                                                                    |

## Errors and Bugs Found During Testing

- The admin had their own Intel profile, so in test 9.1 they couldn't review Intel, which is correct. With my OK, the AI took that profile out for the test.
- Merging the latest `main` caused a conflict in the sidebar (it has icons now) and broke 4 tests from #211 that expected one company per recruiter. The AI fixed both.
- When I tested renaming, one try added a second company called "Nimbus Labs Inc" instead of renaming Nimbus Labs, because I'd clicked "+ Add another company". The AI found it in the database and deleted the extra one after I said yes.

## Validation and Testing

- `pnpm check`: 0 errors. `pnpm test`: all 459 pass (95% of lines, 91.5% of branches). ESLint is clean.
- Before I tested, the AI ran the steps of tests 9.1, 9.2 and 34.1 in a headless browser, and all 22 checks passed.
- Tested by hand with Hiring company, Hire2 and Find jobs:
  - Adding Nimbus Labs, and getting "You already have a company called INTEL."
  - The company list on the job form, and posting a job for Nimbus Labs.
  - Hire2 only seeing Meta and NVIDIA in the list.
  - Lionfish Cyber Security's profile that was made from its old job.
  - Changing a job's company and back, and the stars and About box changing with it.
- Acceptance tests #217 and #218, on November 20.

## Code Drafted by the AI

- The AI drafted the US-34 code, the SQL and the tests, from my rule and the options I picked. I ran the SQL and tested it before using it.

## Code Walkthrough from the AI

This was part of the same explanation of everything we did. For US-34, in short:

| Part                                          | What it does                                                                                                                             |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Unique company names                          | A recruiter can't have two companies with the same name once it's lowercased with dashes, so "INTEL" and "Intel" count as the same.      |
| Checking the job's company (`job-company.ts`) | Before a job is saved, it checks the company is one of yours, then fills in the exact name and the logo from the company's website.      |
| Company Profile and the edit page             | Lists your companies. The edit page opens one of yours by its id, no id means a new one, and saving checks the name isn't already taken. |
| Renaming                                      | Renaming a company also renames it on your jobs.                                                                                         |
| About box                                     | Looks up the recruiter's profile for the job's company name, so it shows that company and not just the recruiter's first one.            |
| SQL for old jobs                              | For each old job at a company the recruiter had no profile for, it adds a profile that says it was made from a job posting.              |

## Other AI Use During This Period

- Updating the Sprint 4 plan, task breakdown, contribution log and README for US-06, US-09 and US-34.
- Drafting the PR descriptions for #207 and #215.
- Making the code comments, messages and docs sound less formal.
- This log. The AI drafted it from our chat, and I checked it against what actually happened.

## Appendix - Main Prompts

> cant recruiters work at two or three diff companies

> is the problem simply because the recruiter can only be part of one company?

> ok then would making a new rule that a recruiter can be part of multiple companies and that he can only post jobs from his company be the fix

> ok let us test everything now

> can u give me an explanation of everything we did so i can ensure an overall understanding of the work
