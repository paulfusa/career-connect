<script lang="ts">
    import type { completeness } from '$lib/completeness';

    let { score }: {
        score: ReturnType<typeof completeness>;
    } = $props();

    const circumference = 2 * Math.PI * 33;

    let offset = $derived(
        circumference * (1 - score.percent / 100)
    );
</script>

<div class="mt-6 grid grid-cols-1 items-center gap-3 border-t border-white/60 pt-5 dark:border-white/15 sm:grid-cols-[1fr_auto]">
    <div class="flex items-center gap-4">
        <div
            class="relative h-20 w-20 shrink-0"
            role="progressbar"
            aria-label="Profile completeness"
            aria-valuenow={score.percent}
            aria-valuemin={0}
            aria-valuemax={100}
        >
            <svg viewBox="0 0 80 80" class="h-full w-full" aria-hidden="true">
                <circle
                    cx="40" cy="40" r="33"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="5"
                    class="text-ink/10"
                />

                <circle
                    cx="40" cy="40" r="33"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="5"
                    stroke-linecap="round"
                    stroke-dasharray={circumference}
                    stroke-dashoffset={offset}
                    transform="rotate(-90 40 40)"
                    class="text-tide-deep dark:text-tide
                        transition-all duration-500
                        motion-reduce:transition-none"
                />
            </svg>

            <span class="absolute inset-0 flex items-center
                justify-center text-lg font-semibold
                text-tide-deep dark:text-tide">
                {score.percent}%
            </span>
        </div>

        <div class="min-w-0">
            <h3 class="font-display text-lg font-semibold">
                Profile strength
            </h3>

            <p class="mt-1 text-sm text-ink/65">
                {score.completed} of {score.total} sections completed
            </p>

            {#if score.next}
                <p class="mt-1 text-xs font-medium
                    text-tide-deep dark:text-tide">
                    Next: {score.next}
                </p>
            {:else}
                <p class="mt-1 text-sm font-medium
                    text-emerald-700 dark:text-emerald-400">
                    Your profile is complete!
                </p>
            {/if}
        </div>
    </div>

    <details class="group mt-3 sm:mt-0">
        <summary class="cursor-pointer whitespace-nowrap text-sm font-semibold
            text-tide-deep dark:text-tide">
            View profile checklist
        </summary>

        <ul class="mt-3 grid gap-2 sm:grid-cols-2">
            {#each score.items as item (item.label)}
                <li class="flex items-center gap-2 text-sm">
                    <span class="flex h-5 w-5 shrink-0 items-center
                        justify-center rounded-full text-xs
                        {item.done
                            ? 'bg-tide/15 text-tide-deep dark:text-tide'
                            : 'border border-ink/25 text-ink/50'}"
                        aria-label={item.done ? 'Completed' : 'Incomplete'}>
                        {item.done ? '✓' : '○'}
                    </span>

                    <span class={item.done ? 'text-ink/60' : 'text-ink'}>
                        {item.label}
                    </span>
                </li>
            {/each}
        </ul>
    </details>
</div>