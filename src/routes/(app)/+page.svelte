<script lang="ts">
	import { onMount } from 'svelte';
	import OnboardingDialog from '$lib/components/OnboardingDialog.svelte';
	import type { PageProps } from './$types';
	import StatCard from '$lib/components/dashboard/StatCard.svelte';
	import RecentApplications from '$lib/components/dashboard/RecentApplications.svelte';
	import AttentionRequired from '$lib/components/dashboard/AttentionRequired.svelte';
	import QuickActions from '$lib/components/dashboard/QuickActions.svelte';

	let { data }: PageProps = $props();
	let greeting = $state('Welcome back');
	let today = $state('');

	onMount(() => {
		const now = new Date();
		const hour = now.getHours();

		if (hour < 12) {
			greeting = 'Good morning';
		} else if (hour < 18) {
			greeting = 'Good afternoon';
		} else {
			greeting = 'Good evening';
		}

		today = now.toLocaleDateString('en-CA', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	});
</script>

<svelte:head><title>CareerConnect</title></svelte:head>

<div class="mb-8">
    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p class="text-xs font-semibold uppercase tracking-widest
            text-tide-deep dark:text-tide">
            {data.user.role === 'recruiter'
                ? 'Recruiter Dashboard'
                : 'Job Seeker Dashboard'}
        </p>

        {#if today}
            <p class="text-xs font-medium text-ink/60">
                {today}
            </p>
        {/if}
    </div>

    <div class="flex items-center gap-3">
        <h1 class="font-serif text-3xl font-normal italic
            tracking-tight text-ink sm:text-4xl">
            {greeting}, {data.user.name.split(' ')[0]}!
        </h1>

        {#if greeting !== 'Welcome back'}
            <div class="flex h-12 w-12 shrink-0 items-center
				justify-center
				{greeting === 'Good evening'
					? 'text-indigo-500 dark:text-indigo-300'
					: 'text-amber-500 dark:text-amber-300'}">

                <svg
					xmlns="http://www.w3.org/2000/svg"
					width="40"
					height="40"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
                >
                    {#if greeting === 'Good morning'}
                        <path d="M12 2v2M4.9 10.9l1.4 1.4
                            M2 16h2M20 16h2M17.7 12.3l1.4-1.4
                            M2 20h20M7 16a5 5 0 0 1 10 0"/>
                        <path d="m9 7 3-3 3 3"/>

                    {:else if greeting === 'Good afternoon'}
                        <circle cx="12" cy="12" r="4"/>
                        <path d="M12 2v2M12 20v2M2 12h2M20 12h2
                            M4.93 4.93l1.42 1.42
                            M17.65 17.65l1.42 1.42
                            M4.93 19.07l1.42-1.42
                            M17.65 6.35l1.42-1.42"/>

                    {:else if greeting === 'Good evening'}
                        <path d="M20.9 13.35A9 9 0 1 1
                            10.65 3.1a7 7 0 0 0 10.25 10.25Z"/>
                    {/if}
                </svg>
            </div>
        {/if}
    </div>

    <p class="mt-2 text-sm leading-relaxed text-ink/75 dark:text-ink/60">
		{#if data.user.role === 'recruiter'}
			You have
			<span class="font-semibold text-tide-deep dark:text-tide">
				{data.stats.activePostings ?? 0}
				active job {(data.stats.activePostings ?? 0) === 1 ? 'posting' : 'postings'}
			</span>
			and
			<span class="font-semibold text-ink">
				{data.stats.awaitingReview ?? 0}
				{(data.stats.awaitingReview ?? 0) === 1 ? 'application' : 'applications'}
				awaiting review.
			</span>
		{:else if data.stats.totalApplications === 0}
			Your next career opportunity awaits. Explore jobs to get started.
		{:else}
			You have
			<span class="font-semibold text-tide-deep dark:text-tide">
				{data.stats.underReview ?? 0}
				{(data.stats.underReview ?? 0) === 1 ? 'application' : 'applications'}
				under review
			</span>
			and
			<span class="font-semibold text-emerald-700 dark:text-emerald-400">
				{data.stats.offers ?? 0}
				job {(data.stats.offers ?? 0) === 1 ? 'offer' : 'offers'}.
			</span>
		{/if}
	</p>
</div>

<section class="mb-8">
	<h2 class="mb-5 text-xl font-semibold text-ink">
		Overview
	</h2>

	<div class="grid grid-cols-1 gap-3 min-[375px]:grid-cols-2 sm:gap-4 2xl:grid-cols-4">
		{#if data.user.role === 'recruiter'}
			<StatCard
				title="Active Job Postings"
				value={data.stats.activePostings ?? 0}
				description="Currently open positions"
				icon="briefcase"
				href="/jobs?mine&activeOnly=1"
			/>
			<StatCard
				title="Total Applications"
				value={data.stats.totalApplications}
				description="Applications received"
				icon="document"
				href="/jobs?mine&appStatus=all"
			/>
			<StatCard
				title="Awaiting Review"
				value={data.stats.awaitingReview ?? 0}
				description="Applications needing review"
				variant="attention"
				icon="clock"
				href="/jobs?mine&appStatus=applied"
			/>
			<StatCard
				title="Interviews"
				value={data.stats.interviews}
				description="Candidates in interview stage"
				variant="success"
				icon="calendar"
				href="/jobs?mine&appStatus=interview"
			/>
		{:else}
			<StatCard
				title="Total Applications"
				value={data.stats.totalApplications}
				description="Applications submitted"
				icon="document"
				href="/applications"
			/>
			<StatCard
				title="Under Review"
				value={data.stats.underReview ?? 0}
				description="Applications being reviewed"
				variant="attention"
				icon="clock"
				href="/applications?status=under_review"
			/>
			<StatCard
				title="Interviews"
				value={data.stats.interviews}
				description="Applications in interview stage"
				icon="calendar"
				href="/applications?status=interview"
			/>
			<StatCard
				title="Job Offers"
				value={data.stats.offers ?? 0}
				description="Offers received"
				variant="success"
				icon="offer"
				href="/applications?status=offered"
			/>
		{/if}
	</div>
</section>

<div class="grid min-w-0 grid-cols-1 items-start gap-6 2xl:grid-cols-3">
	<div class="min-w-0 2xl:col-span-2">
		<RecentApplications
			applications={data.recentApplications ?? []}
			role={data.user.role}
		/>
	</div>

	<div class="min-w-0">
		{#if data.user.role === 'recruiter'}
			<AttentionRequired
				role="recruiter"
				awaitingReview={data.stats.awaitingReview ?? 0}
				upcomingDeadlines={data.upcomingDeadlines ?? []}
			/>
		{:else}
			<AttentionRequired
				role="job_seeker"
				interviews={data.stats.interviews}
				offers={data.stats.offers ?? 0}
			/>
		{/if}
	</div>
</div>

<QuickActions role={data.user.role} />

{#if !data.user.onboardedAt}
	<OnboardingDialog name={data.user.name.split(' ')[0]} role={data.user.role} />
{/if}

