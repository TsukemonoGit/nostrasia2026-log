import type { PageLoad } from './$types';
import type { Article, ArticleMeta, LogItem, Phase } from '#lib/types.ts';
import { records } from '#lib/records/index.js';
import type { Component } from 'svelte';

interface PostModule {
	default: Component;
	metadata: ArticleMeta;
}

// トップページのフェーズ表示と同じ順番で前後の記事を決める
const phaseOrder: Phase[] = ['jun', 'sep', 'oct', 'nov', 'event', 'after'];

// 目次用に全記事のメタデータだけをまとめて読み込む
const metaModules = import.meta.glob<ArticleMeta>('/src/lib/blog/*/+page.svx', {
	query: '?metadata',
	import: 'metadata',
	eager: true
});

// 本文は表示する記事だけを遅延読み込みする
const articleModules = import.meta.glob<PostModule>('/src/lib/blog/*/+page.svx');

export const load: PageLoad = async ({ params }) => {
	const articles: Article[] = Object.entries(metaModules)
		.map(([path, metadata]) => ({
			...metadata,
			type: 'article' as const,
			slug: path.split('/').at(-2)!
		}))
		.sort(
			(a, b) =>
				phaseOrder.indexOf(a.phase) - phaseOrder.indexOf(b.phase) || a.date.localeCompare(b.date)
		);

	const loader = articleModules[`/src/lib/blog/${params.slug}/+page.svx`];
	const post = loader ? await loader() : null;

	// 目次には記事がない「記録」も並べる
	const timeline: LogItem[] = [...articles, ...records].sort((a, b) =>
		a.date.localeCompare(b.date)
	);

	return {
		slug: params.slug,
		articles,
		timeline,
		post
	};
};
