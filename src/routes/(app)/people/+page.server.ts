import { and, asc, eq, ilike, or, sql, type SQL } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { follow, profile, user } from '$lib/server/db/schema';
import { roleToFind } from '$lib/server/follow';
import type { PageServerLoad } from './$types';

// how many people we show at once
const LIMIT = 50;

// US-19: job seekers can look through recruiters and recruiters through job seekers, to find people to follow
export const load: PageServerLoad = async ({ url, locals }) => {
	const me = locals.user!;
	const recruiter = me.role === 'recruiter';
	const search = (url.searchParams.get(recruiter ? 'keyword' : 'q') ?? '').trim().slice(0, 100);
	const desiredRole = recruiter ? (url.searchParams.get('desiredRole') ?? '').trim().slice(0, 100) : '';
	const location = recruiter ? (url.searchParams.get('location') ?? '').trim().slice(0, 100) : '';

	// only people who finished signing up (verified their email)
	const conditions: (SQL | undefined)[] = [eq(user.role, roleToFind(me.role)), eq(user.emailVerified, true)];
	if (recruiter) conditions.push(eq(profile.openToWork, true));
	if (search && recruiter) {
		const text = `%${search}%`;
		conditions.push(
			or(
				ilike(user.name, text),
				ilike(profile.headline, text),
				sql`array_to_string(${profile.skills}, ' ') ilike ${text}`
			)
		);
	} else if (search) {
		const text = `%${search}%`;
		conditions.push(or(ilike(user.name, text), ilike(profile.headline, text), ilike(profile.jobTitle, text), ilike(profile.company, text)));
	}
	if (desiredRole) conditions.push(sql`array_to_string(${profile.desiredRoles}, ' ') ilike ${`%${desiredRole}%`}`);
	if (location) conditions.push(ilike(profile.location, `%${location}%`));

	const people = await db
		.select({
			id: user.id,
			name: user.name,
			image: user.image,
			headline: profile.headline,
			jobTitle: profile.jobTitle,
			company: profile.company,
			location: profile.location,
			topSkills: profile.topSkills,
			// null if you don't follow them
			followingSince: follow.createdAt
		})
		.from(user)
		.leftJoin(profile, eq(profile.userId, user.id))
		.leftJoin(follow, and(eq(follow.followerId, me.id), eq(follow.followingId, user.id)))
		.where(and(...conditions))
		.orderBy(asc(user.name))
		.limit(LIMIT);

	return { people, search, desiredRole, location, recruiter, more: people.length === LIMIT };
};
