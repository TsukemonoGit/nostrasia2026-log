<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		date: string;
		children: Snippet;
	}
	let { title, date, children }: Props = $props();
</script>

<article>
	<h1>{title}</h1>
	<time datetime={date}>{date}</time>

	{@render children()}
</article>
