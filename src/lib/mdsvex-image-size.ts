import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type { MdsvexOptions } from 'mdsvex';

type ParsePlugin = NonNullable<MdsvexOptions['parse_plugins']>[number];

type Size = {
	width: number;
	height: number;
};

/** 同じ画像を何度も読まないためのキャッシュ */
const sizeCache = new Map<string, Size | null>();

export type ImageSizeOptions = {
	/** サブパス配信（GitHub Pages など）で画像URLの先頭に付ける */
	base?: string;
};

/**
 * Markdown の画像に、ビルド時に実ファイルの縦横比（--r）と width / height を埋め込む。
 * これがないと、ハイドレーション後に JS が --r を入れるまで画像の幅が変わってしまう。
 */
export function imageSizes(options: ImageSizeOptions = {}): ParsePlugin {
	const base = options.base?.replace(/\/$/, '') ?? '';

	return {
		name: 'image-sizes',
		image: {
			parse(node, ctx) {
				// src はノードが閉じたあとに確定する
				return () => {
					const src = node.attrs.src;
					if (typeof src !== 'string') return;

					const file = resolveImageFile(src, ctx.filename);
					if (!file) return;

					const size = readSize(file);
					if (!size) return;

					ctx.depend(file);

					node.attrs.width = size.width;
					node.attrs.height = size.height;

					const ratio = size.width / size.height;
					const style =
						typeof node.attrs.style === 'string' && node.attrs.style ? `${node.attrs.style}; ` : '';
					node.attrs.style = `${style}--r: ${Number(ratio.toFixed(4))}`;

					// GitHub Pages の /リポジトリ名/ 配下でも画像を読めるようにする
					if (
						base &&
						src.startsWith('/') &&
						!src.startsWith('//') &&
						src !== base &&
						!src.startsWith(`${base}/`)
					) {
						node.attrs.src = `${base}${src}`;
					}
				};
			}
		}
	};
}

function resolveImageFile(src: string, filename: string | undefined): string | null {
	if (!src || src.startsWith('{') || /^[a-z][a-z0-9+.-]*:/i.test(src)) return null;

	const clean = src.split(/[?#]/, 1)[0];
	if (!clean) return null;

	// /coin-basket/1.jpg -> static/coin-basket/1.jpg
	if (clean.startsWith('/')) return join(process.cwd(), 'static', clean.slice(1));

	// 相対パスは記事ファイルからの位置で解決する
	return filename ? resolve(dirname(filename), clean) : null;
}

function readSize(file: string): Size | null {
	const cached = sizeCache.get(file);
	if (cached !== undefined) return cached;

	let size: Size | null = null;
	try {
		size = parseSize(readFileSync(file));
	} catch {
		size = null;
	}

	sizeCache.set(file, size);
	return size;
}

function parseSize(buffer: Buffer): Size | null {
	return pngSize(buffer) ?? jpegSize(buffer) ?? gifSize(buffer) ?? webpSize(buffer);
}

function pngSize(buffer: Buffer): Size | null {
	if (buffer.length < 24) return null;
	if (buffer.readUInt32BE(0) !== 0x89504e47 || buffer.readUInt32BE(4) !== 0x0d0a1a0a) return null;

	return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function jpegSize(buffer: Buffer): Size | null {
	if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;

	let offset = 2;
	while (offset + 9 < buffer.length) {
		if (buffer[offset] !== 0xff) {
			offset += 1;
			continue;
		}

		const marker = buffer[offset + 1];

		// 0xff のフィルバイトや、長さを持たないマーカーは読み飛ばす
		if (marker === 0xff || marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7)) {
			offset += 2;
			continue;
		}

		// ここから先は圧縮データなので、SOF はもう来ない
		if (marker === 0xda) return null;

		const length = buffer.readUInt16BE(offset + 2);
		if (length < 2) return null;

		const isStartOfFrame =
			marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;

		if (isStartOfFrame) {
			const height = buffer.readUInt16BE(offset + 5);
			const width = buffer.readUInt16BE(offset + 7);
			return width && height ? { width, height } : null;
		}

		offset += 2 + length;
	}

	return null;
}

function gifSize(buffer: Buffer): Size | null {
	if (buffer.length < 10) return null;
	if (buffer.toString('ascii', 0, 3) !== 'GIF') return null;

	return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
}

function webpSize(buffer: Buffer): Size | null {
	if (buffer.length < 30) return null;
	if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WEBP') {
		return null;
	}

	const chunk = buffer.toString('ascii', 12, 16);

	if (chunk === 'VP8X') {
		return {
			width: 1 + buffer.readUIntLE(24, 3),
			height: 1 + buffer.readUIntLE(27, 3)
		};
	}

	if (chunk === 'VP8 ') {
		return {
			width: buffer.readUInt16LE(26) & 0x3fff,
			height: buffer.readUInt16LE(28) & 0x3fff
		};
	}

	if (chunk === 'VP8L') {
		const bits = buffer.readUInt32LE(21);
		return {
			width: (bits & 0x3fff) + 1,
			height: ((bits >> 14) & 0x3fff) + 1
		};
	}

	return null;
}
