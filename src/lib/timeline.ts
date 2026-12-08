import type { Article, LogItem, Phase } from './types.ts';

/** トップページ・目次・前後記事ナビで共有するフェーズの表示順 */
export const phaseOrder: Phase[] = ['jun', 'sep', 'oct', 'nov', 'event', 'after'];

const phaseRank = new Map(phaseOrder.map((phase, index) => [phase, index]));

const rankOf = (phase: Phase) => phaseRank.get(phase) ?? phaseOrder.length;

/** [フェーズ, そのフェーズのログ] の組 */
export type PhaseGroup = [phase: Phase, items: LogItem[]];

export function isArticle(item: LogItem): item is Article {
	return item.type === 'article';
}

/** 日付順に並べ替える（元の配列は変更しない） */
export function sortByDate(items: LogItem[]): LogItem[] {
	return [...items].sort((a, b) => a.date.localeCompare(b.date));
}

/** ログをフェーズごとにまとめ、フェーズの表示順に並べる */
export function groupByPhase(items: LogItem[]): PhaseGroup[] {
	const groups = new Map<Phase, LogItem[]>();

	for (const item of items) {
		const list = groups.get(item.phase);
		if (list) list.push(item);
		else groups.set(item.phase, [item]);
	}

	return [...groups.entries()].sort(([a], [b]) => rankOf(a) - rankOf(b));
}

/** フェーズ順に並べた記事だけの一覧 */
export function articlesInOrder(items: LogItem[]): Article[] {
	return groupByPhase(items).flatMap(([, phaseItems]) => phaseItems.filter(isArticle));
}

export function countByType(items: LogItem[]) {
	const articles = items.filter(isArticle).length;
	return { articles, records: items.length - articles };
}

/** 目次・タイムラインの each キー */
export function logKey(item: LogItem, index: number): string {
	return isArticle(item) ? item.slug : `${item.date}-${index}`;
}
