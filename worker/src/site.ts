export function assetPath(pathname: string): string {
	if (pathname.endsWith('/')) {
		return pathname + 'index.html';
	}
	if (!pathname.slice(pathname.lastIndexOf('/') + 1).includes('.')) {
		return pathname + '/index.html';
	}
	return pathname;
}

export function isImmutable(pathname: string): boolean {
	return (
		pathname.startsWith('/assets/') &&
		!pathname.startsWith('/assets/og-image') &&
		pathname !== '/assets/icons/app-icon.png'
	);
}

export function byteRange(
	header: string,
	size: number,
): [start: number, end: number] | 'unsatisfiable' | undefined {
	const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
	if (!match || (match[1] === '' && match[2] === '')) {
		return undefined;
	}
	if (match[1] === '') {
		const length = Math.min(Number(match[2]), size);
		return length > 0 ? [size - length, size - 1] : undefined;
	}
	const start = Number(match[1]);
	if (match[2] !== '' && start > Number(match[2])) {
		return undefined;
	}
	if (start >= size) {
		return 'unsatisfiable';
	}
	return [start, match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1)];
}
