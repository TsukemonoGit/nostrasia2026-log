<script lang="ts">
	import type { PageProps } from './$types';
	import ArticleCard from '#lib/blog/ArticleCard.svelte';
	import { countByType, groupByPhase, isArticle, logKey } from '#lib/timeline.ts';
	import { phaseLabels } from '#lib/types.ts';

	let { data }: PageProps = $props();

	const counts = $derived(countByType(data.timeline));
	const phaseGroups = $derived(groupByPhase(data.timeline));
</script>

<svelte:head>
	<title>Nostrasia2026 フリマ参加 log</title>
	<meta name="description" content="Nostrasia2026 に向けた支度の記録。" />
</svelte:head>

<main class="mx-auto w-[min(100%-2rem,760px)] pt-16 pb-32">
	<header class="mb-12">
		<h1 class="mt-2 text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.2] font-bold text-ink">
			Nostrasia2026 フリマ参加 log
		</h1>
		<p class="mt-4 text-sm leading-[1.8] text-ink-sub">
			これは、「<a
				href="https://adventar.org/calendars/12866"
				target="_blank"
				rel="noopener noreferrer"
			>
				Nostr dvent Calendar 2026
			</a>」の11日目の記事です。<br />
			昨日は、ocknamoさんの「<a href="https://zenn.dev/ocknamo/articles/2a038c23d8bc19" target="_blank" rel="noopener noreferrer">
				MuseをSNSのボットアカウントとして運用する
			</a>」でした<br />
			明日は、しおんさんの「<a href="https://note.com/shi_on_72/n/nbeb2d60eb31c" target="_blank" rel="noopener noreferrer">
				Nostrで音楽SNS「Curatly」を作り始めた話
			</a>」です。
		</p>
		<p class="mt-4 text-sm leading-[1.8] text-ink-sub">
			11/29 GOX Tokyoで行われたNostrasia2026<br />
			にむけてあれこれいっぱいやったのでひとつの記事にはおさまらなかったやつ
		</p>
	</header>

	<div class="flex-end flex flex-col-reverse items-end justify-between gap-x-6 gap-y-2">
		<p class="m-0 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.6875rem] text-ink-sub">
			<span class="flex items-center gap-1.5">
				<span aria-hidden="true" class="size-2 rounded-full bg-accent"></span>
				記事{counts.articles}本
			</span>
			<span class="flex items-center gap-1.5 text-ink-mute">
				<span aria-hidden="true" class="size-2 rounded-full border border-dot bg-page"></span>
				記録{counts.records}件
			</span>
		</p>
	</div>

	<div class="grid gap-16" aria-label="活動の時系列">
		{#each phaseGroups as [phaseId, phaseItems] (phaseId)}
			<section class="grid gap-6" data-phase={phaseId} aria-label={phaseId}>
				<h3
					class="m-0 flex items-center gap-3 text-sm font-semibold tracking-widest text-ink-sub after:h-px after:flex-1 after:bg-line after:content-['']"
				>
					{phaseLabels[phaseId]}
				</h3>

				<div
					class="relative grid gap-6 before:absolute before:top-2 before:bottom-2 before:left-18 before:w-px before:bg-line before:content-[''] sm:before:left-23"
				>
					{#each phaseItems as item, idx (logKey(item, idx))}
						<article
							class="relative grid grid-cols-[4rem_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-6"
							data-phase={item.phase}
							data-type={item.type}
						>
							<time
								class="pt-[0.2rem] text-right text-[0.8125rem] text-ink-mute tabular-nums"
								datetime={item.date}
							>
								{item.dateLabel}
							</time>

							<span
								aria-hidden="true"
								class="absolute top-[0.45rem] left-18 size-2 -translate-x-1/2 rounded-full sm:left-23 {item.type ===
								'article'
									? 'bg-accent'
									: 'border border-dot bg-page'}"
							></span>

							<div class="min-w-0">
								{#if isArticle(item)}
									<ArticleCard article={item} />
								{:else}
									<p class="m-0 py-[0.15rem] text-[0.9375rem] leading-[1.7] text-ink-sub">
										{item.text}
									</p>
								{/if}
							</div>
						</article>
					{/each}
				</div>
			</section>
		{/each}
	</div>
</main>

<style>
	header a {
		color: var(--color-accent);
		font-weight: 500;
		text-decoration-line: underline;
		text-decoration-color: color-mix(in srgb, var(--color-accent) 40%, transparent);
		text-decoration-thickness: 1px;
		text-underline-offset: 0.25em;
		transition: text-decoration-color 0.15s;
	}

	header a:hover {
		text-decoration-color: var(--color-accent);
	}

	header a:focus-visible {
		border-radius: 2px;
		outline: 2px solid var(--color-accent);
		outline-offset: 2px;
	}
</style>
