<script lang="ts">
    let { value }: { value: string } = $props();

    let lines = $derived(value.split(/\r?\n/));

    function parts(text: string) {
        return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|__[^_]+__)/g);
    }
</script>

{#snippet inline(text: string)}
    {#each parts(text) as part, i (i)}
        {#if part.startsWith('**') && part.endsWith('**')}
            <strong>{part.slice(2, -2)}</strong>
        {:else if part.startsWith('__') && part.endsWith('__')}
          <span class="underline">{part.slice(2, -2)}</span>
        {:else}
            {part}
        {/if}
    {/each}
{/snippet}

<div class="mt-3 leading-7 wrap-break-word text-ink/75">
    {#each lines as line, i (i)}
        {#if line.trim().startsWith('### ')}
            <h3 class="mt-3 text-xl font-semibold text-ink">
                {@render inline(line.trim().slice(4))}
            </h3>
        {:else if line.trim().startsWith('- ')}
            <div class="flex gap-2 pl-3">
                <span aria-hidden="true">•</span>
                <span>{@render inline(line.trim().slice(2))}</span>
            </div>
        {:else if /^\d+\.\s/.test(line.trim())}
            <div class="pl-3">
                {@render inline(line.trim())}
            </div>
        {:else if !line.trim()}
            <div class="h-3"></div>
        {:else}
            <p>{@render inline(line)}</p>
        {/if}
    {/each}
</div>