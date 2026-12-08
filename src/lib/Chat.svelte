<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		from?: string;
		label?: Snippet;
		children?: Snippet;
	}
	let { from = 'you', label, children }: Props = $props();
	const me = $derived(from === 'me');
</script>

<div class="mb-3 flex max-w-[80%] flex-col gap-1 {me ? 'ml-auto items-end' : 'items-start'} ">
	{#if label}
		<span class="text-[0.6875rem] text-ink-mute">{@render label()}</span>
	{/if}
	<div
		class="bubble rounded-2xl px-3.5 py-2 text-[0.9375rem] leading-[1.7] {me
			? 'bg-(--lane-soft) text-ink'
			: 'bg-surface-soft text-ink-body'}  "
	>
		{@render children?.()}
	</div>
</div>

<style>
	.bubble {
		overflow-wrap: anywhere;
		white-space: pre-wrap;
	}
	.bubble :global(p) {
		margin: 0;
	}
	.bubble :global(p + p) {
		margin-top: 0.5rem;
	}
	.bubble :global(ul),
	.bubble :global(ol) {
		white-space: normal;
	}
</style>
