import assert from 'node:assert/strict';
import { test } from 'node:test';

import worker from './index.ts';

const files = {
	'/index.html': 'root',
	'/ko/index.html': 'korean',
	'/assets/audio/parrot-chirp.m4a': '0123456789',
	'/assets/og-image.png': 'og',
};

const env = {
	ASSETS: {
		async fetch(input) {
			const request = new Request(input);
			const body = files[new URL(request.url).pathname];
			if (body === undefined) {
				return new Response(null, { status: 404 });
			}
			return new Response(request.method === 'HEAD' ? null : body, {
				headers: { 'Cache-Control': 'public, max-age=0, must-revalidate', ETag: '"v2"' },
			});
		},
	},
};

const send = (url, init) => worker.fetch(new Request(url, init), env);

test('redirects http to https on the same host with the query', async () => {
	const response = await send('http://www.buddybird.xyz/ko/?a=1');
	assert.equal(response.status, 301);
	assert.equal(response.headers.get('Location'), 'https://www.buddybird.xyz/ko/?a=1');
});

test('redirects www to the apex path without the query', async () => {
	const response = await send('https://www.buddybird.xyz/dl?src=landing');
	assert.equal(response.status, 301);
	assert.equal(response.headers.get('Location'), 'https://buddybird.xyz/dl');
});

test('answers 404 for api paths on www', async () => {
	const response = await send('https://www.buddybird.xyz/api/healthz');
	assert.equal(response.status, 404);
	assert.equal(await response.text(), 'Not Found');
});

test('serves index.html for a path without a file extension', async () => {
	const response = await send('https://buddybird.xyz/ko');
	assert.equal(response.status, 200);
	assert.equal(await response.text(), 'korean');
	assert.equal(response.headers.get('Cache-Control'), 'public, max-age=0, must-revalidate');
});

test('answers 404 with the root index.html for a missing path', async () => {
	const response = await send('https://buddybird.xyz/privacy/');
	assert.equal(response.status, 404);
	assert.equal(await response.text(), 'root');
	assert.equal(response.headers.get('Cache-Control'), 'public, max-age=0, must-revalidate');
});

test('answers 404 with the root index.html for a method other than GET and HEAD', async () => {
	const response = await send('https://buddybird.xyz/ko/', { method: 'POST' });
	assert.equal(response.status, 404);
	assert.equal(await response.text(), 'root');
});

test('caches assets for a year except the ones shared by absolute URL', async () => {
	const audio = await send('https://buddybird.xyz/assets/audio/parrot-chirp.m4a?v=12345678');
	assert.equal(audio.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');
	const og = await send('https://buddybird.xyz/assets/og-image.png');
	assert.equal(og.headers.get('Cache-Control'), 'public, max-age=0, must-revalidate');
});

test('answers a byte range request with the requested part', async () => {
	const url = 'https://buddybird.xyz/assets/audio/parrot-chirp.m4a';
	const part = await send(url, { headers: { Range: 'bytes=2-4' } });
	assert.equal(part.status, 206);
	assert.equal(part.headers.get('Content-Range'), 'bytes 2-4/10');
	assert.equal(part.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');
	assert.equal(await part.text(), '234');

	const beyond = await send(url, { headers: { Range: 'bytes=10-' } });
	assert.equal(beyond.status, 416);
	assert.equal(beyond.headers.get('Content-Range'), 'bytes */10');

	const multiple = await send(url, { headers: { Range: 'bytes=0-1,5-6' } });
	assert.equal(multiple.status, 200);
	assert.equal(await multiple.text(), '0123456789');

	const head = await send(url, { method: 'HEAD', headers: { Range: 'bytes=2-4' } });
	assert.equal(head.status, 200);
	assert.equal(head.headers.get('Accept-Ranges'), 'bytes');
});

test('applies a byte range only when If-Range holds the current ETag', async () => {
	const url = 'https://buddybird.xyz/assets/audio/parrot-chirp.m4a';
	const current = await send(url, { headers: { Range: 'bytes=2-4', 'If-Range': '"v2"' } });
	assert.equal(current.status, 206);
	assert.equal(await current.text(), '234');

	const stale = await send(url, { headers: { Range: 'bytes=2-4', 'If-Range': '"v1"' } });
	assert.equal(stale.status, 200);
	assert.equal(await stale.text(), '0123456789');

	const beyond = await send(url, { headers: { Range: 'bytes=10-', 'If-Range': '"v1"' } });
	assert.equal(beyond.status, 200);
});
