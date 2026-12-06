<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label?: Snippet;
		children?: Snippet;
	}
	let { label, children }: Props = $props();
</script>

<section class="my-8 rounded-card border border-line-strong bg-page px-4 pt-4 pb-1">
	<div class="mb-3 flex items-center gap-2 border-b border-line pb-2 text-xs font-bold text-ink-sub">
		<span class="size-2 rounded-full bg-(--lane)"></span>
		{#if label}{@render label()}{:else}チャットログ{/if}
	</div>
	{@render children?.()}
</section>