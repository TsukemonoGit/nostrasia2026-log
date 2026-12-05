<script lang="ts">
	import type { PageProps } from './$types';
	import ArticleCard from '#lib/blog/ArticleCard.svelte';
	let { data }: PageProps = $props();

	const articleCount = $derived(data.timeline.filter((item) => item.type === 'article').length);

	const recordCount = $derived(data.timeline.filter((item) => item.type === 'record').length);

	function formatDate(date: string): string {
		return date.slice(5).replace('-', '/');
	}
</script>

<svelte:head>
	<title>支度ログ</title>
	<meta name="description" content="Nostrasiaに向けた準備と、その後の記録。" />
</svelte:head>

<main>
	<header>
		<p>2026 / NOSTRASIA</p>
		<h1>支度の記録</h1>
		<p>上から下へ読む、支度の記録。</p>
		<p>記事 {articleCount}本 / 記録 {recordCount}件</p>
	</header>

	<section class="timeline" aria-label="活動の時系列">
		{#each data.timeline as item (item.type === 'article' ? item.slug : item.date)}
			<article class="timeline-item">
				<time datetime={item.date}>
					{formatDate(item.date)}
				</time>

				{#if item.type === 'article'}
					<ArticleCard article={item} />
				{:else}
					<div class="record">
						<p>{item.text}</p>
						<span>記録</span>
					</div>
				{/if}
			</article>
		{/each}
	</section>
</main>

<style>
	main {
		width: min(100% - 2rem, 760px);
		margin-inline: auto;
		padding-block: 4rem 8rem;
	}

	header {
		margin-bottom: 4rem;
	}

	header > p:first-child {
		font-size: 0.75rem;
		letter-spacing: 0.12em;
	}

	h1 {
		margin-block: 1rem;
		font-size: clamp(2rem, 6vw, 3.5rem);
	}

	.timeline {
		position: relative;
		display: grid;
		gap: 2rem;
	}

	.timeline::before {
		position: absolute;
		top: 0;
		bottom: 0;
		left: 4.25rem;
		width: 1px;
		background: var(--color-border, #ccc);
		content: '';
	}

	.timeline-item {
		position: relative;
		display: grid;
		grid-template-columns: 3.5rem minmax(0, 1fr);
		gap: 1.5rem;
	}

	time {
		padding-top: 0.25rem;
		font-size: 0.8rem;
		font-variant-numeric: tabular-nums;
	}

	.record {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 0.25rem;
	}

	.record p {
		margin: 0;
		line-height: 1.7;
	}

	.record span {
		flex-shrink: 0;
		font-size: 0.7rem;
		opacity: 0.55;
	}

	@media (max-width: 480px) {
		main {
			width: min(100% - 1.5rem, 760px);
		}

		.timeline-item {
			grid-template-columns: 3rem minmax(0, 1fr);
			gap: 1rem;
		}

		.timeline::before {
			left: 3.5rem;
		}
	}
</style>
