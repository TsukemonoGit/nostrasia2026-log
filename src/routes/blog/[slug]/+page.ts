import type { PageLoad } from './$types';
import { getArticles, getTimeline, loadArticle } from '#lib/blog/articles.ts';

export const load: PageLoad = async ({ params }) => ({
	slug: params.slug,
	articles: getArticles(),
	timeline: getTimeline(),
	post: await loadArticle(params.slug)
});
