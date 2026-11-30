# US-23: Search Job Seekers as Recruiter (#79)

# Task ID/Title
US-23: Allow recruiters to search job-seeker profiles by keyword, desired role, and location, showing only job seekers who are open to work.

# Purpose of AI Use
Requirements analysis, repository review, feature implementation, search-query testing, route-level acceptance-test implementation, and validation.

# AI-Suggested Content
The AI reviewed US-23 (#79), the existing `/people` route, profile and account schemas, recruiter/job-seeker role handling, and profile pages. The project already had the required profile fields: `openToWork`, `desiredRoles`, `location`, `headline`, `skills`, and `topSkills`. No database migration was necessary.

The initial implementation added a separate `/candidates` route. After the user pointed out that it duplicated the existing people search, the recruiter-specific filters were consolidated into `/people`. Recruiters now search verified job seekers who are open to work by keyword, desired role, and location; job seekers retain the existing recruiter search. Search results select only display fields and do not include email or phone. Recruiters can still see contact details on the linked job-seeker profile, as requested.

Added five route-level unit tests, updated the existing people-page filter test, and added two route-level acceptance scenarios. The tests use the repository's fake database and inspect the real Drizzle query and page-loader results; they do not run a browser or connect to Supabase.

# Validation
- Initial implementation: `pnpm check`, ESLint on changed files, and `pnpm build` passed.
- After consolidating search into `/people`: `pnpm check`, ESLint on changed files, and `pnpm build` passed.
- `tests/people-search.test.ts`: all seven tests passed after acceptance scenarios were added.
- `tests/follow.test.ts` and `tests/people-search.test.ts`: all 23 tests passed after updating the open-to-work expectation.
- ESLint passed for the added and modified test files.
- The full test suite was not run.
- No GitHub issues were created; issue descriptions were supplied for the user to add.

# Decision
Accepted / Modified. The feature was implemented without schema changes. The first design used a separate candidate-search route, then was consolidated into the existing `/people` page after the user identified the duplicate search experience. Unit and route-level acceptance tests were added. Contact information remains visible on profiles opened by recruiters, but is not selected for search results.

# Reflection
Reusing `/people` preserved job seekers' existing recruiter search while keeping recruiter-specific candidate filters in one place. Inspecting the actual Drizzle query in route tests verifies that recruiter results are restricted to verified job seekers who are open to work and that the filter predicates are applied. The fake-database tests verify the server behavior but do not validate the rendered page in a browser; the GitHub issue descriptions remain manual acceptance scenarios.

# Responsible Person
Michael Derocher

## Prompt 1
Asked what would be required to implement US-23, which asks recruiters to search job seekers by skills, desired role, and location.

## Response 1
Reviewed issue #79 and the existing profile, role, people-search, and job-search code. Recommended reusing the existing profile fields and people-directory query, enforcing recruiter access server-side, filtering to job seekers who are open to work, and returning only search-result fields. Flagged that the existing profile page displays contact details, while the story only explicitly excludes them from search results.

No code was added in this response.

## Prompt 2
Requested implementation of the feature and clarified that recruiters should continue to see contact information on open-to-work profiles.

## Response 2
Initially added a separate `/candidates` route with keyword, desired-role, and location filters. The server query restricted results to verified job seekers who are open to work, and selected only the fields needed for search cards:

```ts
const conditions: (SQL | undefined)[] = [
	eq(user.role, 'job_seeker'),
	eq(user.emailVerified, true),
	eq(profile.openToWork, true)
];

if (keyword) {
	const text = `%${keyword}%`;
	conditions.push(
		or(
			ilike(user.name, text),
			ilike(profile.headline, text),
			sql`array_to_string(${profile.skills}, ' ') ilike ${text}`
		)
	);
}
if (desiredRole) conditions.push(sql`array_to_string(${profile.desiredRoles}, ' ') ilike ${`%${desiredRole}%`}`);
if (location) conditions.push(ilike(profile.location, `%${location}%`));
```

The result selection excluded email and phone:

```ts
.select({
	id: user.id,
	name: user.name,
	headline: profile.headline,
	location: profile.location,
	topSkills: profile.topSkills
})
```

The page displayed result cards linking to `/profile/{id}`. Added recruiter navigation to the new route. `pnpm check`, ESLint on changed files, and `pnpm build` passed. Tests were deferred at the user's request.

## Prompt 3
Noted that the project now had both a searchable job-seekers page and a separate candidate-search page, and asked whether search should be consolidated.

## Response 3
Consolidated the recruiter filters into the existing `/people` route, preserved job seekers' recruiter search, removed the separate `/candidates` route, and removed its navigation tab. Recruiter-specific URL filters are read only for recruiters, and recruiter results include the open-to-work condition:

```ts
const recruiter = me.role === 'recruiter';
const search = (url.searchParams.get(recruiter ? 'keyword' : 'q') ?? '').trim().slice(0, 100);
const desiredRole = recruiter ? (url.searchParams.get('desiredRole') ?? '').trim().slice(0, 100) : '';
const location = recruiter ? (url.searchParams.get('location') ?? '').trim().slice(0, 100) : '';

const conditions: (SQL | undefined)[] = [eq(user.role, roleToFind(me.role)), eq(user.emailVerified, true)];
if (recruiter) conditions.push(eq(profile.openToWork, true));
```

The existing page now renders the advanced form for recruiters and the original search form for job seekers:

```svelte
{#if data.recruiter}
	<form method="get" class="{glassPanel} mt-5 grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
		<label class="block min-w-0 lg:col-span-2">
			<span class={label}>Keyword</span>
			<input name="keyword" value={data.search} placeholder="Name, headline or skills" class={field} />
		</label>
		<label class="block min-w-0">
			<span class={label}>Desired role</span>
			<input name="desiredRole" value={data.desiredRole} placeholder="e.g. Software developer" class={field} />
		</label>
		<label class="block min-w-0">
			<span class={label}>Location</span>
			<input name="location" value={data.location} placeholder="e.g. Montreal" class={field} />
		</label>
		<div class="sm:col-span-2 lg:col-span-4">
			<button type="submit" class={primaryButton + ' px-6 sm:w-auto'}>Search</button>
		</div>
	</form>
{:else}
	<form method="get" class="{glassPanel} mt-5 flex flex-wrap items-end gap-3 p-5">
		<label class="block min-w-0 flex-1">
			<span class={label}>Search</span>
			<input name="q" value={data.search} placeholder="Name, company or job title" class={field} />
		</label>
		<button type="submit" class={primaryButton + ' px-6 sm:w-auto'}>Search</button>
	</form>
{/if}
```

The recruiter results show headline, location, top skills, and a profile link. The existing profile continues to show contact information to recruiters. Type-check, lint, and build passed; tests were still deferred at this point.

## Prompt 4
Requested unit tests for the feature.

## Response 4
Added `tests/people-search.test.ts` with five tests covering recruiter role/verification/open-to-work predicates, keyword/desired-role/location SQL filters, result fields without contact data, preserved job-seeker recruiter search, and input trimming/length limits.

Representative query assertions:

```ts
assert.match(where.sql, /"user"\."role" = \$/);
assert.match(where.sql, /"user"\."email_verified" = \$/);
assert.match(where.sql, /"profile"\."open_to_work" = \$/);
assert.match(where.sql, /array_to_string\("profile"\."skills", ' '\) ilike/);
assert.match(where.sql, /array_to_string\("profile"\."desired_roles", ' '\) ilike/);
assert.match(where.sql, /"profile"\."location" ilike/);
```

The result-selection test confirms the query includes `name`, `headline`, `location`, and `topSkills`, but not `email` or `phone`. All five tests passed, and ESLint passed.

## Prompt 5
Reported that the existing `people page: a recruiter only sees job seekers` test was failing because the recruiter query now had an additional `open_to_work` condition.

## Response 5
Updated the existing test to assert the new condition and expected parameter:

```ts
test('people page: a recruiter only sees verified job seekers who are open to work', async () => {
	const { where } = await openPeople(recruiter);
	assert.match(where.sql, /"profile"\."open_to_work" = \$\d+/);
	assert.deepEqual(where.params, ['job_seeker', true, true]);
});
```

The follow and people-search tests passed: 23 tests, 0 failures. ESLint passed on both affected test files.

## Prompt 6
Requested at least two acceptance tests, one at a time, and asked for an issue description in the style of example GitHub issues #189 and #190.

## Response 6
Provided an issue-description draft for Acceptance Test 23.1. It covers searching by name, headline, and skills, combining desired role with location, and excluding a job seeker who is not open to work. No test code was added in this response.

## Prompt 7
Asked whether that acceptance test had been implemented.

## Response 7
Clarified that the previous response provided only an issue description; no automated acceptance test had been added yet. The unit tests were already present.

No code was added in this response.

## Prompt 8
Clarified that the acceptance test itself needed to be implemented.

## Response 8
Added a route-level acceptance scenario to `tests/people-search.test.ts`. It exercises the real people-page loader across searches by name, headline, skill, and a desired-role/location combination:

```ts
const searches = [
	{ query: 'keyword=Alex+Rivera', filter: /"user"\."name" ilike/ },
	{ query: 'keyword=UI+Developer', filter: /"profile"\."headline" ilike/ },
	{ query: 'keyword=Svelte', filter: /array_to_string\("profile"\."skills", ' '\) ilike/ },
	{
		query: 'desiredRole=Frontend+Developer&location=Montreal',
		filter: /array_to_string\("profile"\."desired_roles", ' '\) ilike/
	}
];
```

For each query, the test verifies the result and the verified-job-seeker and open-to-work predicates. All six people-search tests passed, and ESLint passed. The test uses the project's fake database; it is not browser-driven.

## Prompt 9
Requested one more implemented acceptance test and its GitHub issue description.

## Response 9
Added a second route-level acceptance scenario where the recruiter submits keyword, desired-role, and location filters that return no profiles. The test verifies an empty result, preserved filter values, and all relevant SQL predicates:

```ts
assert.deepEqual(result.people, []);
assert.equal(result.search, 'Rare Specialty');
assert.equal(result.desiredRole, 'Data Scientist');
assert.equal(result.location, 'Toronto');
assert.match(where.sql, /"profile"\."open_to_work" = \$/);
assert.match(where.sql, /array_to_string\("profile"\."desired_roles", ' '\) ilike/);
assert.match(where.sql, /"profile"\."location" ilike/);
```

Also provided the issue description for Acceptance Test 23.2, covering the no-match message, retained filters, and Clear search link. All seven people-search tests passed, and ESLint passed.
