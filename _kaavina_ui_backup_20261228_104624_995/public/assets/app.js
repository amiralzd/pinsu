;(() => {
    const $ = (s) => document.querySelector(s),
        all = (s) => [...document.querySelectorAll(s)]
    const cats = [
        'کافه و کافی‌شاپ',
        'داروخانه',
        'آرایشگاه',
        'باشگاه ورزشی',
        'اقامتگاه',
        'وکیل',
        'کارواش',
        'کلینیک زیبایی',
    ]
    const ico = (n) => '<i data-lucide="' + n + '"></i>',
        icons = () => lucide.createIcons()
    const page = document.body.dataset.page,
        brand = document.body.dataset.brand
    const base = document.body.dataset.root,
        params = new URLSearchParams(
            location.protocol === 'file:'
                ? location.hash.split('?')[1]
                : location.search,
        )
    const url = (p, id) =>
        base +
        (p === 'home' && base !== '#' ? '' : p) +
        (id == null ? '' : '?id=' + encodeURIComponent(id))
    const goto = (p, id) => (location.href = url(p, id))
    const esc = (s) =>
        String(s)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
    const asset = (k) => window.images?.[k] || base + 'assets/' + k + '.webp'
    const read = (k, fallback) => {
        try {
            return JSON.parse(localStorage['kb2_' + k]) ?? fallback
        } catch {
            return fallback
        }
    }
    const write = (k, v) => {
        try {
            localStorage['kb2_' + k] = JSON.stringify(v)
            return true
        } catch { return false }
    }
    let fav = read('fav', []),
        cart = read('cart', []),
        origin,
        closing
    const places = Object.entries(regions).flatMap(([r, c]) =>
        c.map((t) => [r, t]),
    )
    const cities = places.map((x) => x[1])
    const cityIndex = places[read('location', -1)]
        ? read('location', -1)
        : cities.indexOf('گرگان')
    const city = cities[cityIndex]
    const services = directory.flatMap(([group, icon, items], g) =>
        items.map((name) => ({ group, icon, g, name })),
    )
    const id = Number(params.get('id')) || 0
    services.push({
        name: 'داروخانه',
        group: directory[2][0],
        icon: directory[2][1],
        g: 2,
    })
    // Preserve all existing category IDs, including the pharmacy at index 185.
    const expandedDirectory=directory.map(([n,ic,items])=>[n,ic,items.slice()])
    expandedDirectory[2][2].push('داروخانه')
    for(const [key,icon,items] of [[0, null, ["کبابی", "جگرکی", "رستوران سنتی", "رستوران ایتالیایی", "رستوران دریایی", "رستوران گیاهی", "صبحانه‌سرا", "پیتزافروشی", "برگر فروشی", "ساندویچی", "دیزی‌سرا", "غذای خانگی", "آبمیوه و معجون", "کافه کتاب", "کافه بازی", "شیرینی خانگی", "کیک سفارشی", "رستوران محلی", "کافه رستوران"]], [1, null, ["گریم و میکاپ عروس", "بافت مو", "لیفت و لمینت مژه", "میکروبلیدینگ ابرو", "پدیکور", "مانیکور", "طراحی ناخن", "اصلاح و گریم داماد", "شینیون مو", "احیای مو"]], [2, null, ["درمانگاه شبانه‌روزی", "بیمارستان", "داروخانه شبانه‌روزی", "پایگاه سلامت", "مرکز شنوایی‌سنجی", "بینایی‌سنجی", "کلینیک درد", "متخصص ریه", "متخصص کلیه", "جراح عمومی", "متخصص روماتولوژی", "متخصص عفونی", "متخصص طب ورزشی", "مرکز دیالیز", "مرکز ناباروری", "مامایی", "ارتودنسی", "ایمپلنت دندان", "تجهیزات پزشکی"]], [3, null, ["اقامتگاه بوم‌گردی", "هتل آپارتمان", "مهمان‌پذیر سنتی", "اجاره ویلا", "اجاره سوئیت", "هاستل", "کمپ طبیعت‌گردی", "تور داخلی", "تور خارجی", "راهنمای گردشگری", "رزرو بلیط هواپیما", "فروش بلیط قطار"]], [4, null, ["دفتر اسناد رسمی", "مشاوره حقوقی", "داوری حقوقی", "کارشناس رسمی دادگستری", "ثبت شرکت", "ثبت برند", "ارزیابی ملک", "مدیریت ساختمان", "بیمه خودرو", "بیمه مسافرتی", "کارگزاری بیمه"]], [5, null, ["تعمیر پکیج", "تعمیر ماشین ظرفشویی", "تعمیر اجاق گاز", "تعمیر تلویزیون", "تعمیر جاروبرقی", "تعمیر مایکروویو", "تعمیر چرخ خیاطی", "تعمیر قهوه‌ساز", "سرویس کولر آبی", "رفع گرفتگی لوله", "نصب لوستر", "تعمیر پمپ آب", "جوشکاری سیار", "تعمیر درب برقی"]], [6, null, ["آموزشگاه رباتیک", "کلاس برنامه‌نویسی", "آموزشگاه عکاسی", "آموزشگاه بازیگری", "کلاس ریاضی", "تدریس خصوصی", "کلاس زبان ترکی", "آموزشگاه آیلتس", "آموزشگاه شیرینی‌پزی", "آموزشگاه طراحی لباس", "آموزشگاه گرافیک", "آموزش بورس", "کلاس فن بیان", "آموزشگاه صنایع دستی", "دانشگاه", "مرکز علمی کاربردی", "کلاس چرتکه"]], [7, null, ["خرازی", "فروشگاه کادویی", "فروشگاه لوازم تولد", "فروشگاه لوازم سفر", "فروشگاه چمدان", "فروشگاه محصولات کادویی دست‌ساز", "فروشگاه محصولات چرمی", "فروشگاه لوازم ماهیگیری", "فروشگاه ظروف یکبار مصرف", "فروشگاه محصولات بهداشتی", "عمده‌فروشی لوازم خانگی"]], [8, null, ["دیتیلینگ خودرو", "نانو سرامیک خودرو", "تودوزی خودرو", "کارشناسی رنگ خودرو", "نقاشی خودرو", "باتری‌سازی خودرو", "تنظیم موتور", "جلوبندی‌سازی", "اگزوزسازی", "نصب سیستم صوتی خودرو", "شیشه خودرو", "امداد خودرو", "یدک‌کش", "پنچرگیری", "کرایه خودرو", "تعمیر کولر خودرو", "معاینه فنی", "پارکینگ عمومی"]], [9, null, ["باشگاه پیلاتس", "باشگاه تیراندازی", "باشگاه سوارکاری", "سالن فوتسال", "سالن بدمینتون", "باشگاه پدل", "باشگاه اسکواش", "باشگاه کوهنوردی", "آموزش اسکیت", "کلاس شطرنج", "مدرسه دوچرخه‌سواری", "کلاس کاراته", "باشگاه سنگ‌نوردی", "باشگاه ایروبیک", "آموزش غواصی"]], ["موبایل و دیجیتال", "smartphone", ["لوازم جانبی موبایل", "عمده‌فروشی لوازم جانبی موبایل", "تعمیرات موبایل", "تعمیرات آیفون", "تعمیر تبلت", "فروش تبلت", "فروش لپ‌تاپ", "تعمیر لپ‌تاپ", "تعمیر کامپیوتر", "قطعات کامپیوتر", "فروش کنسول بازی", "تعمیر کنسول بازی", "فروشگاه گجت هوشمند", "فروشگاه هدفون و اسپیکر", "خدمات نرم‌افزار موبایل", "فروش سیم‌کارت", "فروش دوربین عکاسی", "تعمیر ساعت هوشمند"]], ["پوشاک و مد", "shirt", ["بوتیک زنانه", "بوتیک مردانه", "لباس مجلسی", "مزون لباس عروس", "اجاره لباس عروس", "کت و شلوار", "لباس ورزشی", "لباس کار", "لباس فرم مدارس", "شال و روسری", "پارچه فروشی", "جوراب فروشی", "پوشاک بارداری", "پوشاک سایز بزرگ", "خیاطی زنانه", "خیاطی مردانه", "تعمیرات لباس", "چاپ روی لباس"]], ["خانه و آشپزخانه", "armchair", ["ظروف آشپزخانه", "لوازم برقی آشپزخانه", "سرویس خواب", "کالای خواب", "پرده‌سرا", "رومیزی و منسوجات", "آینه و شمعدان", "لوستر فروشی", "فرش دستباف", "موکت فروشی", "ظروف بلور و کریستال", "لوازم پلاستیکی", "سیسمونی و دکور اتاق کودک", "میز و صندلی اداری"]], ["خواربار و مواد غذایی", "shopping-basket", ["سوپرمارکت", "هایپرمارکت", "عطاری", "آجیل و خشکبار", "پروتئینی", "قصابی", "مرغ فروشی", "ماهی فروشی", "لبنیات سنتی", "برنج فروشی", "فروشگاه عسل", "محصولات ارگانیک", "فروشگاه قهوه", "چای و دمنوش", "ادویه فروشی", "زیتون و ترشیجات", "مواد اولیه قنادی", "پخش مواد غذایی"]], ["کودک و خانواده", "baby", ["خانه بازی کودک", "شهربازی کودک", "سیسمونی", "اسباب‌بازی فروشی", "کتاب کودک", "آتلیه کودک", "کلاس مادر و کودک", "پرستار کودک", "مرکز بازی‌درمانی", "مرکز استعدادیابی کودک", "فروشگاه کالسکه", "مراقبت پس از زایمان"]], ["ساختمان و مصالح", "hard-hat", ["مصالح ساختمانی", "آهن‌فروشی", "سنگ ساختمانی", "فروش سیمان", "گچ‌کاری", "آجر و سفال", "کاشی و سرامیک", "شیرآلات بهداشتی", "لوله و اتصالات", "درب و پنجره دوجداره", "ایزوگام", "عایق‌کاری", "اجرای سقف شیروانی", "داربست", "بتن آماده", "اجرای نما", "آسانسور و بالابر", "تخریب ساختمان"]], ["معماری و دکوراسیون", "ruler", ["دفتر معماری", "طراحی داخلی", "بازسازی منزل", "طراحی نما", "محوطه‌سازی", "نورپردازی", "کاغذ دیواری", "پارکت و لمینت", "طراحی کمد دیواری", "دکور فروشگاهی", "پارتیشن اداری", "نجاری", "ساخت مبلمان", "رویه‌کوبی مبل", "شیشه‌بری", "طراحی ویلا"]], ["نظافت و خدمات منزل", "spray-can", ["نظافت منزل", "نظافت راه‌پله", "نظافت محل کار", "نماشویی", "شستشوی پرده", "شستشوی تشک", "سمپاشی منزل", "ضدعفونی محیط", "نظافت پس از ساخت", "خدمات سرایداری", "شستشوی فرش دستباف", "رفوگری فرش"]], ["حمل‌ونقل و باربری", "truck", ["باربری بین شهری", "اسباب‌کشی", "بسته‌بندی اثاثیه", "وانت بار", "نیسان بار", "کامیونت باربری", "پیک موتوری", "تاکسی تلفنی", "تاکسی فرودگاه", "کرایه ون", "اجاره اتوبوس", "حمل یخچالی", "حمل بار سنگین", "انبارداری", "ارسال مرسوله", "دفتر پستی"]], ["جشن و مراسم", "party-popper", ["تالار پذیرایی", "تشریفات عروسی", "سالن عقد", "سفره عقد", "گل‌آرایی مراسم", "بادکنک‌آرایی", "اجاره تجهیزات مراسم", "اجاره ظروف", "کارت دعوت", "موسیقی مراسم", "مجری جشن", "طراحی جشن تولد", "تزیین ماشین عروس", "شمع‌آرایی"]], ["عکاسی و ویدیو", "camera", ["آتلیه عروس", "عکاسی پرسنلی", "عکاسی محصول", "عکاسی صنعتی", "عکاسی بارداری", "عکاسی فضای باز", "فیلمبرداری مجالس", "ساخت تیزر تبلیغاتی", "تدوین ویدیو", "چاپ عکس", "قاب‌سازی", "اجاره استودیو", "ترمیم عکس قدیمی"]], ["تبلیغات و چاپ", "megaphone", ["آژانس تبلیغاتی", "مدیریت شبکه‌های اجتماعی", "تولید محتوا", "طراحی لوگو", "طراحی گرافیک", "طراحی بسته‌بندی", "چاپخانه", "چاپ بنر", "چاپ دیجیتال", "تابلوسازی", "چاپ کارت ویزیت", "هدایای تبلیغاتی", "تبلیغات محیطی", "موشن گرافیک"]], ["اینترنت و فناوری", "monitor", ["طراحی سایت", "طراحی فروشگاه اینترنتی", "سئو", "توسعه اپلیکیشن", "شرکت نرم‌افزاری", "خدمات شبکه", "پشتیبانی فناوری اطلاعات", "میزبانی وب", "ارائه‌دهنده اینترنت", "نصب فیبر نوری", "خدمات ابری", "کافی نت", "فروش تجهیزات شبکه", "تعمیر پرینتر"]], ["گردش و تفریح", "ferris-wheel", ["شهربازی", "پارک آبی", "باغ پرندگان", "باغ وحش", "بولینگ", "پینت بال", "کارتینگ", "پارک جنگلی", "قایق‌سواری", "تله‌کابین", "زیپ لاین", "مرکز تفریحی سرپوشیده", "پارک واقعیت مجازی", "اجاره دوچرخه", "مجموعه گردشگری"]], ["فرهنگ و هنر", "palette", ["سینما", "سالن تئاتر", "نگارخانه", "موزه", "کتابخانه", "فرهنگسرا", "انتشارات", "خانه هنرمندان", "سالن کنسرت", "کارگاه نقاشی", "استودیو ضبط صدا", "گروه موسیقی", "مرکز هنری"]], ["گل و گیاه", "flower-2", ["گلخانه", "نهالستان", "فروش گل آپارتمانی", "فروش کاکتوس", "باغبانی", "طراحی فضای سبز", "نگهداری گیاهان", "فروش گلدان", "خاک و کود", "آبیاری فضای سبز", "گل خشک و مصنوعی", "ساخت تراریوم"]], ["حیوانات خانگی", "paw-print", ["بیمارستان دامپزشکی", "داروخانه دامپزشکی", "پانسیون حیوانات", "آرایش حیوانات", "غذای حیوانات", "آموزش سگ", "آکواریوم", "لوازم پرندگان", "آزمایشگاه دامپزشکی", "دامپزشک در منزل"]], ["کشاورزی و دامپروری", "tractor", ["ادوات کشاورزی", "بذر و نشا", "خدمات تراکتور", "آبیاری قطره‌ای", "مهندسی کشاورزی", "شالیکوبی", "خشک‌کن غلات", "خوراک دام و طیور", "دامداری", "مرغداری", "پرورش ماهی", "زنبورداری", "تجهیزات گلخانه", "سردخانه محصولات کشاورزی"]], ["صنعت و تولید", "factory", ["کارگاه تراشکاری", "برش لیزر", "خدمات CNC", "ریخته‌گری", "قالب‌سازی", "آبکاری", "صنایع چوب", "تولید قطعات پلاستیکی", "ماشین‌آلات صنعتی", "تجهیزات کارخانه", "بسته‌بندی صنعتی", "تعمیر الکتروموتور", "سازه‌های فلزی", "تولید کارتن"]], ["ابزار و یراق", "hammer", ["ابزار فروشی", "یراق‌آلات", "ابزار برقی", "تعمیر ابزار", "اجاره ابزار", "پیچ و مهره", "تجهیزات جوشکاری", "تجهیزات ایمنی کار", "قفل و دستگیره", "رنگ فروشی", "چسب صنعتی", "ابزار باغبانی"]], ["برق و هوشمندسازی", "zap", ["الکتریکی", "تجهیزات روشنایی", "سیم و کابل", "تابلو برق", "برق صنعتی", "خانه هوشمند", "آیفون تصویری", "دوربین مداربسته", "دزدگیر اماکن", "تجهیزات اعلام حریق", "برق اضطراری", "پنل خورشیدی", "تعمیر برد الکترونیکی"]], ["مالی و حسابداری", "calculator", ["مشاور مالیاتی", "حسابرسی", "خدمات دفترداری", "تنظیم اظهارنامه مالیاتی", "مشاور مالی", "نرم‌افزار حسابداری", "صندوق فروشگاهی", "دستگاه کارتخوان", "بانک", "صرافی", "کارگزاری بورس"]], ["خدمات اداری", "files", ["دفتر پیشخوان دولت", "دفتر خدمات الکترونیک قضایی", "دفتر پلیس +۱۰", "دفتر خدمات الکترونیک شهر", "تایپ و تکثیر", "صحافی", "خدمات ترجمه", "مهرسازی", "لوازم اداری", "مرکز کاریابی", "مشاوره منابع انسانی", "فضای کار اشتراکی"]], ["تجارت و عمده‌فروشی", "boxes", ["بازرگانی", "ترخیص کالا", "حمل بین‌المللی", "صادرات محصولات کشاورزی", "واردات تجهیزات", "پخش مویرگی", "عمده‌فروشی پوشاک", "عمده‌فروشی کیف و کفش", "عمده‌فروشی اسباب‌بازی", "عمده‌فروشی لوازم آرایشی", "بنکداری", "پخش شوینده"]], ["سوغات و صنایع دستی", "gift", ["سوغات محلی", "فروشگاه صنایع دستی", "سفالگری", "حصیربافی", "گلیم فروشی", "فرش ترکمن", "زیورآلات ترکمن", "لباس محلی", "میناکاری", "معرق‌کاری", "محصولات چوبی دست‌ساز", "چرم دست‌دوز", "نان محلی", "حلوا و شیرینی محلی"]], ["مراقبت در منزل", "heart-handshake", ["پرستاری در منزل", "پرستار سالمند", "پزشک در منزل", "فیزیوتراپی در منزل", "آزمایش در منزل", "خدمات توانبخشی در منزل", "اجاره تجهیزات پزشکی", "مراقبت از بیمار", "مرکز نگهداری سالمندان", "مرکز روزانه سالمندان"]], ["سلامت و تندرستی", "leaf", ["مرکز ماساژ", "اسپا", "حمام سنتی", "سونا و جکوزی", "مرکز آب‌درمانی", "مرکز مدیتیشن", "مشاوره سبک زندگی", "تمرین اصلاحی", "مرکز پایش سلامت", "باشگاه سلامت"]], ["دوچرخه و موتورسیکلت", "bike", ["فروشگاه دوچرخه", "تعمیر دوچرخه", "لوازم یدکی دوچرخه", "لوازم جانبی موتورسیکلت", "قطعات موتورسیکلت", "فروش اسکوتر برقی", "تعمیر اسکوتر برقی", "فروش دوچرخه برقی", "کلاه ایمنی موتور", "تعمیر دوچرخه برقی"]], ["خدمات شهری", "map-pin", ["جایگاه سوخت", "جایگاه گاز خودرو", "ایستگاه شارژ خودرو برقی", "کارخانه بازیافت", "جمع‌آوری ضایعات", "خدمات پسماند", "خدمات آب و فاضلاب", "اجاره ماشین‌آلات شهری", "تخلیه نخاله ساختمانی", "خدمات فضای سبز شهری"]], ["مراکز خرید و بازار", "shopping-bag", ["مرکز خرید", "بازار سنتی", "بازار روز", "بازارچه محلی", "بازار میوه و تره‌بار", "بازار ماهی", "مجتمع تجاری", "بازارچه صنایع دستی", "فروشگاه زنجیره‌ای", "بازار پوشاک", "جمعه بازار", "بازارچه ساحلی"]]]){
        const g=icon?expandedDirectory.push([key,icon,[]])-1:key
        const [group,symbol,names]=expandedDirectory[g]
        for(const name of items){
            names.push(name)
            services.push({name,group,icon:symbol,g})
        }
    }
    const cafeIndex = services.findIndex((x) => x.name === 'کافه و کافی شاپ')
    const category = params.has('id') && services[id] ? id : cafeIndex
    const topic = services[category]
    const featured = [
        'کافه و کافی شاپ',
        'داروخانه',
        'سالن زیبایی',
        'باشگاه بدنسازی',
        'هتل',
        'وکیل',
        'کارواش',
        'کلینیک زیبایی',
    ].map((n) =>
        Math.max(
            0,
            services.findIndex((x) => x.name === n),
        ),
    )
    const sampleNames = [
        'آفتاب',
        'آبان',
        'ارغوان',
        'سپید',
        'پارس',
        'بهار',
        'نگین',
        'آوا',
    ]
    
    const demoHours = [
        'Saturday',
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
    ].map((d) => [d, '09:00', '21:00'])
    function record(i) {
        if (cafes[i]) return { ...cafes[i], cat: cafeIndex, city: 'تهران' }
        const index = i - 100,
            cat = Math.floor(index / 100000),
            j = index % 10,
            c = cities[Math.floor((index % 100000) / 10)]
        const s = services[cat]
        if (!s || !c || j >= 8) return record(0)
        const z = [
            'مرکز شهر',
            'میدان اصلی',
            'بلوار بهار',
            'خیابان سرو',
            'خیابان آزادی',
            'میدان گل‌ها',
            'خیابان امام',
            'بلوار فرهنگ',
        ][j]
        const img = featured.includes(cat)
            ? [1, 4, 2, 3, 5, 6, 7, 8][featured.indexOf(cat)]
            : null
        return {
            n: s.name + ' ' + sampleNames[(cat + j) % 8],
            cat,
            i,
            city: c,
            z,
            a: c + '، ' + z + ' · نمونه نمایشی',
            img,
            r: [4.8, 4.4, 4.9, 3.8, 5, 4.1, 4.5, 4][(j + cat) % 8],
            v: 19 + j * 7 + (cat % 73),
            h: demoHours.map(([d, a]) => [d, a, j % 2 ? '18:00' : '23:00']),
            demo: true,
        }
    }

    const real = category === cafeIndex && city === 'تهران'
    const listFor = (cat, pos = cityIndex) =>
        cat === cafeIndex && cities[pos] === 'تهران'
            ? cafes.map((x) => record(x.i))
            : Array.from({ length: 8 }, (_, j) =>
                  record(100 + cat * 100000 + pos * 10 + j),
              )
    const cafeData = listFor(category)
    const pic = (i, j = 0) =>
        cafes[i]
            ? window.images?.[i + '-' + j] ||
              base + 'assets/cafes/' + i + '-' + j + '.jpg'
            : asset('p' + record(i).img)
    const photo = (i) => pic(listFor(featured[i])[0].i)
    function visual(x) {
        return x.demo && x.img == null
            ? `<span class="symbol kv-mark kv-mark${x.i%5}">${ico(services[x.cat].icon)}<b>${esc(x.n.split(' ').pop())}</b></span>`
            : '<img src="' + pic(x.i) + '" alt="">'
    }
    function save() {
        write('fav', fav)
        write('cart', cart)
        all('[data-like]').forEach((b) => {
            let v = fav.includes(+b.dataset.like)
            b.classList.toggle('liked', v)
            b.setAttribute('aria-pressed', v)
            b.setAttribute('aria-label',v?'حذف از علاقه‌مندی‌ها':'افزودن به علاقه‌مندی‌ها')
            if(b.classList.contains('sideAction')) b.lastChild.textContent = v?' حذف از علاقه‌مندی‌ها':' افزودن به علاقه‌مندی‌ها'
        })
        all('[data-open=cart]').forEach(
            (b) => (b.dataset.count = cart.length || ''),
        )
    }
    $('.city').textContent = city
    const groups = expandedDirectory.map(([name, icon, items]) => ({
        name,
        icon,
        children: items.map((name) => ({ name })),
    }))
    function link(n) {
        return (
            '<a href="' +
            url(
                'category',
                services.findIndex((x) => x.name === n.name),
            ) +
            '">' +
            esc(n.name) +
            '</a>'
        )
    }

    const fa = (n) => String(n).replace(/\d/g, (c) => '۰۱۲۳۴۵۶۷۸۹'[c])
    const normalize = (s) =>
        s
            .toLowerCase()
            .replace(/ي/g, 'ی')
            .replace(/ك/g, 'ک')
            .replace(/[\s‌،]/g, '')
    function hours(x) {
        const t = new Date().toLocaleString('en-US', {
            timeZone: 'Asia/Tehran',
            weekday: 'long',
            hour: '2-digit',
            minute: '2-digit',
            hourCycle: 'h23',
        })
        const day = t.split(' ')[0].replace(',', ''),
            now = t.slice(-5)
        const days = [
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
        ]
        const prev = days[(days.indexOf(day) + 6) % 7]
        const current = x.h.find(
            ([d, a, b]) =>
                (d === day && now >= a && (a > b || now < b)) ||
                (d === prev && a > b && now < b),
        )
        const next = x.h
            .filter(([d, a]) => d === day && a > now)
            .sort((a, b) => a[1].localeCompare(b[1]))[0]
        return current
            ? ['باز تا ' + fa(current[2]), true]
            : [next ? 'بسته تا ' + fa(next[1]) : 'بسته', false]
    }
    const mapLink = (x) =>
        x.demo
            ? url('business', x.i)
            : 'https://www.google.com/maps/search/?api=1&query=' +
              x.xy.join(',')
    const outside = ' target="_blank" rel="noopener noreferrer"'
    function gallery(x, j = 0) {
        show(
            'cafeZoom',
            esc(x.n),
            '<div class="zoomPhoto"><img src="' +
                pic(x.i, j) +
                '" alt="' +
                esc(x.n) +
                '"><button aria-label="قبلی" data-view="' +
                x.i +
                '" data-frame="' +
                ((j + 2) % 3) +
                '">' +
                ico('chevron-right') +
                '</button><button aria-label="بعدی" data-view="' +
                x.i +
                '" data-frame="' +
                ((j + 1) % 3) +
                '">' +
                ico('chevron-left') +
                '</button></div><center>' +
                fa(j + 1) +
                ' از ۳</center>',
        )
    }
    function photos(x) {
        if (x.demo && page === 'business')
            return '<div class="singlePic">' + visual(x) + '</div>'
        if (x.demo)
            return (
                '<button class="singlePic" data-info="' +
                x.i +
                '">' +
                visual(x) +
                '</button>'
            )
        return [0, 1, 2]
            .map(
                (j) =>
                    '<button data-view="' +
                    x.i +
                    '" data-frame="' +
                    j +
                    '" aria-label="تصویر ' +
                    fa(j + 1) +
                    ' ' +
                    esc(x.n) +
                    '"><img src="' +
                    pic(x.i, j) +
                    '" alt=""></button>',
            )
            .join('')
    }
    function mountCafes(root) {
        document.title = topic.name + ' در ' + city + ' | ' + brand
        const num = (n) => Number(n).toLocaleString('fa-IR')
        $('#categoryGroup').textContent = topic.group
        $('#subname').textContent = topic.name
        $('main h1').textContent = topic.name + ' در ' + city
        $('#ctZone').insertAdjacentHTML(
            'beforeend',
            [...new Set(cafeData.map((x) => x.z))]
                .sort((a, b) => a.localeCompare(b, 'fa'))
                .map((z) => '<option>' + esc(z) + '</option>')
                .join(''),
        )
        $('#ctChips').innerHTML = [
            'همه',
            ...(real ? ['کافه رستوران', 'ویونا'] : ['مرکز شهر', 'میدان اصلی']),
            'امتیاز ۴٫۵ به بالا',
            'اکنون باز',
        ]
            .map((t, i) => '<button data-chip="' + i + '">' + t + '</button>')
            .join('')
        $('.ctNote').textContent = real
            ? 'اطلاعات و تصاویر از بهترینو · ساعت‌ها تقریبی هستند.'
            : 'اطلاعات کسب‌وکارها و امتیازها نمایشی هستند.'
        let type = 0,
            limit = 6,
            items = [],
            observer
        const $c = (s) => root.querySelector(s)
        const text = $c('#ctText'),
            zone = $c('#ctZone'),
            rate = $c('#ctRate'),
            opened = $c('#ctOpen'),
            saved = $c('#ctSaved'),
            sort = $c('#ctSort'),
            list = $c('#ctList'),
            form = $c('form'),
            toggle = $c('#ctToggle')

        function draw(append = false) {
            if (!append) {
                limit = 6
                observer?.disconnect()
                list.replaceChildren()
            }
            const q = normalize(text.value)
            items = cafeData.filter(
                (x) =>
                    (!type ||
                        (real
                            ? x.n.includes(type === 1 ? 'رستوران' : 'ویونا')
                            : x.z ===
                              (type === 1 ? 'مرکز شهر' : 'میدان اصلی'))) &&
                    normalize(x.n + x.z + x.a).includes(q) &&
                    (!zone.value || x.z === zone.value) &&
                    x.r >= +rate.value &&
                    (!opened.checked || hours(x)[1]) &&
                    (!saved.checked || fav.includes(x.i)),
            )
            if (sort.value) items.sort((a, b) => b[sort.value] - a[sort.value])
            $c('#ctCount').textContent = num(items.length) + ' کسب‌وکار'
            $c('#ctMap').disabled = !items.length
            root.querySelectorAll('[data-chip]').forEach((el, i) =>
                el.setAttribute(
                    'aria-pressed',
                    [
                        !type && !opened.checked && rate.value === '0',
                        type === 1,
                        type === 2,
                        rate.value === '4.5',
                        opened.checked,
                    ][i],
                ),
            )
            if (!items.length)
                list.innerHTML =
                    '<div class="ctEmpty">کسب‌وکاری با این مشخصات پیدا نشد.<button data-clear>پاک کردن فیلترها</button></div>'
            const batch = items.slice(append ? limit - 6 : 0, limit)
            list.insertAdjacentHTML('beforeend', batch.map(card).join(''))
            $c('#ctMore').hidden = items.length <= limit
            icons()
            save()
            if (
                window.IntersectionObserver &&
                !matchMedia('(prefers-reduced-motion: reduce)').matches
            ) {
                observer ??= new IntersectionObserver((es) =>
                    es.forEach((e, i) => {
                        if (!e.isIntersecting) return
                        observer.unobserve(e.target)
                        e.target.animate?.(
                            [
                                {
                                    opacity: 0,
                                    transform: 'translateY(18px) scale(.99)',
                                },
                                { opacity: 1, transform: 'none' },
                            ],
                            {
                                duration: 480,
                                delay: Math.min(i, 3) * 55,
                                fill: 'backwards',
                                easing: 'cubic-bezier(.18,.78,.22,1)',
                            },
                        )
                    }),
                )
                batch.forEach((x) =>
                    observer.observe($c('[data-cafe="' + x.i + '"]')),
                )
            }
        }
        function toggleFilters(v) {
            toggle.setAttribute('aria-expanded', v)
            form.classList.toggle('ctShown', v)
        }
        toggle.onclick = () =>
            toggleFilters(!form.classList.contains('ctShown'))
        $c('#ctApply').onclick = () => toggleFilters(false)
        form.onreset = () => {
            type = 0
            text.value = ''
            sort.value = ''
            queueMicrotask(() => draw())
        }
        form.onchange = sort.onchange = text.oninput = () => draw()
        $c('#ctMore').onclick = () => {
            limit += 6
            draw(true)
        }
        root.onclick = (e) => {
            const btn = e.target.closest('button')
            if (!btn) return
            const d = btn.dataset
            if ('chip' in d) {
                const i = +d.chip
                if (!i) return form.reset()
                if (i < 3) type = type === i ? 0 : i
                if (i === 3) rate.value = rate.value === '4.5' ? '0' : '4.5'
                if (i === 4) opened.checked = !opened.checked
                draw()
            }
            if ('clear' in d) form.reset()
        }
        $c('#ctMap').onclick = () => {
            show(
                'ctMapDialog',
                'روی نقشه',
                '<select aria-label="انتخاب کسب‌وکار">' +
                    items
                        .map(
                            (x) =>
                                '<option value="' +
                                x.i +
                                '">' +
                                esc(x.n + ' · ' + x.z) +
                                '</option>',
                        )
                        .join('') +
                    '</select><div id="ctFrame"></div>',
            )
            const picker = $('#body select')
            picker.onchange = (e) => {
                e?.stopPropagation()
                const x = record(+picker.value)
                $('#ctFrame').innerHTML =
                    '<iframe title="نقشه کافه" src="https://maps.google.com/maps?q=' +
                    x.xy.join(',') +
                    '&z=16&output=embed"></iframe><p>' +
                    esc(x.a) +
                    '</p><a class="primary" href="' +
                    mapLink(x) +
                    '"' +
                    outside +
                    '>باز کردن در گوگل مپ</a>'
            }
            picker.onchange()
        }
        if (!real) $c('#ctMap').hidden = true
        draw()
        return {
            refresh: () => {
                if (saved.checked) draw()
            },
            search: () => {
                text.focus()
                text.scrollIntoView({ block: 'center' })
            },
        }
    }

    const layer = $('.shade'),
        body = $('#body')
    function panel(g) {
        {
            const count = g.children.length.toLocaleString('fa-IR')
            return (
                '<div class="btTitle"><strong>' +
                esc(g.name) +
                '</strong><small>' +
                count +
                ' زیردسته</small></div><div class="btGrid btList">' +
                g.children.map(link).join('') +
                '</div>'
            )
        }
    }
    const label = (g) =>
        ico(g.icon || 'folder') + esc(g.name) + ico('chevron-left')
    const familySearch=()=>'<div class="k6bar"><label>'+ico('search')+'<input type="search" autocomplete="off" aria-label="جست‌وجوی دسته‌ها" placeholder="جست‌وجو در '+fa(services.length)+' زیردسته"></label><small aria-live="polite">'+fa(groups.length)+' گروه اصلی</small></div>'
    function matchesFamily(x,q){
        return normalize(x.name).includes(q)||normalize(x.group).includes(q)
    }
    function familyResults(input,host){
        const q=normalize(input.value),hits=services.filter(x=>matchesFamily(x,q))
        input.closest('.k6bar').querySelector('small').textContent=q?fa(hits.length)+' نتیجه':fa(groups.length)+' گروه اصلی'
        host.hidden=!q
        host.innerHTML=!q?'':hits.length?groups.map((g,i)=>{
            const matches=hits.filter(x=>x.g===i)
            return matches.length?'<div><strong>'+esc(g.name)+'</strong><div class="btGrid btList">'+matches.map(link).join('')+'</div></div>':''
        }).join(''):'<p>نتیجه‌ای پیدا نشد. عبارت کوتاه‌تری بنویسید.</p>'
        host.scrollTop=0
        return !!q
    }
    function accordion() {
        return (
            familySearch()+'<div class="k6hits" hidden></div><div class="btAcc">' +
            groups
                .map(
                    (g) =>
                        '<details name="bt-cat"><summary>' +
                        label(g) +
                        '</summary>' +
                        panel(g) +
                        '</details>',
                )
                .join('') +
            '</div>'
        )
    }
    const trigger = $('nav [data-open=cats]'),
        box = document.createElement('div')
    box.className = 'btMega'
    box.hidden = true
    box.id = 'btMega'
    trigger.removeAttribute('data-open')
    trigger.setAttribute('aria-controls', box.id)
    trigger.setAttribute('aria-expanded', 'false')
    trigger.insertAdjacentHTML('beforeend', ico('chevron-down'))
    trigger.after(box)
    const header = trigger.closest('header'),
        bar = document.createElement('div')
    bar.className = 'btBar'
    header.prepend(bar)
    bar.append(header.querySelector('.top'), trigger.closest('nav'))
    const wide = matchMedia('(min-width:761px)')
    function syncBar() {
        const compact = wide.matches && window.scrollY >= 134
        if (compact === header.classList.contains('btCompact')) return
        hide()
        header.classList.toggle('btCompact', compact)
    }
    window.addEventListener('scroll', syncBar, { passive: true })
    window.addEventListener('pageshow', syncBar)
    wide.addEventListener('change', syncBar)
    box.innerHTML =
        familySearch()+'<div class="k6hits" hidden></div><div class="btSide">' +
        groups.map((g) => '<button>' + label(g) + '</button>').join('') +
        '</div><div class="btPane"></div>'
    const buttons = all('.btSide button'),
        pane = $('.btPane')
    const megaQuery=box.querySelector('.k6bar input')
    megaQuery.oninput=()=>box.classList.toggle('k6match',familyResults(megaQuery,box.querySelector('.k6hits')))
    body.addEventListener('input',e=>{
        if(e.target.matches('.k6bar input'))body.querySelector('.btAcc').hidden=familyResults(e.target,body.querySelector('.k6hits'))
    })
    let active = -1,
        delay,
        leave,
        latched = false
    function activate(i) {
        clearTimeout(delay)
        if (active === i) return
        active = i
        buttons.forEach((b, j) => {
            b.setAttribute('aria-pressed', i === j)
            b.tabIndex = i === j ? 0 : -1
        })
        pane.innerHTML = panel(groups[i])
        pane.scrollTop = 0
        icons()
    }
    function reveal() {
        clearTimeout(leave)
        if (!layer.hidden) return
        activate(Math.max(0, active))
        box.hidden = false
        trigger.setAttribute('aria-expanded', 'true')
    }
    function hide() {
        if(megaQuery.value){megaQuery.value='';megaQuery.oninput()}
        clearTimeout(delay)
        clearTimeout(leave)
        latched = false
        box.hidden = true
        trigger.setAttribute('aria-expanded', 'false')
    }
    for (const el of [box, trigger]) {
        el.onpointerenter = (e) => {
            if (e.pointerType === 'mouse') reveal()
        }
        el.onpointerleave = (e) => {
            if (e.pointerType === 'mouse' && !latched)
                leave = setTimeout(hide, 200)
        }
    }
    trigger.onclick = () => {
        if (latched) return hide()
        reveal()
        latched = true
    }
    buttons.forEach((b, i) => {
        b.onclick = () => activate(i)
        b.onpointerenter = (e) => {
            if (e.pointerType === 'mouse') {
                clearTimeout(delay)
                delay = setTimeout(() => activate(i), 95)
            }
        }
        b.onpointerleave = () => clearTimeout(delay)
    })
    pane.onpointerenter = () => clearTimeout(delay)
    syncBar()
    document.addEventListener('keydown', (e) => {
        if (e.target === trigger && e.key === 'ArrowDown') {
            e.preventDefault()
            reveal()
            buttons[active].focus()
            return
        }
        if (box.hidden) return
        if (e.key === 'Escape') {
            hide()
            trigger.focus()
            return
        }
        if (
            buttons.includes(e.target) &&
            ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)
        ) {
            e.preventDefault()
            activate(
                e.key === 'Home'
                    ? 0
                    : e.key === 'End'
                      ? buttons.length - 1
                      : (active +
                            (e.key === 'ArrowDown' ? 1 : -1) +
                            buttons.length) %
                        buttons.length,
            )
            buttons[active].focus()
        }
    })
    document.addEventListener('focusin', (e) => {
        if (!box.contains(e.target) && e.target !== trigger) hide()
    })
    document.addEventListener(
        'click',
        (e) => {
            if (trigger.contains(e.target)) return
            if (!box.contains(e.target) || e.target.closest('a,[data-item]')) {
                if (box.contains(e.target) && e.target.closest('[data-item]'))
                    trigger.focus()
                hide()
            }
        },
        true,
    )
    matchMedia('(max-width:760px)').addEventListener('change', hide)
    icons()
    function show(mode, title, html) {
        clearTimeout(closing)
        if (layer.hidden) origin = document.activeElement
        layer.hidden = false
        layer.className = 'shade ' + mode
        document.body.style.overflow = 'hidden'
        $('#modalTitle').textContent = title
        body.innerHTML = html
        icons()
        save()
        layer.offsetWidth
        layer.classList.add('on')
        layer.querySelector('section').scrollTop = 0
        ;(body.querySelector('input,select') || $('.close')).focus({
            preventScroll: true,
        })
    }
    function close() {
        layer.classList.remove('on')
        closing = setTimeout(
            () => {
                layer.hidden = true
                document.body.style.overflow = ''
                origin?.focus({ preventScroll: true })
            },
            matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 290,
        )
    }
    document.addEventListener('keydown', (e) => {
        if (layer.hidden) return
        if (e.key === 'Escape') close()
        if (e.key === 'Tab') {
            const a = all(
                '.shade button,.shade a,.shade input,.shade select,.shade textarea,.shade summary',
            ).filter((x) => x.getClientRects().length)
            if (e.shiftKey && document.activeElement === a[0]) {
                e.preventDefault()
                a.at(-1).focus()
            } else if (!e.shiftKey && document.activeElement === a.at(-1)) {
                e.preventDefault()
                a[0].focus()
            }
        }
    })
    // Play entrances once, only when content enters the viewport. No hidden initial CSS.
    function setupMotion() {
        if (!Element.prototype.animate || !window.IntersectionObserver) return
        const reduced = matchMedia('(prefers-reduced-motion: reduce)')
        const running = new Map(),
            seen = new WeakSet(),
            jobs = new WeakMap()
        const ease = 'cubic-bezier(.18,.78,.22,1)'
        function play(el, frames, duration = 500, delay = 0) {
            if (!el || reduced.matches || !el.getClientRects().length) return
            running.get(el)?.cancel()
            const a = el.animate(frames, {
                duration,
                delay,
                easing: ease,
                fill: 'backwards',
            })
            running.set(el, a)
            a.onfinish = a.oncancel = () => {
                if (running.get(el) === a) running.delete(el)
            }
        }
        function enter(el, from, ms, delay) {
            play(
                el,
                [
                    { opacity: 0, transform: from },
                    { opacity: 1, transform: 'none' },
                ],
                ms,
                delay,
            )
        }
        function pop(el, delay) {
            play(
                el,
                [
                    {
                        opacity: 0,
                        transform: 'translateY(14px) scale(.8)',
                        offset: 0,
                    },
                    {
                        opacity: 1,
                        transform: 'translateY(-2px) scale(1.035)',
                        offset: 0.72,
                    },
                    { opacity: 1, transform: 'none' },
                ],
                540,
                delay,
            )
        }
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue
                const el = entry.target
                observer.unobserve(el)
                seen.add(el)
                if (!reduced.matches && !el.matches(':focus-within'))
                    jobs.get(el)()
                jobs.delete(el)
            }
        })
        function watch(selector, fn) {
            all(selector).forEach((el, i) => {
                jobs.set(el, () => fn(el, i))
                observer.observe(el)
            })
        }
        reduced.addEventListener('change', () => {
            if (reduced.matches) running.forEach((a) => a.cancel())
            all('main .swiper').forEach((el) => {
                if (el.swiper)
                    el.swiper.params.speed = reduced.matches ? 0 : 460
            })
        })
        document.addEventListener('focusin', (e) => {
            for (const [el, a] of running) if (el.contains(e.target)) a.cancel()
        })
        if (!header.classList.contains('btCompact')) {
            enter($('.top .brand'), 'translateY(-10px) scale(.94)', 520)
            enter($('.top>button'), 'translateX(10px)', 400)
            enter($('.top .query'), 'scaleX(.93)', 520, 55)
            all('.actions button').forEach((el, i) => pop(el, 90 + i * 45))
            all('nav>button,nav>a,nav>.bale').forEach((el, i) =>
                enter(el, 'translateY(-7px)', 390, 85 + i * 33),
            )
        }
        enter($('.dock'), 'translateY(24px)', 530, 120)
        function banner(el, first) {
            const slide = el.querySelector('.swiper-slide-active')
            if (!slide) return
            if (el.matches('.hero')) {
                play(
                    slide.querySelector('img'),
                    [
                        { opacity: 0.4, transform: 'scale(1.055)' },
                        { opacity: 1, transform: 'scale(1)' },
                    ],
                    first ? 1050 : 740,
                )
                if (first)
                    enter(
                        el.querySelector('.ctrl'),
                        'translateY(12px)',
                        480,
                        270,
                    )
            } else {
                if (first)
                    play(
                        el,
                        [
                            {
                                clipPath: 'inset(0 0 0 26% round 22px)',
                                opacity: 0.15,
                            },
                            {
                                clipPath: 'inset(0 0 0 0 round 0px)',
                                opacity: 1,
                            },
                        ],
                        640,
                    )
                enter(
                    slide.querySelector('img'),
                    'translateX(-22px) scale(1.06)',
                    820,
                    70,
                )
                slide
                    .querySelectorAll('h2,p,button')
                    .forEach((item, i) =>
                        enter(item, 'translateX(20px)', 490, 65 + i * 70),
                    )
            }
        }
        watch('.hero,.promo', (el) => banner(el, true))
        all('.hero,.promo').forEach((el) =>
            el.swiper?.on('slideChangeTransitionStart', () => {
                if (seen.has(el)) banner(el, false)
            }),
        )
        watch('main .bar', (el) => {
            play(
                el.querySelector('h2'),
                [
                    { clipPath: 'inset(0 0 0 100%)' },
                    { clipPath: 'inset(0 0 0 0)' },
                ],
                510,
            )
            enter(el.lastElementChild, 'translateX(-12px)', 450, 65)
        })
        watch('main .sectors button', (el, i) => pop(el, 45 * (i % 8)))
        watch('.kv-place,.guide>.paper,.stories>a,.tiers>.paper', (el, i) => {
            enter(el, 'translateY(24px) scale(.975)', 610, (i % 4) * 65)
            enter(
                el.querySelector('.kv-scene img'),
                'scale(1.07)',
                750,
                (i % 4) * 65,
            )
        })
        watch('main aside', (el) => {
            enter(el, 'scaleX(.96)', 520)
            enter(el.querySelector('svg'), 'rotate(12deg) scale(.7)', 520, 110)
            enter(el.querySelector('div'), 'translateX(14px)', 490, 100)
            pop(el.querySelector('a'), 200)
        })
        watch('main.wrap>article', (el, i) =>
            enter(el, 'translateY(16px)', 520, 45 * (i % 4)),
        )
        watch('footer .social', (el) => {
            enter(el.querySelector('.brand'), 'translateX(12px)', 480)
            el.querySelectorAll('div a').forEach((a, i) =>
                enter(a, 'rotate(-9deg) scale(.82)', 440, i * 55),
            )
        })
        watch('footer .columns>div', (el, i) =>
            enter(el, 'translateY(18px)', 570, i * 80),
        )
        watch('.trust a', (el, i) => enter(el, 'scale(.88)', 470, i * 55))
        watch('footer .wrap>small', (el) =>
            play(el, [{ opacity: 0 }, { opacity: 1 }], 650),
        )
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('button')
            if (!btn) return
            if (btn.matches('[data-like].liked'))
                pop(btn.querySelector('svg'), 0)
            if (
                btn.id === 'more' &&
                btn.getAttribute('aria-expanded') === 'true'
            ) {
                all('.popular a:nth-child(n+11)').forEach((a, i) =>
                    enter(a, 'translateY(7px)', 350, Math.floor(i / 2) * 24),
                )
            }
        })
    }
    const out = $('#out'),
        current = record(id),
        bookingHistory = read('bookings', [])
    const cta = (p, t, n) =>
        '<a class="primary" href="' +
        url(p, n) +
        '">' +
        t +
        ico('arrow-left') +
        '</a>'
    const like = (i) =>
        '<button class="ctHeart" data-like="' +
        i +
        '" aria-label="علاقه‌مندی">' +
        ico('heart') +
        '</button>'
    const empty = (t) =>
        '<div class="paper zero">' +
        ico('compass') +
        '<h3>' +
        t +
        '</h3>' +
        cta('categories', 'مشاهده خدمات') +
        '</div>'
    const entry = (x, extra = '', action = like(x.i)) =>
        `<div class="entry kv-brief"><a href="${url('business', x.i)}">${identity(x)}<div><b>${esc(x.n)}</b><small>${esc(x.city + '، ' + x.z)}</small>${extra || '<div class="kv-meta">'+score(x)+availability(x)+'</div>'}</div></a>${action}</div>`
    const articles = [
        [
            'برای یک قرار کاری کدام کافه مناسب‌تر است؟',
            '1',
            'پیش از انتخاب کافه، درباره ساعت‌های خلوت از کارکنان سؤال کنید. صدای موسیقی کنار بلندگو یا رفت‌وآمد جلوی در می‌تواند گفت‌وگو را سخت کند.',
            'اگر لپ‌تاپ همراه دارید، وجود پریز کنار میز را بررسی کنید. نشانی دقیق شعبه و نزدیک‌ترین ایستگاه حمل‌ونقل را همراه ساعت قرار برای مهمان بفرستید.',
            0,
        ],
        [
            'قبل از رزرو کلبه چه بپرسیم؟',
            '5',
            'از میزبان بخواهید مسیر آخر جاده و فاصله پارکینگ تا ورودی را توضیح دهد. اگر باران ببارد، همین چند دقیقه آخر می‌تواند برنامه سفر را عوض کند.',
            'ظرفیت واقعی تخت‌ها، امکانات آشپزخانه و هزینه نفر اضافه را با میزبان مرور کنید. ساعت تحویل و شرایط لغو را پیش از رزرو به صورت مکتوب بگیرید.',
            4,
        ],
        [
            'چطور یک باشگاه نزدیک انتخاب کنیم؟',
            '3',
            'زمان رفت‌وآمد را در همان ساعتی بسنجید که می‌خواهید تمرین کنید. گاهی یک باشگاه کمی دورتر با مسیر خلوت‌تر، انتخاب بهتری است.',
            'قبل از خرید اشتراک بلندمدت، درباره جلسه آزمایشی بپرسید. در بازدید اول به شلوغی دستگاه‌های مورد نیاز، تهویه و فضای رختکن دقت کنید.',
            3,
        ],
    ]
    function editorial() {
        return (
            '<div class="stories">' +
            articles
                .map(
                    ([t, img], i) =>
                        '<a class="paper" href="' +
                        url('article', i) +
                        '"><img src="' +
                        asset('p' + img) +
                        '" alt=""><b>' +
                        t +
                        ico('arrow-left') +
                        '</b></a>',
                )
                .join('') +
            '</div>'
        )
    }
    const options = (names) =>
        names.map((n) => `<option>${esc(n)}</option>`).join('')
    const pair =
        '<div class="duo loc"><label>استان<select class="province">' +
        options(Object.keys(regions)) +
        '</select></label><label>شهر<select class="town"></select></label></div>'
    const mapArt = `<div class="land"><svg viewBox="0 45 1080 970" aria-label="نقشه استان‌های ایران">${Object.entries(
        provinces,
    )
        .map(
            ([name, paths]) =>
                `<g data-region="${name}"><title>${name}</title>${paths.map((d) => `<path d="${d}"/>`).join('')}</g>`,
        )
        .join('')}<circle r="13" class="spot"/></svg><span></span></div>`
    function locate(root, init, change) {
        const region = root.querySelector('.province'),
            town = root.querySelector('.town'),
            land = root.querySelector('.land')
        function refresh(emit) {
            const pos = places.findIndex(
                (x) => x[0] === region.value && x[1] === town.value,
            )
            if (land) {
                const focus = land.querySelector(
                    '[data-region="' + region.value + '"]',
                )
                land.querySelector('.chosen')?.classList.remove('chosen')
                focus.classList.add('chosen')
                const b = focus.firstElementChild.nextElementSibling.getBBox(),
                    dot = land.querySelector('circle')
                dot.setAttribute('cx', b.x + b.width * 0.5)
                dot.setAttribute('cy', b.y + b.height * 0.5)
                land.querySelector('span').textContent =
                    region.value + ' · ' + town.value
            }
            change(pos, emit)
        }
        function fill() {
            town.innerHTML = options(regions[region.value])
        }
        region.value = places[init][0]
        fill()
        town.value = places[init][1]
        refresh(false)
        region.onchange = () => {
            fill()
            refresh(true)
        }
        town.onchange = () => refresh(true)
        if (land)
            land.onclick = (e) => {
                const g = e.target.closest('g')
                if (g) {
                    region.value = g.dataset.region
                    region.onchange()
                }
            }
    }
    function commit(pos) {
        write('location', pos)
    }
    function pickCity() {
        show(
            'choose',
            'انتخاب استان و شهر',
            pair +
                '<button class="primary" id="applyCity">اعمال موقعیت</button>',
        )
        locate(
            body,
            cityIndex,
            (pos) =>
                ($('#applyCity').onclick = () => {
                    commit(pos)
                    location.reload()
                }),
        )
    }
    const catalog = (pos) =>
        [...new Set([...featured, ...services.map((_, i) => i)])]
            .flatMap((cat) => listFor(cat, pos))
            .sort((x, y) => (x.i % 10) - (y.i % 10))
    function live() {
        show(
            'live',
            'جست‌وجو در شهرها',
            '<div class="ctSearch">' +
                ico('search') +
                '<input type="search" id="instant" placeholder="نام کسب‌وکار، خدمت یا محله" aria-label="جست‌وجو"></div>' +
                pair +
                '<div id="found"></div>',
        )
        const input = $('#instant')
        locate(body, cityIndex, (pos) => {
            const stock = catalog(pos)
            function update() {
                const term = normalize(input.value)
                const matches = services
                    .filter((s) => normalize(s.name + s.group).includes(term))
                    .slice(0, 6)
                const hits = stock
                    .filter((x) => normalize(x.n + x.z).includes(term))
                    .slice(0, 10)
                $('#found').innerHTML =
                    '<div class="pills">' +
                    matches.map(link).join('') +
                    '</div>' +
                    hits.map((x) => entry(x)).join('') +
                    (!hits.length && !matches.length
                        ? '<p>نتیجه‌ای پیدا نشد. شهر یا عبارت دیگری را امتحان کنید.</p>'
                        : '') +
                    `<a class="primary" href="${url('categories')}">همه خدمات ${places[pos][1]}</a>`
                icons()
                save()
            }
            $('#found').onclick = (e) => {
                if (e.target.closest('a')) {
                    commit(pos)
                    if (e.target.closest('a').href === location.href)
                        location.reload()
                }
            }
            input.oninput = update
            update()
        })
    }
    const plans = [
        ['سیلور', 390000, 'نمایش در فهرست و پیشنهادهای شهر', 'medal'],
        [
            'گلد',
            790000,
            'امکانات سیلور و تبلیغ میان‌صفحه و پایین صفحه',
            'crown',
        ],
        [
            'الماس',
            1290000,
            'امکانات گلد و جایگاه بالای صفحه و کارت شناور',
            'gem',
        ],
    ]
    const tier = (x) =>
        x.demo ? (x.cat + Math.floor(x.i / 10) + (x.i % 10)) % 3 : 0
    const visitTips = [
        'پیش از مراجعه، زمان سرو و امکان رزرو میز را بپرسید.',
        'نمونه‌کارها را ببینید و زمان لازم برای خدمت دلخواهتان را هماهنگ کنید.',
        'پیش از حرکت، موجودی یا امکان دریافت خدمت را مستقیماً بررسی کنید.',
        'تاریخ ورود و خروج، ظرفیت و شرایط لغو را از میزبان بپرسید.',
        'مدارک لازم و زمان جلسه را پیش از مراجعه هماهنگ کنید.',
        'برای برآورد هزینه، جزئیات کار و محل انجام خدمت را توضیح دهید.',
        'درباره سطح دوره، زمان‌بندی کلاس و امکان جلسه آزمایشی بپرسید.',
        'پیش از مراجعه، موجودی و شرایط تعویض را بررسی کنید.',
        'هنگام هماهنگی، مدل خودرو و خدمت درخواستی را اعلام کنید.',
        'سانس‌های آزاد، ظرفیت و تجهیزات مورد نیاز را بررسی کنید.',
    ]
    // Compact identity for results and appointment rows, full profile in directories.
    const shortTags = [
        ['قهوه تخصصی','صبحانه'],['محصولات بهداشتی','مکمل'],['رنگ و مش','کوتاهی'],
        ['تمرین خصوصی','بدنسازی'],['اتاق خانوادگی','اقامت شبانه'],['مشاوره حقوقی','قراردادها'],
        ['صفرشویی','شست‌وشوی بدنه'],['مراقبت پوست','مشاوره زیبایی']
    ]
    const identity = x => {
        const s = services[x.cat], index = featured.indexOf(x.cat)
        const sym = ['coffee','pill','scissors','dumbbell','bed-double','scale','car','flower-2'][index] || s.icon
        return `<span class="kv-sign kv-g${s.g}" aria-hidden="true">${ico(sym)}</span>`
    }
    const tagsFor = x => x.demo && shortTags[featured.indexOf(x.cat)] || [services[x.cat].name]
    const score = x => `<b class="kv-stars">${ico('star')}${fa(x.r)}</b> <span>${fa(x.v)} نظر</span>`
    const availability = x => {
        const [text,active] = hours(x)
        return `<span class="kv-status ${active?'kv-open':''}">${text}</span>`
    }
    const compareKey = 'compare-'+cityIndex
    let compared = read(compareKey,[]).slice(0,3)
    const compareButton = x => `<button data-match="${x.i}" aria-pressed="${compared.includes(x.i)}" aria-label="مقایسه ${esc(x.n)}">${ico('columns-2')}مقایسه</button>`
    const card = x => {
        const s = services[x.cat], detail = url('business', x.i)
        return `<article class="kv-place" data-cafe="${x.i}">
            <div class="kv-body">
              <div class="kv-line">${identity(x)}<div><small>${esc(s.group)}</small><h3><a href="${detail}">${esc(x.n)}</a></h3></div>${like(x.i)}</div>
              <div class="kv-meta">${score(x)}${availability(x)}</div>
              <div class="kv-address">${ico('map-pin')}${esc(x.city+'، '+x.z)}</div>
              <div class="kv-tags">${tagsFor(x).map(t=>'<span>'+esc(t)+'</span>').join('')}</div>
            </div>
            <a class="kv-scene" href="${detail}" aria-label="پروفایل ${esc(x.n)}">${visual(x)}
                <span>${ico('arrow-up-left')}پروفایل</span></a>
            <div class="kv-actions">
                <button data-ways="${x.i}">${ico('contact')}ارتباط</button>
                ${compareButton(x)}
                <a href="${url('booking',x.i)}">${ico('calendar-days')}رزرو نوبت</a>
            </div>
        </article>`
    }
    function ways(x) {
        const directions = x.demo ? 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x.city+'، '+x.z) : mapLink(x)
        show('ways', 'راه‌های ارتباط', `<div class="kv-sheet">
            <div class="kv-line">${identity(x)}<div><b>${esc(x.n)}</b><div>${availability(x)}</div></div></div>
            <p>${ico('map-pin')}${esc(x.a)}</p>
            <a href="${directions}"${outside}>${ico('navigation')}${x.demo?'نمایش محدوده نمونه':'مسیریابی'}</a>
            ${x.demo?'<small>شماره تماس برای این نمونه ثبت نشده است.</small>':`<a href="${esc(x.url)}"${outside}>${ico('phone')}اطلاعات تماس در بهترینو</a>`}
            ${cta('booking','درخواست نوبت',x.i)}
            <a href="${url('business',x.i)}">مشاهده پروفایل کامل</a>
        </div>`)
    }
    function updateTray(){
        let tray = $('#kvTray')
        if(!tray){
            tray = document.createElement('div')
            tray.id = 'kvTray'
            document.body.appendChild(tray)
        }
        tray.hidden = !compared.length
        tray.innerHTML = `<button data-clear-match aria-label="پاک کردن مقایسه">${ico('x')}</button>
            <button data-show-match>${ico('columns-2')} مقایسه (${fa(compared.length)} از ۳) ${ico('arrow-left')}</button>`
        all('[data-match]').forEach(b=>b.setAttribute('aria-pressed',compared.includes(+b.dataset.match)))
        write(compareKey,compared)
        icons()
    }
    function comparison(){
        const rows = compared.map(record)
        if (!rows.length) return close()
        const fields = [['امتیاز',x=>score(x)],['محدوده',x=>esc(x.city+'، '+x.z)],['وضعیت',availability],['خدمات',x=>tagsFor(x).map(esc).join('، ')],['نوبت',x=>cta('booking','رزرو',x.i)]]
        show('compareSheet','مقایسه کسب‌وکارها',`
            ${rows.length===1?'<p>برای مقایسه، از روی یک کارت دیگر هم «مقایسه» را بزنید.</p>':''}
            <div class="kv-matrix"><table><thead><tr><th>کسب‌وکار</th>${rows.map(x=>`<th><a href="${url('business',x.i)}">${identity(x)}${esc(x.n)}</a><button data-match="${x.i}">حذف</button></th>`).join('')}</tr></thead>
            <tbody>${fields.map(([name,render])=>`<tr><th>${name}</th>${rows.map(x=>'<td>'+render(x)+'</td>').join('')}</tr>`).join('')}</tbody></table></div>`)
    }
    document.addEventListener('click', e=>{
        const el=e.target.closest('button')
        if(!el)return
        const d=el.dataset
        if(d.ways!=null) ways(record(+d.ways))
        if('showMatch' in d)comparison()
        if('clearMatch' in d){compared=[];updateTray()}
        if(d.match!=null){
            const key=Number(d.match), inSheet=!!el.closest('.compareSheet')
            if(compared.includes(key))compared=compared.filter(i=>i!==key)
            else if(compared.length<3) compared.push(key)
            else {comparison();body.insertAdjacentHTML('afterbegin','<p>حداکثر سه مورد را می‌توانید مقایسه کنید. یکی را حذف کنید.</p>');return}
            updateTray()
            if(inSheet)comparison()
        }
    })

    function directoryPage() {
        const source = catalog(cityIndex)
        out.innerHTML = `<div class="tools"><button data-open="place">${ico('map-pin')}${city} ${ico('chevron-down')}</button><input id="filterBiz" type="search" aria-label="جست‌وجوی کسب‌وکار" placeholder="نام یا محله را بنویسید"><select aria-label="ترتیب" id="orderBiz"><option>پیشنهادی</option><option>بالاترین امتیاز</option><option>بیشترین نظر</option></select></div><div class="kv-filters"><button id="nowOpen" aria-pressed="false">${ico('clock')} اکنون باز</button><button id="highRated" aria-pressed="false">${ico('star')} امتیاز ۴٫۵ به بالا</button><button id="likedOnly" aria-pressed="false">${ico('heart')} ذخیره‌شده</button></div><p id="countBiz"></p><div class="showcase"></div><div class="pages"></div>`
        let start = 0
        function render() {
            const term = normalize($('#filterBiz').value),
                sort = $('#orderBiz').selectedIndex
            const pressed = selector => $(selector).getAttribute('aria-pressed') === 'true'
            const open = pressed('#nowOpen'), top = pressed('#highRated'), liked = pressed('#likedOnly')
            const rows = source.filter((x) =>
                normalize(x.n + x.z + services[x.cat].name).includes(term) && (!top || x.r >= 4.5) && (!liked || fav.includes(x.i)) && (!open || hours(x)[1]),
            )
            if (sort) rows.sort((a, b) => (sort === 1 ? b.r - a.r : b.v - a.v))
            $('#countBiz').textContent =
                fa(rows.length) + ' کسب‌وکار در ' + city + ' · فهرست نمایشی'
            $('.showcase').innerHTML =
                rows
                    .slice(start, start + 12)
                    .map(card)
                    .join('') || 'موردی پیدا نشد.'
            $('.pages').innerHTML = rows.length
                ? `<button ${start ? '' : 'disabled'}>قبلی</button>${fa(start / 12 + 1)} از ${fa(Math.ceil(rows.length / 12))}<button ${start + 12 >= rows.length ? 'disabled' : ''}>بعدی</button>`
                : ''
            all('.pages button').forEach(
                (el, i) =>
                    (el.onclick = () => {
                        start += i ? 12 : -12
                        render()
                        scrollTo(0, 0)
                    }),
            )
            icons()
            save()
        }
        all('.kv-filters button').forEach(button=>button.onclick=()=>{
            button.setAttribute('aria-pressed',button.getAttribute('aria-pressed')!=='true')
            start=0
            render()
        })
        $('#filterBiz').oninput = $('#orderBiz').onchange = () => {
            start = 0
            render()
        }
        render()
    }
    articles.push(
        [
            'یک روز آرام در گرگان',
            5,
            'صبح را با قدم‌زدن در بافت قدیم شروع کنید. برای استراحت، کافه‌ای در مسیر انتخاب کنید تا مجبور به برگشتن نشوید.',
            'اگر برای عصر راهی ناهارخوران می‌شوید، مسیر برگشت و زمان شلوغی را در برنامه بگذارید. برای روز بارانی یک گزینه سرپوشیده هم ذخیره کنید.',
            0,
        ],
        [
            'صبحانه دونفره در رشت',
            1,
            'قبل از انتخاب، ساعت سرو صبحانه و زمان بسته شدن آشپزخانه را بپرسید. این دو لزوماً با ساعت کار کافه یکسان نیستند.',
            'اگر پیاده به بازار می‌روید، یک کافه در مسیر و یک گزینه نزدیک مقصد ذخیره کنید. برای روز بارانی درباره فضای داخلی سؤال کنید.',
            0,
        ],
        [
            'برای انتخاب سالن چه بپرسیم؟',
            2,
            'نمونه‌کارهای نزدیک به سلیقه خودتان را جدا کنید و آن‌ها را در نور طبیعی ببینید. پیش از رزرو درباره مدت انجام کار و هزینه مواد بپرسید.',
            'برای روز مراسم، زمانی برای رفت‌وآمد و اصلاح احتمالی در نظر بگیرید. شرایط تغییر نوبت را هم از قبل جویا شوید.',
            2,
        ],
        [
            'سفر خانوادگی به شیراز',
            5,
            'محل اقامت را با توجه به مقصدهای روز اول انتخاب کنید. اگر با ماشین سفر می‌کنید، درباره ظرفیت پارکینگ و محدودیت ورود بپرسید.',
            'زمان تحویل اتاق، امکان نگهداری چمدان و هزینه تخت اضافه را قبل از سفر مشخص کنید تا زمان بیشتری برای گردش بماند.',
            4,
        ],
        [
            'باشگاه نزدیک خانه یا محل کار؟',
            3,
            'مسیر باشگاه را در ساعت واقعی تمرین طی کنید و زمان رفت‌وآمد را به زمان ورزش اضافه کنید.',
            'در همان بازه سری به سالن بزنید. تعداد دستگاه‌های آزاد، رختکن و امکان جلسه آزمایشی به مقایسه دو گزینه کمک می‌کند.',
            3,
        ],
        [
            'کافه‌گردی در تهران با مترو',
            1,
            'ابتدا محدوده قرار را با نزدیک‌ترین ایستگاه مشخص کنید. فاصله پیاده از خروجی ایستگاه تا ورودی کافه را روی نقشه بسنجید.',
            'برای جمع‌های بزرگ امکان کنار هم گذاشتن میزها را بپرسید و یک جای جایگزین نزدیک همان ایستگاه داشته باشید.',
            0,
        ],
        [
            'کارواش پیش از سفر',
            7,
            'هنگام مقایسه قیمت، روشن کنید که نظافت داخلی، صندوق و شیشه‌ها در مبلغ اولیه هستند یا جداگانه محاسبه می‌شوند.',
            'زمان انتظار و خشک شدن صندلی‌ها را بپرسید. اگر زود حرکت می‌کنید، شست‌وشوی داخل را به صبح سفر موکول نکنید.',
            6,
        ],
        [
            'انتخاب اقامتگاه در ساحل گلستان',
            5,
            'فاصله واقعی تا ساحل را از روی مسیر دسترسی بررسی کنید. عبارت نزدیک دریا به‌تنهایی زمان رسیدن را مشخص نمی‌کند.',
            'درباره فضای مشترک، آشپزخانه، گرمایش و هزینه نفر اضافه سؤال کنید. نشانی و راه تماس میزبان را آفلاین هم همراه داشته باشید.',
            4,
        ],
        [
            'چطور برای یک گروه کافه انتخاب کنیم؟',
            1,
            'از اعضای گروه محدوده، بودجه و ترجیح غذایی را بپرسید. دو انتخاب با مسیر رفت‌وآمد ساده را به رأی بگذارید.',
            'در تماس با کافه، ظرفیت میز، حداقل سفارش و آخرین زمان نگهداری رزرو را مشخص کنید. نشانی دقیق را برای همه بفرستید.',
            0,
        ],
    )
    function landing() {
        $('#atlas').innerHTML =
            `<div class="intro"><small>${ico('compass')} راهنمای محلی ${brand}</small><h1>کجای <span>ایران</span> هستید؟</h1><p>روی نقشه استان را بزنید و شهر خودتان را انتخاب کنید.</p>${pair}<button id="discover"></button></div>${mapArt}`
        locate($('#atlas'), cityIndex, (pos, changed) => {
            $('#discover').innerHTML =
                'دیدن کسب‌وکارهای ' + places[pos][1] + ico('arrow-left')
            $('#discover').onclick = () => {
                commit(pos)
                goto('categories')
            }
            if (changed) icons()
        })
        const sectors=$('.sectors')
        sectors.insertAdjacentHTML('beforebegin',familySearch()+'<div class="k6hits" hidden></div>')
        sectors.insertAdjacentHTML('afterend','<button id="k6more" aria-expanded="false">نمایش هر '+fa(groups.length)+' دسته '+ico('chevron-down')+'</button>')
        const expand=$('#k6more'), initialLabel=expand.innerHTML, results=sectors.previousElementSibling
        results.previousElementSibling.querySelector('input').oninput=e=>{
            sectors.hidden=expand.hidden=familyResults(e.target,results)
        }
        expand.onclick=()=>{
            const open=sectors.classList.toggle('k6all')
            expand.setAttribute('aria-expanded',open)
            expand.innerHTML=open?'نمایش کمتر '+ico('chevron-up'):initialLabel
            icons()
            if(!open)sectors.scrollIntoView({block:'center'})
        }
        sectors.innerHTML = groups
            .map(
                (g, i) =>
                    `<button data-group="${i}">${ico(g.icon)}<span>${esc(g.name)}<small>${fa(g.children.length)} زیردسته</small></span>${ico('chevron-left')}</button>`,
            )
            .join('')
        all('[data-group]').forEach(
            (b, i) =>
                (b.onclick = () =>
                    show(
                        'choose',
                        groups[i].name,
                        '<div class="pills">' +
                            groups[i].children.map(link).join('') +
                            '</div>',
                    )),
        )
        const stock = catalog(cityIndex).filter((x) => x.demo)
        const turn = read('turn' + cityIndex, 0)
        write('turn' + cityIndex, turn + 1)

        // Approved fixtures only. Higher tiers can use the lower placements too.
        const eligible = (min, offset) => {
            const pool = stock.filter((x) => tier(x) >= min)
            return pool[(turn + offset) % pool.length]
        }
        const chosen = featured.map((cat,i) => {
            const pool = listFor(cat)
            return pool[(turn + i) % pool.length]
        })
        $('#picks').innerHTML = chosen.map(card).join('')
        function ad(x) {
            return `<a class="paid" href="${url('business', x.i)}">${visual(x)}<div><small>تبلیغ · ${esc(services[x.cat].group)} · ${city}</small><b>${esc(x.n)}</b></div><span class="kv-ad-label">مشاهده پروفایل</span>${ico('arrow-left')}</a>`
        }
        $('#sponsor').innerHTML = ad(eligible(2, 0))
        $('#adRow').innerHTML = ad(eligible(1, 1)) + ad(eligible(1, 4))
        $('#endAd').innerHTML = ad(eligible(1, 3))
        const floater = document.createElement('div')
        floater.className = 'floatAd'
        floater.hidden = true
        floater.innerHTML =
            '<button aria-label="بستن تبلیغ">' +
            ico('x') +
            '</button>' +
            ad(eligible(2, 2))
        document.body.append(floater)
        function reveal() {
            if (scrollY > 520) {
                floater.hidden = false
                setTimeout(() => { if (!floater.matches(":focus-within, :hover")) floater.remove() }, 10000)
                removeEventListener('scroll', reveal)
            }
        }
        addEventListener('scroll', reveal)
        floater.querySelector('button').onclick = () => floater.remove()
        $('#editorial').innerHTML =
            `<div class="bar"><h2>مجله شهرها</h2><div class="ctrl"><a href="${url('journal')}">همه مطالب</a><button class="prev" aria-label="قبلی">${ico('chevron-right')}</button><button class="next" aria-label="بعدی">${ico('chevron-left')}</button></div></div><div class="swiper mag"><div class="swiper-wrapper">${articles.map(([t, img], i) => `<a class="swiper-slide" href="${url('article', i)}"><img src="${asset('p' + img)}" alt=""><b>${t}</b></a>`).join('')}</div></div>`
        new Swiper('.mag', {
            slidesPerView: 1.26,
            spaceBetween: 18,
            rewind: true,
            speed: matchMedia('(prefers-reduced-motion:reduce)').matches
                ? 0
                : 500,
            navigation: {
                nextEl: '#editorial .next',
                prevEl: '#editorial .prev',
            },
            breakpoints: {
                650: { slidesPerView: 2.3 },
                1000: { slidesPerView: 3.3 },
            },
        })
    }
    if (page === 'home') landing()
    if (page === 'categories') directoryPage()
    const ribbon = (icon, t, copy) =>
        `<div class="ribbon">${ico(icon)}<div><h2>${t}</h2><p>${copy}</p></div></div>`
    const phone =
        '<label>شماره همراه *<input required type="tel" dir="ltr" inputmode="numeric" placeholder="09120000000" pattern="[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}" title="شماره همراه ۱۱ رقمی"></label>'
    const person =
        '<label>نام و نام خانوادگی *<input required maxlength="70"></label>' +
        phone
    const requests = read('subscriptions', [])

    const ownerLink=(k='')=>url('account')+'?panel=owner'+(k!==''?'&biz='+encodeURIComponent(k):'')
    const portal=`<a class="ow-entry" href="${ownerLink()}">${ico('panels-top-left')}پنل کسب‌وکار</a>`
    $('nav .bale').insertAdjacentHTML('beforebegin',portal)
    $('#menu').content.querySelector('.links').insertAdjacentHTML('afterbegin',portal)
    function ownerPanel(){
        const root = $('#view')
        document.body.classList.add('ow-active')
        root.className='ow'
        const navItems=[
            ['home','نمای کلی','layout-dashboard'],['profile','پروفایل کسب‌وکار','store'],
            ['media','گالری تصاویر','images'],['hours','ساعت کاری','clock'],
            ['bookings','مدیریت نوبت‌ها','calendar-days'],['reviews','دیدگاه‌ها','messages-square'],
            ['ads','تبلیغات','megaphone'],['stats','گزارش عملکرد','chart-no-axes-combined'],
            ['billing','اشتراک و پرداخت','wallet']
        ]
        const sample={name:'کافه عمارت',category:'کافه و کافی شاپ',pos:cities.indexOf('گرگان'),district:'ناهارخوران',address:'گرگان، بلوار ناهارخوران',summary:'قهوه تخصصی، صبحانه و شیرینی‌های روز در فضایی آرام.',services:'قهوه تخصصی، صبحانه، سفارش کیک',level:1,months:1}
        const items=requests.map((r,i)=>r&&places[r.pos]&&plans[r.level]?String(i):null).filter(Boolean)
        items.push('demo')
        let key=params.get('biz')||read('ownerActive',items[0])
        if(!items.includes(key))key=items[0]
        const demo=key==='demo', dataKey='owner4_'+key
        const baseData=demo?sample:requests[+key]
        let model=read(dataKey,{})
        const company=()=>({...baseData,...model.profile})
        const days=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه']
        const appts=[['سارا احمدی','رزرو میز دو نفره','۱۷:۳۰','امروز'],['امیر رضایی','میز چهار نفره','۱۹:۰۰','امروز'],['مریم نوری','سفارش کیک','۱۱:۳۰','فردا'],['علی اکبری','رزرو میز دو نفره','۱۸:۳۰','فردا']]
        const notes=[['نگار مرادی',5,'محیط آرام و قهوه خیلی خوب بود. برای صبحانه آخر هفته هم می‌شه میز گرفت؟'],['آرمان کریمی',4,'برخورد کارکنان عالی بود. کاش منوی صبحانه تنوع بیشتری داشت.'],['سحر امینی',5,'سفارش کیک به‌موقع آماده شد. ممنون از شما.']]
        const slots=['پیشنهادهای شهر','میان صفحه اصلی','پایین صفحه اصلی','بالای صفحه اصلی','کارت شناور']
        const campaigns=()=>model.ads??(demo?[{title:'صبحانه آخر هفته',slot:1,text:'پنجشنبه و جمعه از ساعت ۹ تا ۱۲',active:true}]:[])
        const nf=n=>Number(n).toLocaleString('fa-IR')
        const date=(n=Date.now(),short=false)=>new Date(n).toLocaleDateString('fa-IR',{day:'numeric',month:short?'numeric':'long',timeZone:'Asia/Tehran',...(!short?{year:'numeric'}:{})})
        const button=(act,txt,icon='',kind='')=>`<button type="button" class="ow-btn ${kind}" data-ow="${act}">${icon?ico(icon):''}${txt}</button>`
        const linkBtn=(href,txt,icon='arrow-left')=>`<a class="ow-btn solid" href="${href}">${txt}${ico(icon)}</a>`
        const status=(txt,tone='')=>`<span class="ow-status ${tone}">${txt}</span>`
        const empty=(text,icon='inbox')=>`<div class="ow-empty">${ico(icon)}<p>${text}</p></div>`
        const head=(txt,act='',label='مشاهده همه')=>`<div class="ow-head"><h2>${txt}</h2>${act?button(act,label,'chevron-left','link'):''}</div>`
        const report=(msg)=>{
            const toast=$('#owNotice')
            toast.textContent=msg;toast.hidden=false
            clearTimeout(report.timer);report.timer=setTimeout(()=>toast.hidden=true,3200)
        }
        function persist(patch){
            const next={...model,...patch}
            if(!write(dataKey,next)){report('فضای مرورگر کافی نیست. تغییرات ذخیره نشد.');return false}
            model=next
            return true
        }
        const stateLabel=()=>demo?status('نمونه فعال','ok'):status('در انتظار تأیید')
        const planName=plans[baseData.level][0]
        const months=()=>baseData.months+(model.added||0)
        const businessName=k=>k===key?company().name:read('owner4_'+k,{}).profile?.name||(k==='demo'?sample:requests[k]).name
        const menu=()=>navItems.map(([k,t,i])=>`<button data-ow="${k}">${ico(i)}${t}${k==='bookings'&&demo&&pending()?'<small>'+nf(pending())+'</small>':''}</button>`).join('')
        const bookingStatus=i=>model.decisions?.[i]??(i===1?'تأیید شده':'در انتظار')
        const pending=()=>appts.filter((_,i)=>bookingStatus(i)==='در انتظار').length
        const inbox=()=>demo?pending()+notes.filter((_,i)=>!model.replies?.[i]).length:0
        let tab=navItems.some(([k])=>k===params.get('tab'))?params.get('tab'):'home'
        let range=7, filter='همه', metric=0
        write('ownerActive',key)
        root.innerHTML=`
            <div class="ow-rail">
              <a class="ow-logo" href="${url('home')}"><span>${$('.brand img').outerHTML}</span><b>${esc(brand)}</b><small>پنل مدیریت</small></a>
              <div id="owSwitch"></div>
              <div class="ow-nav"></div>
              <div class="ow-bottom"><a href="${url('submit')}">${ico('circle-plus')}ثبت کسب‌وکار جدید</a>
              <a href="${url('account')}">${ico('user-round')}حساب شخصی</a><a href="${url('home')}">${ico('arrow-right')}بازگشت به سایت</a></div>
            </div>
            <div class="ow-work">
              <div class="ow-top"><div><button class="ow-mobile" data-ow="more" aria-label="منوی پنل">${ico('menu')}</button>
              <span class="ow-date">${ico('calendar-days')}${date()}</span><button class="ow-mobile ow-change" data-ow="more"></button></div>
              <div>${button('preview','پیش‌نمایش','eye')}<button data-ow="notifications" class="ow-bell" aria-label="اعلان‌ها">${ico('bell')}</button>
              <a class="ow-avatar" href="${url('account')}" aria-label="حساب شخصی">${ico('user-round')}</a></div></div>
              <div class="ow-inner"><div id="owTitle"></div><div id="owPage"></div>
              <p class="ow-foot">نسخه نمایشی · اطلاعات این پنل فقط در همین مرورگر ذخیره می‌شود.</p></div>
            </div>
            <div class="ow-dock">${[['home','خانه','layout-dashboard'],['bookings','نوبت‌ها','calendar-days'],['ads','تبلیغات','megaphone'],['billing','اشتراک','wallet'],['more','بیشتر','menu']].map(([k,t,i])=>`<button data-ow="${k}">${ico(i)}${t}</button>`).join('')}</div>
            <div id="owNotice" role="status" hidden></div>`
        function selector(){
            return `<label class="ow-select">${ico('store')}<select aria-label="انتخاب کسب‌وکار" data-company>${items.map(k=>`<option value="${k}" ${k===key?'selected':''}>${esc(businessName(k))}${k==='demo'?' (نمونه)':''}</option>`).join('')}</select>${ico('chevron-down')}</label>`
        }
        function switcher(e){
            if(!e.target.matches('[data-company]'))return
            const k=e.target.value
            write('ownerActive',k)
            location.href=ownerLink(k)
        }
        root.addEventListener('change',switcher)
        body.addEventListener('change',switcher)
        const metricInfo=[['بازدید پروفایل','eye','#087d73'],['درخواست تماس','phone','#5269cb'],['مسیریابی','navigation','#b26c22'],['ذخیره پروفایل','heart','#bd5282']]
        function values(i,len=range,offset=0){
            const seed=[152,190,130,243,216,314,285,367,211,243,357,272,322,433]
            return Array.from({length:len},(_,j)=>{
                const d=180-len+j-offset
                return demo?Math.floor((seed[(d+i*3)%14]*(0.68+d/360)+Math.sin(d*3)*31)/[1,8,13,22][i]):0
            })
        }
        const total=list=>list.reduce((sum,n)=>sum+n,0)
        function plot(v,color,mini=false){
            const w=mini?105:630,h=mini?38:188,peak=Math.max(...v,1)*1.12
            const points=v.map((n,i)=>[i*w/(v.length-1),h-n*h/peak])
            let path='M'+points[0].join(',')
            for(let i=1;i<points.length;i++){
                const [x,y]=points[i],[px,py]=points[i-1],m=(x+px)/2
                path+=' C'+[m,py,m,y,x,y].join(' ')
            }
            const uid='owFill'+color.slice(1)+(mini?'s':'l')
            return `<svg class="${mini?'ow-spark':'ow-chart'}" viewBox="-5 -5 ${w+10} ${h+12}" preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id="${uid}" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".24"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
                ${mini?'':[0,1,2,3,4].map(y=>`<path d="M0 ${y*h/4}H${w}" stroke="#dae2eb" stroke-width="1" stroke-dasharray="5 6"/>`).join('')}
                <path d="${path} L${w} ${h} L0 ${h}Z" fill="url(#${uid})"/>
                <path d="${path}" fill="none" stroke="${color}" stroke-width="${mini?2:3}" vector-effect="non-scaling-stroke" stroke-linecap="round"/>
                ${!mini&&range===7?points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" stroke="${color}" fill="white" stroke-width="3"/>`).join(''):''}</svg>`
        }
        function analytics(){
            const v=values(metric), [name,icon,color]=metricInfo[metric]
            const at=i=>date(Date.now()-(range-1-i)*86400000,true)
            return `<div class="ow-kpis">${metricInfo.map(([t,s,c],i)=>{
                const nums=values(i),prev=total(values(i,range,range)),growth=prev?Math.round((total(nums)/prev-1)*100):0
                return `<button class="ow-panel" data-ow="metric:${i}" style="--ink:${c}" aria-pressed="${i===metric}">
                   <span class="ow-kname"><i>${ico(s)}</i>${t}</span>
                   <span class="ow-kdata"><b>${nf(total(nums))}</b>${plot(nums,c,true)}</span>
                   <small>${demo?`<em class="${growth<0?'negative':''}">${ico(growth<0?'trending-down':'trending-up')}${nf(Math.abs(growth))}٪</em> نسبت به دوره قبل`:'پیش از انتشار'}</small>
                </button>`
            }).join('')}</div>
            <div class="ow-pair"><section class="ow-panel ow-report">
            <div class="ow-head"><h2>روند ${name}</h2><select aria-label="بازه گزارش" id="owRange">${[7,30,90].map(d=>`<option value="${d}" ${range===d?'selected':''}>${nf(d)} روز اخیر</option>`).join('')}</select></div>
            ${demo?`<div class="ow-inspect"><b>${nf(total(v))}</b> در این دوره <span id="owPoint" aria-live="polite">${at(range-1)} · ${nf(v.at(-1))}</span></div>
                <div class="ow-graph" dir="ltr">${plot(v,color)}<div class="ow-axis">${Array.from({length:7},(_,i)=>'<small>'+at(Math.round(i*(range-1)/6))+'</small>').join('')}</div>
                <input aria-label="مشاهده آمار روزانه" type="range" min="0" max="${range-1}" value="${range-1}" id="owDay"></div>`:empty('گزارش پس از تأیید و انتشار کسب‌وکار نمایش داده می‌شود.','chart-column')}
            </section>${planCard()}</div>`
        }
        function planCard(){
            return `<section class="ow-plan ow-level${baseData.level}">
            <div class="ow-head"><span>اشتراک کسب‌وکار</span>${ico(plans[baseData.level][3])}</div>
            <strong>طرح ${planName}</strong><p>${plans[baseData.level][2]}</p>
            <div class="ow-credit">${demo?`<span>اعتبار باقی‌مانده</span><b>${nf(22+(model.added||0)*30)} روز</b>`:`<span>اعتبار پس از تأیید</span><b>${nf(months())} ماه</b>`}</div>
            ${demo?`<progress value="${22+(model.added||0)*30}" max="${months()*30}"></progress>`:''}
            ${button(tab==='billing'?'renew':'billing',tab==='billing'?'تمدید اشتراک':'مدیریت اشتراک','arrow-left')}</section>`
        }
        function bookings(short=false){
            const labels=['همه','در انتظار','تأیید شده','رد شده']
            const rows=demo?appts.map(([person,service,time,day],i)=>{
                const state=bookingStatus(i)
                if(!short&&filter!=='همه'&&state!==filter)return ''
                return `<div class="ow-record"><i>${person[0]}</i><div><b>${person}</b><small>${service}</small></div><div><b>${time}</b><small>${day}</small></div>${status(state,state===labels[2]?'ok':state===labels[3]?'bad':'')}${button('request:'+i,'بررسی','chevron-left','link')}</div>`
            }).slice(0,short?3:4).join(''):''
            return `<section class="ow-panel">${head(short?'آخرین نوبت‌ها':'درخواست‌های نوبت',short?'bookings':'')}${short?'':`<div class="ow-tabs">${labels.map(t=>button('filter:'+t,t,'',t===filter?'solid':'')).join('')}</div>`}${rows||empty('درخواستی در این بخش ندارید.','calendar-days')}</section>`
        }
        function reviews(short=false){
            return `<section class="ow-panel">${head('دیدگاه مشتریان',short?'reviews':'')}${!demo?empty('هنوز دیدگاهی دریافت نکرده‌اید.','messages-square'):notes.slice(0,short?1:3).map(([user,stars,text],i)=>`<div class="ow-review"><b>${user}</b><span>${'★'.repeat(stars)}</span><p>${text}</p>${model.replies?.[i]?`<blockquote>${esc(model.replies[i])}</blockquote>`:''}
            ${button('reply:'+i,model.replies?.[i]?'ویرایش پاسخ':'پاسخ به دیدگاه','reply','link')}</div>`).join('')}</section>`
        }
        function dailyRows(){
            const series=metricInfo.map((_,i)=>values(i))
            return Array.from({length:range},(_,i)=>[date(Date.now()-i*86400000,true),...series.map(v=>v[range-i-1])])
        }
        const columns=['تاریخ','بازدید','تماس','مسیر','ذخیره']
        function stats(){
            if(!demo)return analytics()
            const cells=(row,t)=>row.map(v=>'<'+t+'>'+(typeof v==='number'?nf(v):v)+'</'+t+'>').join('')
            return analytics()+'<section class="ow-panel"><div class="ow-head"><h2>گزارش روزانه نمونه</h2>'+button('csv','دریافت CSV','download','link')+'</div><div class="ow-scroll"><table class="ow-daily"><thead><tr>'+cells(columns,'th')+'</tr></thead><tbody>'+dailyRows().map(r=>'<tr>'+cells(r,'td')+'</tr>').join('')+'</tbody></table></div></section>'
        }
        function downloadReport(){
            const csv=[columns,...dailyRows()].map(r=>r.join(',')).join('\r\n')
            const anchor=document.createElement('a')
            anchor.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}))
            anchor.download='kaavina-demo-'+range+'.csv'
            anchor.click()
            setTimeout(()=>URL.revokeObjectURL(anchor.href),30000)
        }

        const input=(name,label,value='',attrs='')=>`<label>${label}<input name="${name}" value="${esc(value||'')}" maxlength="100" ${attrs}></label>`
        const owText=(name,label,value='',limit=450)=>`<label class="ow-wide">${label}<textarea name="${name}" maxlength="${limit}">${esc(value||'')}</textarea></label>`
        const saveBtn='<button type="submit" class="ow-btn solid">'+ico('check')+'ذخیره تغییرات</button>'
        function edit(){
            const c=company()
            return `<form class="ow-panel ow-form" id="owEdit">${head('اطلاعات عمومی')}<div class="ow-grid">
            ${input('name','نام کسب‌وکار',c.name,'required pattern=".*\\S.*"')}${input('category','نوع فعالیت',c.category,'required')}
            ${input('publicPhone','شماره تماس عمومی',c.publicPhone,'dir="ltr" type="tel"')}${input('website','وب‌سایت',c.website,'type="url" dir="ltr" placeholder="https://"')}
            ${owText('summary','معرفی کوتاه',c.summary)}${owText('services','خدمات و محصولات',c.services,2000)}
            <div class="ow-wide" id="owLoc">${pair}</div>${input('district','محله',c.district)}${input('address','نشانی',c.address,'required')}
            </div>${saveBtn}</form>`
        }
        const workDays=()=>company().openDays??days.slice(0,6)
        function schedule(){
            const c=company()
            return `<form id="owHours" class="ow-panel ow-form">${head('برنامه هفتگی')}<p>روزهای فعال و ساعت شروع و پایان را به وقت ایران مشخص کنید.</p>${days.map((d,i)=>`<div class="ow-time"><label><input type="checkbox" name="openDays" value="${d}" ${workDays().includes(d)?'checked':''}>${d}</label>${['from','to'].map((suffix,j)=>`<input type="time" aria-label="${j?'پایان':'شروع'} ${d}" name="hours_${i}_${suffix}" required value="${esc(c['hours_'+i+'_'+suffix]||(j?'21:00':'09:00'))}">`).join('<span>تا</span>')}</div>`).join('')}${saveBtn}</form>`
        }
        const images=()=>model.gallery??(demo?[asset('p1')]:[])
        function media(){
            return `<section class="ow-panel">${head('تصاویر مجموعه')}
            <label class="ow-upload">${ico('image-plus')}<b>افزودن تصویر</b>تا ۶ عکس، هر کدام حداکثر ۳۰۰ کیلوبایت
            <input id="owPhoto" type="file" accept="image/png,image/jpeg,image/webp" multiple></label>
            <div class="ow-photos">${images().map((src,i)=>`<div><img src="${esc(src)}" alt="عکس ${nf(i+1)}"><div>${i===0?status('تصویر اصلی','ok'):button('cover:'+i,'انتخاب کاور','','link')}${button('delete:'+i,'حذف','','danger')}</div></div>`).join('')}</div>
            <p>تصاویر فقط در مرورگر شما ذخیره می‌شوند. فایل‌های انتخاب‌شده در مرحله ثبت قبلی ذخیره نشده‌اند.</p></section>`
        }
        function ads(){
            return `<section class="ow-panel"><div class="ow-head"><h2>تبلیغات من</h2>${button('new','تبلیغ جدید','plus','solid')}</div>
            <p>جایگاه‌های طرح ${planName} · ${slots.slice(0,1+2*baseData.level).join('، ')}</p>
            <div class="ow-posts">${campaigns().map((ad,i)=>`<article><div class="ow-flyer">${images().length?`<img src="${esc(images()[0])}" alt="">`:ico('megaphone')}<div><small>${esc(company().name)} · ${slots[ad.slot]}</small>
            <h3>${esc(ad.title)}</h3><span>${esc(ad.text)}</span></div></div>
            <div class="ow-row">${status(!ad.active?'متوقف':demo?'فعال نمایشی':'در انتظار تأیید',ad.active&&demo?'ok':'')}${button('change:'+i,'ویرایش','pencil','link')}${button('toggle:'+i,ad.active?'توقف':'شروع',ad.active?'pause':'play','link')}</div></article>`).join('')}</div>
            ${campaigns().length?'':empty('اولین تبلیغ مجموعه را بسازید.','megaphone')}<p>تبلیغ‌ها در این پنل پیش‌نمایش دارند و روی سایت منتشر نمی‌شوند.</p></section>`
        }
        function billing(){
            const receipts=demo?model.receipts:baseData.receipts
            return `<div class="ow-pair">${planCard()}<section class="ow-panel">${head('جزئیات طرح')}<p>${esc(company().name)} · ${stateLabel()}</p><div class="ow-row">اعتبار کل <b>${nf(months())} ماه</b></div><div class="ow-row">تعرفه ماهانه <b>${money(plans[baseData.level][1])}</b></div><div class="ow-row">تعرفه سالانه <b>${money(plans[baseData.level][1]*10)}</b></div>${linkBtn(url('plans'),'مقایسه طرح‌ها')}</section></div>
            <section class="ow-panel">${head('سابقه پرداخت‌های نمایشی')}${receipts?.length?[...receipts].reverse().map(r=>`<div class="ow-row"><span>${date(r.when)}</span><b>${nf(r.duration)} ماه</b><span>${money(r.sum)}</span>${status('موفق','ok')}</div>`).join(''):empty('از این نسخه به بعد، رسیدهای پرداخت در این بخش ثبت می‌شوند.','wallet')}</section>`
        }
        function preview(){
            const c=company()
            show('ow-dialog','پیش‌نمایش خصوصی',`<div class="ow-preview">${images().length?`<img src="${esc(images()[0])}" alt="تصویر اصلی">`:''}<h2>${esc(c.name)}</h2><p>${esc(c.category)} · ${esc(places[c.pos].join('، '))}</p><p>${esc(c.summary)}</p>
            <b>خدمات</b><p>${esc(c.services||'ثبت نشده')}</p><b>موقعیت و تماس</b><p>${esc([c.district,c.address,c.publicPhone,c.website].filter(Boolean).join(' · '))}</p>
            <b>ساعت کاری</b>${days.map((d,i)=>`<div class="ow-row">${d}<span>${workDays().includes(d)?esc(fa((c['hours_'+i+'_from']||'09:00')+' تا '+(c['hours_'+i+'_to']||'21:00'))):'تعطیل'}</span></div>`).join('')}</div>`)
        }
        function showForm(title,markup,callback){
            show('ow-dialog',title,`<form class="ow-form" id="owModal">${markup}${saveBtn}</form>`)
            $('#owModal').onsubmit=e=>{
                e.preventDefault()
                if(callback(Object.fromEntries(new FormData(e.target)))){close();render();report('تغییرات نمایشی ذخیره شد.')}
            }
        }
        function startCampaign(index){
            const list=campaigns(),ad=list[index]||{}
            showForm('طراحی تبلیغ',input('title','عنوان',ad.title,'required pattern=".*\\S.*"')+owText('text','متن تبلیغ',ad.text,160)+
                `<label>جایگاه نمایش<select name="slot">${slots.map((t,i)=>`<option value="${i}" ${i>baseData.level*2?'disabled':''} ${i===ad.slot?'selected':''}>${t}${i>baseData.level*2?' · نیازمند '+plans[Math.ceil(i/2)][0]:''}</option>`).join('')}</select></label>`,d=>{
                const next=[...list]
                next[index??list.length]={...d,slot:+d.slot,active:ad.active??true}
                return persist({ads:next})
            })
        }
        function render(){
            const c=company()
            $('#owSwitch').innerHTML=selector()
            $('.ow-change').textContent=c.name+' ▾'
            $('.ow-nav').innerHTML=menu()
            $('.ow-bell').classList.toggle('ow-unread',inbox()>0)
            all('.ow-nav button,.ow-dock button').forEach(el=>{
                const current=el.dataset.ow===tab || (el.dataset.ow==='more'&&!['home','bookings','ads','billing'].includes(tab))
                el.setAttribute('aria-current',current?'page':'false')
            })
            const label=navItems.find(row=>row[0]===tab)[1]
            document.title=label+' | '+brand
            $('#owTitle').innerHTML=`<div><h1>${tab==='home'?'داشبورد مدیریت':label}</h1><p>${esc(c.name)} · ${places[c.pos][1]} ${stateLabel()}</p></div>${tab==='home'?button('profile','ویرایش پروفایل','pencil','solid'):''}`
            $('#owPage').innerHTML=({home:()=>analytics()+'<div class="ow-pair">'+bookings(true)+reviews(true)+'</div>',stats,profile:edit,hours:schedule,media,bookings:()=>bookings(),reviews:()=>reviews(),ads,billing})[tab]()
            icons()
            if($('#owRange')){
                $('#owRange').onchange=e=>{range=+e.target.value;render()}
                const graph=$('.ow-graph')
                if(graph){
                    const nums=values(metric)
                    const inspect=i=>{
                        const txt=date(Date.now()-(range-1-i)*86400000,true)+' · '+nf(nums[i])
                        $('#owPoint').textContent=txt
                        $('#owDay').value=i
                        $('#owDay').setAttribute('aria-valuetext',txt)
                        graph.style.setProperty('--pos',(i/(range-1)*100)+'%')
                    }
                    graph.onpointermove=e=>{const r=graph.getBoundingClientRect();inspect(Math.round(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*(range-1)))}
                    $('#owDay').oninput=e=>inspect(+e.target.value)
                }
            }
            if($('#owEdit'))locate($('#owLoc'),c.pos,pos=>$('#owEdit').dataset.pos=pos)
            if($('#owPhoto'))$('#owPhoto').onchange=async e=>{
                const chosen=[...e.target.files]
                if(!chosen.length)return
                if(images().length+chosen.length>6||chosen.some(f=>!['image/webp','image/jpeg','image/png'].includes(f.type)||f.size>300*1024))return report('تعداد، حجم یا نوع تصویر مجاز نیست.')
                try{
                    const added=await Promise.all(chosen.map(f=>new Promise((resolve,reject)=>{
                        const reader=new FileReader()
                        reader.onerror=reject
                        reader.onload=()=>{const img=new Image();img.onload=()=>resolve(reader.result);img.onerror=reject;img.src=reader.result}
                        reader.readAsDataURL(f)
                    })))
                    if(persist({gallery:images().concat(added)}))render()
                }catch{report('تصویر قابل خواندن نیست.')}
            }
        }
        root.addEventListener('submit',e=>{
            e.preventDefault()
            const form=e.target,fields=new FormData(form),profile={...model.profile,...Object.fromEntries(fields)}
            if(form.id==='owEdit')profile.pos=+form.dataset.pos
            if(form.id==='owHours')profile.openDays=fields.getAll('openDays')
            if(persist({profile})){render();report('تغییرات در این مرورگر ذخیره شد.')}
        })
        function action(e){
            const el=e.target.closest('[data-ow]')
            if(!el)return
            const [k,v]=el.dataset.ow.split(':'),i=Number(v)
            if(navItems.some(n=>n[0]===k)){
                if(!layer.hidden)close()
                tab=k;filter='همه'
                if(location.protocol!=='file:')history.replaceState(null,'',ownerLink(key)+'&tab='+tab)
                render();window.scrollTo(0,0);return
            }
            if(k==='more')return show('ow-dialog','مدیریت کسب‌وکار',selector()+'<div class="ow-options">'+menu()+`<a href="${url('submit')}">ثبت مجموعه جدید</a><a href="${url('account')}">حساب شخصی</a><a href="${url('home')}">بازگشت به سایت</a></div>`)
            if(k==='notifications')return show('ow-dialog','اعلان‌ها',demo?`<div class="ow-options">${button('bookings',nf(pending())+' نوبت در انتظار بررسی','calendar-days')}${button('reviews',nf(inbox()-pending())+' دیدگاه بی‌پاسخ','messages-square')}</div>`:'درخواست شما در انتظار تأیید است.')
            if(k==='preview')return preview()
            if(k==='csv'&&demo)return downloadReport()
            if(k==='metric')metric=i
            if(k==='filter')filter=v
            if(k==='request'){
                const [person,service,time,day]=appts[i]
                show('ow-dialog','جزئیات نوبت',`<div class="ow-detail"><b>${person} · ${service}</b><p>${day}، ساعت ${time} · ${bookingStatus(i)}</p>
                    ${button('approve:'+i,'تأیید نوبت','check','solid')}${button('reject:'+i,'رد نوبت','x','danger')}</div>`)
                return
            }
            if(k==='approve'||k==='reject'){
                if(!persist({decisions:{...model.decisions,[i]:k==='approve'?'تأیید شده':'رد شده'}}))return
                close()
            }
            if(k==='reply')return showForm('پاسخ به '+notes[i][0],owText('answer',notes[i][2],model.replies?.[i]).replace('<textarea','<textarea required'),d=>persist({replies:{...model.replies,[i]:d.answer.trim()}}))
            if(k==='new'||k==='change')return startCampaign(k==='new'?undefined:i)
            if(k==='toggle')persist({ads:campaigns().map((a,j)=>j===i?{...a,active:!a.active}:a)})
            if(k==='cover')persist({gallery:[images()[i],...images().filter((_,j)=>j!==i)]})
            if(k==='delete')return show('ow-dialog','حذف عکس',`<p>این عکس از گالری همین مرورگر حذف شود؟</p>${button('confirmDelete:'+i,'حذف تصویر','trash-2','danger')}`)
            if(k==='confirmDelete'){persist({gallery:images().filter((_,j)=>j!==i)});close()}
            if(k==='renew'){
                if(!demo)return goto('plans',+key)
                show('ow-dialog','تمدید آزمایشی کافه نمونه',`<div class="ow-options">${[1,12].map(n=>button('extend:'+n,'پرداخت نمایشی '+nf(n)+' ماه · '+money(plans[1][1]*(n===12?10:1)),'wallet')).join('')}</div>`)
                return
            }
            if(k==='extend'&&demo&&!el.disabled){
                el.disabled=true
                const sum=plans[1][1]*(i===12?10:1)
                if(persist({added:(model.added||0)+i,receipts:[...(model.receipts||[]),{when:Date.now(),duration:i,sum}]}))report('اعتبار نمایشی اضافه شد.')
                close()
            }
            render()
        }
        root.addEventListener('click',action)
        body.addEventListener('click',action)
        render()
    }


    const money = (n) => n.toLocaleString('fa-IR') + ' تومان'
    if (page === 'submit') {
        const draft = read('businessDraft', {}) || {}
        const stepLabels = [
            ['store', 'مشخصات کسب‌وکار', 'نام، دسته‌بندی و هویت مجموعه'],
            ['file-text', 'معرفی و خدمات', 'توضیحات، خدمات و ویژگی‌ها'],
            ['map-pin', 'موقعیت و تماس', 'نشانی، شهر و ساعات فعالیت'],
            ['images', 'رسانه و شبکه‌ها', 'تصاویر و مسیرهای ارتباطی'],
            ['check-circle-2', 'بازبینی و ادامه', 'بررسی نهایی اطلاعات'],
        ]
        const field = (label, name, type = 'text', attrs = '', value = draft[name] || '', hint = '') =>
            `<label class="builder-field"><span>${label}</span><input name="${name}" type="${type}" ${attrs} value="${esc(value)}">${hint ? `<small>${hint}</small>` : ''}</label>`
        const area = (label, name, attrs = '', hint = '') =>
            `<label class="builder-field builder-field--full"><span>${label}</span><textarea name="${name}" ${attrs}>${esc(draft[name] || '')}</textarea>${hint ? `<small>${hint}</small>` : ''}</label>`
        const selectField = (label, name, values, required = false) =>
            `<label class="builder-field"><span>${label}</span><select name="${name}" ${required ? 'required' : ''}><option value="">انتخاب کنید</option>${values.map(v => `<option ${draft[name]===v?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`
        const categories = [...new Set(services.map(x => x.name))]
        out.innerHTML = `
          <section class="builder-hero">
            <div class="builder-hero__copy">
              <span class="builder-kicker">${ico('sparkles')} ویترین دیجیتال کاوینا</span>
              <h2>کسب‌وکارتان را به<br><strong>مشتری‌های بیشتر معرفی کنید.</strong></h2>
              <p>اطلاعات مجموعه را یک‌بار کامل کنید؛ یک صفحه اختصاصی برای معرفی خدمات، تصاویر و راه‌های ارتباطی شما آماده می‌شود.</p>
              <div class="builder-hero__points"><span>${ico('badge-check')} پروفایل اختصاصی</span><span>${ico('images')} گالری و نمونه‌کار</span><span>${ico('megaphone')} فرصت دیده‌شدن بیشتر</span></div>
            </div>
            <div class="builder-hero__visual" aria-hidden="true"><div class="builder-preview-card"><div class="builder-preview-cover"></div><div class="builder-preview-brand"><span>${ico('store')}</span><div><b>صفحه کسب‌وکار شما</b><small>پروفایل اختصاصی در کاوینا</small></div></div><div class="builder-preview-lines"><i></i><i></i><i></i></div><div class="builder-preview-tags"><i>معرفی</i><i>خدمات</i><i>گالری</i></div></div></div>
          </section>
          <div class="builder-stepper" role="tablist" aria-label="مراحل ثبت کسب‌وکار">
            ${stepLabels.map((s,i)=>`<button type="button" class="builder-step ${i===0?'is-active':''}" data-builder-step="${i}" id="builder-tab-${i}" role="tab" aria-selected="${i===0?'true':'false'}" aria-controls="builder-panel-${i}"><span class="builder-step__number">${ico(s[0])}</span><span class="builder-step__text"><b>${s[1]}</b><small>${s[2]}</small></span></button>`).join('')}
          </div>
          <div class="business-builder">
            <main class="builder-main">
              <form id="enrollWizard" class="builder-form" novalidate>
                <section class="builder-panel" id="builder-panel-0" data-builder-panel="0" role="tabpanel" aria-labelledby="builder-tab-0" tabindex="0">
                  <header class="builder-panel__heading"><div><span class="builder-eyebrow">STEP 01 · BUSINESS IDENTITY</span><h2>مشخصات اصلی کسب‌وکار</h2><p>ابتدا اطلاعات پایه‌ای را وارد کنید که مشتری با آن مجموعه شما را می‌شناسد.</p></div><span class="builder-panel__icon">${ico('store')}</span></header>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>هویت مجموعه</b><small>موارد ستاره‌دار الزامی هستند.</small></div>
                    <div class="builder-fields">
                      ${field('نام کسب‌وکار / برند *','name','text','required maxlength="90" placeholder="مثلاً کافه عمارت"')}
                      ${field('نام انگلیسی برند','nameEn','text','maxlength="90" dir="ltr" placeholder="Brand name"')}
                      ${selectField('نوع فعالیت / شخصیت کسب‌وکار','legalType',['شخص حقیقی','شرکت / شخص حقوقی','فروشگاه اینترنتی','شعبه یا نمایندگی'])}
                      ${selectField('دسته‌بندی اصلی *','category',categories,true)}
                      ${field('زیرعنوان یا تخصص','specialty','text','maxlength="100" placeholder="مثلاً کافه تخصصی و صبحانه"')}
                      ${field('سال شروع فعالیت','since','number','min="1300" max="1405" placeholder="مثلاً ۱۳۹۸"')}
                      ${field('تعداد شعب','branches','number','min="1" placeholder="۱"')}
                      ${field('شناسه یا شماره ثبت (اختیاری)','registrationNo','text','maxlength="50" placeholder="در صورت وجود"')}
                    </div>
                  </div>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>اطلاعات مسئول کسب‌وکار</b><small>این اطلاعات برای پیگیری درخواست استفاده می‌شود.</small></div>
                    <div class="builder-fields">
                      ${field('نام و نام خانوادگی مسئول *','manager','text','required maxlength="70" placeholder="نام مسئول مجموعه"')}
                      ${field('شماره موبایل مسئول *','mobile','tel','required dir="ltr" inputmode="tel" placeholder="09120000000"')}
                      ${selectField('سمت در مجموعه','role',['مالک','مدیرعامل','مدیر مجموعه','مسئول بازاریابی','نماینده رسمی'])}
                      ${field('ایمیل کاری مسئول','managerEmail','email','dir="ltr" placeholder="name@example.com"')}
                    </div>
                  </div>
                </section>

                <section class="builder-panel" id="builder-panel-1" data-builder-panel="1" role="tabpanel" aria-labelledby="builder-tab-1" tabindex="0" hidden>
                  <header class="builder-panel__heading"><div><span class="builder-eyebrow">STEP 02 · ABOUT & SERVICES</span><h2>معرفی، خدمات و مزیت‌های شما</h2><p>به مشتری توضیح دهید چه ارائه می‌کنید و چرا باید شما را انتخاب کند.</p></div><span class="builder-panel__icon">${ico('file-text')}</span></header>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>داستان کسب‌وکار شما</b><small>متن روشن و واقعی، اعتماد بیشتری ایجاد می‌کند.</small></div>
                    <div class="builder-fields">
                      ${area('معرفی کوتاه کسب‌وکار *','summary','required maxlength="260" rows="3" placeholder="در چند جمله بگویید چه کاری انجام می‌دهید و برای چه کسانی..."','حداکثر ۲۶۰ کاراکتر')}
                      ${area('درباره ما / معرفی کامل *','description','required maxlength="2200" rows="7" placeholder="تاریخچه، تخصص، تجربه، ارزش‌ها و مزیت رقابتی مجموعه را توضیح دهید..."','حداکثر ۲۲۰۰ کاراکتر')}
                      ${area('خدمات یا محصولات اصلی','services','rows="5" placeholder="هر خدمت یا محصول را در یک خط وارد کنید؛ مثلاً: طراحی سایت، سئو، پشتیبانی..."','می‌توانید چند خدمت را در خط‌های جداگانه بنویسید.')}
                      ${area('امکانات و ویژگی‌های مجموعه','amenities','rows="4" placeholder="پارکینگ، اینترنت رایگان، مشاوره، دسترسی آسان، فضای کودک و..."')}
                    </div>
                  </div>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>اطلاعات تکمیلی و قیمت‌گذاری</b><small>این موارد بسته به نوع کسب‌وکار قابل تکمیل هستند.</small></div>
                    <div class="builder-fields">
                      ${selectField('سطح قیمت','priceRange',['اقتصادی','متوسط','ویژه','متغیر / توافقی','رایگان'])}
                      ${selectField('مخاطبان اصلی','audience',['عموم مشتریان','خانواده‌ها','کودکان و نوجوانان','بانوان','آقایان','سازمان‌ها و شرکت‌ها','کسب‌وکارها'])}
                      ${field('حداقل قیمت تقریبی (تومان)','priceMin','number','min="0" placeholder="اختیاری"')}
                      ${field('حداکثر قیمت تقریبی (تومان)','priceMax','number','min="0" placeholder="اختیاری"')}
                      ${area('توضیحات ویژه / شرایط دریافت خدمات','conditions','rows="3" placeholder="شرایط رزرو، نحوه سفارش، ضمانت یا نکات مهم دیگر..."')}
                    </div>
                  </div>
                </section>

                <section class="builder-panel" id="builder-panel-2" data-builder-panel="2" role="tabpanel" aria-labelledby="builder-tab-2" tabindex="0" hidden>
                  <header class="builder-panel__heading"><div><span class="builder-eyebrow">STEP 03 · LOCATION & HOURS</span><h2>موقعیت مکانی و راه‌های تماس</h2><p>اطلاعات دقیق باعث می‌شود مشتری راحت‌تر شما را پیدا کند.</p></div><span class="builder-panel__icon">${ico('map-pin')}</span></header>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>نشانی و محدوده فعالیت</b><small>اگر خدمات غیرحضوری یا در محل ارائه می‌کنید، همان را مشخص کنید.</small></div>
                    <div class="builder-fields">
                      <label class="builder-field"><span>استان *</span><select class="province" required></select></label>
                      <label class="builder-field"><span>شهر *</span><select class="town" required></select></label>
                      ${field('محله / محدوده','district','text','placeholder="مثلاً ناهارخوران"')}
                      ${field('کد پستی','postal','text','dir="ltr" maxlength="10" placeholder="۱۰ رقم"')}
                      ${area('نشانی کامل *','address','required rows="3" placeholder="خیابان، کوچه، پلاک، طبقه و واحد..."')}
                      ${selectField('نحوه ارائه خدمات','delivery',['در محل کسب‌وکار','در محل مشتری','آنلاین / غیرحضوری','حضوری و آنلاین'])}
                      ${field('لینک موقعیت روی نقشه','mapUrl','url','dir="ltr" placeholder="https://maps.google.com/..."')}
                    </div>
                  </div>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>شماره‌های تماس</b><small>شماره‌هایی را وارد کنید که امکان پاسخ‌گویی به مشتری دارند.</small></div>
                    <div class="builder-fields">
                      ${field('تلفن ثابت کسب‌وکار','landline','tel','dir="ltr" placeholder="01700000000"')}
                      ${field('شماره تماس عمومی','publicPhone','tel','dir="ltr" placeholder="شماره قابل نمایش به مشتری"')}
                      ${field('شماره واتساپ کاری','whatsappPhone','tel','dir="ltr" placeholder="98912..."')}
                    </div>
                  </div>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>ساعات کاری هفتگی</b><small>روزهای فعال و ساعت پاسخ‌گویی را مشخص کنید.</small></div>
                    <div class="builder-hours">
                      ${['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'].map((day,i)=>`<div class="builder-hour-row"><label><input type="checkbox" name="openDays" value="${day}" ${i===6?'':'checked'}><b>${day}</b></label><input type="time" name="hours_${i}_from" value="09:00" aria-label="ساعت شروع ${day}"><span>تا</span><input type="time" name="hours_${i}_to" value="21:00" aria-label="ساعت پایان ${day}"></div>`).join('')}
                    </div>
                  </div>
                </section>

                <section class="builder-panel" id="builder-panel-3" data-builder-panel="3" role="tabpanel" aria-labelledby="builder-tab-3" tabindex="0" hidden>
                  <header class="builder-panel__heading"><div><span class="builder-eyebrow">STEP 04 · MEDIA & SOCIAL</span><h2>تصاویر و شبکه‌های اجتماعی</h2><p>با تصاویر واقعی و لینک‌های معتبر، ویترین حرفه‌ای‌تری بسازید.</p></div><span class="builder-panel__icon">${ico('images')}</span></header>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>تصاویر هویت بصری و گالری</b><small>تصاویر واضح و باکیفیت انتخاب کنید. بارگذاری فعلاً نمایشی است.</small></div>
                    <div class="builder-upload-grid">
                      <label class="builder-upload"><span>${ico('badge') }</span><b>لوگوی کسب‌وکار</b><small>ترجیحاً PNG شفاف یا WebP · مربع</small><input type="file" name="logo" accept="image/png,image/jpeg,image/webp"><em data-file-label="logo">انتخاب فایل</em></label>
                      <label class="builder-upload"><span>${ico('panorama')}</span><b>تصویر کاور</b><small>تصویر افقی از محیط یا برند</small><input type="file" name="cover" accept="image/*"><em data-file-label="cover">انتخاب فایل</em></label>
                      <label class="builder-upload builder-upload--wide"><span>${ico('images')}</span><b>گالری تصاویر</b><small>محیط، محصولات، خدمات، تیم و نمونه‌کارها · حداکثر ۱۲ تصویر</small><input type="file" name="gallery" accept="image/*" multiple><em data-file-label="gallery">انتخاب چند تصویر</em></label>
                    </div>
                    <div id="builderImagePreview" class="builder-image-preview"></div>
                  </div>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>محتوای تکمیلی (اختیاری)</b><small>برای کسب‌وکارهایی که کاتالوگ یا نمونه‌کار دارند.</small></div>
                    <div class="builder-upload-grid">
                      <label class="builder-upload"><span>${ico('video')}</span><b>ویدیوی معرفی</b><small>MP4 · کوتاه و باکیفیت</small><input type="file" name="video" accept="video/mp4"><em data-file-label="video">انتخاب ویدیو</em></label>
                      <label class="builder-upload"><span>${ico('file-pdf')}</span><b>کاتالوگ یا منو</b><small>فایل PDF</small><input type="file" name="catalogue" accept="application/pdf"><em data-file-label="catalogue">انتخاب PDF</em></label>
                      <label class="builder-upload"><span>${ico('award')}</span><b>مجوزها و افتخارات</b><small>تصویر گواهی یا مجوز</small><input type="file" name="certificates" accept="image/*" multiple><em data-file-label="certificates">انتخاب فایل</em></label>
                      <label class="builder-upload"><span>${ico('briefcase-business')}</span><b>نمونه‌کارها</b><small>تصاویر پروژه‌ها و کارهای انجام‌شده</small><input type="file" name="portfolio" accept="image/*" multiple><em data-file-label="portfolio">انتخاب فایل</em></label>
                    </div>
                  </div>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>وب‌سایت و شبکه‌های اجتماعی</b><small>آدرس کامل و قابل باز شدن وارد کنید.</small></div>
                    <div class="builder-fields">
                      ${field('وب‌سایت رسمی','website','url','dir="ltr" placeholder="https://example.com"')}
                      ${field('اینستاگرام','instagram','url','dir="ltr" placeholder="https://instagram.com/username"')}
                      ${field('تلگرام','telegram','url','dir="ltr" placeholder="https://t.me/username"')}
                      ${field('لینکدین','linkedin','url','dir="ltr" placeholder="https://linkedin.com/..."')}
                      ${field('ایمیل عمومی کسب‌وکار','email','email','dir="ltr" placeholder="info@example.com"')}
                      ${field('لینک رزرو یا سفارش آنلاین','bookingUrl','url','dir="ltr" placeholder="https://..."')}
                    </div>
                  </div>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>اطلاعات بهینه‌سازی برای جست‌وجو</b><small>اختیاری؛ برای معرفی بهتر کسب‌وکار در موتورهای جست‌وجو.</small></div>
                    <div class="builder-fields">
                      ${field('عنوان پیشنهادی صفحه','seoTitle','text','maxlength="70" placeholder="نام کسب‌وکار | نوع خدمات | شهر"')}
                      ${area('توضیحات متا','seoDescription','maxlength="160" rows="3" placeholder="توضیح کوتاه و دقیق درباره کسب‌وکار..."','حداکثر ۱۶۰ کاراکتر')}
                    </div>
                  </div>
                </section>

                <section class="builder-panel" id="builder-panel-4" data-builder-panel="4" role="tabpanel" aria-labelledby="builder-tab-4" tabindex="0" hidden>
                  <header class="builder-panel__heading"><div><span class="builder-eyebrow">STEP 05 · REVIEW</span><h2>بازبینی و تأیید اطلاعات</h2><p>اطلاعات واردشده را بررسی کنید. برای اصلاح هر بخش می‌توانید به مرحله مربوط برگردید.</p></div><span class="builder-panel__icon">${ico('clipboard-check')}</span></header>
                  <div id="builderReview" class="builder-review"></div>
                  <div class="builder-card">
                    <div class="builder-card__heading"><b>درخواست امکانات تبلیغاتی</b><small>در صورت تمایل، علاقه‌مندی خود را مشخص کنید.</small></div>
                    <div class="builder-promo-options">
                      ${['صفحه معرفی پایه','نمایش ویژه در شهر و دسته‌بندی','کمپین تخفیف و پیشنهاد ویژه','تبلیغات بنری و جایگاه ویژه','دریافت مشاوره برای انتخاب طرح'].map((x,i)=>`<label><input type="checkbox" name="promotionOptions" value="${x}" ${i===0?'checked':''}><span><b>${x}</b><small>${['ایجاد پروفایل و معرفی اطلاعات مجموعه','دیده‌شدن بیشتر در نتایج و فهرست‌ها','معرفی پیشنهادها و جذب مشتری جدید','نمایش در جایگاه‌های تبلیغاتی کاوینا','کمک برای انتخاب امکانات متناسب با کسب‌وکار'][i]}</small></span></label>`).join('')}
                    </div>
                  </div>
                  <label class="builder-consent"><input type="checkbox" name="agree" required><span>تأیید می‌کنم اطلاعات واردشده صحیح است و با قوانین ثبت و انتشار اطلاعات کسب‌وکار موافقم.</span></label>
                  <div class="builder-demo-note">${ico('info')} در نسخه فعلی، فرم فقط پیش‌نمایش فرانت‌اند است. اطلاعات متنی در مرورگر نگهداری می‌شود و فایل‌ها یا درخواست نهایی به سرور ارسال نمی‌شوند.</div>
                </section>
                <footer class="builder-form__footer"><button type="button" class="builder-back" id="builderBack" hidden>${ico('arrow-right')} مرحله قبل</button><span class="builder-save-hint">${ico('save')} اطلاعات متنی در این مرورگر ذخیره می‌شود.</span><button type="button" class="primary builder-next" id="builderNext">ادامه <span>${ico('arrow-left')}</span></button></footer>
              </form>
            </main>
            <aside class="builder-aside">
              <section class="builder-aside-card builder-progress-card"><span class="builder-aside-kicker">YOUR LISTING</span><h3>پیشرفت ثبت کسب‌وکار</h3><div class="builder-progress-track"><i id="builderProgressFill"></i></div><div class="builder-progress-label"><b id="builderProgressPercent">۲۰٪</b><span id="builderProgressStep">گام ۱ از ۵</span></div><div id="builderChecklist" class="builder-checklist"></div></section>
              <section class="builder-aside-card builder-aside-tip"><span>${ico('lightbulb')}</span><div><b>یک پیشنهاد برای شما</b><p>نام و دسته‌بندی دقیق، تصاویر واقعی و توضیحات روشن کمک می‌کنند مشتری سریع‌تر به کسب‌وکار شما اعتماد کند.</p></div></section>
              <section class="builder-aside-card builder-aside-support"><span>${ico('headset')}</span><div><b>برای ثبت نیاز به راهنمایی دارید؟</b><p>اطلاعات را مرحله‌به‌مرحله تکمیل کنید. در نسخه نهایی امکان ارتباط با پشتیبانی نیز اضافه می‌شود.</p></div></section>
            </aside>
          </div>`
        const form = $('#enrollWizard')
        const catSelect=form.querySelector('select[name=category]')
        catSelect.insertAdjacentHTML('beforebegin','<input type="search" id="k6query" placeholder="جست‌وجوی نوع کسب‌وکار" aria-label="جست‌وجوی نوع کسب‌وکار">')
        const catQuery=$('#k6query')
        catQuery.oninput=()=>{
            const q=normalize(catQuery.value), selected=catSelect.value
            const hits=services.filter(x=>matchesFamily(x,q))
            const opt=n=>'<option>'+esc(n)+'</option>'
            catSelect.innerHTML='<option value="">'+(hits.length?fa(hits.length)+' گزینه · انتخاب کنید':'نتیجه‌ای یافت نشد')+'</option>'+
                (selected&&!hits.some(x=>x.name===selected)?opt(selected):'')+hits.map(x=>opt(x.name)).join('')
            catSelect.value=selected
        }
        catQuery.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();catSelect.focus()}}
        const panels = [...form.querySelectorAll('[data-builder-panel]')]
        const stepButtons = [...out.querySelectorAll('[data-builder-step]')]
        const province = form.querySelector('.province'), town = form.querySelector('.town')
        if (!province || !town) {
            console.error('Kaavina registration form: province/town selectors are missing from the generated form markup.')
            out.insertAdjacentHTML('afterbegin', '<p class="builder-runtime-error" role="alert">بخشی از فرم به‌درستی بارگذاری نشده است. صفحه را تازه‌سازی کنید؛ اگر مشکل ادامه داشت با پشتیبانی تماس بگیرید.</p>')
            return
        }
        let activeStep = 0, locationId = Number.isInteger(draft.pos) ? draft.pos : cityIndex
        province.innerHTML = options(Object.keys(regions))
        const initialPlace = places[locationId] || places[cityIndex]
        province.value = initialPlace[0]
        const fillTowns = (preferred) => {
            town.innerHTML = options(regions[province.value] || [])
            if (regions[province.value]?.includes(preferred)) town.value = preferred
            else town.selectedIndex = 0
            updateLocation()
        }
        const updateLocation = () => { locationId = places.findIndex(x => x[0] === province.value && x[1] === town.value) }
        fillTowns(initialPlace[1])
        province.onchange = () => { fillTowns(); collect() }
        town.onchange = () => { updateLocation(); collect() }

        Object.entries(draft).forEach(([key,value]) => {
            const el = form.elements.namedItem(key)
            if (!el || el.type === 'file' || el.type === 'checkbox' || el.type === 'radio') return
            if (el instanceof RadioNodeList) return
            el.value = value
        })
        if (draft.openDays) {
            form.querySelectorAll('[name="openDays"]').forEach(el => el.checked = draft.openDays.includes(el.value))
        }
        if (draft.promotionOptions) {
            form.querySelectorAll('[name="promotionOptions"]').forEach(el => el.checked = draft.promotionOptions.includes(el.value))
        }

        const collect = () => {
            const data = {}
            new FormData(form).forEach((value,key) => {
                if (typeof value === 'string' && key !== 'agree') {
                    if (key === 'openDays' || key === 'promotionOptions') {
                        data[key] = data[key] || []
                        data[key].push(value)
                    } else data[key] = value
                }
            })
            data.pos = locationId
            write('businessDraft', data)
            return data
        }
        const stepRequired = [
            ['name','category','manager','mobile'],
            ['summary','description'],
            ['address'],
            [],
            [],
        ]
        const invalidField = (index) => {
            const panel = panels[index]
            for (const el of panel.querySelectorAll('input,select,textarea')) {
                el.setCustomValidity('')
                if (stepRequired[index].includes(el.name) && !el.value.trim())
                    el.setCustomValidity('تکمیل این فیلد الزامی است.')
                else if (el.name === 'mobile') {
                    const number = el.value.replace(/[۰-۹٠-٩]/g, n => n.charCodeAt(0) % 16).replace(/[\s-]/g,'')
                    if (!/^(?:0|\+98)9\d{9}$/.test(number))
                        el.setCustomValidity('شماره موبایل را با فرمت صحیح وارد کنید.')
                }
                if (!el.checkValidity()) return el
            }
            return null
        }
        const validate = async () => {
            // Tabs stay freely navigable. Final submission checks every panel.
            const first = activeStep === 4 ? 0 : activeStep
            const last = activeStep
            for (let i = first; i <= last; i++) {
                const invalid = invalidField(i)
                if (!invalid) continue
                if (activeStep !== i) await switchStep(i)
                invalid.focus()
                invalid.reportValidity()
                return false
            }
            return true
        }
        form.addEventListener('submit', event => event.preventDefault())
        const checklist = [
            ['مشخصات و مسئول','اطلاعات پایه و راه ارتباط مسئول'],
            ['معرفی و خدمات','توضیحات و آنچه ارائه می‌کنید'],
            ['موقعیت و ساعات','شهر، نشانی و زمان فعالیت'],
            ['رسانه و شبکه‌ها','تصاویر و مسیرهای ارتباط آنلاین'],
            ['بازبینی نهایی','تأیید و انتخاب امکانات تبلیغاتی'],
        ]
        const renderReview = () => {
            const d = collect()
            const rows = [
                ['نام کسب‌وکار',d.name],['دسته‌بندی',d.category],['مسئول ثبت',d.manager],['شماره مسئول',d.mobile],
                ['معرفی کوتاه',d.summary],['خدمات',d.services],['استان و شهر',province.value+'، '+town.value],
                ['نشانی',d.address],['تلفن عمومی',d.publicPhone],['وب‌سایت',d.website],['اینستاگرام',d.instagram],
                ['ساعات کاری',d.openDays?.join('، ')],['امکانات تبلیغاتی',d.promotionOptions?.join('، ')],
            ]
            $('#builderReview').innerHTML = rows.map(([label,value]) => `<div class="builder-review-row"><small>${esc(label)}</small><b>${esc(value || 'تکمیل نشده')}</b></div>`).join('')
        }
        const render = () => {
            panels.forEach((panel,index) => {
                panel.hidden = index !== activeStep
                panel.setAttribute('aria-hidden', index === activeStep ? 'false' : 'true')
            })
            stepButtons.forEach((button,index) => {
                button.classList.toggle('is-active',index === activeStep)
                button.classList.toggle('is-done',index < activeStep)
                button.setAttribute('aria-selected',index === activeStep ? 'true':'false')
                button.setAttribute('tabindex',index === activeStep ? '0':'-1')
                button.disabled = false
            })
            const percent = (activeStep + 1) * 20
            $('#builderProgressFill').style.width = percent + '%'
            $('#builderProgressPercent').textContent = fa(percent) + '٪'
            $('#builderProgressStep').textContent = `گام ${fa(activeStep+1)} از ${fa(5)}`
            $('#builderChecklist').innerHTML = checklist.map((item,index) => `<button type="button" data-builder-jump="${index}" class="${index===activeStep?'is-current':index<activeStep?'is-complete':''}"><span>${index<activeStep?ico('check'):ico('circle')}</span><span><b>${item[0]}</b><small>${item[1]}</small></span></button>`).join('')
            $('#builderBack').hidden = activeStep === 0
            $('#builderNext').innerHTML = activeStep === 4 ? 'ثبت کسب‌وکار و انتخاب طرح <span>'+ico('arrow-left')+'</span>' : 'ادامه <span>'+ico('arrow-left')+'</span>'
            if (activeStep === 4) renderReview()
            icons()
        }
        // Async, in-page step transition: no full navigation or document reload.
        let switchingStep = false
        const switchStep = async (next) => {
            if (switchingStep || next < 0 || next >= panels.length) return
            if (next === activeStep) {
                panels[activeStep].scrollIntoView({behavior:'smooth',block:'start'})
                return
            }
            switchingStep = true
            try {
                collect()
                const previousPanel = panels[activeStep]
                previousPanel.classList.add('is-leaving')
                previousPanel.setAttribute('aria-hidden','true')
                await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
                activeStep = next
                render()
                const activePanel = panels[activeStep]
                activePanel.classList.remove('is-leaving')
                const heading = activePanel.querySelector('h2')
                if (heading) {
                    heading.setAttribute('tabindex','-1')
                    heading.focus({preventScroll:true})
                }
                activePanel.scrollIntoView({
                    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                    block:'start'
                })
            } finally {
                switchingStep = false
            }
        }
        $('#builderBack').onclick = () => switchStep(activeStep - 1)
        $('#builderNext').onclick = async () => {
            if (switchingStep || !(await validate())) return
            if (activeStep < 4) { await switchStep(activeStep + 1); return }
            const data = collect()
            write('draft',{...data,name:data.name.trim(),pos:locationId,reviewed:true})
            write('businessDraft',null)
            goto('plans')
        }
        stepButtons.forEach(button => button.addEventListener('click',event => {
            event.preventDefault()
            switchStep(Number(button.dataset.builderStep))
        }))
        $('#builderChecklist').addEventListener('click',event => {
            const button = event.target.closest('[data-builder-jump]')
            if (button) switchStep(Number(button.dataset.builderJump))
        })
        stepButtons.forEach((button,index) => button.addEventListener('keydown',event => {
            if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return
            event.preventDefault()
            const next = event.key === 'Home' ? 0 : event.key === 'End' ? stepButtons.length - 1 :
                Math.max(0,Math.min(stepButtons.length - 1,index + (event.key === 'ArrowLeft' ? 1 : -1)))
            stepButtons[next].focus()
            switchStep(next)
        }))
        form.addEventListener('input',event => {
            event.target.setCustomValidity?.('')
            if (event.target.name) collect()
        })
        form.querySelectorAll('input[type="file"]').forEach(input => input.addEventListener('change',() => {
            const names = [...input.files].map(file => file.name)
            const label = form.querySelector(`[data-file-label="${input.name}"]`)
            if (label) label.textContent = names.length ? names.slice(0,3).join('، ') + (names.length>3 ? ` و ${fa(names.length-3)} فایل دیگر` : '') : 'انتخاب فایل'
            if (['logo','cover','gallery'].includes(input.name)) {
                const imageInputs = ['logo','cover','gallery'].flatMap(name => [...(form.elements.namedItem(name)?.files || [])].map(file => ({file,name})))
                $('#builderImagePreview').innerHTML = imageInputs.map(({file,name}) => `<span>${esc(name)}: ${esc(file.name)}</span>`).join('')
            }
        }))
        render()
    }
    if (page === 'account') {
        $('#appointments').parentElement.insertAdjacentHTML(
            'afterbegin',
            '<h2>اشتراک‌های من</h2>' +
                (requests
                    .map(
                        (r, i) => !r || !places[r.pos] || !plans[r.level] ? '' :
                            `<div class="paper"><b>${esc(r.name)} · ${places[r.pos][1]}</b><p>${plans[r.level][0]} · ${fa(r.months)} ماه اعتبار پس از تأیید · در انتظار تأیید</p><a class="ow-entry" href="${ownerLink(i)}">مدیریت کسب‌وکار</a> ${cta('plans', 'شارژ اشتراک', i)}</div>`,
                    )
                    .join('') || '<p>هنوز درخواستی ثبت نکرده‌اید.</p>'),
        )
    }
    if (page === 'plans') {
        const renew = params.has('id')
        const draft = renew ? requests[id] : read('draft', null)
        const ready = !!draft && !!places[draft.pos] && !!draft.name &&
            (renew ? !!plans[draft.level] && String(id) === params.get('id') : draft.reviewed === true)
        const business = ready ? esc(draft.name) + ' · ' + places[draft.pos][1] : ''
        let period = 1
        const benefits = ['صفحه اختصاصی و گالری تصاویر','حضور در پیشنهادهای شهر','تبلیغ میان فهرست کسب‌وکارها','تبلیغ پایین صفحه اصلی','جایگاه بالای صفحه اصلی','کارت تبلیغاتی شناور']
        const labels = ['Silver','Gold','Diamond']
        const intros = ['برای معرفی کسب‌وکار در محله','برای دیده‌شدن در جایگاه‌های بیشتر','برای حضور در برجسته‌ترین جایگاه‌ها']
        const price = i => plans[i][1] * (period === 12 ? 10 : 1)
        const duration = () => period === 12 ? 'یک سال' : 'یک ماه'
        const row = (key,value) => `<div class="kb-line"><span>${key}</span><b>${value}</b></div>`
        const badge = i => `<span class="kb-badge kb-tone${i}">${ico(plans[i][3])}</span>`
        const heading = $('main h1')
        const stage = (step, t, desc) => {
            heading.textContent = t
            document.title = t + ' | ' + brand
            heading.tabIndex = -1
            out.innerHTML = `<p class="kb-sub">${desc}</p>
                <div class="kb-track">${['انتخاب طرح','پرداخت','رسید'].map((name,i) =>
                    `<span class="${i<=step?'reached':''}" ${i===step?'aria-current="step"':''}><b>${i<step?ico('check'):fa(i+1)}</b>${name}</span>`).join('')}</div>
                <div id="kb-stage"></div>`
            heading.focus({preventScroll:true})
            window.scrollTo(0,0)
        }
        function choosePlan() {
            stage(0,renew && ready ? 'تمدید اشتراک '+plans[draft.level][0] : 'طرح مناسب کسب‌وکارتان را انتخاب کنید',
                business || 'برای ثبت نهایی، ابتدا مشخصات کسب‌وکار را تکمیل کنید.')
            $('#kb-stage').innerHTML = `
                <div class="kb-period" role="group" aria-label="مدت اشتراک">
                <button data-month="1">ماهانه</button><button data-month="12">سالانه <small>۲ ماه هدیه</small></button></div>
                <div class="kb-cards ${renew && ready?'solo':''}" aria-live="polite"></div>
                <p class="kb-note">${ico('info')}تعرفه‌ها نمونه‌اند. اعتبار طرح از زمان تأیید مدیر شروع می‌شود.</p>
                <details class="kb-compare"><summary>مقایسه جایگاه‌های تبلیغاتی ${ico('chevron-down')}</summary>
                <table><thead><tr><th>امکانات</th>${plans.map(p=>'<th>'+p[0]+'</th>').join('')}</tr></thead><tbody>${benefits.map((f,j)=>`<tr><th>${f}</th>${plans.map((p,i)=>'<td>'+(j<2*i+2?'دارد':'—')+'</td>').join('')}</tr>`).join('')}</tbody></table></details>`
            const display = () => {
                all('[data-month]').forEach(button => {
                    button.setAttribute('aria-pressed', Number(button.dataset.month) === period)
                    button.onclick = () => { period = Number(button.dataset.month); display() }
                })
                $('.kb-cards').innerHTML = plans.map(([name,monthly],i) => {
                    if (renew && ready && i!==draft.level) return ''
                    const features = benefits.slice(i*2,i*2+2)
                    features.unshift(i ? 'تمام امکانات طرح '+plans[i-1][0] : 'نمایش در فهرست کسب‌وکارها')
                    return `<article class="kb-plan kb-tone${i}">
                        <div class="kb-head">${badge(i)}<div><small lang="en">${labels[i]}</small><h2>${name}</h2></div>
                        ${i===1&&!renew?'<b class="kb-pick">'+ico('sparkles')+' پیشنهاد ما</b>':''}</div>
                        <p>${intros[i]}</p>
                        <div class="kb-price"><strong>${price(i).toLocaleString('fa-IR')}</strong> تومان <small>/ ${duration()}</small></div>
                        <div class="kb-saved">${period===12?money(2*monthly)+' صرفه‌جویی':'پرداخت ماهانه'}</div>
                        <ul>${features.map(f=>'<li>'+ico('check')+f+'</li>').join('')}</ul>
                        <button class="kb-action" data-plan="${i}">${ready?(renew?'تمدید ':'انتخاب ')+name:'شروع ثبت کسب‌وکار'} ${ico('arrow-left')}</button>
                    </article>`
                }).join('')
                all('[data-plan]').forEach(el => el.onclick = () => ready ? pay(Number(el.dataset.plan)) : goto('submit'))
                icons()
            }
            display()
        }
        function pay(level) {
            const [name,monthly] = plans[level]
            const total = price(level)
            stage(1,'بررسی و پرداخت', business)
            $('#kb-stage').innerHTML = `<div class="kb-bill">
                <div class="kb-order">
                    <div class="kb-pass kb-tone${level}">
                        <div class="kb-head">${badge(level)}<div><small>${labels[level]}</small><h2>طرح ${name}</h2></div><b>${duration()}</b></div>
                        <p>${business}</p><small>${renew?'تمدید اشتراک':'اشتراک کسب‌وکار'} · ${brand}</small>
                    </div>
                    <h3>روش پرداخت</h3>
                    <div class="kb-method">${ico('credit-card')}<div><b>پرداخت آزمایشی</b><p>به اطلاعات کارت نیازی نیست و مبلغی کسر نمی‌شود.</p></div>${ico('circle-check')}</div>
                </div>
                <section class="kb-invoice"><h2>خلاصه سفارش</h2>
                    ${row('اشتراک '+name,fa(period)+' ماه')}
                    ${row('مبلغ پایه',money(monthly*period))}
                    ${period===12?row('هدیه سالانه',money(monthly*2)+' تخفیف'):''}
                    <div class="kb-total">مبلغ قابل پرداخت<strong>${money(total)}</strong></div>
                    <button class="kb-action" id="mockPay">${ico('wallet')} تأیید و پرداخت نمایشی</button>
                    <button id="revise">${ico('pencil')} تغییر ${renew?'مدت اشتراک':'طرح یا مدت'}</button>
                    <p class="kb-error" role="alert"></p>
                </section></div>
                <p class="kb-note">${ico('clock-3')}${renew?'مدت جدید به اعتبار فعلی اضافه می‌شود.':'پس از پرداخت، درخواست در انتظار تأیید مدیر می‌ماند.'}</p>`
            icons()
            $('#revise').onclick = choosePlan
            $('#mockPay').onclick = e => {
                const latest = read('subscriptions', [])
                const active = renew ? latest[id] : read('draft', null)
                if (JSON.stringify(active)!==JSON.stringify(draft)) {
                    $('.kb-error').textContent = 'وضعیت درخواست تغییر کرده است. صفحه را دوباره باز کنید.'
                    return
                }
                e.currentTarget.disabled = true
                const updated = {...draft,level,months:(renew?draft.months:0)+period,receipts:[...(draft.receipts||[]),{when:Date.now(),sum:total,duration:period}]}
                if (renew) latest[id] = updated
                else latest.push(updated)
                if (!write('subscriptions',latest)) {
                    $('.kb-error').textContent = 'برای ذخیره رسید، فضای ذخیره‌سازی مرورگر را فعال کنید.'
                    e.currentTarget.disabled = false
                    return
                }
                const paidKey=String(renew?id:latest.length-1)
                write('ownerActive',paidKey)
                if (!renew) write('draft',null)
                stage(2,'پرداخت نمایشی موفق بود','هیچ مبلغی از حساب شما کسر نشده است.')
                $('#kb-stage').innerHTML = `<section class="kb-receipt">
                    <div class="kb-done">${ico('check')}</div>
                    <h2>${renew?'اعتبار اشتراک اضافه شد':'مشخصات کسب‌وکار شما ثبت شد'}</h2>
                    <p>منتظر تأیید باشید. کسب‌وکار شما پس از تأیید مدیر منتشر می‌شود.</p>
                    ${row('کسب‌وکار',business)}${row('طرح '+name,duration())}${row('اعتبار کل',fa(updated.months)+' ماه')}${row('مبلغ نمایشی',money(total))}
                    <a class="kb-action" href="${url('account')}">مشاهده در حساب کاربری ${ico('arrow-left')}</a>
                    <a class="ow-entry" href="${ownerLink(paidKey)}">ورود به پنل کسب‌وکار</a><small>رسید فقط در این مرورگر ذخیره شد.</small></section>`
                icons()
            }
        }
        choosePlan()
    }
    if (page === 'contact') {
        out.innerHTML =
            ribbon(
                'messages-square',
                'چه کمکی از دستمان برمی‌آید؟',
                'شهر، موضوع و زمان مناسب تماس را مشخص کنید.',
            ) +
            `<div class="split"><form class="paper" id="contactUs" autocomplete="off"><div class="duo">${person}</div>${pair}<div class="duo"><label>موضوع<select>${options(['راهنمای استفاده', 'ثبت کسب‌وکار', 'تبلیغات', 'اشتراک و پرداخت', 'اصلاح اطلاعات', 'سایر'])}</select></label><label>زمان مناسب تماس<select>${options(['صبح', 'ظهر', 'عصر'])}</select></label></div><label>نام کسب‌وکار یا کد پیگیری<input></label><label>پیام *<textarea required maxlength="1200"></textarea></label><small>پیش‌نمایش فرم · اطلاعات نمونه وارد کنید. پیامی ارسال نمی‌شود.</small><button class="primary">ارسال نمایشی پیام</button></form><div class="atlasPanel">${mapArt}<p>استان خود را از نقشه و شهر را از فرم انتخاب کنید.</p></div></div>`
        locate(out, cityIndex, () => {})
        $('#contactUs').onsubmit = (e) => {
            e.preventDefault()
            message(
                'پیش‌نمایش پیام',
                'فرم کامل است. در این نسخه پیامی ارسال نمی‌شود.',
            )
        }
    }
    if (page === 'about') {
        out.innerHTML =
            ribbon(
                'compass',
                'از گرگان تا شهر شما',
                'برای پیدا کردن آدم‌ها و خدماتی که هر روز به آن‌ها نیاز داریم.',
            ) +
            `<div class="split"><div class="paper"><h2>چرا ${brand}؟</h2><p>پیدا کردن یک تعمیرکار نزدیک یا کافه‌ای مناسب یک قرار کاری، با دانستن یک نام شروع می‌شود اما به همان‌جا ختم نمی‌شود. محله، ساعت کار، عکس‌ها و تجربه دیگران را کنار هم آورده‌ایم تا قبل از رفتن تصویر روشن‌تری داشته باشید.</p><h2>برای کسب‌وکارهای محلی</h2><p>از یک کارگاه کوچک تا یک مجموعه چندخدمتی، هر کسب‌وکار می‌تواند خدمات، تصاویر و راه‌های ارتباطی‌اش را معرفی کند. جایگاه‌های تبلیغاتی با برچسب مشخص‌اند و خرید اشتراک به‌تنهایی به معنای تأیید نیست.</p><h2>نقطه شروع ما</h2><p>گرگان، استان گلستان. نقشه محدوده فعالیت را نشان می‌دهد. برای دیدن مرکز شهر، نقشه شهری را باز کنید.</p><a class="primary" href="https://www.google.com/maps/search/?api=1&query=36.8427,54.4439"${outside}>مرکز گرگان روی نقشه</a></div><div class="atlasPanel">${mapArt}${pair}</div></div>`
        locate(
            out,
            places.findIndex((x) => x[1] === 'گرگان'),
            () => {},
        )
    }
    if (page === 'help') {
        const topics = [
            [
                'جست‌وجو و انتخاب',
                'search',
                [
                    'چطور شهرم را تغییر بدهم؟',
                    'در صفحه اصلی روی استان بزنید، شهر را انتخاب کنید و دکمه دیدن کسب‌وکارها را بزنید. از سربرگ هم می‌توانید موقعیت را تغییر دهید.',
                ],
                [
                    'چطور یک خدمت پیدا کنم؟',
                    'روی جست‌وجو بزنید. با نوشتن نام یا محله، نتیجه‌ها همان لحظه تغییر می‌کنند. با انتخاب خدمت به فهرست تخصصی و با انتخاب نام به صفحه معرفی می‌روید.',
                ],
                [
                    'چطور دو گزینه را مقایسه کنم؟',
                    'روی گزینه مقایسه در دو یا سه کارت بزنید. نوار مقایسه پایین صفحه، ساعت کار، محله و امتیاز آن‌ها را کنار هم نشان می‌دهد.',
                ],
                [
                    'نتیجه پیدا نمی‌کنم؛ چه کنم؟',
                    'شهر را بررسی کنید، نام کوتاه‌تری بنویسید یا در همه خدمات فیلتر جست‌وجو را پاک کنید.',
                ],
            ],
            [
                'رزرو و حساب کاربری',
                'calendar-days',
                [
                    'چطور نوبت بگیرم؟',
                    'از صفحه کسب‌وکار، انتخاب زمان رزرو را بزنید. روز و ساعت را انتخاب کنید، به سبد بروید و پس از بررسی، نوبت نمایشی را تأیید کنید.',
                ],
                [
                    'آیا رزرو قطعی است؟',
                    'خیر. نوبت‌های این نمونه در حساب همین مرورگر دیده می‌شوند و برای کسب‌وکار فرستاده نمی‌شوند.',
                ],
                [
                    'چطور اطلاعات اشتباه را گزارش کنم؟',
                    'در تماس با ما موضوع اصلاح اطلاعات را انتخاب کنید و نام، شهر و مورد اشتباه را بنویسید. در این پیش‌نمایش ارسال فعال نیست.',
                ],
            ],
            [
                'ثبت کسب‌وکار',
                'store',
                [
                    'چه اطلاعاتی لازم است؟',
                    'نام مسئول، موبایل، عنوان، زمینه فعالیت، خدمات، شهر، محله و نشانی را آماده کنید. ساعت کاری، شبکه اجتماعی، لوگو و تصاویر، صفحه را کامل‌تر می‌کنند.',
                ],
                [
                    'مراحل ثبت چیست؟',
                    'ثبت کسب‌وکار را از منو انتخاب کنید. پس از تکمیل فرم، طرح و مدت را مشخص کنید. خلاصه مبلغ را ببینید و پرداخت نمایشی را بزنید.',
                ],
                [
                    'چرا هنوز در فهرست نیستم؟',
                    'پس از پرداخت، درخواست در انتظار تأیید می‌ماند. وضعیت را از حساب کاربری، اشتراک‌های من ببینید. بررسی مدیر مربوط به نسخه بعدی است.',
                ],
            ],
            [
                'اشتراک و تبلیغات',
                'gem',
                [
                    'فرق طرح‌ها چیست؟',
                    'سیلور در پیشنهادها دیده می‌شود. گلد تبلیغ میانی و انتهایی هم دارد. الماس به جایگاه بالایی و تبلیغ شناور نیز دسترسی دارد.',
                ],
                [
                    'چطور اشتراک را شارژ کنم؟',
                    'از حساب کاربری، اشتراک‌های من، شارژ اشتراک را بزنید. دوره را انتخاب کنید و مبلغ را پیش از پرداخت ببینید. اعتبار جدید به دوره قبل افزوده می‌شود.',
                ],
                [
                    'اطلاعات کجا می‌ماند؟',
                    'اطلاعات متنی فرم، وضعیت طرح، شهر، نوبت‌ها، مقایسه و علاقه‌مندی‌ها در همین مرورگر می‌مانند. با پاک کردن داده سایت این موارد حذف می‌شوند.',
                ],
            ],
        ]
        out.innerHTML =
            ribbon(
                'life-buoy',
                'مرکز راهنمای ' + brand,
                'از پیدا کردن یک خدمت تا معرفی کسب‌وکارتان',
            ) +
            `<div class="guide">${topics.map(([title, icon, ...rows]) => `<div class="paper"><h2>${ico(icon)} ${title}</h2>${rows.map(([q, a], i) => `<details ${i ? '' : 'open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`).join('')}</div>${cta('contact', 'هنوز سؤال دارم')}`
    }

    $('#popular').innerHTML = [
        ...new Set([...featured, ...groups.map((g,k)=>services.findIndex(x=>x.g===k))]),
    ]
        .slice(0, 40)
        .map((i) => link(services[i]))
        .join('')
    const controls = page === 'category' ? mountCafes($('#cafesPage')) : null
    function title(t) {
        $('main h1').textContent = t
        document.title = t + ' | ' + brand
    }

    if (page === 'journal') out.innerHTML = editorial()
    if (page === 'article') {
        const [t, img, a, b, c] = articles[id] || articles[0]
        title(t)
        out.innerHTML =
            '<div class="story paper"><img src="' +
            asset('p' + img) +
            '" alt=""><p>' +
            a +
            '</p><p>' +
            b +
            '</p>' +
            cta('category', 'دیدن ' + cats[c], featured[c]) +
            '</div>'
    }
    if (page === 'search') {
        const q = $('#searchText'),
            results = $('#hits')
        function find() {
            const v = normalize(q.value)
            const matches = services.filter((s) =>
                normalize(s.name + s.group).includes(v),
            )
            const cards = catalog(cityIndex).filter(x=>normalize(x.n+x.z+x.a+services[x.cat].name).includes(v))
            results.innerHTML =
                matches.length || cards.length
                    ? '<div class="pills">' +
                      matches.slice(0, 14).map(link).join('') +
                      '</div>' +
                      '<div class="showcase">'+cards.slice(0,16).map(card).join('')+'</div>'
                    : empty('نتیجه‌ای پیدا نشد')
            icons()
            save()
        }
        q.oninput = find
        find()
        q.focus({ preventScroll: true })
    }
    if (page === 'favorites')
        out.innerHTML = fav.length
            ? "<div class='showcase'>"+fav.map((i) => card(record(i))).join('')+"</div>"
            : empty('هنوز جایی ذخیره نکرده‌اید.')
    if (page === 'business') {
        const x = current, s = services[x.cat]
        title(x.n)
        $('.ctCrumb').insertAdjacentHTML('beforeend', ico('chevron-left') + link(s))
        const heroImages = x.demo
            ? (x.img==null ? [] : [asset('p'+x.img)])
            : [0,1,2].map(j=>pic(x.i,j))
        const galleryMarkup = heroImages.map((src,i)=>`<button class="profileGalleryItem ${i===0?'large':''}" data-gallery-index="${i}" aria-label="نمایش تصویر ${fa(i+1)}"><img src="${src}" alt="${esc(x.n)} - تصویر ${fa(i+1)}"></button>`).join('')
        const days = ['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه']
        const times = ['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'].map((day,i)=>{
            const shift=x.h.filter(row=>row[0]===day).map(r=>fa(r[1]+' تا '+r[2]))
            return `<div class="profileHour"><span>${days[i]}</span><b>${shift.join(' و ')||'اعلام نشده'}</b></div>`
        }).join('')
        const about = `${x.n} در ${x.city} و محدوده ${x.z} در زمینه ${s.name} فعالیت می‌کند. در این صفحه می‌توانید اطلاعات تماس، ساعات کاری، تصاویر و جزئیات خدمات این مجموعه را مشاهده کنید. برای دریافت اطلاعات دقیق‌تر درباره قیمت و ظرفیت خدمات، مستقیماً با مجموعه تماس بگیرید.`
        const features = [visitTips[s.g], 'پاسخ‌گویی و هماهنگی پیش از مراجعه', 'ارائه اطلاعات شفاف درباره خدمات و شرایط دریافت آن‌ها']
        out.innerHTML = `
          <div class="businessHero">
            <div class="businessHeroCopy">${identity(x)}<div class="profileTags"><span>${ico(s.icon)} ${esc(s.name)}</span><span>${ico('map-pin')} ${esc(x.city)}، ${esc(x.z)}</span><span class="verifiedTag">${ico('badge-check')} پروفایل معرفی</span></div><h1>${esc(x.n)}</h1><p>اطلاعات، خدمات و راه‌های ارتباط با ${esc(x.n)} را یک‌جا ببینید و با آگاهی بیشتر انتخاب کنید.</p><div class="profileRating"><b>★ ${fa(x.r)}</b><span>${fa(x.v)} دیدگاه نمایشی</span><span class="profileStatus">${ico('clock')} ${hours(x)[0]}</span></div><div class="businessHeroActions"><a class="primary" href="${url('booking',x.i)}">${ico('calendar-check')} درخواست رزرو</a><button class="heroGhost" data-ways="${x.i}">${ico('phone')} راه‌های ارتباط</button></div></div>
            <div class="businessHeroMedia"><div class="profileGallery">${galleryMarkup || visual(x)}</div><span class="galleryCount" ${heroImages.length?"":"hidden"}>${ico('images')} ${fa(heroImages.length)} تصویر</span></div>
          </div>
          <div class="profileLayout">
            <div class="profileMain">
              <section class="profileSection" id="profileAbout"><div class="sectionEyebrow">ABOUT THE BUSINESS</div><h2>با ${esc(x.n)} بیشتر آشنا شوید</h2><p class="profileLead">${esc(about)}</p><div class="profileFacts"><div>${ico('map-pin')}<span><small>محدوده فعالیت</small><b>${esc(x.city)}، ${esc(x.z)}</b></span></div><div>${ico('layers-3')}<span><small>حوزه فعالیت</small><b>${esc(s.name)}</b></span></div><div>${ico('star')}<span><small>امتیاز کاربران</small><b>${fa(x.r)} از ۵</b></span></div></div></section>
              <section class="profileSection" id="profileServices"><div class="sectionEyebrow">WHAT WE OFFER</div><h2>خدمات و امکانات</h2><p>برای آشنایی بهتر با مجموعه، موارد زیر را پیش از مراجعه بررسی کنید.</p><div class="serviceFeatureGrid">${features.map((t,i)=>`<article>${ico(['sparkles','headset','clipboard-check'][i])}<b>${['تخصص و تجربه','هماهنگی و پاسخ‌گویی','اطلاع‌رسانی شفاف'][i]}</b><p>${esc(t)}</p></article>`).join('')}</div><div class="profileServiceList"><h3>زمینه‌های فعالیت</h3><div class="profilePills">${tagsFor(x).map(t=>'<span>'+esc(t)+'</span>').join('')}</div></div></section>
              <section class="profileSection" id="profileGallerySection"><div class="sectionEyebrow">GALLERY</div><h2>گالری تصاویر مجموعه</h2><p>فضای مجموعه و نمونه‌هایی از خدمات را در تصاویر ببینید.</p><div class="profileGalleryWall">${heroImages.map((src,i)=>`<button data-gallery-index="${i}"><img src="${src}" alt="تصویر ${fa(i+1)} ${esc(x.n)}"><span>${ico('maximize-2')} مشاهده تصویر</span></button>`).join('')}</div></section>
              <section class="profileSection" id="profileReviews"><div class="sectionEyebrow">CUSTOMER FEEDBACK</div><h2>دیدگاه و تجربه کاربران</h2><div class="reviewSummary"><strong>${fa(x.r)}</strong><div><b>امتیاز کاربران</b><span>بر اساس ${fa(x.v)} دیدگاه نمایشی</span></div><span class="reviewStars">${"★".repeat(Math.round(x.r))+"☆".repeat(5-Math.round(x.r))}</span></div><div class="reviewSample"><div class="reviewAvatar">ک</div><div><b>کاربر کاوینا</b><small>دیدگاه نمونه · ثبت نشده در سامانه</small><p>برای دریافت تجربه واقعی کاربران، بخش دیدگاه‌ها پس از اتصال بک‌اند فعال خواهد شد.</p></div></div><form id="review" class="reviewForm"><h3>تجربه شما چیست؟</h3><p>در نسخه فعلی، دیدگاه فقط به‌صورت پیش‌نمایش در همین صفحه نمایش داده می‌شود.</p><div class="formGrid"><label>امتیاز شما<select aria-label="امتیاز">${[5,4,3,2,1].map(n=>`<option value="${n}">${fa(n)} ستاره</option>`).join('')}</select></label><label class="wide">متن دیدگاه<textarea required maxlength="500" placeholder="تجربه خود را بنویسید..."></textarea></label></div><button class="primary">ثبت پیش‌نمایش دیدگاه</button><p id="myReview" aria-live="polite"></p></form></section>
            </div>
            <aside class="profileSide">
              <div class="profileSideCard"><span class="sideEyebrow">QUICK CONTACT</span><h3>ارتباط با مجموعه</h3><p>برای اطلاع از جزئیات خدمات و هماهنگی مراجعه، از راه‌های ارتباطی استفاده کنید.</p><button class="primary full" data-ways="${x.i}">${ico('phone')} مشاهده اطلاعات تماس</button><button class="sideAction" data-like="${x.i}">${ico('heart')} افزودن به علاقه‌مندی‌ها</button><div class="sideDivider"></div><div class="sideMiniFact">${ico('map-pin')}<span>${esc(x.city)}، ${esc(x.z)}</span></div><div class="sideMiniFact">${ico('clock')}<span>${hours(x)[0]}</span></div></div>
              <div class="profileSideCard" id="profileHours"><span class="sideEyebrow">OPENING HOURS</span><h3>ساعات کاری</h3><div class="profileHours">${times}</div><small>ساعت‌ها در این نسخه اطلاعات نمایشی هستند؛ پیش از مراجعه هماهنگ کنید.</small></div>
              <div class="profileSideCard profileContactCard" id="profileContact"><span class="sideEyebrow">LOCATION & CONTACT</span><h3>موقعیت و نشانی</h3><p>${esc(x.a)}</p><a class="sideAction" href="${x.demo ? 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x.city+'، '+x.z) : mapLink(x)}" target="_blank" rel="noopener noreferrer">${ico('map')} مشاهده روی نقشه</a><div class="sideDivider"></div><div class="sideMiniFact">${ico('phone')}<span>${x.demo?'شماره تماس این نمونه ثبت نشده است.':`<a href="${esc(x.url)}"${outside}>اطلاعات تماس در بهترینو</a>`}</span></div></div>
            </aside>
          </div>
          <section class="similarSection"><div class="bar"><div><span class="sectionEyebrow">YOU MAY ALSO LIKE</span><h2>کسب‌وکارهای مشابه</h2></div>${link(s)}</div><div class="showcase similar">${listFor(x.cat,x.demo?Math.floor(((x.i-100)%100000)/10):cities.indexOf('تهران')).filter(y=>y.i!==x.i).slice(0,3).map(card).join('')}</div></section>`
        if(!heroImages.length) $('#profileGallerySection').hidden=true
        if(x.demo) $('.profileTags .verifiedTag').textContent='پروفایل نمونه' 
        $('#review').onsubmit=e=>{e.preventDefault();$('#myReview').textContent=$('#review select').value+' ستاره · '+$('#review textarea').value+' (پیش‌نمایش خصوصی)'}
        const openImage=(i)=>show('profilePhoto',esc(x.n),`<div class="profileLightbox"><img src="${heroImages[i]}" alt="${esc(x.n)}"><div><button data-light-prev="${(i+heroImages.length-1)%heroImages.length}">${ico('chevron-right')}</button><span>${fa(i+1)} از ${fa(heroImages.length)}</span><button data-light-next="${(i+1)%heroImages.length}">${ico('chevron-left')}</button></div></div>`)
        out.addEventListener('click',e=>{const b=e.target.closest('[data-gallery-index]');if(b)openImage(+b.dataset.galleryIndex)})
        body.addEventListener('click',e=>{const b=e.target.closest('[data-light-prev],[data-light-next]');if(b)openImage(+(b.dataset.lightPrev??b.dataset.lightNext))})
        icons(); save()
    }
    if (page === 'booking') {
        const x = current,
            zone = 'Asia/Tehran',
            now = new Date(),
            format = (d, options, lang = 'fa-IR') =>
                d.toLocaleDateString(lang, { timeZone: zone, ...options })
        const today = now.toLocaleTimeString('en-GB', {
            timeZone: zone,
            hour: '2-digit',
            minute: '2-digit',
        })
        let dates = []
        for (let i = 0; i < 10; i++) {
            const day = new Date(+now + i * 86400000),
                d = format(day, { weekday: 'long' }, 'en-US'),
                slots = []
            for (const [, a, b] of x.h.filter((t) => t[0] === d)) {
                for (
                    let h = Math.ceil(+a.slice(0, 2) + Number(a.slice(3)) / 60);
                    h < 24;
                    h++
                ) {
                    const t = String(h).padStart(2, '0') + ':00'
                    if ((b < a || t < b) && (i || t > today)) slots.push(t)
                }
            }
            if (slots.length)
                dates.push({
                    stamp: format(day,{year:"numeric",month:"2-digit",day:"2-digit"},"sv-SE"),
                    label: format(day, {
                        weekday: 'short',
                        day: 'numeric',
                        month: 'long',
                    }),
                    slots: [...new Set(slots)],
                })
        }
        out.innerHTML =
            entry(x) +
            '<div class="paper book"><h2>روز مراجعه</h2><div class="pills" id="dates">' +
            dates
                .slice(0, 7)
                .map(
                    (d, i) =>
                        '<button data-day="' + i + '">' + d.label + '</button>',
                )
                .join('') +
            '</div><h2>ساعت به وقت تهران</h2><div class="pills" id="slots"></div><p>زمان‌ها برای نمایش روند رزرو هستند و ظرفیت واقعی را نشان نمی‌دهند.</p><button class="primary" id="reserve" disabled>افزودن به سبد رزرو</button></div>'
        let day = 0,
            time = ''
        function choose(i) {
            day = i
            time = ''
            $('#reserve').disabled = true
            all('[data-day]').forEach((el, k) =>
                el.classList.toggle('chosen', k === i),
            )
            $('#slots').innerHTML = dates[i].slots
                .map(
                    (t) =>
                        '<button data-slot="' + t + '">' + fa(t) + '</button>',
                )
                .join('')
        }
        if (dates.length) choose(0)
        else $('#slots').textContent = 'زمانی برای رزرو وجود ندارد.'
        out.onclick = (e) => {
            const d = e.target.dataset
            if (d.day != null) choose(+d.day)
            if (d.slot) {
                time = d.slot
                all('[data-slot]').forEach((el) =>
                    el.classList.toggle('chosen', el === e.target),
                )
                $('#reserve').disabled = false
            }
            if (e.target.id === 'reserve' && time) {
                const label = dates[day].label + '، ساعت ' + fa(time)
                if (!cart.some((c) => c.i === x.i && c.label === label))
                    cart.push({ i: x.i, label, at:Date.parse(dates[day].stamp+"T"+time+":00+03:30") })
                save()
                goto('cart')
            }
        }
    }
    function appointments(rows, remove = false) {
        return rows
            .map((r, j) =>
                entry(
                    record(r.i),
                    '<small>' + esc(r.label) + '</small>',
                    remove
                        ? '<button data-remove="' +
                              j +
                              '" aria-label="حذف">' +
                              ico('trash-2') +
                              '</button>'
                        : '',
                ),
            )
            .join('')
    }
    if (page === 'cart' || page === 'checkout') {
        out.innerHTML = cart.length
            ? appointments(cart, page === 'cart') +
              '<div class="paper"><p>این رزرو آزمایشی است. اطلاعاتی برای کسب‌وکار ارسال نمی‌شود و هزینه‌ای ندارد.</p>' +
              (page === 'cart'
                  ? cta('checkout', 'مرور و تأیید')
                  : '<button class="primary" id="finish">تأیید رزرو نمایشی</button>') +
              '</div>'
            : empty('سبد رزرو خالی است.')
        if ($('#finish'))
            $('#finish').onclick = () => {
                write('bookings', cart.concat(bookingHistory))
                cart = []
                save()
                out.innerHTML =
                    empty('رزرو نمایشی به حساب شما اضافه شد.') +
                    cta('account', 'مشاهده نوبت‌ها')
                icons()
            }
    }
    if (page === 'account') {
        $('#appointments').innerHTML = bookingHistory.length
            ? appointments(bookingHistory)
            : empty('هنوز نوبتی ندارید.')
        if (read('login', false))
            $('#loginLink').outerHTML =
                '<button data-logout>خروج از حساب آزمایشی</button>'
    }
    function enhanceViews(){
        const insert = (target, html, at='beforeend') => $(target)?.insertAdjacentHTML(at,html)
        const intros = {
            categories:['compass','در '+city+' جست‌وجو کنید، ساعت کار را ببینید و تا سه مجموعه را مقایسه کنید.'],
            favorites:['heart','مجموعه‌های منتخب شما در همین مرورگر ذخیره می‌شوند.'],
            search:['search','نام یک مجموعه، خدمت یا محله را در '+city+' بنویسید.'],
            account:['user-round','نوبت‌ها، کسب‌وکارهای ثبت‌شده و اعتبار اشتراک شما'],
            journal:['notebook-text','راهنمای محلی برای انتخاب خدمات، تفریح و سفر'],
            terms:['shield-check','راهنمای استفاده از نسخه آزمایشی و نگهداری اطلاعات'],
            booking:['calendar-days','روز و ساعت مناسب خودتان را انتخاب کنید.'],
            cart:['calendar-check','پیش از تأیید، زمان و مکان مراجعه را بررسی کنید.'],
            checkout:['clipboard-check','جزئیات آخرین مرحله رزرو نمایشی'],
            login:['fingerprint','ورود به فضای شخصی شما در '+brand],
        }
        if(intros[page]){
            const [symbol,copy] = intros[page]
            const h=$('main h1')
            h.outerHTML=`<div class="kv-title">${ico(symbol)}<div><h1>${esc(h.textContent)}</h1><p>${copy}</p></div></div>`
        }
        function filterText(root,selector,placeholder){
            insert(root,`<div class="kv-find">${ico('search')}<input type="search" aria-label="${placeholder}" placeholder="${placeholder}"><small role="status"></small></div>`,'beforebegin')
            const input=$('.kv-find input')
            input.oninput=()=>{
                const term=normalize(input.value)
                let count=0
                all(selector).forEach(item=>{
                    item.hidden=!normalize(item.textContent).includes(term)
                    if(!item.hidden)count++
                    if(item.tagName==='DETAILS' && term)item.open=!item.hidden
                })
                if(page==='help')all('.guide>.paper').forEach(section=>section.hidden=!section.querySelector('details:not([hidden])'))
                $('.kv-find small').textContent=term?fa(count)+' نتیجه':''
            }
        }
        if(page==='home'){
            insert('#adRow','<div class="bar"><h2>ویترین '+city+'</h2><a href="'+url('plans')+'">تبلیغ در کاوینا '+ico('arrow-left')+'</a></div>','beforebegin')
            insert('#atlas .intro','<button class="kv-quick" data-open="search">'+ico('search')+' جست‌وجوی مستقیم کسب‌وکار</button>')
            insert('#picks',`<div class="kv-local"><span>${ico('map-pin')}${city} · معرفی‌های نمونه</span><button data-open="place">تغییر شهر</button></div>`,'beforebegin')
            insert('.homeOwner a','<a class="kv-plans-link" href="'+url('plans')+'">مقایسه طرح‌های تبلیغاتی '+ico('arrow-left')+'</a>','afterend')
            $('.landing>aside')?.remove()
        }
        if(page==='category') insert('#ctList','<p class="kv-caption">برای مقایسه ساعت کاری، امتیاز و خدمات، تا سه کارت را انتخاب کنید.</p>','beforebegin')
        if(page==='login'){
            $('#demoForm').previousElementSibling.textContent='شماره همراه خود را برای ورود آزمایشی وارد کنید. پیامکی ارسال نمی‌شود.'
            insert('#demoForm',`<p class="kv-safe">${ico('shield-check')} کد ورود نمایشی ۱۲۳۴ است. از شماره ساختگی استفاده کنید.</p>`)
            insert('#demoForm','<a class="kv-help" href="'+url('help')+'">راهنمای حساب کاربری</a>','afterend')
        }
        if(page==='account'){
            insert('.profile','<div class="ow-promo"><div><b>مدیریت کسب‌وکارهای من</b><p>پروفایل، نوبت‌ها، تبلیغات و گزارش عملکرد</p></div>'+portal+'</div>','beforebegin')
            insert('.profile',`<div class="kv-dash">${[
              ['heart','علاقه‌مندی‌ها',fav.length,'favorites'],['calendar-days','سبد رزرو',cart.length,'cart'],['store','کسب‌وکارها',requests.length,'account?panel=owner']
            ].map(([sym,label,n,link])=>`<a href="${url(link)}">${ico(sym)}<span>${label}</span><b>${fa(n)}</b></a>`).join('')}</div>`,'beforebegin')
            insert('.profile .links','<a href="'+url('plans')+'">تعرفه تبلیغات</a><a href="'+url('help')+'">مرکز راهنما</a>')
        }
        if(page==='booking'){
            insert('#reserve','<p id="kvSelection" role="status">هنوز ساعتی انتخاب نکرده‌اید.</p>','beforebegin')
            out.addEventListener('click',e=>{
                if(e.target.closest('[data-day],[data-slot]')){
                    const t=$('#slots .chosen')
                    $('#kvSelection').textContent=t?$('#dates .chosen').textContent+' · ساعت '+t.textContent:'ساعت مراجعه را انتخاب کنید.'
                }
            })
        }
        if(['cart','checkout'].includes(page) && cart.length)
            insert('#out>.paper',`<div class="kv-local"><b>${fa(cart.length)} نوبت</b>بدون پرداخت</div>`,'afterbegin')
        if(page==='journal'){
            filterText('.stories','.stories>a','جست‌وجو در مجله')
            all('.stories>a').forEach((el,i)=>el.insertAdjacentHTML('beforeend',`<small>${cats[articles[i][4]]} · خواندن مطلب</small>`))
        }
        if(page==='article'){
            const index=articles[id]?id:0
            insert('.story',`<div class="kv-local"><span>${ico('book-open')}${cats[articles[index][4]]}</span><a href="${url('journal')}">همه مطالب</a></div>`,'afterbegin')
            insert('.story',`<a class="kv-next" href="${url('article',(index+1)%articles.length)}">مطلب بعدی · ${articles[(index+1)%articles.length][0]} ${ico('arrow-left')}</a>`)
        }
        if(page==='help')filterText('.guide','.guide details','جست‌وجو در پرسش‌ها')
        if(page==='terms')$('.paper p:nth-of-type(2)').textContent='اطلاعات متنی فرم، نوبت‌ها، پیش‌نویس، وضعیت ورود، اشتراک، مقایسه و علاقه‌مندی‌ها در همین مرورگر می‌مانند. برای آزمایش از داده‌های ساختگی استفاده کنید و برای حذف آن‌ها داده‌های سایت را پاک کنید.'
        if(page==='terms') insert('.paper',`<h3>جایگاه‌های تبلیغاتی</h3><p>برچسب تبلیغ، جایگاه‌های ویژه را مشخص می‌کند. خرید طرح به معنی تأیید کیفیت خدمت یا انتشار فوری نیست.</p>${cta('help','پرسش‌های متداول')}`)
        if(page==='about')insert('#out',`<div class="kv-band"><b>کسب‌وکار محلی دارید؟</b>${cta('submit','ساخت صفحه کسب‌وکار')}${cta('plans','مقایسه تعرفه‌ها')}</div>`)
        if(page==='contact')insert('.atlasPanel',`<a class="kv-help" href="${url('help')}">پاسخ پرسش‌های متداول</a>`)
        if(page==='plans')insert('#view','<div class="kv-support">'+ico('messages-square')+' برای انتخاب طرح راهنمایی می‌خواهید؟ '+cta('contact','تماس با ما')+'</div>')
        if(page==='submit')insert('.builder-hero__copy','<a class="kv-help" href="'+url('plans')+'" target="_blank" rel="noopener">مشاهده تعرفه‌ها در برگه جدید '+ico('arrow-up-left')+'</a>')
        if(page==='business'){
            insert('.profileSideCard',compareButton(current))
            insert('.profileSideCard .sideAction','<button class="sideAction" id="kvShare">'+ico('share-2')+' اشتراک‌گذاری</button>','afterend')
            $('#kvShare').onclick=async()=>{
                const text=current.n+' · '+current.a+(location.protocol==='file:'?'':'\n'+location.href)
                try {await navigator.clipboard.writeText(text);$('#kvShare').textContent='اطلاعات کپی شد'}
                catch{show('ways','اشتراک‌گذاری','<textarea class="kv-copy" readonly>'+esc(text)+'</textarea>');$('.kv-copy').select()}
            }
        }
        icons()
    }

    function message(title, text) {
        show(
            'notice',
            title,
            '<p>' +
                text +
                '</p><button class="primary closeNotice">متوجه شدم</button>',
        )
    }
    if ($('#demoForm'))
        $('#demoForm').onsubmit = (e) => {
            e.preventDefault()
            if (page === 'login') {
                if (!$('#code')) {
                    $('#demoForm').innerHTML =
                        '<label>کد نمایشی ۱۲۳۴ را وارد کنید<input id="code" inputmode="numeric" pattern="1234|۱۲۳۴" required></label><button class="primary">ورود نمایشی</button>'
                } else {
                    write('login', true)
                    goto('account')
                }
                return
            }
            message(
                'پیش‌نمایش کامل شد',
                'در نسخه نمایشی هیچ اطلاعاتی ذخیره یا ارسال نمی‌شود.',
            )
        }
    document.addEventListener('click', (e) => {
        const b = e.target.closest('button')
        if (e.target === layer || b?.matches('.close,.closeNotice'))
            return close()
        if (!b) return
        const d = b.dataset
        if (b.id === 'more') {
            const v = $('.popular').classList.toggle('expanded')
            b.textContent = v ? 'نمایش کمتر' : 'مشاهده بیشتر'
            b.setAttribute('aria-expanded', v)
        }
        if (b.id === 'backtop')
            scrollTo({
                top: 0,
                behavior: matchMedia('(prefers-reduced-motion:reduce)').matches
                    ? 'auto'
                    : 'smooth',
            })
        if (d.page) goto(d.page)
        if (d.open === 'cats') show('cats', 'دسته‌بندی‌ها', accordion())
        else if (d.open === 'menu') show('menu', brand, $('#menu').innerHTML)
        else if (d.open === 'search') live()
        else if (d.open === 'place') pickCity()
        else if (d.open) goto(d.open === 'fav' ? 'favorites' : d.open)

        if (d.cat != null) goto('category', d.cat)
        if (d.info != null) goto('business', d.info)
        if (d.item != null)
            goto(
                b.closest('.hero') ? 'category' : 'business',
                b.closest('.hero') ? cafeIndex : listFor(featured[d.item])[0].i,
            )
        if (d.view != null) gallery(record(+d.view), +d.frame)
        if (d.like != null) {
            const i = +d.like
            fav = fav.includes(i) ? fav.filter((x) => x !== i) : fav.concat(i)
            save()
            controls?.refresh()
            if ($('#likedOnly[aria-pressed=true]')) $('#filterBiz').oninput()
            if (page === 'favorites' && b.closest('.kv-place')) {
                b.closest('.kv-place')?.remove()
                compared = compared.filter(n=>n!==i)
                updateTray()
                if (!fav.length) {
                    out.innerHTML = empty('هنوز جایی ذخیره نکرده‌اید.')
                    icons()
                }
            }
        }
        if (d.remove != null) {
            cart.splice(+d.remove, 1)
            save()
            location.reload()
        }
        if ('logout' in d) {
            write('login', false)
            goto('login')
        }
    })
    save()
    icons()

    if((document.querySelector('.kv-place') || page==='business') && compared.length)updateTray()
    enhanceViews()
    if (page==='account' && params.get('panel')==='owner') ownerPanel()

    if(page==='business' && read('rememberVisits',true))
        write('visited',[current.i,...read('visited',[]).filter(n=>n!==current.i)].slice(0,24))
    function memberPanel(){
        const root=$('#view'), user=read('member',{}), visits=read('visited',[]), reviews=read('myNotes',{}), logged=read('login',false)
        const nav=[['home','خانه من','layout-dashboard'],['times','نوبت‌های من','calendar-days'],['saved','علاقه‌مندی‌ها','heart'],['recent','بازدیدهای اخیر','history'],['notes','دیدگاه‌های من','message-square-text'],['settings','اطلاعات و تنظیمات','settings-2']]
        const route=t=>url('account')+'?tab='+t
        const tab=nav.find(x=>x[0]===params.get('tab'))?.[0]||'home'
        const link=(t,name,icon)=>`<a href="${route(t)}" ${tab===t?'aria-current="page"':''}>${ico(icon)}${name}</a>`
        const btn=(act,title,icon='',cls='')=>`<button class="me-btn ${cls}" data-me="${act}">${icon?ico(icon):''}${title}</button>`
        const go=(href,text,icon='arrow-left')=>`<a class="me-btn" href="${href}">${text}${ico(icon)}</a>`
        const name=esc(user.name||'دوست من'),avatar=`<span class="me-avatar">${user.name?esc(user.name.charAt(0)):ico('user-round')}</span>`
        const identityLink=`<a class="me-id" href="${route('settings')}">${avatar}<span><b>${user.name?name:'کاربر '+esc(brand)}</b><small>${logged?'حساب آزمایشی':'حالت مهمان'}</small></span>${ico('pencil-line')}</a>`
        const exitLink=logged?`<button data-logout>${ico('log-out')}خروج از حساب آزمایشی</button>`:`<a href="${url('login')}">${ico('log-in')}ورود با موبایل</a>`
        const menu=nav.map(x=>link(...x)).join('')+`<a href="${url('cart')}">${ico('shopping-bag')}سبد رزرو <b>${fa(cart.length)}</b></a>
            <a href="${url('help')}">${ico('circle-help')}راهنما و پشتیبانی</a>
            <a class="ow-entry" href="${ownerLink()}">${ico('store')}پنل کسب‌وکار</a><a href="${url('home')}">${ico('arrow-right')}بازگشت به سایت</a>${exitLink}`
        const timestamp=Date.now(),state=r=>r.cancelled?'لغوشده':!r.at?'سوابق قبلی':r.at>timestamp?'پیش رو':'گذشته'
        const upcoming=bookingHistory.filter(r=>state(r)==='پیش رو').sort((a,b)=>a.at-b.at)
        const next=upcoming[0]||cart[0]||bookingHistory.find(r=>!r.cancelled&&!r.at)
        const h=(title,t,txt='مشاهده همه')=>`<div class="me-heading"><h2>${title}</h2>${t?go(route(t),txt,'chevron-left'):''}</div>`
        const blank=(icon,title,sub,action=go(url('categories'),'کشف کسب‌وکارها'))=>`<div class="me-blank">${ico(icon)}<div><b>${title}</b><small>${sub}</small></div>${action}</div>`
        const card=i=>{
            const x=record(i),liked=fav.includes(i)
            return `<article class="me-card"><a href="${url('business',i)}"><div class="me-img">${visual(x)}<span>★ ${fa(x.r)}</span></div>
            <strong>${esc(x.n)}</strong><small>${ico('map-pin')}${esc(x.city+'، '+x.z)}</small></a>
            <button data-me="heart:${i}" aria-label="${liked?'حذف از علاقه‌مندی‌ها':'ذخیره در علاقه‌مندی‌ها'}" aria-pressed="${liked}">${ico('heart')}</button>
            <div class="me-actions">${go(url('booking',i),'رزرو','calendar-plus')}${btn('note:'+i,reviews[i]?'ویرایش نظر':'ثبت نظر','star')}</div></article>`
        }
        const grid=ids=>`<div class="me-grid">${ids.map(card).join('')}</div>`
        const row=r=>{
            const x=record(r.i), inCart=cart.includes(r), st=inCart?'در سبد رزرو':state(r)
            return `<div class="me-ticket"><a href="${url('business',r.i)}"><div class="me-thumb">${visual(x)}</div><div><em>${st}</em><strong>${esc(x.n)}</strong><small>${ico('clock')}${esc(r.label)}</small></div></a>
            <div class="me-actions">${inCart?go(url('cart'),'تکمیل رزرو'):btn('detail:'+bookingHistory.indexOf(r),'جزئیات','eye')}${!inCart&&(r.cancelled||st==='گذشته')?go(url('booking',r.i),'رزرو مجدد'):''}</div></div>`
        }
        const suggest=[0,4,3,2,7,1,6,5].map((n,i)=>listFor(featured[n])[i%3].i).filter(i=>!fav.includes(i))
        const hero=`<div class="me-hero"><svg class="me-scene" viewBox="0 0 640 250" aria-hidden="true" preserveAspectRatio="xMinYMax slice">
<defs><linearGradient id="meSky" x2="0" y2="1"><stop stop-color="#98bfea"/><stop offset=".76" stop-color="#ffe4c5"/></linearGradient>
<linearGradient id="meMist"><stop offset=".51" stop-color="#e9eaff" stop-opacity="0"/><stop offset="1" stop-color="#e9eaff"/></linearGradient>
<path id="meTree" d="M0 0l-11 0 6-14h-5l7-15h-4l7-20 7 20h-4l7 15h-5l6 14z"/></defs>
<path fill="url(#meSky)" d="M0 0h640v250H0z"/>
<circle cx="238" cy="93" r="65" fill="#fff5ce" opacity=".22"/><circle cx="238" cy="93" r="46" fill="#fff5ce"/>
<g fill="white" opacity=".62"><path d="M21 71q4-8 22-7 12-27 39-4 18-3 27 11zM304 98q8-11 27-9 12-20 30-3 24-3 31 12z"/></g>
<path fill="#8a9bca" d="M0 89l67 19 70-35 79 60 47-17 42 17 75-33 260 40v110H0z"/>
<path fill="#6477b2" d="M0 94q72 10 135 41t147 12l106-28 252 63v68H0z"/>
<path fill="#3c598b" d="M0 139q117-41 251 33l232 14 157 64H0z"/>
<path fill="#42998c" d="M640 139Q380 114 217 201L0 245v5h640z"/>
<path fill="#255971" d="M0 181q118-4 209 25t258 44H0z"/>
<path fill="#a5d9c2" d="M126 250q83-34 160-40t-9-13q-49-6 79-31-80 22-68 25 133 11 16 28-85 16-99 31z"/>
<g transform="translate(82 131)"><path fill="#ffc783" d="M0 23L24 0h62v55H0z"/><path fill="#fff1cd" d="M0 23L24 0l23 24v31H0z"/><path fill="#bc5244" d="M-8 26L21-5h53l26 31H45L22 6 3 26z"/><path fill="#273962" d="M13 55V31h15v24M54 31h9v12h-9M71 31h9v12h-9"/></g>
<g fill="#20375e"><use href="#meTree" transform="translate(10 232) scale(3.9)"/><use href="#meTree" transform="translate(53 219) scale(2.4)"/><use href="#meTree" transform="translate(182 198) scale(1.3)"/><use href="#meTree" transform="translate(202 203) scale(.9)"/><path d="M0 199Q116 183 174 222L91 250H0z"/></g>
<g fill="#246866"><use href="#meTree" transform="translate(331 178) scale(.84)"/><use href="#meTree" transform="translate(349 176) scale(1.3)"/><use href="#meTree" transform="translate(420 245) scale(2.4)"/></g>
<g class="me-birds" stroke="#293866" fill="none" stroke-width="2" stroke-linecap="round"><path d="M130 42q8-2 12 6 5-10 14-10M161 57q6-1 9 5 4-7 10-7M282 30q5 0 8 4 2-6 8-6"/></g><path fill="url(#meMist)" d="M0 0h640v250H0z"/></svg><div><span>${ico('map-pin')}${city} · ${new Date().toLocaleDateString('fa-IR',{weekday:'long',day:'numeric',month:'long',timeZone:'Asia/Tehran'})}</span>
            <h1>سلام ${name}!</h1><p>امروز کجا بریم؟</p><button data-open="search">${ico('search')}جست‌وجو در شهر</button></div></div>`
        function overview(){
            return hero+`<div class="me-numbers">${[['times','نوبت‌ها','calendar-check',bookingHistory.length],['saved','علاقه‌مندی','heart',fav.length],['recent','بازدید اخیر','history',visits.length],['notes','دیدگاه','messages-square',Object.keys(reviews).length]].map(([t,n,ic,count])=>`<a href="${route(t)}"><i>${ico(ic)}</i><b>${fa(count)}</b>${n}${ico('chevron-left')}</a>`).join('')}</div>
            <section class="me-box">${h('برنامه من','times','همه نوبت‌ها')}${next?row(next):blank('calendar-plus','نوبت پیش رو ندارید','از صفحه هر مجموعه، روز و ساعت مراجعه را انتخاب کنید.')}</section>
            ${fav.length?h('محبوب‌های من','saved')+grid(fav.slice(0,4)):''}
            ${suggest.length?h('پیشنهادهای '+city)+grid(suggest.slice(0,4)):''}
            ${visits.length?h('همین اواخر دیدید','recent')+grid(visits.slice(0,4)):''}`
        }
        let filter='همه'
        function times(){
            const rows=filter==='همه'?bookingHistory:bookingHistory.filter(r=>state(r)===filter)
            return `<section class="me-box">${h('سبد رزرو',null)}${cart.length?cart.map(row).join(''):go(url('categories'),'انتخاب مجموعه و رزرو نوبت')}</section>
            <section class="me-box"><div class="me-tabs">${['همه','پیش رو','گذشته','لغوشده','سوابق قبلی'].map(f=>btn('filter:'+f,f,'',filter===f?'on':'')).join('')}</div>
            ${rows.length?rows.map(row).join(''):blank('calendar','نوبتی در این بخش ندارید','نوبت‌های تأییدشده در همین مرورگر نمایش داده می‌شوند.')}
            <small>رزروها آزمایشی‌اند. نوبت‌های قدیمی بدون تاریخ دقیق در «سوابق قبلی» هستند.</small></section>`
        }
        function notes(){
            const ids=Object.keys(reviews).sort((a,b)=>reviews[b].when-reviews[a].when)
            return `<section class="me-box"><p>دیدگاه‌ها فقط در این مرورگر ذخیره می‌شوند و عمومی نیستند.</p>${ids.map(i=>`<div class="me-review"><a href="${url('business',i)}"><b>${esc(record(+i).n)}</b> · <span>${'★'.repeat(reviews[i].stars)}</span></a><p>${esc(reviews[i].text)}</p><div class="me-actions">${btn('note:'+i,'ویرایش','pencil')}${btn('remove:'+i,'حذف','trash-2')}</div></div>`).join('')||blank('message-circle','هنوز دیدگاهی ننوشته‌اید.','روی «ثبت نظر» در کارت هر مجموعه بزنید.',go(route('home'),'دیدن پیشنهادها'))}</section>`
        }
        function settings(){
            return `<form class="me-box me-form" id="meEdit"><label>نام نمایشی<input name="name" maxlength="32" value="${esc(user.name||'')}" placeholder="نام شما"></label>
            <label>شماره موبایل (اختیاری)<input name="phone" inputmode="tel" dir="ltr" maxlength="11" pattern="[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}" placeholder="09xxxxxxxxx" value="${esc(user.phone||'')}"></label>
            ${pair}<label class="me-check"><input type="checkbox" name="remember" ${read('rememberVisits',true)?'checked':''}>ذخیره بازدیدهای اخیر در این مرورگر</label>
            <small>انتخاب شهر روی پیشنهادها و جست‌وجوی سایت هم اعمال می‌شود. در نسخه نمایشی از شماره آزمایشی استفاده کنید.</small>
            <button class="me-btn on">${ico('check')}ذخیره تغییرات</button></form>`
        }


        document.body.classList.add('ow-active','me-active')
        root.className='ow me'
        const title=nav.find(x=>x[0]===tab)[1]
        document.title=title+' | '+brand
        root.innerHTML=`<div class="ow-rail"><a class="ow-logo" href="${url('home')}">${$('.brand img').outerHTML}<b>${esc(brand)}</b></a>${identityLink}<div class="me-menu">${menu}</div></div>
        <div class="me-main"><div class="ow-top"><div><button class="ow-mobile" data-me="menu" aria-label="منو">${ico('menu')}</button><b>${tab==='home'?'حساب کاربری':title}</b></div>
        <div><button data-open="place">${ico('map-pin')}${city}</button><button data-open="search" aria-label="جست‌وجو">${ico('search')}</button>
        <a href="${url('cart')}" aria-label="سبد رزرو">${ico('shopping-bag')}${cart.length?fa(cart.length):''}</a>
        <button data-me="bell" aria-label="اعلان‌ها">${ico('bell')}${next?'<i></i>':''}</button><a href="${route('settings')}" aria-label="تنظیمات">${avatar}</a></div></div>
        <div class="ow-inner" id="mePage"></div></div>
        <div class="ow-dock">${nav.slice(0,3).map(([k,n,ic],i)=>link(k,['خانه من','نوبت‌ها','محبوب‌ها'][i],ic)).join('')}${link('settings','پروفایل','user-round')}<button data-me="menu">${ico('menu')}بیشتر</button></div><div id="owNotice" role="status" hidden></div>`
        const toast=t=>{
            const el=$('#owNotice')
            el.hidden=false;el.textContent=t;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.hidden=true,2800)
        }
        const render=()=>{
            const contents={
                home:overview,settings,times,notes,
                saved:()=>fav.length?grid(fav):blank('heart','هنوز موردی ذخیره نکرده‌اید.','روی قلب کنار نام کسب‌وکار بزنید.'),
                recent:()=>visits.length?btn('clear','پاک کردن سابقه','trash-2')+grid(visits):blank('history','بازدیدی ثبت نشده',read('rememberVisits',true)?'مجموعه‌هایی که باز می‌کنید اینجا می‌مانند.':'ذخیره سابقه را از تنظیمات فعال کنید.',go(route(read('rememberVisits',true)?'home':'settings'),'ادامه'))
            }
            $('#mePage').innerHTML=contents[tab]()
            icons()
            if(tab==='settings'){
                const form=$('#meEdit')
                let pos=cityIndex
                locate(form,cityIndex,n=>pos=n)
                form.onsubmit=e=>{
                    e.preventDefault()
                    if(!write('member',{name:form.elements.namedItem('name').value.trim(),phone:form.elements.phone.value})||!write('rememberVisits',form.elements.remember.checked)||!write('location',pos))return toast('ذخیره انجام نشد.')
                    location.href=route('home')
                }
            }
        }
        const dialog=(t,html)=>show('ow-dialog me-dialog',t,html)
        const confirmAction=(t,act)=>dialog(t,`<p>این تغییر فقط در همین مرورگر انجام می‌شود.</p><div class="me-actions">${btn(act,'تأیید','','on')}<button class="closeNotice me-btn">انصراف</button></div>`)
        function action(e){
            const el=e.target.closest('[data-me]')
            if(!el)return
            const [k,v]=el.dataset.me.split(':'),i=+v
            if(k==='menu')return dialog('حساب کاربری',identityLink+'<div class="me-menu">'+menu+'</div>')
            if(k==='bell')return dialog('اعلان‌های من',`<div class="me-menu"><a href="${route('times')}">${ico('calendar-days')}${fa(upcoming.length)} نوبت پیش رو</a><a href="${url('cart')}">${ico('shopping-bag')}${fa(cart.length)} رزرو در انتظار تکمیل</a>${requests.length?portal:''}</div>`)
            if(k==='filter'){filter=v;return render()}
            if(k==='heart'){
                const added=!fav.includes(i),list=added?[...fav,i]:fav.filter(n=>n!==i)
                if(!write('fav',list))return toast('ذخیره انجام نشد.')
                fav=list;save();render();toast(added?'به علاقه‌مندی‌ها اضافه شد.':'از علاقه‌مندی‌ها حذف شد.');return
            }
            if(k==='detail'){
                const r=bookingHistory[i],x=record(r.i)
                return dialog(x.n,`<p>${esc(r.label)} · ${state(r)}</p><p>${esc(x.a)}</p><div class="me-actions">${go(url('business',r.i),'مشاهده مجموعه')}${btn('note:'+r.i,'ثبت نظر','star')}${!r.cancelled&&state(r)!=='گذشته'?btn('cancel:'+i,'لغو نوبت','x'):''}</div>`)
            }
            if(k==='note'){
                const note=reviews[i]
                dialog('دیدگاه برای '+record(i).n,`<form class="me-form" id="meReview"><label>امتیاز شما<select name="stars">${[5,4,3,2,1].map(n=>`<option value="${n}" ${note?.stars===n?'selected':''}>${'★'.repeat(n)} · ${fa(n)} از ۵</option>`).join('')}</select></label>
                <label>تجربه شما<textarea name="text" required maxlength="600" rows="4">${esc(note?.text||'')}</textarea></label><small>دیدگاه خصوصی است و منتشر نمی‌شود.</small><button class="me-btn on">ذخیره دیدگاه</button></form>`)
                const form=$('#meReview')
                form.onsubmit=ev=>{
                    ev.preventDefault()
                    const text=form.elements.text.value.trim()
                    if(!text)return form.elements.text.focus()
                    const note={text,stars:+form.elements.stars.value,when:Date.now()}
                    if(!write('myNotes',{...reviews,[i]:note}))return toast('ذخیره انجام نشد.')
                    reviews[i]=note;close();render();toast('دیدگاه ذخیره شد.')
                }
                return
            }
            if(k==='cancel')return confirmAction('نوبت نمایشی لغو شود؟','stop:'+i)
            if(k==='remove')return confirmAction('دیدگاه حذف شود؟','delete:'+i)
            if(k==='clear')return confirmAction('سابقه بازدید پاک شود؟','wipe')
            if(k==='stop'){
                const r={...bookingHistory[i],cancelled:true}
                if(!write('bookings',bookingHistory.map((x,j)=>i===j?r:x)))return toast('تغییر ذخیره نشد.')
                bookingHistory[i]=r
            }else if(k==='delete'){
                const copy={...reviews};delete copy[i]
                if(!write('myNotes',copy))return toast('تغییر ذخیره نشد.')
                delete reviews[i]
            }else if(k==='wipe'){
                if(!write('visited',[]))return toast('تغییر ذخیره نشد.')
                visits.length=0
            }else return
            close();render();toast('تغییرات ذخیره شد.')
        }
        root.addEventListener('click',action)
        body.addEventListener('click',action)
        render()
    }
    if(page==='account' && params.get('panel')!=='owner')memberPanel()
    else if(page!=='account')setupMotion()


})()
