<script lang="ts">
	import { laneLabels, type ArticleMeta } from '#lib/types.ts';
	import { /*  asset, */ resolve } from '$app/paths';
	// import type { AssetPath } from '$app/types';
	import type { Snippet } from 'svelte';

	interface Props extends ArticleMeta {
		children: Snippet;
	}
	let { title, date, dateLabel, lane, /*  phase, */ summary, /* thumb, */ children }: Props =
		$props();

	import type { Attachment } from 'svelte/attachments';

	// 画像の縦横比(幅/高さ)を --r に入れる
	const fitImages: Attachment<HTMLElement> = (node) => {
		const setRatio = (img: HTMLImageElement) => {
			if (img.naturalWidth && img.naturalHeight) {
				img.style.setProperty('--r', String(img.naturalWidth / img.naturalHeight));
			}
		};
		const onLoad = (e: Event) => {
			if (e.target instanceof HTMLImageElement) setRatio(e.target);
		};
		node.querySelectorAll('img').forEach(setRatio);
		node.addEventListener('load', onLoad, true);
		return () => node.removeEventListener('load', onLoad, true);
	};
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

	<header class=" mt-8 mb-10">
		<!-- {#if thumb}
			<img
				src={asset(thumb as AssetPath)}
				alt=""
				class="aspect-square h-24 w-24 rounded-card border border-line object-cover"
			/>
		{:else}
			<div
				class=" flex aspect-square h-24 w-24 items-center justify-center rounded-card border border-dashed border-photo-line bg-photo text-xs text-ink-mute"
			>
				写真
			</div>
		{/if} -->
		<div>
			<p class="mb-3 flex items-center gap-2 text-xs font-bold text-accent">
				<time datetime={date}>{dateLabel}</time>
				<span class="rounded-full bg-(--lane-soft) px-2.5 py-0.5 text-(--lane)">
					{laneLabels[lane]}
				</span>
			</p>
			<h1 class="text-3xl leading-tight font-bold tracking-tight text-ink md:text-4xl">{title}</h1>
			{#if summary}
				<p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-sub">{summary}</p>
			{/if}
		</div>
	</header>

	<div
		{@attach fitImages}
		class="prose max-w-none
			prose-headings:break-after-avoid prose-headings:tracking-tight
			prose-h2:mt-10 prose-h2:mb-3 prose-h2:border-l-4 prose-h2:border-(--lane) prose-h2:pl-3 prose-h2:text-xl prose-h2:font-bold prose-h2:text-(--lane)
			prose-h3:mt-10 prose-h3:mb-4 prose-h3:border-b prose-h3:border-line prose-h3:pb-2 prose-h3:text-xl prose-h3:font-bold prose-h3:text-ink
			prose-h4:mt-8 prose-h4:mb-3 prose-h4:border-l-2 prose-h4:border-(--lane) prose-h4:pl-3 prose-h4:text-base prose-h4:font-bold prose-h4:text-ink
			prose-h5:mt-6 prose-h5:mb-2 prose-h5:text-sm prose-h5:font-bold prose-h5:text-ink-sub
			prose-h6:mt-6 prose-h6:mb-2 prose-h6:text-xs prose-h6:font-bold prose-h6:tracking-wider prose-h6:text-ink-mute
			prose-p:mt-0 prose-p:mb-6 prose-p:text-[0.9375rem] prose-p:leading-[1.9] prose-p:text-ink-body
			prose-a:text-info prose-a:underline
			prose-a:underline-offset-4 prose-a:hover:text-accent prose-blockquote:mt-0 prose-blockquote:mb-6
			prose-blockquote:rounded-card prose-blockquote:border-0 prose-blockquote:bg-surface-soft prose-blockquote:px-5 prose-blockquote:py-4
			prose-blockquote:font-bold prose-blockquote:text-ink prose-blockquote:not-italic prose-figure:mt-0 prose-figure:mb-6 prose-figure:[column-span:all] prose-figcaption:mt-2 prose-figcaption:text-xs prose-figcaption:text-ink-sub prose-strong:font-bold
			prose-strong:text-ink prose-code:rounded prose-code:bg-chip
			prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[0.85em] prose-code:font-normal prose-code:text-chip-ink prose-code:before:content-none prose-code:after:content-none prose-ul:mt-0 prose-ul:mb-6
			prose-li:my-1 prose-li:text-[0.9375rem] prose-li:text-ink-body
			prose-img:my-0 prose-img:h-auto prose-img:w-[calc(18rem*max(1,var(--r,1)))] prose-img:max-w-full prose-img:rounded-card prose-img:border prose-img:border-line
			prose-hr:border-line [&_blockquote_p]:m-0 [&_blockquote_p]:before:content-none
			[&_blockquote_p]:after:content-none
			[&_pre_code]:rounded-none [&_pre_code]:bg-transparent [&_pre_code]:p-0
			[&_pre_code]:text-[0.85em] [&_pre_code]:leading-[1.7] [&_pre_code]:text-inherit"
	>
		{@render children()}
	</div>

	<footer class="mt-12 border-t border-line pt-6">
		<a href={resolve('/')} class="text-sm font-bold text-(--lane) hover:underline">
			← Top にもどる
		</a>
	</footer>
</article>
