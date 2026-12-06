<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label?: Snippet;
	}
	let { label }: Props = $props();
</script>

<div class="my-6 flex items-center gap-3 text-xs text-ink-mute" role="separator">
	<span class="h-px flex-1 bg-line-strong"></span>
	{#if label}
		<span>{@render label()}</span>
		<span class="h-px flex-1 bg-line-strong"></span>
	{/if}
</div>
