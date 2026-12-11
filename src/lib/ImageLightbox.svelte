<script lang="ts">
	import { tick } from 'svelte';
	import type { ZoomTarget } from './image-zoom.ts';

	interface Props {
		image: ZoomTarget | null;
		onClose?: () => void;
	}

	let { image, onClose }: Props = $props();

	let dialog = $state<HTMLDialogElement>();
	let imageEl = $state<HTMLImageElement>();
	let closing = $state(false);
	let scrollLocked = false;

	// image がセットされたら開く。閉じたときは onClose で親の状態を戻す
	$effect(() => {
		const current = image;

		if (!current) {
			if (dialog?.open && !closing) dialog.close();
			return;
		}

		if (dialog && !dialog.open) {
			void open(current);
		}
	});

	$effect(() => () => unlockScroll());

	async function open(target: ZoomTarget) {
		if (!dialog) return;

		lockScroll();
		dialog.showModal();
		await tick();

		if (!dialog.open) return;

		try {
			await imageEl?.decode();
		} catch {
			// デコードに失敗しても、そのまま表示を試みる
		}

		await nextFrame();
		if (!dialog.open) return;

		animateIn(target.origin);
	}

	async function requestClose() {
		if (!dialog?.open || closing) return;

		closing = true;
		await animateOut();
		if (dialog.open) dialog.close();
	}

	function handleCancel(event: Event) {
		// Esc はネイティブの即時クローズではなく、縮むアニメーションを挟む
		event.preventDefault();
		void requestClose();
	}

	function handleClick(event: MouseEvent) {
		if (event.target === dialog) void requestClose();
	}

	function handleClose() {
		closing = false;
		unlockScroll();
		onClose?.();
	}

	/** クリックした画像の位置から拡大後の位置へ寄せる */
	function animateIn(origin: HTMLElement) {
		if (!imageEl || prefersReducedMotion()) return;

		const from = origin.getBoundingClientRect();
		const to = imageEl.getBoundingClientRect();
		if (!from.width || !to.width) return;

		const scale = from.width / to.width;
		const dx = from.left - to.left;
		const dy = from.top - to.top;

		imageEl.animate(
			[
				{ transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0.4 },
				{ transform: 'none', opacity: 1 }
			],
			{ duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
		);
	}

	/** 閉じるときは元の画像の位置へ戻す */
	async function animateOut() {
		const origin = image?.origin;
		if (!imageEl || !origin?.isConnected || prefersReducedMotion()) return;

		const from = imageEl.getBoundingClientRect();
		const to = origin.getBoundingClientRect();
		if (!from.width || !to.width) return;

		const scale = to.width / from.width;
		const dx = to.left - from.left;
		const dy = to.top - from.top;

		const animation = imageEl.animate(
			[
				{ transform: 'none', opacity: 1 },
				{ transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0 }
			],
			{ duration: 220, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' }
		);

		try {
			await animation.finished;
		} catch {
			// アニメーションが中断された場合もそのまま閉じる
		}
	}

	function prefersReducedMotion() {
		return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	}

	function nextFrame() {
		return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
	}

	function lockScroll() {
		if (scrollLocked) return;
		document.documentElement.classList.add('overflow-hidden');
		scrollLocked = true;
	}

	function unlockScroll() {
		if (!scrollLocked) return;
		document.documentElement.classList.remove('overflow-hidden');
		scrollLocked = false;
	}
</script>

<dialog
	bind:this={dialog}
	class="lightbox"
	aria-label="拡大画像"
	onclick={handleClick}
	oncancel={handleCancel}
	onclose={handleClose}
>
	<button
		type="button"
		class="close"
		aria-label="拡大画像を閉じる"
		onclick={() => void requestClose()}
	>
		<span aria-hidden="true">×</span>
	</button>

	{#if image}
		<img bind:this={imageEl} class="zoom-image" src={image.src} alt={image.alt} draggable="false" />
	{/if}
</dialog>

<style>
	.lightbox {
		position: fixed;
		inset: 0;
		width: 100%;
		height: 100%;
		height: 100dvh;
		max-width: none;
		max-height: 100dvh;
		margin: 0;
		padding: 1.25rem;
		overflow: hidden;
		border: 0;
		background: transparent;
		color: var(--color-ink);
	}

	.lightbox[open] {
		display: grid;
		place-items: center;
		animation: lightbox-in 0.18s ease-out;
	}

	.lightbox::backdrop {
		background: rgb(24 22 20 / 0.74);
		backdrop-filter: blur(6px);
	}

	.lightbox[open]::backdrop {
		animation: backdrop-in 0.24s ease-out;
	}

	.zoom-image {
		display: block;
		width: auto;
		height: auto;
		max-width: min(92vw, 72rem);
		max-height: 86dvh;
		border: 1px solid rgb(255 255 255 / 0.14);
		border-radius: var(--radius-card);
		box-shadow: 0 24px 80px rgb(0 0 0 / 0.45);
		object-fit: contain;
		transform-origin: 0 0;
		user-select: none;
		-webkit-user-drag: none;
	}

	.close {
		position: absolute;
		top: max(0.75rem, env(safe-area-inset-top));
		right: max(0.75rem, env(safe-area-inset-right));
		z-index: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.5rem;
		height: 2.5rem;
		padding: 0;
		border: 1px solid rgb(255 255 255 / 0.25);
		border-radius: 9999px;
		background: rgb(24 22 20 / 0.45);
		color: #fff;
		font-size: 1.25rem;
		line-height: 1;
		cursor: pointer;
		backdrop-filter: blur(4px);
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease;
	}

	.close:hover {
		border-color: rgb(255 255 255 / 0.45);
		background: rgb(24 22 20 / 0.7);
	}

	.close:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 2px;
	}

	@keyframes lightbox-in {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes backdrop-in {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@media (max-width: 640px) {
		.lightbox {
			padding: 0.5rem;
		}

		.zoom-image {
			max-width: 96vw;
			max-height: 82dvh;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lightbox[open],
		.lightbox[open]::backdrop {
			animation: none;
		}
	}
</style>
