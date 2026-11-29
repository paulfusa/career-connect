import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { fake, resetFakes, recruiter, seeker, useFakes } from './helpers/fakes.ts';

useFakes();
const { load } = await import('../src/routes/(app)/people/+page.server.ts');

beforeEach(resetFakes);

async function search(user: typeof recruiter | typeof seeker, query = '') {
	return load({
		url: new URL(`http://localhost/people${query ? `?${query}` : ''}`),
		locals: { user }
	} as never);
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
