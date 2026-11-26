/* Check the production community entry points, localized content and local assets. */
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const context = {window: {}, document: {}};
vm.runInNewContext(read('assets/community/a-locales.js'), context);
vm.runInNewContext(read('assets/community/data.js'), context);
const html = read('assets/community/index.html');
const ids = [...html.matchAll(/data-rv='(\d+)'/g)].map(match => match[1]);
const stories = [...html.matchAll(/data-story='([^']+)'/g)].map(match => match[1]);
assert.equal(ids.join(','), '6,7,9,8,4,3,5');
assert.equal(stories.length, 4);
assert.equal(Object.keys(context.window.BB_LOCALES).length, 11);
for (const [locale, copy] of Object.entries(context.window.BB_LOCALES)) {
  const page = read(`${locale}/index.html`);
  assert(page.includes(`/assets/community/index.html#${locale}`), `${locale}: missing frame`);
  assert(page.indexOf('id="community-addition"') > page.indexOf('id="day"'));
  assert(page.indexOf('id="community-addition"') < page.indexOf('id="faq"'));
  assert(!page.includes('/previews/'), `${locale}: preview path leaked`);
  for (const id of ids) assert(copy.quote[id]?.trim(), `${locale}: missing review ${id}`);
  assert.equal(copy.titles.length, 4);
  assert.equal(copy.channels.length, 4);
}
for (const key of stories) {
  const story = context.window.BB.stories[key];
  assert.equal(new URL(story.url).protocol, 'https:');
  assert(fs.existsSync(path.join(root, story.img)), `${key}: image missing`);
}
for (const match of html.matchAll(/(?:src|href)='(\/assets\/[^']+)'/g)) assert(fs.existsSync(path.join(root, match[1])));
assert(!read('assets/community/site.js').includes('a-en.html'));
console.log('OK — 11 production locales, seven translated reviews, four posts and community assets');
