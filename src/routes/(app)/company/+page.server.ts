
import { error, fail } from '@sveltejs/kit';
import { and, asc, eq, sql } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { companyProfile, jobPosting } from '$lib/server/db/schema';
import { companySlug } from '$lib/company-reviews';
import { ratingsFor } from '$lib/server/company-reviews-db';
import type { Actions, PageServerLoad } from './$types';
import { domainOf } from '$lib/server/job-company';

export const load: PageServerLoad = async ({ locals }) => {
    if (!locals.user || locals.user.role !== 'recruiter') {
        error(403, 'Only recruiters can manage company profiles.');
    }

    // US-34: a recruiter can have several companies
    const companies = await db
        .select()
        .from(companyProfile)
        .where(eq(companyProfile.recruiterId, locals.user.id))
        .orderBy(asc(companyProfile.name));

    // US-09: each company's stars, shown under its name
    const slugs = companies.map((company) => companySlug(company.name));
    const ratings = await ratingsFor(slugs.filter(Boolean));

    return {
        companies: companies.map((company, i) => ({
            ...company,
            slug: slugs[i],
            rating: ratings.get(slugs[i]) ?? null,
            domain: domainOf(company.website)
        }))
    };
};
export const actions = {
    delete: async ({ request, locals }) => {
        if (!locals.user || locals.user.role !== 'recruiter') {
            error(403, 'Only recruiters can delete company profiles.');
        }

        const formData = await request.formData();
        const id = formData.get('id');

        if (
            typeof id !== 'string' ||
            !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
        ) {
            return fail(400, {
                companyId: null,
                error: 'Invalid company ID.'
            });
        }

        const ownership = and(
            eq(companyProfile.id, id),
            eq(companyProfile.recruiterId, locals.user.id)
        );

        const [company] = await db
            .select()
            .from(companyProfile)
            .where(ownership)
            .limit(1);

        if (!company) {
            return fail(404, {
                companyId: null,
                error: 'Company not found.'
            });
        }

        const [posting] = await db
            .select({ id: jobPosting.id })
            .from(jobPosting)
            .where(
                and(
                    eq(jobPosting.createdBy, locals.user.id),
                    sql`trim(both '-' from regexp_replace(lower(${jobPosting.company}), '[^a-z0-9]+', '-', 'g')) = ${companySlug(company.name)}`
                )
            )
            .limit(1);

        if (posting) {
            return fail(409, {
                companyId: id,
                error: 'This company cannot be deleted while it has associated job postings.'
            });
        }

        const deleted = await db
            .delete(companyProfile)
            .where(ownership)
            .returning({ id: companyProfile.id });

        if (deleted.length === 0) {
            return fail(404, {
                companyId: null,
                error: 'Company not found.'
            });
        }

        return { success: true, companyId: id };
    }
} satisfies Actions;