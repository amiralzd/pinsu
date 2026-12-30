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


test('secondary content pages use the full editorial width while login stays narrow', () => {
  assert.match(css, /body:not\(\[data-page="business"\]\):not\(\[data-page="category"\]\) #view\.screen/);
  assert.match(css, /body\[data-page="login"\] #view\.screen/);
});

test('business hero actions have matching dimensions and profile navigation strip is removed', () => {
  assert.doesNotMatch(app, /class="profileNav"/);
  assert.match(css, /\.businessHeroActions > a\s*\{[^}]*height:\s*52px/s);
  assert.match(css, /\.businessHeroActions > a\s*\{[^}]*flex:\s*1 1 0/s);
});

test('homepage directory cards use editorial business-profile styling', () => {
  assert.match(app, /<article class="biz">/);
  assert.match(css, /\.biz \.cover\s*\{[^}]*aspect-ratio:\s*1\.72\s*\/\s*1/s);
  assert.match(css, /\.biz \.inf h3/);
});
