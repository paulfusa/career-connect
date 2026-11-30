<script lang="ts">
	import SectionTabs from '$lib/components/SectionTabs.svelte';
	import Avatar from '$lib/components/Avatar.svelte';
	import { field, glassPanel, label, primaryButton, secondaryButton } from '$lib/ui';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let seeker = $derived(data.user.role === 'job_seeker');
	let title = $derived(seeker ? 'Recruiters' : 'Job seekers');
	let hasSearch = $derived(data.search || data.desiredRole || data.location);
	// same as the Following page: "Job title at Company" for recruiters, the headline for job seekers
	const tagline = (person: (typeof data.people)[number]) =>
		seeker ? [person.jobTitle, person.company].filter(Boolean).join(' at ') : person.headline;
</script>

<svelte:head><title>{title} · CareerConnect</title></svelte:head>

<SectionTabs section="people" />

<h1 class="font-display text-3xl font-semibold tracking-tight">{title}</h1>
<p class="mt-2 text-ink/65">
	{seeker ? "Open someone's profile to follow them." : 'Find job seekers who are open to work.'}
</p>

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

{#if data.people.length === 0}
	<section class="{glassPanel} mt-5 p-8 text-center">
		{#if hasSearch}
			<p class="font-medium">Nobody matches your search.</p>
		{:else}
			<p class="font-medium">
				{data.recruiter ? 'No job seekers are open to work yet.' : 'No recruiters yet.'}
			</p>
		{/if}
		{#if hasSearch}
			<a
				href="/people"
				class="mt-3 inline-block font-semibold text-tide-deep dark:text-tide underline underline-offset-4"
			>
				Clear search
			</a>
		{/if}
	</section>
{:else}
	<section class="mt-5 space-y-4" aria-label={title}>
		{#each data.people as person (person.id)}
			<article class="{glassPanel} flex flex-wrap items-center justify-between gap-3 p-4 sm:gap-4 sm:p-6">
				<div class="flex min-w-0 items-center gap-3 sm:gap-4">
					<Avatar name={person.name} image={person.image} />
					<div class="min-w-0">
						<h2 class="font-display text-xl font-semibold">
							<a
								href="/profile/{person.id}"
								class="text-tide-deep dark:text-tide hover:underline"
							>
								{person.name}
							</a>
						</h2>
						{#if tagline(person)}
							<p class="mt-1 text-ink/65">{tagline(person)}</p>
						{/if}
						{#if person.location}
							<p class="mt-1 text-sm text-ink/60">{person.location}</p>
						{/if}
						{#if data.recruiter && person.topSkills?.length}
							<ul class="mt-3 flex flex-wrap gap-2" aria-label="Top skills">
								{#each person.topSkills as skill (skill)}
									<li class="rounded-full bg-tide/10 px-3 py-1 text-sm font-medium text-tide-deep ring-1 ring-tide/30">
										{skill}
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				</div>
				<div class="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto sm:gap-3">
					{#if person.followingSince}
						<span
							class="rounded-full bg-tide/10 px-3 py-1 text-sm font-medium
								text-tide-deep dark:bg-tide/15 dark:text-tide
								dark:ring-1 dark:ring-tide/25"
						>
							Following
						</span>
					{/if}
					<a href="/profile/{person.id}" class={secondaryButton}>View profile</a>
				</div>
			</article>
		{/each}
	</section>
	{#if data.more}
		<p class="mt-4 text-center text-sm text-ink/60">Showing the first 50. Search to find someone else.</p>
	{/if}
{/if}
