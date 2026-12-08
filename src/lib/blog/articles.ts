import { records } from '#lib/records/index.ts';
import { articlesInOrder, sortByDate } from '#lib/timeline.ts';
import type { Article, ArticleMeta, LogItem } from '#lib/types.ts';
import type { Component } from 'svelte';

export interface PostModule {
	default: Component;
	metadata: ArticleMeta;
}

// 目次用に全記事のメタデータだけをまとめて読み込む
const metaModules = import.meta.glob<ArticleMeta>('/src/lib/blog/*/+page.svx', {
	query: '?metadata',
	import: 'metadata',
	eager: true
});

// 本文は表示する記事だけを遅延読み込みする
const articleModules = import.meta.glob<PostModule>('/src/lib/blog/*/+page.svx');

const allArticles: Article[] = Object.entries(metaModules).map(([path, metadata]) => ({
	...metadata,
	type: 'article' as const,
	slug: path.split('/').at(-2)!
}));

/** 記事メタと記録を日付順にまとめたタイムライン */
export function getTimeline(): LogItem[] {
	return sortByDate([...allArticles, ...records]);
}

/** 前後記事ナビ・進捗表示用。フェーズ順 → 日付順 */
export function getArticles(): Article[] {
	return articlesInOrder(getTimeline());
}

/** 本文コンポーネントを必要なときだけ読み込む */
export async function loadArticle(slug: string): Promise<PostModule | null> {
	const loader = articleModules[`/src/lib/blog/${slug}/+page.svx`];
	return loader ? await loader() : null;
}
