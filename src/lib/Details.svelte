<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label?: Snippet;
		children?: Snippet;
	}
	let { label, children }: Props = $props();
</script>

<details class="my-8 rounded-card border border-line-strong bg-page px-4 py-3">
	<summary class="cursor-pointer text-xs font-bold text-ink-sub">
		{#if label}{@render label()}{:else}詳細{/if}
	</summary>
	<div class="mt-3">
		{@render children?.()}
	</div>
</details>
