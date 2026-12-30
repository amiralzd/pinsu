<main class="wrap screen" id="view">
<div class="ctCrumb"><a href="{{ route('home') }}">خانه</a><i data-lucide="chevron-left"></i>{{ $title }}</div>
<h1>{{ $title }}</h1>
<div class="paper compact"><p>فرم آزمایشی است. از اطلاعات نمونه استفاده کنید. هیچ پیام یا درخواستی ارسال نمی‌شود.</p><form autocomplete="off" id="demoForm"><label>شماره موبایل<input dir="ltr" type="tel" inputmode="numeric" pattern="[0۰][9۹][0-9۰-۹]{9}" placeholder="09120000000" required></label><button class="primary">دریافت کد نمایشی</button></form></div>
</main>