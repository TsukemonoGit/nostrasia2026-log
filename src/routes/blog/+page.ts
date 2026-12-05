interface PostMetadata {
	title: string;
	date: string;
	// 必要なフィールドを定義
}

// Vite 5+の場合（ただし query/import 併用時は型推論が効きにくい）
const posts = import.meta.glob<PostMetadata>('./*/+page.svx', {
	query: '?metadata',
	import: 'metadata',
	eager: true
});
console.log(posts);
export function load() {
	return {
		posts: Object.entries(posts).map(([path, metadata]) => ({
			slug: path.split('/')[1],
			...metadata
		}))
	};
}
