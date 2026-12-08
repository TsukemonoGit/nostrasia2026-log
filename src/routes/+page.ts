import type { PageLoad } from './$types';
import { getTimeline } from '#lib/blog/articles.ts';

export const load: PageLoad = () => ({
	timeline: getTimeline()
});
