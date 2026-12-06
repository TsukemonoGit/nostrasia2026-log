<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
	}
	let { children }: Props = $props();
</script>

<div class="gallery mb-6 flex flex-wrap items-start gap-2">
	{@render children?.()}
</div>

<style>
	.gallery :global(p) {
		display: contents;
	}
	.gallery :global(img) {
		width: min(100%, calc(12rem * max(1, var(--r, 1))));
	}
</style>
