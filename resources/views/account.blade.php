<main class="wrap screen" id="view">
<div class="ctCrumb"><a href="{{ route('home') }}">خانه</a><i data-lucide="chevron-left"></i>{{ $title }}</div>
<h1>{{ $title }}</h1>
<div class="profile"><div><h2>نوبت‌های من</h2><div id="appointments"></div></div>
<div class="paper links"><strong>حساب آزمایشی</strong><a id="loginLink" href="{{ route('login') }}">ورود با موبایل</a><a href="{{ route('favorites') }}">علاقه‌مندی‌ها</a><a href="{{ route('cart') }}">سبد رزرو</a><a href="{{ route('submit') }}">ثبت کسب‌وکار</a></div></div>
</main>