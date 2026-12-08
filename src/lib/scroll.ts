/** スクロール領域の中央に要素が来るように位置を合わせる */
export function centerInContainer(container: HTMLElement, target: HTMLElement) {
	const top =
		target.getBoundingClientRect().top -
		container.getBoundingClientRect().top +
		container.scrollTop;

	container.scrollTop = Math.max(0, top - container.clientHeight / 2 + target.clientHeight / 2);
}
