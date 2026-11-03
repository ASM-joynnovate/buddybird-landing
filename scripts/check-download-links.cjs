const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'dl/index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
for (const store of ['ios', 'android']) assert.ok(html.includes('data-store="' + store + '"'));

const APP_STORE = 'https://apps.apple.com/app/id6783652711';
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.joynnovate.buddybird';

// marketing-pipeline/channel-urls.yaml 의 src 와 랜딩 버튼의 src. 형식만 맞으면 미등록 값도 같은 규칙을 따른다
const VALID = ['ig_Dino_profile', 'ig_Dino_reels', 'ig_official_profile', 'ig_official_reels', 'naverblog_posts',
  'yt', 'tt_Dino', 'x', 'th_official', 'kakao_openchat', 'googleform_event', 'navercafe_post',
  'landing', 'landig_free', 'blog', 'a'.repeat(40)];
const INVALID = ['ig Dino', '<script>', 'a'.repeat(41), 'yt&ct=x'];

// 공식이 YAML에 적힌 주소와 같은지 한 건은 글자 그대로 대조한다
const YAML_SAMPLE = {
  ios: 'https://apps.apple.com/app/apple-store/id6783652711?pt=129074287&ct=ig_Dino_profile&mt=8',
  android: 'https://play.google.com/store/apps/details?id=com.joynnovate.buddybird&referrer=utm_source%3Dig_Dino_profile%26utm_medium%3Dreferral%26utm_campaign%3Dig_Dino_profile',
};

function expected(source) {
  if (!source) return { ios: APP_STORE, android: PLAY_STORE };
  return {
    ios: 'https://apps.apple.com/app/apple-store/id6783652711?pt=129074287&ct=' + source + '&mt=8',
    android: PLAY_STORE + '&referrer=' + encodeURIComponent('utm_source=' + source + '&utm_medium=referral&utm_campaign=' + source),
  };
}

function run({ source, ua, touches, beacon = true, timeZone = 'Asia/Seoul', consent = null }) {
  const search = source === null ? '' : '?src=' + encodeURIComponent(source);
  const href = 'https://buddybird.xyz/dl' + search;
  const links = { ios: { listeners: {} }, android: { listeners: {} } };
  for (const link of Object.values(links)) link.addEventListener = (event, callback) => { link.listeners[event] = callback; };
  const beacons = [];
  let ready, redirect;
  vm.runInNewContext(script, {
    URLSearchParams,
    Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone }) }) },
    localStorage: { getItem: (key) => (key === 'bb-consent' ? consent : null) },
    navigator: { userAgent: ua, maxTouchPoints: touches, sendBeacon: beacon ? (url) => { beacons.push(new URL(url).searchParams); return true; } : undefined },
    document: {
      cookie: '', referrer: 'https://buddybird.xyz/ko/', title: 'Download BuddyBird',
      addEventListener(event, callback) { assert.equal(event, 'DOMContentLoaded'); ready = callback; },
      querySelector(selector) { return links[selector.match(/"(.*?)"/)[1]]; },
    },
    location: { search, href, replace(url) { redirect = url; } },
  });
  ready();
  return { href, links, beacons, redirect };
}

const DEVICES = [['iPhone', 0, 'ios'], ['Android', 0, 'android'], ['Macintosh', 5, 'ios'], ['Desktop', 0, 'desktop']];
let cases = 0;

const sample = run({ source: 'ig_Dino_profile', ua: 'Desktop', touches: 0 });
assert.equal(sample.links.ios.href, YAML_SAMPLE.ios);
assert.equal(sample.links.android.href, YAML_SAMPLE.android);

for (const source of [...VALID, ...INVALID, '', null]) {
  const valid = VALID.includes(source);
  const status = !source ? 'none' : valid ? 'valid' : 'invalid';
  const want = expected(valid ? source : null);
  for (const [ua, touches, platform] of DEVICES) {
    for (const beacon of [true, false]) {
      const { href, links, beacons, redirect } = run({ source, ua, touches, beacon });
      assert.equal(links.ios.href, want.ios, source);
      assert.equal(links.android.href, want.android, source);
      assert.equal(redirect, platform === 'ios' ? want.ios : platform === 'android' ? want.android : undefined);
      links.android.listeners.click();
      if (!beacon) { assert.equal(beacons.length, 0); cases++; continue; }
      const [view, click] = beacons;
      assert.equal(beacons.length, 2);
      assert.equal(view.get('en'), 'page_view');
      assert.equal(view.get('dl'), href);
      assert.equal(view.get('ep.platform'), platform);
      assert.equal(view.get('ep.src_status'), status);
      assert.equal(view.get('ep.download_source'), valid ? source : null);
      assert.equal(click.get('en'), 'store_click');
      assert.equal(click.get('ep.target_store'), 'android');
      assert.equal(click.get('cid'), view.get('cid'));
      cases++;
    }
  }
}

// 동의가 필요한 지역은 랜딩에서 허용한 경우에만 집계한다. 이동과 캠페인 URL은 동의와 무관하다
for (const [timeZone, consent, tracked] of [
  ['Europe/Paris', null, false], ['Europe/Paris', 'denied', false], ['Europe/Paris', 'granted', true],
  ['Atlantic/Canary', null, false], ['America/New_York', null, true],
]) {
  const { beacons, redirect } = run({ source: 'yt', ua: 'iPhone', touches: 0, timeZone, consent });
  assert.equal(beacons.length, tracked ? 1 : 0, timeZone + ' ' + consent);
  assert.equal(redirect, expected('yt').ios);
  cases++;
}

for (const lang of 'ko en ja ru es zh-tw zh-cn th bn hi vi'.split(' ')) {
  const page = fs.readFileSync(path.join(root, lang, 'index.html'), 'utf8');
  assert.equal((page.match(/href="https:\/\/buddybird.xyz\/dl\?src=landing"/g) || []).length, 4, lang);
  assert.equal((page.match(/href="https:\/\/buddybird.xyz\/dl\?src=landig_free"/g) || []).length, 1, lang);
}
console.log('OK — ' + cases + '개 다운로드 경로 및 11개 언어 버튼 검증 통과');
