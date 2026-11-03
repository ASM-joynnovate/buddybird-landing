const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'dl/index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
for (const store of ['ios', 'android']) assert.ok(html.includes('data-store="' + store + '"'));
let cases = 0;
for (const source of ['landing', 'landig_free', 'ig_Dino_profile', '', null]) {
  for (const [ua, touches, platform] of [['iPhone', 0, 'ios'], ['Android', 0, 'android'], ['Macintosh', 5, 'ios'], ['Desktop', 0, 'desktop']]) {
    for (const beaconAvailable of [true, false]) {
      const search = source === null ? '' : '?src=' + source;
      const href = 'https://buddybird.xyz/dl' + search;
      const links = { ios: {}, android: {} };
      let ready, beacon, redirect;
      vm.runInNewContext(script, {
        URLSearchParams,
        navigator: { userAgent: ua, maxTouchPoints: touches, sendBeacon: beaconAvailable ? (url) => { beacon = url; return true; } : undefined },
        document: {
          cookie: '', referrer: 'https://buddybird.xyz/ko/', title: 'Download BuddyBird',
          addEventListener(event, callback) { assert.equal(event, 'DOMContentLoaded'); ready = callback; },
          querySelector(selector) { return links[selector.match(/"(.*?)"/)[1]]; },
        },
        location: { search, href, replace(url) { redirect = url; } },
      });
      ready();
      const tracked = source === 'landing' || source === 'landig_free';
      const ios = 'https://apps.apple.com/app/' + (tracked ? 'apple-store/id6783652711?pt=129074287&ct=' + source + '&mt=8' : 'id6783652711');
      const android = 'https://play.google.com/store/apps/details?id=com.joynnovate.buddybird' + (tracked ? '&referrer=' + encodeURIComponent('utm_source=' + source + '&utm_medium=referral&utm_campaign=' + source) : '');
      assert.equal(links.ios.href, ios);
      assert.equal(links.android.href, android);
      assert.equal(redirect, platform === 'ios' ? ios : platform === 'android' ? android : undefined);
      if (beaconAvailable) {
        const params = new URL(beacon).searchParams;
        assert.equal(params.get('dl'), href);
        assert.equal(params.get('en'), 'page_view');
        assert.equal(params.get('ep.platform'), platform);
      }
      cases++;
    }
  }
}
for (const lang of 'ko en ja ru es zh-tw zh-cn th bn hi vi'.split(' ')) {
  const page = fs.readFileSync(path.join(root, lang, 'index.html'), 'utf8');
  assert.equal((page.match(/href="https:\/\/buddybird.xyz\/dl\?src=landing"/g) || []).length, 4, lang);
  assert.equal((page.match(/href="https:\/\/buddybird.xyz\/dl\?src=landig_free"/g) || []).length, 1, lang);
}
console.log('OK — ' + cases + '개 다운로드 경로 및 11개 언어 버튼 검증 통과');
