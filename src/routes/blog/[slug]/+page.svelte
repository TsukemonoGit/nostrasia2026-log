<script lang="ts">
	import type { ArticleMeta } from '#lib/types.ts';
	import { page } from '$app/state';

	import type { Component } from 'svelte';

	interface PostModule {
		default: Component;
		metadata: ArticleMeta;
	}

	// 記事ファイルをまとめて読み込む
	const postModules = import.meta.glob<PostModule>('/src/lib/blog/*/+page.svx', { eager: true });

	// ファイルパスからslugと記事情報を作る
	const posts = Object.entries(postModules).map(([path, module]) => ({
		slug: path.split('/').at(-2)!,
		component: module.default,
		metadata: module.metadata
	}));

	// URLのslugに一致する記事を取得
	const post = $derived(posts.find((item) => item.slug === page.params.slug));

	// 表示するSvelteコンポーネント
	const Article = $derived(post?.component);
</script>

{#if post && Article}
	<Article />
{:else}
	<p>記事が見つかりません。</p>
{/if}
