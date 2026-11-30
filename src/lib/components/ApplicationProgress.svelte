<script lang="ts">
    let { status }: { status: string } = $props();

    const stages = [
        { value: 'applied', label: 'Applied' },
        { value: 'under_review', label: 'Under review' },
        { value: 'interview', label: 'Interview' },
        { value: 'offered', label: 'Offer' }
    ];

    let currentStage = $derived(
        stages.findIndex((stage) => stage.value === status)
    );
</script>

<div class="mt-5 border-t border-ink/10 pt-4">
    <p class="mb-3 text-xs font-semibold text-ink/60">
        Application progress
    </p>

    {#if status === 'rejected'}
        <div class="rounded-xl bg-rose-500/10 px-3 py-2 text-sm
            font-medium text-rose-700 dark:text-rose-300">
            This application was not selected.
        </div>
    {:else}
        <ol class="flex items-start">
            {#each stages as stage, index (stage.value)}
                <li
                    class="relative flex min-w-0 flex-1 flex-col items-center"
                    aria-current={index === currentStage ? 'step' : undefined}
                >
                    {#if index < stages.length - 1}
                        <div
                            class="absolute left-1/2 top-3.5 h-0.5 w-full
                                {index < currentStage
                                    ? 'bg-tide'
                                    : 'bg-ink/15'}"
                        ></div>
                    {/if}

                    <div
                        class="relative z-10 flex h-7 w-7 items-center
                            justify-center rounded-full text-xs font-semibold
                            {index <= currentStage
                                ? 'bg-tide-deep text-white dark:bg-tide dark:text-[#1a1a1d]'
                                : 'bg-slate-200 text-ink/50 dark:bg-[#343438]'}"
                    >
                        {index < currentStage ? '✓' : index + 1}
                    </div>

                    <span
                        class="mt-2 px-1 text-center text-[10px] sm:text-xs
                            {index <= currentStage
                                ? 'font-semibold text-tide-deep dark:text-tide'
                                : 'text-ink/50'}"
                    >
                        {stage.label}
                    </span>
                </li>
            {/each}
        </ol>
    {/if}
</div>