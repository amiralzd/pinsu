<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>{{ $title }} | {{ config('app.name') }}</title>
<link rel="stylesheet" href="{{ asset('assets/swiper.css') }}">
<link rel="stylesheet" href="{{ asset('assets/site.css') }}">
<link rel="stylesheet" href="{{ asset('assets/states17.css') }}">
</head>
<body data-page="{{ $page }}" data-root="{{ url('/') }}/" data-brand="{{ config('app.name') }}">
<script src="{{ asset('assets/states17.js') }}"></script>
@include('header')
<!--content-->
@include($page)
<!--endcontent-->
@include('footer')
@foreach (['lucide','swiper','data','geo','app'] as $file)
<script src="{{ asset('assets/'.$file.'.js') }}"></script>
@endforeach
</body></html>