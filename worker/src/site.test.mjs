import assert from 'node:assert/strict';
import { test } from 'node:test';

import { assetPath, byteRange, isImmutable } from './site.ts';

test('assetPath maps a request path to the file the site serves', () => {
	assert.equal(assetPath('/'), '/index.html');
	assert.equal(assetPath('/ko/'), '/ko/index.html');
	assert.equal(assetPath('/ko'), '/ko/index.html');
	assert.equal(assetPath('/dl'), '/dl/index.html');
	assert.equal(assetPath('/zh-cn/privacy'), '/zh-cn/privacy/index.html');
	assert.equal(assetPath('/robots.txt'), '/robots.txt');
	assert.equal(assetPath('/ko/index.html'), '/ko/index.html');
	assert.equal(assetPath('/assets/icons/favicon.png'), '/assets/icons/favicon.png');
	assert.equal(
		assetPath('/naver349fb6aafe7542a79514196f0b05ae53.html'),
		'/naver349fb6aafe7542a79514196f0b05ae53.html',
	);
});

test('isImmutable selects the assets that are cached for a year', () => {
	assert.equal(isImmutable('/assets/icons/favicon.png'), true);
	assert.equal(isImmutable('/assets/audio/parrot-chirp.m4a'), true);
	assert.equal(isImmutable('/assets/og-image.png'), false);
	assert.equal(isImmutable('/assets/og-image-ja.png'), false);
	assert.equal(isImmutable('/assets/icons/app-icon.png'), false);
	assert.equal(isImmutable('/ko/index.html'), false);
	assert.equal(isImmutable('/robots.txt'), false);
});

test('byteRange resolves a single Range header against the file size', () => {
	assert.deepEqual(byteRange('bytes=0-1', 100), [0, 1]);
	assert.deepEqual(byteRange('BYTES=0-1', 100), [0, 1]);
	assert.deepEqual(byteRange('bytes=10-', 100), [10, 99]);
	assert.deepEqual(byteRange('bytes=-10', 100), [90, 99]);
	assert.deepEqual(byteRange('bytes=-500', 100), [0, 99]);
	assert.deepEqual(byteRange('bytes=0-999', 100), [0, 99]);
	assert.equal(byteRange('bytes=100-', 100), 'unsatisfiable');
	assert.equal(byteRange('bytes=200-300', 100), 'unsatisfiable');
	assert.equal(byteRange('bytes=50-20', 100), undefined);
	assert.equal(byteRange('bytes=-0', 100), undefined);
	assert.equal(byteRange('bytes=-', 100), undefined);
	assert.equal(byteRange('bytes=0-1,5-6', 100), undefined);
	assert.equal(byteRange('items=0-1', 100), undefined);
});
