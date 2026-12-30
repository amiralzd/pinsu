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

test('business registration has a clear five-step information architecture', () => {
  for (const section of ['builder-hero', 'business-builder', 'builder-stepper', 'builder-aside', 'builder-checklist', 'builder-panel']) {
    assert.ok(app.includes(section), `missing registration layout section: ${section}`);
  }
  assert.match(app, /مشخصات کسب‌وکار/);
  assert.match(app, /معرفی و خدمات/);
  assert.match(app, /موقعیت و تماس/);
  assert.match(app, /رسانه و شبکه‌ها/);
  assert.match(app, /بازبینی و ادامه/);
});

test('business registration covers identity, description, services, location, hours and contact', () => {
  for (const name of ['name','nameEn','legalType','category','manager','mobile','managerEmail','summary','description','services','amenities','priceRange','audience','address','district','postal','delivery','mapUrl','landline','publicPhone','whatsappPhone','openDays','website','instagram','telegram','linkedin','email','bookingUrl','seoTitle','seoDescription']) {
    assert.ok(app.includes(`name="${name}"`) || app.includes(`'${name}'`), `missing registration field: ${name}`);
  }
});

test('business registration offers structured media uploads and advertising options', () => {
  for (const name of ['logo','cover','gallery','video','catalogue','certificates','portfolio']) {
    assert.ok(app.includes(`name="${name}"`), `missing media input: ${name}`);
  }
  assert.match(app, /promotionOptions/);
  assert.match(app, /builder-promo-options/);
});

test('business registration uses responsive isolated styling and clear field hierarchy', () => {
  assert.match(css, /body\[data-page="submit"\] #view\.screen/);
  assert.match(css, /\.builder-fields\s*\{/);
  assert.match(css, /\.builder-aside\s*\{/);
  assert.match(css, /@media\(max-width:560px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});

test('homepage promotes discovery and business-owner onboarding', () => {
  assert.match(home, /homeTrust/);
  assert.match(home, /homeOwner/);
  assert.match(home, /id="atlas"/);
});

test('business hero actions have matching dimensions and profile navigation strip is removed', () => {
  assert.doesNotMatch(app, /class="profileNav"/);
  assert.match(css, /\.businessHeroActions > a\s*\{[^}]*height:\s*52px/s);
});

test('business cards expose identity, hours, location, comparison, contact and booking', () => {
  const block = app.slice(app.indexOf('const card = x =>'), app.indexOf('function ways(x)'))
  for (const piece of ['kv-place','identity(x)','availability(x)','kv-address','compareButton(x)','data-ways','booking']) assert.ok(block.includes(piece),piece)
  assert.ok(css.includes('.kv-place'))
  for(const name of ['batch','chosen']) assert.ok(app.includes(name+'.map(card)'))
})

test('registration stepper spans the hero width outside the main content/sidebar grid', () => {
  const stepperAt = app.indexOf('<div class="builder-stepper"');
  const layoutAt = app.indexOf('<div class="business-builder">', stepperAt);
  assert.ok(stepperAt >= 0 && layoutAt > stepperAt);
  assert.match(css, /body\[data-page="submit"\] \.builder-stepper\s*\{[^}]*width:\s*100%/s);
});

test('registration steps are clickable and switch asynchronously without full page reload', () => {
  assert.match(app, /const switchStep = async \(next\) =>/);
  assert.match(app, /switchStep\(Number\(button\.dataset\.builderStep\)\)/);
  assert.match(app, /await switchStep\(activeStep \+ 1\)/);
  assert.match(app, /button\.disabled = false/);
  assert.match(app, /panel\.hidden = index !== activeStep/);
});


test('registration form and its field sections span the same full content width as the hero', () => {
  assert.match(css, /body\[data-page="submit"\] \.business-builder\s*\{[^}]*grid-template-columns:minmax\(0,1fr\)/s);
  assert.match(css, /body\[data-page="submit"\] \.builder-form\s*\{[^}]*width:100%/s);
  assert.match(css, /body\[data-page="submit"\] \.builder-stepper\s*\{[^}]*width:100%/s);
});

test('each form step includes next and previous navigation within the same form', () => {
  const formStart = app.indexOf('<form id="enrollWizard"');
  const formEnd = app.indexOf('</form>', formStart);
  const formMarkup = app.slice(formStart, formEnd);
  assert.ok(formMarkup.includes('id="builderBack"'));
  assert.ok(formMarkup.includes('id="builderNext"'));
  assert.match(app, /const switchStep = async \(next\) =>/);
  assert.match(app, /await switchStep\(activeStep \+ 1\)/);
  assert.match(app, /switchStep\(activeStep - 1\)/);
});

test('step tabs can navigate to any step and update active state without document navigation', () => {
  assert.match(app, /button\.disabled = false/);
  assert.match(app, /switchStep\(Number\(button\.dataset\.builderStep\)\)/);
  assert.match(app, /panels\.forEach\(\(panel,index\) => \{\s*panel\.hidden = index !== activeStep/s);
  assert.match(app, /requestAnimationFrame\(\(\) => requestAnimationFrame\(resolve\)\)/);
});

test('required form validation provides field-level feedback and validates optional URL/email fields', () => {
  assert.match(app, /تکمیل این فیلد الزامی است/);
  assert.match(app, /شماره موبایل را با فرمت صحیح وارد کنید/);
  assert.match(app, /!el\.checkValidity\(\)/);
});


test('top registration tabs are connected to accessible content panels', () => {
  assert.match(app, /id="builder-tab-\$\{i\}"/);
  for (let i = 0; i < 5; i++) {
    assert.ok(app.includes(`id="builder-panel-${i}"`));
    assert.ok(app.includes(`aria-labelledby="builder-tab-${i}"`));
  }
  assert.match(app, /event\.preventDefault\(\)\s*switchStep\(Number\(button\.dataset\.builderStep\)\)/);
});

test('footer places Next on the left and Previous on the right on desktop', () => {
  assert.match(css, /grid-template-areas:"next hint back"/);
  assert.match(css, /\.builder-form__footer \.builder-next\s*\{[^}]*grid-area:next/s);
  assert.match(css, /\.builder-form__footer \.builder-back\s*\{[^}]*grid-area:back/s);
  assert.match(css, /grid-template-areas:\s*"next back"\s*"hint hint"/);
});

test('async step switching restores the transition lock even if rendering fails', () => {
  assert.match(app, /const switchStep = async \(next\) =>/);
  assert.match(app, /finally\s*\{\s*switchingStep = false\s*\}/);
  assert.match(app, /activePanel\.scrollIntoView/);
});


test('all generated textarea placeholder attributes are properly quoted', () => {
  const areaCalls = app.match(/\$\{area\([^\n]*\}/g) || [];
  assert.ok(areaCalls.length >= 7, 'expected all textarea field templates to be present');
  for (const call of areaCalls) {
    assert.doesNotMatch(call, /placeholder="[^"]*'\s*(?:,|\))/);
    assert.match(call, /placeholder="[^"]*"/);
  }
});

test('location selectors remain valid form descendants after generated textarea markup', () => {
  const locationPanel = app.slice(app.indexOf('STEP 03 · LOCATION'), app.indexOf('STEP 04 · MEDIA'));
  assert.match(locationPanel, /<select class="province" required><\/select>/);
  assert.match(locationPanel, /<select class="town" required><\/select>/);
  assert.match(app, /const province = form\.querySelector\('\.province'\), town = form\.querySelector\('\.town'\)/);
  assert.match(app, /if \(!province \|\| !town\)/);
});
