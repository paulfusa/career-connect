<script lang="ts">
    import { onMount } from 'svelte';
    import FormattedText from '$lib/components/FormattedText.svelte';

    let {
        name,
        value = '',
        rows = 5,
        placeholder = '',
        invalid = false,
        required = false
    }: {
        name: string;
        value?: string;
        rows?: number;
        placeholder?: string;
        invalid?: boolean;
        required?: boolean;
    } = $props();

    let editor: HTMLDivElement;
    let content = $state('');
    const maxLength = 5000;
    let characterCount = $derived(content.length);

    onMount(() => {
        content = value;
    });

    function serialize(node: Node): string {
        if (node.nodeType === Node.TEXT_NODE) {
            return node.textContent ?? '';
        }

        if (!(node instanceof HTMLElement)) {
            return '';
        }

        const text = Array.from(node.childNodes)
            .map(serialize)
            .join('');

        switch (node.tagName) {
            case 'B':
            case 'STRONG':
                return `**${text}**`;

            case 'I':
            case 'EM':
                return `*${text}*`;

            case 'U':
                return `__${text}__`;

            case 'H3':
                return `\n### ${text}\n`;

            case 'BR':
                return '\n';

            case 'DIV':
            case 'P':
                return `\n${text}`;

            case 'UL':
                return '\n' + Array.from(node.children)
                    .map((child) => `- ${serialize(child)}`)
                    .join('\n') + '\n';

            case 'OL':
                return '\n' + Array.from(node.children)
                    .map((child, i) => `${i + 1}. ${serialize(child)}`)
                    .join('\n') + '\n';

            default:
                return text;
        }
    }

    function updateContent() {
        content = Array.from(editor.childNodes)
            .map(serialize)
            .join('')
            .trim();

        if (!editor.innerText.trim()) {
            content = '';
        }
    }

    function format(command: string, argument?: string) {
        editor.focus();
        document.execCommand(command, false, argument);
        updateContent();
    }

    function paste(event: ClipboardEvent) {
        event.preventDefault();
        const text = event.clipboardData?.getData('text/plain') ?? '';
        document.execCommand('insertText', false, text);
        updateContent();
    }

    const toolbarButton =
        'rounded-md px-3 py-1.5 text-sm text-ink/75 transition hover:bg-ink/10';
</script>

<div class="overflow-hidden rounded-xl border border-ink/15">
    <div class="flex flex-wrap items-center gap-1 border-b border-ink/10 p-2">
        <button
            type="button"
            class="{toolbarButton} font-bold"
            aria-label="Bold"
            title="Bold"
            onmousedown={(event) => event.preventDefault()}
            onclick={() => format('bold')}
        >
            B
        </button>

        <button
            type="button"
            class="{toolbarButton} italic"
            aria-label="Italic"
            title="Italic"
            onmousedown={(event) => event.preventDefault()}
            onclick={() => format('italic')}
        >
            I
        </button>

        <button
            type="button"
            class="{toolbarButton} underline"
            aria-label="Underline"
            title="Underline"
            onmousedown={(event) => event.preventDefault()}
            onclick={() => format('underline')}
        >
            U
        </button>

        <div class="mx-1 h-5 w-px bg-ink/15"></div>

        <button
            type="button"
            class="{toolbarButton} text-lg font-semibold"
            title="Heading"
            onmousedown={(event) => event.preventDefault()}
            onclick={() => format('formatBlock', 'h3')}
        >
            H
        </button>

        <button
            type="button"
            class={toolbarButton}
            title="Bullet list"
            onmousedown={(event) => event.preventDefault()}
            onclick={() => format('insertUnorderedList')}
        >
            • List
        </button>

        <button
            type="button"
            class={toolbarButton}
            title="Numbered list"
            onmousedown={(event) => event.preventDefault()}
            onclick={() => format('insertOrderedList')}
        >
            1. List
        </button>
    </div>

    <div
        bind:this={editor}
        contenteditable="true"
        role="textbox"
        aria-label={name}
        aria-multiline="true"
        aria-required={required}
        aria-invalid={invalid}
        aria-describedby="{name}-error"
        data-placeholder={placeholder}
        oninput={updateContent}
        onpaste={paste}
        style:min-height="{rows * 1.75}rem"
        class="editor p-4 leading-7 outline-none"
    >
        {#if value}
            <FormattedText {value} />
        {/if}
    </div>

    <input type="hidden" {name} value={content} />
    <div class="flex justify-between border-t border-ink/10 px-3 py-2 text-xs text-ink/50">
        {#if characterCount > maxLength}
            <span class="text-red-600 dark:text-red-400">
                Character limit exceeded.
            </span>
        {:else}
            <span></span>
        {/if}

        <span class={characterCount > maxLength ? 'text-red-600 dark:text-red-400' : ''}>
            {characterCount}/{maxLength}
        </span>
    </div>
</div>

<style>
    .editor:empty::before {
        content: attr(data-placeholder);
        opacity: 0.45;
        pointer-events: none;
    }

    .editor :global(h3) {
        font-size: 1.25rem;
        font-weight: 600;
    }

    .editor :global(ul) {
        list-style-type: disc;
        padding-left: 1.5rem;
    }

    .editor :global(ol) {
        list-style-type: decimal;
        padding-left: 1.5rem;
    }
</style>