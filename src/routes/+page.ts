import type { PageLoad } from './$types';
import type { Article, ArticleMeta, LogItem } from '#lib/types.js';
import { records } from '#lib/records/index.js';

const articleModules = import.meta.glob<{
	metadata: ArticleMeta;
}>('/src/lib/blog/*/+page.svx');

export const load: PageLoad = async () => {
	const articles: Article[] = await Promise.all(
		Object.entries(articleModules).map(async ([path, loader]) => {
			const { metadata } = await loader();

			return {
				...metadata,
				type: 'article',
				slug: path.split('/').at(-2)!
			} satisfies Article;
		})
	);

	const timeline: LogItem[] = [...articles, ...records].sort((a, b) =>
		a.date.localeCompare(b.date)
	);

	return { timeline };
};
