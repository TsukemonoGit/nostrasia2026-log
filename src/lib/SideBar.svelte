<script lang="ts">
	import { resolve } from '$app/paths';
	import { SvelteMap } from 'svelte/reactivity';
	import type { Attachment } from 'svelte/attachments';
	import { pheseLabels, type Article, type Phase } from '#lib/types.ts';

	interface Props {
		articles: Article[];
		currentSlug: string;
		/** モバイルの目次シートなど、遷移時に閉じたいときに使う */
		onNavigate?: () => void;
	}

	let { articles, currentSlug, onNavigate }: Props = $props();

	const currentIndex = $derived(articles.findIndex((article) => article.slug === currentSlug));
	const progress = $derived(
		articles.length > 0 ? ((Math.max(currentIndex, 0) + 1) / articles.length) * 100 : 0
	);

	// トップページと同じ「フェーズ → 記事」のまとまりを作る
	const phaseGroups = $derived.by(() => {
		const groups = new SvelteMap<Phase, Article[]>();
		for (const article of articles) {
			const list = groups.get(article.phase);
			if (list) list.push(article);
			else groups.set(article.phase, [article]);
		}
		return [...groups] as [Phase, Article[]][];
	});

	let currentLink = $state<HTMLAnchorElement>();

	const bindCurrent =
		(isCurrent: boolean): Attachment<HTMLAnchorElement> =>
		(node) => {
			if (isCurrent) currentLink = node;
			return () => {
				if (currentLink === node) currentLink = undefined;
			};
		};

	// 現在の記事が目次からはみ出しているときだけ、その位置まで寄せる
	$effect(() => {
		const node = currentLink;
		if (!node) return;

		const container = node.closest<HTMLElement>('[data-sidebar-scroll]');
		if (!container || container.clientHeight === 0) return;

		const top =
			node.getBoundingClientRect().top -
			container.getBoundingClientRect().top +
			container.scrollTop;
		container.scrollTop = Math.max(0, top - container.clientHeight / 2 + node.clientHeight / 2);
	});
</script>

<div class="sticky top-0 z-10 -mx-0.5 bg-paper/95 px-0.5 pb-2 backdrop-blur-sm">
	<div
		class="rounded-card border border-line bg-page/70 p-3.5"
		data-lane={articles[currentIndex]?.lane}
	>
		<div class="flex items-baseline justify-between gap-3">
			<p class="m-0 text-[0.6875rem] font-bold tracking-[0.18em] text-ink-sub">読んでいる場所</p>
			<p class="m-0 text-[0.6875rem] text-ink-mute tabular-nums">
				<span class="font-semibold text-ink">{Math.max(currentIndex, 0) + 1}</span>
				<span class="mx-0.5">/</span>
				{articles.length}
			</p>
		</div>

		<div
			class="mt-2.5 h-1 overflow-hidden rounded-full bg-line/70"
			role="progressbar"
			aria-label="読んでいる記事の位置"
			aria-valuemin={1}
			aria-valuemax={articles.length}
			aria-valuenow={Math.max(currentIndex, 0) + 1}
		>
			<div
				class="h-full rounded-full bg-(--lane) transition-[width] duration-300"
				style:width={`${progress}%`}
			></div>
		</div>
	</div>
</div>

<nav class="mt-5" aria-label="記事一覧">
	<div class="grid gap-5">
		{#each phaseGroups as [phase, items] (phase)}
			<section aria-label={pheseLabels[phase]}>
				<h3
					class="m-0 mb-1.5 flex items-center gap-2 text-[0.625rem] font-bold tracking-[0.2em] text-ink-mute uppercase after:h-px after:flex-1 after:bg-line after:content-['']"
				>
					{pheseLabels[phase]}
				</h3>

				<ol
					class="relative m-0 list-none p-0 before:absolute before:top-2 before:bottom-2 before:left-[3.5px] before:w-px before:bg-line before:content-['']"
				>
					{#each items as article (article.slug)}
						{@const isCurrent = article.slug === currentSlug}
						<li>
							<a
								{@attach bindCurrent(isCurrent)}
								href={resolve('/blog/[slug]', { slug: article.slug })}
								data-lane={article.lane}
								aria-current={isCurrent ? 'page' : undefined}
								onclick={() => onNavigate?.()}
								class="group relative flex items-start gap-2.5 rounded-md py-1.5 pr-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
							>
								<span
									aria-hidden="true"
									class="relative z-10 mt-[0.32rem] size-2 shrink-0 rounded-full border transition-all {isCurrent
										? 'border-(--lane) bg-(--lane) ring-4 ring-(--lane-soft)'
										: 'border-(--lane)/60 bg-page group-hover:border-(--lane)'}"
								></span>

								<span class="min-w-0 flex-1">
									<span
										class="block text-[0.6875rem] leading-none tabular-nums {isCurrent
											? 'font-semibold text-(--lane)'
											: 'text-ink-mute'}"
									>
										{article.dateLabel || article.date}
									</span>
									<span
										class="mt-1 block text-[0.8125rem] leading-[1.45] {isCurrent
											? 'font-semibold text-ink'
											: 'font-medium text-ink-sub group-hover:text-ink'}"
									>
										{article.title}
									</span>
								</span>

								{#if isCurrent}
									<span
										class="mt-[0.15rem] shrink-0 rounded-full bg-(--lane-soft) px-1.5 py-0.5 text-[0.5625rem] font-bold text-(--lane)"
									>
										いま
									</span>
								{/if}
							</a>
						</li>
					{/each}
				</ol>
			</section>
		{/each}
	</div>
</nav>
