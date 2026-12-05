<script lang="ts">
	import { type Article, laneLabels } from '#lib/types.ts';
	import { resolve } from '$app/paths';

	interface Props {
		article: Article;
	}

	let { article }: Props = $props();
</script>

<a
	class="article-card shadow-xs transition duration-75 hover:scale-101 hover:shadow-md active:scale-99 active:shadow-none"
	data-lane={article.lane}
	href={resolve('/blog/[slug]', { slug: article.slug })}
>
	<div class="article-thumb">
		{#if article.thumb}
			<img src={article.thumb} alt="" loading="lazy" />
		{:else}
			<div class="thumb-placeholder" aria-hidden="true">
				<span>{String(article.no).padStart(2, '0')}</span>
			</div>
		{/if}
	</div>

	<div class="article-content">
		<div class="article-meta">
			<span class="article-lane">{laneLabels[article.lane]}</span>
			<span class="article-number">No.{String(article.no).padStart(2, '0')}</span>
			<time class="article-date" datetime={article.date}>{article.dateLabel}</time>
		</div>

		<h2>{article.title}</h2>

		<p class="article-summary">{article.summary}</p>

		<!-- 	{#if article.tools?.length}
			<ul class="article-tools" aria-label="使用したもの">
				{#each article.tools as tool (tool)}
					<li>{tool}</li>
				{/each}
			</ul>
		{/if} -->

		<span class="read-more">
			記事を読む <span aria-hidden="true">→</span>
		</span>
	</div>
</a>

<style>
	.article-card {
		display: grid;
		grid-template-columns: 112px minmax(0, 1fr);
		gap: 16px;
		padding: 14px;
		overflow: hidden;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-card);
		border-left: 3px solid var(--lane);
		background: var(--color-surface);
		color: inherit;
		text-decoration: none;
	}

	.article-thumb {
		position: relative;
		min-height: 112px;
		overflow: hidden;
		border-radius: 0.25rem;
		background: var(--color-photo-soft);
	}

	.article-thumb img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.thumb-placeholder {
		display: grid;
		width: 100%;
		height: 100%;
		min-height: 112px;
		place-items: center;
		color: var(--color-ink-mute);
	}

	.thumb-placeholder span {
		font-size: 1.5rem;
		font-variant-numeric: tabular-nums;
		opacity: 0.5;
	}

	.article-content {
		display: flex;
		min-width: 0;
		flex-direction: column;
		align-items: flex-start;
	}

	.article-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
		margin-bottom: 7px;
	}

	.article-lane {
		padding: 3px 10px;
		border-radius: 999px;
		background: var(--lane-soft);
		color: var(--lane);
		font-size: 0.75rem;
		font-weight: 600;
	}

	.article-number,
	.article-date {
		color: var(--color-ink-mute);
		font-size: 0.75rem;
		font-variant-numeric: tabular-nums;
	}

	h2 {
		margin: 0;
		color: var(--color-ink);
		font-size: 1.125rem;
		font-weight: 600;
		line-height: 1.5;
	}

	.article-summary {
		margin: 5px 0 0;
		color: var(--color-ink-desc);
		font-size: 0.875rem;
		line-height: 1.7;
	}

	/* .article-tools {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin: 12px 0 0;
		padding: 0;
		list-style: none;
	} */

	/* .article-tools li {
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--color-chip);
		color: var(--color-chip-ink);
		font-size: 0.75rem;
		line-height: 1.5;
	} */

	.read-more {
		margin-top: auto;
		padding-top: 12px;
		color: var(--lane);
		font-size: 0.875rem;
		font-weight: 600;
	}

	@media (max-width: 640px) {
		.article-card {
			grid-template-columns: 88px minmax(0, 1fr);
			gap: 12px;
			padding: 10px;
		}

		.article-thumb,
		.thumb-placeholder {
			min-height: 96px;
		}

		h2 {
			font-size: 1rem;
		}

		.article-summary {
			font-size: 0.8125rem;
		}
	}

	@media (max-width: 380px) {
		.article-card {
			grid-template-columns: 72px minmax(0, 1fr);
			gap: 10px;
			padding: 8px;
		}

		.article-thumb,
		.thumb-placeholder {
			min-height: 80px;
		}

		.article-meta {
			gap: 7px;
		}
	}
</style>
