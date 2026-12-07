<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label?: Snippet;
		children?: Snippet;
	}
	let { label, children }: Props = $props();
</script>

<aside class="my-8 rounded-card bg-line-strong/50 px-4 py-3">
	{#if label}
		<div class="mb-2 text-xs font-bold text-ink-sub">{@render label()}</div>
	{/if}
	<div class="[&>p]:my-2 [&>p]:text-sm [&>p]:leading-relaxed">
		{@render children?.()}
	</div>
</aside>
