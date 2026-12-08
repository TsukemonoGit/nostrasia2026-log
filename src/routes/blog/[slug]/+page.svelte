<script lang="ts">
	import { resolve } from '$app/paths';
	import SideBar from '#lib/SideBar.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const post = $derived(data.post);
	const Article = $derived(data.post?.default);
	const articles = $derived(data.articles);
	const currentIndex = $derived(articles.findIndex((article) => article.slug === data.slug));
	const previous = $derived(currentIndex > 0 ? articles[currentIndex - 1] : undefined);
	const next = $derived(
		currentIndex >= 0 && currentIndex < articles.length - 1 ? articles[currentIndex + 1] : undefined
	);

	let indexDialog = $state<HTMLDialogElement>();
	let indexOpen = $state(false);

	function openIndex() {
		indexOpen = true;
		indexDialog?.showModal();
		document.documentElement.classList.add('overflow-hidden');

		requestAnimationFrame(() => {
			const container = indexDialog?.querySelector<HTMLElement>('[data-sidebar-scroll]');
			const current = indexDialog?.querySelector<HTMLElement>('[aria-current="page"]');
			if (!container || !current) return;

			const top =
				current.getBoundingClientRect().top -
				container.getBoundingClientRect().top +
				container.scrollTop;
			container.scrollTop = Math.max(
				0,
				top - container.clientHeight / 2 + current.clientHeight / 2
			);
		});
	}

	function closeIndex() {
		indexDialog?.close();
	}

	function handleDialogClose() {
		indexOpen = false;
		document.documentElement.classList.remove('overflow-hidden');
	}

	function handleDialogClick(event: MouseEvent) {
		if (event.target === indexDialog) closeIndex();
	}

	$effect(() => () => document.documentElement.classList.remove('overflow-hidden'));
</script>

