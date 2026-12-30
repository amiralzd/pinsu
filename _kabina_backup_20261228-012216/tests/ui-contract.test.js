const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'public/assets/app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'public/assets/site.css'), 'utf8');
const home = fs.readFileSync(path.join(root, 'resources/views/home.blade.php'), 'utf8');

test('business profile includes all primary customer decision sections', () => {
  for (const id of ['profileAbout', 'profileServices', 'profileGallerySection', 'profileHours', 'profileReviews', 'profileContact']) {
    assert.ok(app.includes(`id="${id}"`), `missing business profile section: ${id}`);
  }
  assert.match(app, /profileGalleryWall/);
  assert.match(app, /profileFacts/);
});

test('business enrollment is a five-step form with required contact and listing details', () => {
  assert.match(app, /const stepLabels = \['مسئول و هویت', 'معرفی و خدمات', 'موقعیت و ساعت کاری', 'رسانه و ارتباطات', 'بازبینی نهایی'\]/);
  for (const name of ['manager', 'mobile', 'name', 'category', 'summary', 'description', 'services', 'amenities', 'address', 'openTime', 'closeTime', 'logo', 'cover', 'gallery', 'website', 'instagram']) {
    assert.ok(app.includes(`'${name}'`) || app.includes(`name="${name}"`), `missing enrollment field: ${name}`);
  }
  assert.match(app, /businessDraft/);
  assert.match(app, /stepProgress/);
});

test('home page promotes discovery and business-owner onboarding', () => {
  assert.match(home, /homeTrust/);
  assert.match(home, /homeOwner/);
  assert.match(home, /id="atlas"/);
});

test('responsive and reduced-motion styles exist for refreshed pages', () => {
  assert.match(css, /\.profileLayout/);
  assert.match(css, /\.enrollShell/);
  assert.match(css, /@media\(max-width:760px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});
