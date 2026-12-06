<!--narrは、「narration（地の文・語り）」を略した、私がつけた名前。mdsvexの機能ではなく、chatやsepと同じく、自分で作ったディレクティブの名前。-->
<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
	}
	let { children }: Props = $props();
</script>

<div class="narr my-6 text-center">
	{@render children?.()}
</div>

<style>
	.narr :global(p) {
		margin: 0 0 0.25rem;
		font-size: 0.875rem;
		line-height: 1.7;
		color: var(--color-ink-sub);
	}
	.narr :global(p:last-child) {
		margin-bottom: 0;
	}
</style>
