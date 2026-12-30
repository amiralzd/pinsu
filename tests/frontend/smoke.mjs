import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('../../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const app = read('public/assets/app.js');
const css = read('public/assets/site.css');
const home = read('resources/views/home.blade.php');
const submit = read('resources/views/submit.blade.php');
assert.match(app, /if \(page === 'business'\)/, 'business detail renderer exists');
for (const section of ['profileAbout','profileServices','profileGallerySection','profileReviews','profileContact']) {
  assert.ok(app.includes(section), `business profile includes ${section}`);
}
assert.match(app, /if \(page === 'submit'\)/, 'business onboarding renderer exists');
assert.match(app, /promotionOptions/, 'business owners can request promotional options');
assert.match(submit, /id="out"/, 'submit route mounts the wizard');
assert.match(home, /homeOwner/, 'homepage invites business owners');
assert.match(css, /@media\(max-width:760px\)/, 'responsive mobile layouts exist');
assert.match(app, /اطلاعات متنی در مرورگر نگهداری می‌شود/, 'demo limitations are disclosed');
console.log('Frontend smoke tests passed.');
