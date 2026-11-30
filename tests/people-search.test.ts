import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { fake, resetFakes, recruiter, seeker, useFakes } from './helpers/fakes.ts';

useFakes();
const { load } = await import('../src/routes/(app)/people/+page.server.ts');

beforeEach(resetFakes);

async function search(user: typeof recruiter | typeof seeker, query = '') {
	const result = await load({
		url: new URL(`http://localhost/people${query ? `?${query}` : ''}`),
		locals: { user }
	} as never);
	assert.ok(result, 'Expected the people search loader to return data.');
	return result;
}

function querySql() {
	const query = fake.db.queries[0];
	assert.ok(query?.sql, 'Expected the people search query to include a WHERE clause.');
	return { sql: query.sql, params: query.params ?? [] };
}

test('US-23: recruiter search only includes verified job seekers who are open to work', async () => {
	fake.db.results.push([]);
	const result = await search(recruiter);
	const where = querySql();

	assert.equal(result.recruiter, true);
	assert.match(where.sql, /"user"\."role" = \$/);
	assert.match(where.sql, /"user"\."email_verified" = \$/);
	assert.match(where.sql, /"profile"\."open_to_work" = \$/);
	assert.ok(where.params.includes('job_seeker'));
	assert.ok(where.params.includes(true));
	assert.equal(fake.db.queries[0].table, 'user');
});

test('US-23: recruiter filters keyword, desired role, and location across the matching profile fields', async () => {
	fake.db.results.push([]);
	const result = await search(
		recruiter,
		'keyword=TypeScript&desiredRole=Frontend+Developer&location=Montreal'
	);
	const where = querySql();

	assert.equal(result.search, 'TypeScript');
	assert.equal(result.desiredRole, 'Frontend Developer');
	assert.equal(result.location, 'Montreal');
	assert.match(where.sql, /"user"\."name" ilike/);
	assert.match(where.sql, /"profile"\."headline" ilike/);
	assert.match(where.sql, /array_to_string\("profile"\."skills", ' '\) ilike/);
	assert.match(where.sql, /array_to_string\("profile"\."desired_roles", ' '\) ilike/);
	assert.match(where.sql, /"profile"\."location" ilike/);
	assert.ok(where.params.includes('%TypeScript%'));
	assert.ok(where.params.includes('%Frontend Developer%'));
	assert.ok(where.params.includes('%Montreal%'));
});

test('US-23: recruiter results select display fields without contact information', async () => {
	const candidate = {
		id: 'seeker-1',
		name: 'Alex Candidate',
		image: null,
		headline: 'Frontend developer',
		jobTitle: null,
		company: null,
		location: 'Montreal',
		topSkills: ['TypeScript', 'Svelte'],
		followingSince: null
	};
	fake.db.results.push([candidate]);

	const result = await search(recruiter) as {
		people: typeof candidate[];
	};
	const selectedFields = fake.db.queries[0].fields ?? [];

	assert.deepEqual(result.people, [candidate]);
	assert.ok(selectedFields.includes('name'));
	assert.ok(selectedFields.includes('headline'));
	assert.ok(selectedFields.includes('location'));
	assert.ok(selectedFields.includes('topSkills'));
	assert.ok(!selectedFields.includes('email'));
	assert.ok(!selectedFields.includes('phone'));
});

test('people search: job seekers still search recruiters with the existing query and no open-to-work filter', async () => {
	fake.db.results.push([]);
	const result = await search(seeker, 'q=Acme&desiredRole=ignored&location=ignored&keyword=ignored');
	const where = querySql();

	assert.equal(result.recruiter, false);
	assert.equal(result.search, 'Acme');
	assert.equal(result.desiredRole, '');
	assert.equal(result.location, '');
	assert.ok(where.params.includes('recruiter'));
	assert.ok(!where.sql.includes('"profile"."open_to_work"'));
	assert.ok(!where.sql.includes('"profile"."desired_roles"'));
	assert.ok(!where.sql.includes('"profile"."location" ilike'));
	assert.match(where.sql, /"profile"\."company" ilike/);
});

test('US-23: recruiter search trims and caps each text filter', async () => {
	fake.db.results.push([]);
	const result = await search(
		recruiter,
		`keyword=%20${'x'.repeat(120)}%20&desiredRole=%20${'y'.repeat(120)}%20&location=%20${'z'.repeat(120)}%20`
	);

	assert.equal(result.search.length, 100);
	assert.equal(result.desiredRole.length, 100);
	assert.equal(result.location.length, 100);
});

test('US-23 acceptance: recruiter finds open job seekers by profile details', async () => {
	const candidate = {
		id: 'seeker-1',
		name: 'Alex Rivera',
		image: null,
		headline: 'UI Developer',
		jobTitle: null,
		company: null,
		location: 'Montreal',
		topSkills: ['Svelte'],
		followingSince: null
	};
	const searches = [
		{ query: 'keyword=Alex+Rivera', filter: /"user"\."name" ilike/ },
		{ query: 'keyword=UI+Developer', filter: /"profile"\."headline" ilike/ },
		{ query: 'keyword=Svelte', filter: /array_to_string\("profile"\."skills", ' '\) ilike/ },
		{
			query: 'desiredRole=Frontend+Developer&location=Montreal',
			filter: /array_to_string\("profile"\."desired_roles", ' '\) ilike/
		}
	];

	for (const { query, filter } of searches) {
		fake.db.reset();
		fake.db.results.push([candidate]);

		const result = await search(recruiter, query);
		const where = querySql();

		assert.deepEqual(result.people, [candidate]);
		assert.match(where.sql, filter);
		assert.match(where.sql, /"user"\."role" = \$/);
		assert.match(where.sql, /"user"\."email_verified" = \$/);
		assert.match(where.sql, /"profile"\."open_to_work" = \$/);
		if (query.includes('desiredRole')) {
			assert.match(where.sql, /"profile"\."location" ilike/);
		}
	}
});

test('US-23 acceptance: recruiter gets no candidates when no profiles match all filters', async () => {
	fake.db.results.push([]);

	const result = await search(
		recruiter,
		'keyword=Rare+Specialty&desiredRole=Data+Scientist&location=Toronto'
	);
	const where = querySql();

	assert.deepEqual(result.people, []);
	assert.equal(result.search, 'Rare Specialty');
	assert.equal(result.desiredRole, 'Data Scientist');
	assert.equal(result.location, 'Toronto');
	assert.match(where.sql, /"user"\."role" = \$/);
	assert.match(where.sql, /"profile"\."open_to_work" = \$/);
	assert.match(where.sql, /array_to_string\("profile"\."skills", ' '\) ilike/);
	assert.match(where.sql, /array_to_string\("profile"\."desired_roles", ' '\) ilike/);
	assert.match(where.sql, /"profile"\."location" ilike/);
	assert.ok(where.params.includes('%Rare Specialty%'));
	assert.ok(where.params.includes('%Data Scientist%'));
	assert.ok(where.params.includes('%Toronto%'));
});
