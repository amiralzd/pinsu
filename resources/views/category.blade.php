<main class="wrap screen" id="cafesPage">
<div class="ctCrumb"><a href="{{ route('home') }}">خانه</a><i data-lucide="chevron-left"></i><button data-open="cats"><span id="categoryGroup"></span></button><i data-lucide="chevron-left"></i><span id="subname"></span></div>
 <div class="ctHeading"><h1></h1><button id="ctMap"><i data-lucide="map"></i> نقشه</button></div>
 <div class="ctLayout">
 <div class="ctRail">
 <div class="ctSearch"><i data-lucide="search"></i><input type="search" id="ctText" aria-label="جست‌وجو در نتایج" placeholder="نام یا محله"></div>
 <button id="ctToggle" aria-expanded="false" aria-controls="ctFilters"><i data-lucide="sliders-horizontal"></i> فیلترها</button>
 <form id="ctFilters">
 <div class="ctRow"><strong><i data-lucide="sliders-horizontal"></i> فیلترها</strong><button type="reset">پاک کردن</button></div>
 <label>محله<select id="ctZone"><option value="">همه محله‌ها</option></select></label>
 <label>امتیاز کاربران<select id="ctRate"><option value="0">همه امتیازها</option><option value="4">۴ و بالاتر</option><option value="4.5">۴٫۵ و بالاتر</option><option value="5">۵ ستاره</option></select></label>
 <label class="ctCheck"><input type="checkbox" id="ctOpen"> اکنون باز است</label>
 <label class="ctCheck"><input type="checkbox" id="ctSaved"> فقط علاقه‌مندی‌ها</label>
 <button type="button" class="primary" id="ctApply">نمایش نتایج</button></form></div>
 <div class="ctResults">
 <div class="ctTools"><span id="ctCount" role="status"></span><label><i data-lucide="arrow-down-wide-narrow"></i><select id="ctSort" aria-label="مرتب‌سازی"><option value="">پیشنهاد {{ config('app.name') }}</option><option value="r">بالاترین امتیاز</option><option value="v">بیشترین نظر</option></select></label></div>
 <div id="ctChips"></div>
 <div id="ctList"></div><button id="ctMore">نمایش بیشتر <i data-lucide="chevron-down"></i></button>
 <small class="ctNote"></small>
 </div></div>
</main>