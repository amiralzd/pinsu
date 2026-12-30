<?php
use Illuminate\Support\Facades\Route;

Route::view('/', 'layout', ['page' => 'home', 'title' => 'خانه'])->name('home');
Route::view('/categories', 'layout', ['page' => 'categories', 'title' => 'همه خدمات'])->name('categories');
Route::view('/category', 'layout', ['page' => 'category', 'title' => 'فهرست کسب‌وکارها'])->name('category');
Route::view('/business', 'layout', ['page' => 'business', 'title' => 'معرفی کسب‌وکار'])->name('business');
Route::view('/booking', 'layout', ['page' => 'booking', 'title' => 'انتخاب نوبت'])->name('booking');
Route::view('/cart', 'layout', ['page' => 'cart', 'title' => 'سبد رزرو'])->name('cart');
Route::view('/checkout', 'layout', ['page' => 'checkout', 'title' => 'تأیید نوبت'])->name('checkout');
Route::view('/favorites', 'layout', ['page' => 'favorites', 'title' => 'علاقه‌مندی‌ها'])->name('favorites');
Route::view('/account', 'layout', ['page' => 'account', 'title' => 'حساب کاربری'])->name('account');
Route::view('/login', 'layout', ['page' => 'login', 'title' => 'ورود'])->name('login');
Route::view('/submit', 'layout', ['page' => 'submit', 'title' => 'ثبت کسب‌وکار'])->name('submit');
Route::view('/journal', 'layout', ['page' => 'journal', 'title' => 'مجله شهرها'])->name('journal');
Route::view('/article', 'layout', ['page' => 'article', 'title' => 'راهنمای شهر'])->name('article');
Route::view('/about', 'layout', ['page' => 'about', 'title' => 'درباره ما'])->name('about');
Route::view('/contact', 'layout', ['page' => 'contact', 'title' => 'تماس با ما'])->name('contact');
Route::view('/help', 'layout', ['page' => 'help', 'title' => 'راهنما'])->name('help');
Route::view('/terms', 'layout', ['page' => 'terms', 'title' => 'قوانین'])->name('terms');
Route::view('/search', 'layout', ['page' => 'search', 'title' => 'جست‌وجو'])->name('search');
Route::view('/plans', 'layout', ['page' => 'plans', 'title' => 'انتخاب طرح و پرداخت'])->name('plans');
