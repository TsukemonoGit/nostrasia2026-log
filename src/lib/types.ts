/** レーン（カテゴリ）。app.css の [data-lane] と一致させる */
export type Lane = 'thing' | 'app' | 'design';

export const laneLabels: Record<Lane, string> = {
	thing: 'モノ',
	app: 'アプリ',
	design: 'デザイン'
};

/** フェーズ（縦ログの見出しグループ） */
export type Phase = 'jun' | 'sep' | 'oct' | 'nov' | 'event' | 'after';

export const phaseLabels: Record<Phase, string> = {
	jun: 'jun',
	sep: 'sep',
	oct: 'oct',
	nov: 'nov',
	event: 'Nostrasia2026',
	after: 'その後'
};

/** 記事の frontmatter（.svx 先頭の YAML） */
export type ArticleMeta = {
	title: string;
	/** 並び替え用。ISO形式 YYYY-MM-DD */
	date: string;
	/** 表示用。「9月下旬」「10/13–22」「当日」等 */
	dateLabel: string;
	lane: Lane;
	phase: Phase;
	summary: string;
	/** サムネイル。未設定ならプレースホルダー表示 */
	thumb?: string;
	/** 記事末尾に出す GitHub リポジトリのURL */
	repos?: string[];
	/** 「使ったもの」チップ */
	// tools?: string[];
};

/** 記事（メタ + スラッグ） */
export type Article = ArticleMeta & {
	type: 'article';
	/** ファイル名から生成。URL は /posts/[slug] */
	slug: string;
};

/** 記録（ページなし。日付と一行のみ） */
export type RecordItem = {
	type: 'record';
	date: string;
	dateLabel: string;
	text: string;
	phase: Phase;
};

/** 縦ログの1要素 */
export type LogItem = Article | RecordItem;
