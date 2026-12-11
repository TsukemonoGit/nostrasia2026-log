import type { Attachment } from 'svelte/attachments';

/** 拡大表示する画像の情報 */
export type ZoomTarget = {
	src: string;
	alt: string;
	/** 拡大元の img。開閉アニメーションの起点に使う */
	origin: HTMLImageElement;
};

export type ImageZoomOptions = {
	/** 拡大表示したくない画像のセレクタ（リンク内の画像は常に除外） */
	exclude?: string;
};

/**
 * 子孫の画像をクリック / Enter / Space で拡大表示できるようにする attachment。
 * リンク内の画像は本来の遷移を優先して対象外にする。
 */
export function imageZoom(
	open: (target: ZoomTarget) => void,
	options: ImageZoomOptions = {}
): Attachment<HTMLElement> {
	const exclude = options.exclude ?? '[data-no-zoom]';

	return (node) => {
		const setup = (img: HTMLImageElement) => {
			if (img.classList.contains('zoomable')) return;
			if (img.closest('a') || img.closest(exclude)) return;

			img.classList.add('zoomable');
			img.tabIndex = 0;
			img.setAttribute('role', 'button');
			img.setAttribute('aria-haspopup', 'dialog');
			if (!img.hasAttribute('aria-label')) {
				img.setAttribute('aria-label', img.alt ? `画像を拡大表示: ${img.alt}` : '画像を拡大表示');
			}
		};

		const findImage = (target: EventTarget | null) => {
			if (!(target instanceof Element)) return null;
			const img = target.closest('img');
			return img instanceof HTMLImageElement && img.classList.contains('zoomable') ? img : null;
		};

		const show = (img: HTMLImageElement) => {
			open({ src: img.currentSrc || img.src, alt: img.alt, origin: img });
		};

		const onClick = (event: MouseEvent) => {
			if (event.button !== 0) return;
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

			const img = findImage(event.target);
			if (!img) return;

			event.preventDefault();
			show(img);
		};

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Enter' && event.key !== ' ') return;

			const img = findImage(event.target);
			if (!img) return;

			event.preventDefault();
			show(img);
		};

		node.querySelectorAll('img').forEach(setup);
		node.addEventListener('click', onClick);
		node.addEventListener('keydown', onKeyDown);

		return () => {
			node.removeEventListener('click', onClick);
			node.removeEventListener('keydown', onKeyDown);
		};
	};
}
