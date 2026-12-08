<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label?: Snippet;
		children?: Snippet;
	}
	let { label, children }: Props = $props();
</script>

<section
	class="[&>hr]:my-8 [&>hr]:border-line-strong [&>p]:my-4 [&>p]:text-center [&>p]:text-xs [&>p]:leading-relaxed [&>p]:text-ink-mute [&_ul]:whitespace-normal [&_ol]:whitespace-normal"
>
	<div
		class="mb-3 flex items-center gap-2 border-b border-line pb-2 text-xs font-bold text-ink-sub"
	>
		<span class="size-2 rounded-full bg-(--lane)"></span>
		{#if label}{@render label()}{:else}チャットログ{/if}
	</div>
	<div
		class="[&>hr]:my-8 [&>hr]:border-line-strong [&>p]:my-4 [&>p]:text-center [&>p]:text-xs [&>p]:leading-relaxed [&>p]:text-ink-mute"
	>
		{@render children?.()}
	</div>
</section>