<svelte:head>
	<title>
		{post ? `${post.metadata.title} | Nostrasia2026 フリマ参加 log` : '記事が見つかりません'}
	</title>
	{#if post}
		<meta name="description" content={post.metadata.summary} />
	{/if}
</svelte:head>

<header class="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
	<div class="mx-auto flex w-full max-w-page items-center gap-3 px-4 py-3 lg:px-6">
		<a
			href={resolve('/')}
			class="group -m-1 flex min-w-0 items-center gap-2 rounded-md p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
		>
			<span
				aria-hidden="true"
				class="text-base text-accent transition-transform duration-150 group-hover:-translate-x-0.5"
			>
				←
			</span>
			<span class="min-w-0">
				<span
					class="block truncate text-sm leading-tight font-bold text-ink transition-colors group-hover:text-accent md:text-base"
				>
					Nostrasia2026 フリマ参加 log
				</span>
				<span class="mt-1 block text-[0.625rem] leading-none text-ink-mute">
					トップページにもどる
				</span>
			</span>
		</a>

		<p class="m-0 ml-auto hidden items-center gap-2 text-[0.6875rem] text-ink-mute lg:flex">
			<span aria-hidden="true" class="size-2 rounded-full bg-accent"></span>
			全 <span class="font-semibold text-ink">{articles.length}</span> 本の log
		</p>

		<button
			type="button"
			onclick={openIndex}
			class="ml-auto flex shrink-0 items-center gap-2 rounded-full border border-line bg-page px-3 py-1.5 text-xs font-semibold text-ink-sub shadow-xs transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
			aria-haspopup="dialog"
			aria-expanded={indexOpen}
			aria-controls="article-index-dialog"
		>
			目次
			<span class="text-[0.6875rem] font-normal text-ink-mute tabular-nums">
				{Math.max(currentIndex, 0) + 1}/{articles.length}
			</span>
		</button>
	</div>
</header>

{#if post && Article}
	<div
		class="mx-auto w-full max-w-page px-4 pt-8 pb-24 lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-6 lg:px-6 lg:pt-10"
	>
		<aside class="hidden lg:block" aria-label="記事の目次">
			<div
				data-sidebar-scroll
				class="sticky top-[5.5rem] max-h-[calc(100dvh_-_7.5rem)] overflow-y-auto pr-1 pb-6"
			>
				<SideBar items={data.timeline} currentSlug={data.slug} />
			</div>
		</aside>

		<main class="min-w-0">
			<div class="mx-auto w-full max-w-[760px]">
				<Article />

				<nav class="mt-6 grid gap-3 sm:grid-cols-2" aria-label="前後の記事">
					{#if previous}
						<a
							data-lane={previous.lane}
							href={resolve('/blog/[slug]', { slug: previous.slug })}
							class="group flex flex-col rounded-card border border-line bg-surface px-4 py-3 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
						>
							<span class="flex items-center gap-1.5 text-[0.6875rem] font-semibold text-ink-mute">
								<span aria-hidden="true" class="text-(--lane)">←</span>
								前の記事
							</span>
							<span
								class="mt-1 text-sm leading-snug font-semibold text-ink transition-colors group-hover:text-(--lane)"
							>
								{previous.title}
							</span>
						</a>
					{/if}

					{#if next}
						<a
							data-lane={next.lane}
							href={resolve('/blog/[slug]', { slug: next.slug })}
							class="group flex flex-col rounded-card border border-line bg-surface px-4 py-3 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:items-end sm:text-right {previous
								? ''
								: 'sm:col-start-2'}"
						>
							<span class="flex items-center gap-1.5 text-[0.6875rem] font-semibold text-ink-mute">
								次の記事
								<span aria-hidden="true" class="text-(--lane)">→</span>
							</span>
							<span
								class="mt-1 text-sm leading-snug font-semibold text-ink transition-colors group-hover:text-(--lane)"
							>
								{next.title}
							</span>
						</a>
					{/if}
				</nav>
			</div>
		</main>
	</div>
{:else}
	<main class="mx-auto w-full max-w-page px-4 py-24">
		<p class="m-0 text-ink-sub">記事が見つかりません。</p>
		<a href={resolve('/')} class="mt-4 inline-block text-sm font-bold text-accent hover:underline">
			← トップページにもどる
		</a>
	</main>
{/if}

<dialog
	bind:this={indexDialog}
	id="article-index-dialog"
	onclick={handleDialogClick}
	onclose={handleDialogClose}
	aria-labelledby="index-title"
	class="index-sheet lg:hidden"
>
	<div class="mx-auto mt-2 h-1 w-10 rounded-full bg-line-strong" aria-hidden="true"></div>

	<div class="mt-3 flex items-center justify-between border-b border-line px-5 pb-3">
		<h2 id="index-title" class="m-0 text-sm font-bold text-ink">log の目次</h2>
		<button
			type="button"
			onclick={closeIndex}
			class="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink-sub transition-colors hover:border-line-strong hover:text-ink"
		>
			閉じる
		</button>
	</div>

	<div data-sidebar-scroll class="max-h-[calc(85dvh_-_5.5rem)] overflow-y-auto px-5 pt-4 pb-8">
		<SideBar items={data.timeline} currentSlug={data.slug} onNavigate={closeIndex} />
	</div>
</dialog>

<style>
	.index-sheet {
		position: fixed;
		inset: auto 0 0;
		width: 100%;
		max-width: 100%;
		max-height: 85dvh;
		margin: 0;
		padding: 0;
		overflow: hidden;
		border: 1px solid var(--color-line-strong);
		border-bottom: 0;
		border-radius: 1rem 1rem 0 0;
		background: var(--color-paper);
		color: var(--color-ink);
		box-shadow: 0 -12px 40px rgb(43 43 43 / 0.16);
	}

	.index-sheet[open] {
		animation: sheet-up 0.22s ease-out;
	}

	.index-sheet::backdrop {
		background: rgb(43 43 43 / 0.35);
		backdrop-filter: blur(2px);
	}

	@keyframes sheet-up {
		from {
			transform: translateY(1.5rem);
			opacity: 0;
		}
		to {
			transform: translateY(0);
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.index-sheet[open] {
			animation: none;
		}
	}
</style>
