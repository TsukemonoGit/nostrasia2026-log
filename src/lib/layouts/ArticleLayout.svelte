<script lang="ts">
	import { laneLabels, pheseLabels, type ArticleMeta } from '#lib/types.ts';
	import { asset, resolve } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import type { Snippet } from 'svelte';

	interface Props extends ArticleMeta {
		children: Snippet;
	}
	let { title, date, dateLabel, lane, phase, summary, thumb, children }: Props = $props();
</script>

<article
	data-lane={lane}
	class="mx-auto my-4 max-w-page rounded-card border border-line-strong bg-page px-5 pt-8 pb-16 md:my-8 md:px-12 md:pt-12"
>
	<a
		href={resolve('/')}
		class="inline-block rounded-full border border-line px-3 py-1 text-xs text-ink-mute transition-colors hover:border-(--lane) hover:text-(--lane)"
	>
		← Top
	</a>

	<header class="mt-8 mb-10">
		<div class="mb-5 h-1 w-12 rounded-full bg-(--lane)"></div>
		<p class="mb-3 flex items-center gap-2 text-xs font-bold text-accent">
			<time datetime={date}>{dateLabel}</time>
			<span class="rounded-full bg-(--lane-soft) px-2.5 py-0.5 text-(--lane)">
				{laneLabels[lane]}
			</span>
			<span class="font-normal text-ink-mute">{pheseLabels[phase]}</span>
		</p>
		<h1 class="text-3xl leading-tight font-bold tracking-tight text-ink md:text-4xl">{title}</h1>
		{#if summary}
			<p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-sub">{summary}</p>
		{/if}
	</header>

	{#if thumb}
		<img
			src={asset(thumb as AssetPath)}
			alt=""
			class="mb-10 aspect-2/1 w-full rounded-card border border-line object-cover md:aspect-[1240/290]"
		/>
	{:else}
		<div
			class="mb-10 flex aspect-2/1 w-full items-center justify-center rounded-card border border-dashed border-photo-line bg-photo text-xs text-ink-mute md:aspect-[1240/290]"
		>
			写真
		</div>
	{/if}

	<div
		class="prose max-w-none md:columns-2 md:gap-16
			prose-h2:mt-0 prose-h2:mb-3 prose-h2:break-after-avoid prose-h2:border-l-4 prose-h2:border-(color:--lane) prose-h2:pl-3 prose-h2:text-sm prose-h2:font-bold prose-h2:text-(--lane)
			prose-p:mt-0 prose-p:mb-6 prose-p:text-[0.9375rem] prose-p:leading-[1.9] prose-p:text-ink-body
			prose-a:text-info prose-a:underline
			prose-a:underline-offset-4 prose-a:hover:text-accent prose-blockquote:mt-0 prose-blockquote:mb-6
			prose-blockquote:rounded-card prose-blockquote:border-0 prose-blockquote:bg-surface-soft prose-blockquote:px-5 prose-blockquote:py-4
			prose-blockquote:font-bold prose-blockquote:text-ink prose-blockquote:not-italic prose-figure:mt-0 prose-figure:mb-6 prose-figure:[column-span:all] prose-figcaption:mt-2 prose-figcaption:text-xs prose-figcaption:text-ink-sub prose-strong:font-bold
			prose-strong:text-ink prose-code:rounded prose-code:bg-chip
			prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[0.85em] prose-code:font-normal prose-code:text-chip-ink prose-code:before:content-none prose-code:after:content-none prose-ul:mt-0 prose-ul:mb-6
			prose-li:my-1 prose-li:text-[0.9375rem] prose-li:text-ink-body
			prose-img:my-0 prose-img:rounded-card prose-img:border
			prose-img:border-line prose-hr:border-line [&_blockquote_p]:m-0 [&_blockquote_p]:before:content-none
			[&_blockquote_p]:after:content-none"
	>
		{@render children()}
	</div>

	<footer class="mt-12 border-t border-line pt-6">
		<a href={resolve('/')} class="text-sm font-bold text-(--lane) hover:underline">
			← Top にもどる
		</a>
	</footer>
</article>
