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
        header.classList.toggle('kg-lift',page==='home'&&window.scrollY>48)
        const compact = wide.matches && window.scrollY >= 134
        if (compact === header.classList.contains('btCompact')) return
        hide()
        header.classList.toggle('btCompact', compact)
    }
    window.addEventListener('scroll', syncBar, { passive: true })
    window.addEventListener('pageshow', syncBar)
    wide.addEventListener('change', syncBar)
    box.innerHTML =
        '<div class="btSide">' +
        groups.map((g) => '<button>' + label(g) + '</button>').join('') +
        '</div><div class="btPane"></div>'
    const buttons = all('.btSide button'),
        pane = $('.btPane')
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
    function mountEarth(){
        const stage=$('.kg-stage'),canvas=$('#kgEarth'),ctx=canvas.getContext('2d')
        if(!ctx){stage.parentElement.innerHTML=mapArt;return ()=>{}}
        // Simplified Natural Earth via world-atlas. Province coordinates adapted from
        // geoBoundaries gbOpen IRN ADM1 (OSM contributors/Wambacher), ODbL 1.0.
        const [world,iran]=[[[31286,-22402,29364,-22194,28014,-21554,27700,-20531,26167,-19538,25260,-17793,27020,-17958,27931,-16896,28759,-16531,28914,-15988,29731,-15644,32949,-16712,32701,-18941,32993,-19984,32431,-21297,31286,-22402],[30397,-15643,28914,-15988,28759,-16531,26779,-18042,24734,-17517,23380,-17641,22041,-16262,21980,-13000,23964,-12988,23967,-10872,24378,-11417,25288,-11212,25350,-11624,26026,-11891,26826,-11966,27160,-11579,29014,-13368,29774,-13438,29796,-12155,29065,-12349,28356,-11483,28647,-10551,28399,-9224,28899,-8485,30750,-8193,33194,-9626,33662,-10553,33263,-10893,33511,-12348,33021,-12631,32672,-13591,33201,-14014,30231,-14990,30397,-15643],[53084,16649,52328,16293,52217,15656,51605,15336,44005,12607,43487,12699,42659,15232,43346,17486,46727,17265,47144,16947,48174,18157,49445,18656,51979,18996,53084,16649],[107974,21508,106682,21001,105623,18966,106354,17765,108820,15378,109446,12599,108986,11337,107261,10398,107006,10660,106606,10465,106595,9859,106138,10222,106574,9641,105832,10000,106167,9396,104770,8597,105094,9944,104428,10411,105047,10911,106163,10795,105850,11635,107506,12364,107330,14126,107654,15255,107168,15802,107398,16043,106656,16493,105148,18651,103892,19305,104928,20018,104367,20442,104583,20647,103103,20892,102948,21682,102128,22379,102470,22751,103942,22541,105274,23345,106779,22779,106664,21978,107974,21508],[-60018,8549,-59849,8248,-60720,7537,-60353,7004,-61145,6695,-61390,5939,-60626,4893,-62711,4018,-62858,3594,-64788,4276,-64223,3587,-64046,2502,-63395,2223,-65555,688,-66876,1223,-67211,2389,-67859,2794,-67312,3415,-67855,4507,-67481,6181,-69428,6124,-70131,6953,-72006,7033,-72471,7524,-72363,8153,-72798,9109,-73367,9195,-72690,10835,-71959,11667,-71319,11863,-71956,11569,-71596,10658,-72114,9816,-71686,9073,-71243,9160,-71052,9707,-71545,10779,-69806,11474,-70285,11885,-70005,12179,-69630,11479,-68399,11161,-68140,10493,-66246,10632,-65130,10069,-63733,10503,-64298,10635,-61879,10741,-62912,10531,-62322,9783,-62077,9976,-61735,9632,-61588,9894,-60792,9361,-61246,8601,-61620,8597,-60018,8549],[166568,-14643,166809,-15158,167076,-14936,167094,-15580,166629,-15406,166568,-14643],[69155,41425,71229,42163,70177,41540,71394,41123,71664,41541,73137,40811,71693,40153,70602,40213,70368,40411,70750,40739,70401,41035,69356,40767,69274,40198,68629,40167,68971,40090,68507,39562,67427,39465,67358,39217,68132,38927,68352,38212,67758,37172,66523,37349,66574,38010,63762,39161,62484,39976,61904,41094,60090,41399,59986,42212,58589,42779,58153,42628,58474,42300,58027,42488,56965,41857,57019,41264,55979,41323,55975,44994,58556,45555,61008,44394,61991,43493,64907,43715,65803,42876,66102,42991,66008,42005,66498,41995,66710,41179,67934,41196,68413,40620,69155,41425],[-53372,-33742,-53786,-34381,-54902,-34933,-57872,-34447,-58438,-33720,-57646,-30227,-56832,-30107,-56004,-31079,-55604,-30852,-53761,-32056,-53124,-32737,-53531,-33171,-53372,-33742],[-67157,18499,-65620,18243,-67196,17994,-67157,18499],[-171792,63426,-170431,63698,-168717,63311,-169675,62957,-171792,63426],[-166136,60384,-165593,59914,-166147,59764,-167436,60207,-166136,60384],[-153842,57863,-152215,57577,-152942,57499,-152679,57344,-153972,56775,-153792,56990,-154339,56921,-154706,57336,-154116,57652,-153687,57304,-153842,57863],[-130024,55888,-130035,55298,-130575,54770,-131047,55157,-130748,55318,-131032,56087,-132120,55570,-131551,56207,-133466,57172,-133650,57643,-133117,57567,-133538,57863,-133196,57877,-134031,58072,-133876,58518,-134208,58233,-134776,58454,-135363,59419,-135090,58245,-135896,58400,-135828,58898,-136134,59040,-136227,58766,-136990,59035,-136062,58454,-136609,58244,-139773,59526,-139514,59954,-139287,59612,-138988,59835,-139431,60013,-140421,59710,-141408,60118,-144147,60016,-144900,60335,-144691,60669,-145249,60381,-146570,60729,-146383,61136,-148341,61061,-148557,60802,-148284,60610,-148640,60490,-147963,60485,-148431,59990,-149396,60106,-150933,59249,-151949,59264,-151045,59771,-151855,59782,-151322,60743,-149076,60877,-150055,61170,-149432,61500,-153025,60295,-152629,60040,-154177,59155,-153439,58756,-156629,57009,-158414,56436,-158504,56061,-161179,55390,-161517,55619,-163335,54839,-161697,55907,-160293,55804,-160538,56006,-160301,56315,-157460,57506,-157611,58051,-157194,58195,-157525,58421,-156809,59134,-158191,58615,-158504,58851,-158079,58978,-158810,58974,-158951,58405,-160362,59051,-162144,58645,-161643,59110,-161982,59146,-161827,59589,-162421,60283,-161946,60684,-162684,60269,-162572,59990,-163908,59806,-165355,60542,-164804,60893,-163731,60591,-163422,60757,-163908,60854,-163587,60903,-165114,60933,-164869,61111,-165567,61103,-166169,61651,-164757,62497,-164408,63215,-163289,63047,-160927,63660,-160988,64252,-161492,64434,-160887,64795,-162713,64377,-163202,64653,-163145,64424,-166143,64583,-166928,65156,-166158,65287,-168087,65658,-164462,66589,-163728,66616,-163638,66575,-164034,66215,-163695,66083,-161035,66189,-161917,66411,-162608,66894,-162360,66948,-161589,66460,-160232,66420,-161856,66700,-161719,67021,-163533,67102,-164124,67608,-166788,68359,-166208,68885,-163868,69036,-161881,70331,-162075,70161,-160117,70592,-159865,70279,-159386,70524,-160081,70635,-159681,70786,-157910,70861,-156470,71408,-155581,71121,-155973,70842,-154944,71083,-152301,70847,-152471,70654,-151945,70453,-143218,70116,-141001,69651,-141001,60301,-139078,60344,-139186,60084,-137437,58903,-135475,59794,-133401,58410,-131824,56589,-130024,55888],[-163476,54980,-163083,54669,-164905,54544,-164480,54907,-163476,54980],[-130978,55489,-131187,55206,-131842,55358,-131270,55955,-130978,55489],[-133981,57009,-132955,56881,-133005,56624,-133329,56830,-133214,56464,-133981,57009],[-135450,57534,-134632,56763,-134683,56216,-135453,57249,-135813,57009,-135450,57534],[-134924,58355,-134240,58145,-133822,57629,-134308,58035,-133909,57369,-134434,57056,-134924,58355],[-135730,58244,-134956,58016,-135338,57768,-134931,57481,-135910,57447,-136569,57973,-135730,58244],[-133567,56339,-132174,55480,-132512,55594,-132631,55473,-131976,55209,-132022,54726,-133682,55785,-133243,55921,-133743,55964,-133567,56339],[-167810,53324,-166230,53933,-166770,53476,-167810,53324],[-155581,19012,-156049,19749,-155833,20275,-154803,19524,-155581,19012],[-74710,45003,-70865,45270,-69241,47463,-67808,47083,-67801,45727,-66988,44828,-68532,44258,-68762,44571,-69137,44038,-70271,43672,-71045,42331,-70426,41757,-70001,41826,-70109,42078,-69979,41962,-69947,41677,-71167,41489,-71391,41795,-71524,41378,-72924,41285,-73986,40752,-73871,41055,-73968,41250,-74263,40529,-73972,40401,-74080,39788,-74796,39002,-75523,39489,-75073,39984,-75588,39641,-75394,39092,-75088,38778,-75037,38427,-75934,37151,-75660,37953,-76341,38710,-75873,39510,-76571,39269,-76395,38370,-76668,38538,-76341,38087,-77003,38444,-77233,38408,-77017,38778,-77032,38889,-77262,38601,-77273,38352,-76265,37894,-76492,37682,-76942,38095,-77111,38165,-76549,37668,-76305,37571,-76452,37274,-76758,37505,-76283,37052,-76402,36991,-76632,37222,-77251,37330,-76488,36898,-75999,36913,-75534,35820,-75948,36660,-75819,36113,-76733,36229,-76085,35691,-75757,35844,-76175,35354,-77039,35528,-76513,35271,-76974,35024,-76441,34842,-77413,34731,-77928,33939,-77953,34169,-78843,33724,-80578,32287,-80801,32448,-81381,31353,-81251,29794,-80049,26808,-80484,25230,-81111,25138,-81715,25983,-81827,26686,-82039,26553,-82014,26961,-82291,26870,-82716,27499,-82407,27863,-82842,27846,-82651,28888,-83695,29926,-85319,29681,-85603,30287,-87202,30339,-86997,30570,-87281,30339,-88005,30231,-88012,30695,-88134,30367,-90330,30278,-89401,30046,-89722,29619,-89016,29204,-89376,28981,-90158,29537,-90212,29105,-91292,29289,-91248,29565,-91893,29836,-92260,29556,-93826,29724,-93840,29980,-94758,29384,-94528,29547,-95021,29702,-94888,29370,-95273,28964,-96234,28488,-96011,28633,-96641,28709,-96422,28457,-97156,28145,-97440,27329,-97768,27457,-97149,26065,-97358,25871,-99107,26447,-99507,27548,-101379,29742,-102344,29865,-103258,29001,-104399,29573,-104918,30584,-106444,31768,-108212,31780,-108215,31330,-111041,31325,-114836,32509,-114724,32716,-117129,32533,-117467,33295,-118508,34018,-120646,34580,-120632,35077,-121877,36332,-121809,36851,-122500,37543,-122446,37799,-122072,37477,-122313,38007,-121525,38056,-122997,37988,-124325,40252,-124073,41460,-124541,42812,-124149,43692,-123991,46220,-123220,46154,-124073,46279,-123843,46963,-124138,46954,-124711,48380,-122777,48138,-123137,47355,-122533,47920,-122579,47293,-123026,47138,-122702,47111,-122353,47371,-122241,48012,-122788,48992,-95162,48992,-94938,49350,-94622,48742,-91518,48058,-88379,48303,-84876,46900,-84563,46458,-84124,46527,-83976,46085,-82551,45347,-82137,43571,-83148,42142,-82691,41675,-79037,42802,-79170,43467,-78846,43583,-76819,43628,-74710,45003],[-72510,40986,-71902,41061,-74033,40639,-72273,41153,-72510,40986],[-38018,-54008,-36326,-54251,-35797,-54763,-38018,-54008],[-58852,-51270,-57793,-51637,-59532,-52236,-59572,-51925,-58852,-51270],[-60569,-51357,-59388,-51361,-59269,-51427,-60385,-52154,-60961,-52057,-60238,-51772,-60583,-51713,-60245,-51639,-60569,-51357],[-2432,51740,-3562,51414,-5261,51879,-4149,52326,-4102,52916,-4682,52806,-4268,53145,-2749,53310,-3065,53513,-2867,54178,-3591,54565,-3037,54954,-5135,54858,-4678,55501,-4801,56159,-5384,56020,-5557,55390,-5769,55364,-5189,56758,-6133,56718,-5729,56853,-5744,57669,-5157,57881,-5413,58070,-4977,58580,-3055,58634,-4135,57577,-1867,57612,-2500,56636,-3310,56363,-2673,56254,-3789,56094,-2147,55903,-1233,54704,-85,54119,117,53608,-272,53737,-661,53725,272,53336,45,52905,1273,52924,1744,52579,1276,51845,423,51466,1417,51364,959,50926,-3001,50716,-3681,50241,-5654,50077,-4189,51188,-3137,51206,-2432,51740],[-6219,54089,-7051,54409,-7605,54143,-8145,54454,-7220,55093,-6129,55218,-5470,54501,-6219,54089],[56080,26063,56389,24980,55795,24869,55986,24063,55468,23942,55118,22624,52555,22933,51572,24128,53894,24077,56080,26063],[38213,47091,35826,46624,35203,46170,35016,46105,35232,46440,34850,46190,34947,45729,33806,46208,31830,46282,32010,46430,31556,46555,32363,46475,32579,46616,32046,46642,31941,46982,31758,47213,31873,46651,30797,46552,29630,45722,29706,45260,28762,45234,28212,45451,28946,46050,28957,46458,30131,46423,29133,47489,29126,47965,27549,48479,24892,47718,22876,47947,22142,48569,22840,49039,22707,49607,24090,50530,23607,51610,24363,51867,30545,51265,30980,52046,33734,52345,34397,51780,34213,51256,35311,51044,35592,50369,37424,50411,38047,49919,40081,49577,39685,49008,40005,48822,39645,48591,39959,48268,39779,47888,38367,47611,38213,47091],[33903,-1003,30811,-994,29576,-1388,29943,820,31254,2044,30728,2455,31049,3724,32136,3520,33489,3756,33975,4221,34436,3651,34976,1719,33943,174,33903,-1003],[55435,41297,57019,41264,56965,41857,58027,42488,58474,42300,58153,42628,58589,42779,59986,42212,60090,41399,61904,41094,62484,39976,63762,39161,66574,38010,66523,37349,65764,37569,64817,37132,64511,36340,62308,35170,61264,35620,61120,36642,60342,36637,59302,37510,57192,38217,55381,38050,53916,37344,53869,38950,53156,39266,53236,39609,53603,39547,53488,39910,53034,39774,52735,40399,52944,41038,53869,40649,54704,41071,53804,42118,52969,41975,52850,41199,52494,41781,53056,42147,54121,42335,55435,41297],[41510,41517,42788,41564,43631,40929,43667,40127,44401,39996,44819,39651,44023,39377,44451,38335,44210,37908,44765,37142,42774,37372,39357,36682,36657,36802,36636,36234,36128,35832,35811,36309,36049,36910,35394,36575,34703,36816,32795,36037,30645,36866,30447,36269,29688,36156,28971,36715,27456,36712,28244,37030,27261,36976,27535,37163,27067,37658,27232,37979,26289,38278,26440,38641,26674,38335,27142,38451,26764,38710,26898,39550,26113,39467,26181,39989,26739,40401,29007,40390,28788,40535,29846,40738,29115,40937,29148,41220,31254,41107,33284,42005,35005,42064,36405,41274,38382,40925,40265,40962,41510,41517],[28014,41969,28957,41009,27499,40974,26203,40075,26793,40627,26037,40727,26624,41403,26329,41772,28014,41969],[11504,33183,11504,32414,10276,31684,10215,30783,9520,30230,9045,32072,7501,33832,8246,34735,8206,36519,8577,36938,9689,37340,10413,36731,11054,37073,10478,36175,11119,35240,10039,34141,11504,33183],[-60918,10840,-61174,10078,-61904,10069,-61498,10269,-61652,10719,-60918,10840],[902,10993,765,10387,1330,9997,1600,9050,1777,6295,1186,6089,524,6851,527,9399,232,9464,380,10292,-92,10715,-70,11116,902,10993],[125067,-9513,125179,-8648,127295,-8424,126914,-8716,125067,-9513],[98016,19749,100518,20178,100515,19553,101213,19548,100958,17541,102102,18211,102660,17817,103287,18409,103949,18319,104741,17461,104820,16467,105641,15656,105476,14531,105072,14227,103200,14333,102318,13540,102934,11706,101836,12640,100896,12654,100961,13432,100018,13354,99989,12170,99161,9734,99255,9266,99834,9288,100425,7188,101498,6865,102102,6242,101872,5825,101112,5637,101055,6243,100263,6683,100119,6441,99597,7356,98240,8424,98758,10661,99615,11781,99136,13717,98204,14975,98888,16352,97376,18519,97746,18588,98016,19749],[34321,-9731,30969,-8551,29540,-6313,29403,-4449,29947,-4308,30811,-3201,30426,-2824,30876,-2143,30519,-1062,33979,-1003,37644,-3046,37608,-3497,39221,-4692,38803,-6070,39545,-7023,39303,-8443,39725,-10000,40463,-10464,37374,-11710,34958,-11579,34321,-9731],[67758,37172,68352,38212,68132,38927,67358,39217,67427,39465,68464,39536,68971,40090,68629,40167,69274,40198,69356,40767,70401,41035,70750,40722,70372,40384,70948,40187,69529,40097,69299,39524,71470,39604,72229,39208,73633,39450,73803,38608,74811,38460,75120,37385,73381,37462,71664,36696,71581,37910,70879,38457,69302,37116,67758,37172],[121928,24973,120841,21925,120232,22718,120131,23654,121042,25032,121593,25275,121928,24973],[35894,35917,36636,36234,36657,36802,39357,36682,42360,37109,41294,36384,40988,34429,36819,32318,35786,32735,35970,33733,36585,34221,36384,34658,35977,34629,35894,35917],[9524,47524,9488,47062,10456,46899,10129,46239,9304,46496,8955,45829,8422,46446,7789,45921,7054,45904,6759,46416,5971,46151,7054,47489,8573,47775,9524,47524],[19075,57836,18909,57398,18146,56921,18135,57556,19075,57836],[11389,59037,11644,58926,11680,59592,12487,60106,12296,61002,12879,61353,12156,61721,12001,63292,12793,64000,14143,64174,13650,64582,14481,65302,14542,66130,15486,66306,16404,67055,16195,67505,17325,68104,17916,67965,18164,68528,19971,68356,20349,68849,20115,69021,23640,67955,23456,67460,23989,66811,23701,66253,24154,65806,22401,65863,21411,65318,21573,65125,21138,64809,21519,64464,20763,63868,17379,62462,17635,62233,17131,61575,17250,60700,18992,59829,17966,59360,18618,59327,18286,59110,16213,58636,16926,58492,15921,56167,14715,56134,14175,55396,12886,55412,12472,56291,12883,56617,11248,58369,11389,59037],[31949,-25958,31959,-27307,31063,-27112,30786,-26614,31088,-25980,31383,-25743,31949,-25958],[-54053,5808,-54449,4485,-53992,3589,-54402,2462,-55957,2521,-55964,1856,-56706,2037,-57304,3377,-58031,4002,-57880,4881,-57307,5049,-56969,5993,-55896,5700,-55828,5962,-54355,5910,-54053,5808],[35268,5492,33489,3756,32136,3520,31153,3785,30840,3490,29551,4636,28078,4424,26361,6636,24208,8370,25022,10236,25857,10406,26552,9526,27880,9602,28050,9328,28845,9326,30005,10278,31153,9771,32420,11088,32071,12007,33198,12217,33129,10746,33907,10182,34101,8677,33281,8438,33000,7899,34710,6660,35268,5492],[34080,9462,33907,10182,33129,10746,33198,12217,32723,12224,32071,12007,32420,11088,31153,9771,30005,10278,28845,9326,26660,9484,25800,10420,25065,10293,24532,8887,23539,8816,23647,9823,22858,10920,22351,12661,21825,12790,22934,15533,23971,15722,23982,19996,24979,20003,24979,21996,36870,21998,37471,18821,38609,18005,37010,17059,36125,12757,35113,11816,34933,10865,34343,10658,34080,9462],[79984,9813,80711,9366,81874,7288,81636,6426,80725,5979,80095,6153,79858,6830,79714,8182,80085,9578,80427,9481,79984,9813],[2371,39573,3461,39698,3073,39302,2371,39573],[-1795,43408,-41,42689,3213,42430,3249,41944,715,40823,-326,39519,200,38759,-520,38318,-722,37630,-1640,37387,-2111,36776,-4369,36719,-5625,36026,-6385,36637,-6215,36913,-7407,37179,-6997,39057,-7537,39661,-6975,39799,-6928,41009,-6212,41533,-6619,41942,-8851,41927,-8728,42411,-9178,43173,-7699,43765,-1795,43408],[126633,37781,127090,38285,128375,38623,129419,37059,129563,35948,129214,35182,127713,34955,127324,34464,127249,34755,126532,34314,126291,35155,126752,35872,126489,36695,126161,36773,126975,36939,126633,37781],[29364,-22194,31286,-22402,31952,-24329,31949,-25958,31207,-25843,30807,-26786,31743,-27310,31995,-26817,32885,-26850,32377,-28498,30289,-30970,27859,-33055,25573,-34035,22552,-34009,20022,-34785,18751,-34082,18463,-34346,17851,-32827,18326,-32504,18211,-31742,16447,-28617,16875,-28128,17358,-28270,17448,-28699,19248,-28902,19982,-28451,19982,-24777,20792,-25916,20684,-26822,21696,-26841,23056,-25312,25443,-25715,27085,-23578,29364,-22194],[41532,-1695,40977,-871,40977,2842,42025,4138,43584,4854,44941,4912,47979,7997,48937,9451,48937,11259,50791,11984,51256,11831,51032,10444,51194,10554,51385,10387,50932,10335,50824,9429,47976,4497,46050,2474,43469,622,41532,-1695],[48937,11259,48937,9451,47979,7997,46979,7997,44023,8986,42655,10601,43245,11500,44387,10431,48937,11259],[159750,-9273,160355,-9422,160819,-9863,159854,-9792,159750,-9273],[22538,49072,22110,48393,20490,48527,18726,47788,17635,47810,16864,48387,17134,48841,19442,49598,19802,49192,21350,49428,22538,49072],[16515,46499,15637,46201,15241,45442,13614,45477,13876,45614,13380,46262,16094,46864,16515,46499],[-10284,8484,-11508,6906,-12883,7856,-13272,8429,-12894,8630,-13182,8576,-13293,9049,-12429,9898,-11274,9997,-10690,9314,-10712,8335,-10284,8484],[22642,44651,22369,43781,22941,43097,22466,42842,22423,42330,21562,42248,21753,42670,20799,43262,20346,42828,19219,43449,19496,43642,19244,43965,19582,44043,19118,44361,19348,44882,18996,44904,19399,45213,18841,45836,20209,46126,21490,45147,21361,44826,22642,44651],[-12282,14809,-11389,12404,-15198,12680,-16713,12354,-16443,12609,-16767,12628,-16648,13154,-15151,13557,-13826,13408,-15108,13812,-16562,13587,-16620,14040,-17534,14755,-16843,15295,-16238,16531,-14960,16678,-13506,16135,-12282,14809],[51979,18996,49041,18581,48174,18157,47144,16947,46727,17265,43418,17517,42799,16371,40758,19755,39275,20973,39062,22593,38465,23713,37543,24291,35181,28035,34623,28065,34951,29353,36067,29200,36755,29867,37471,29995,37979,30500,36960,31492,39145,32125,40369,31940,42075,31080,44689,29202,47432,28990,47670,28534,48444,28542,48797,27725,50150,26662,50032,26110,50557,25086,51410,24570,52555,22933,55187,22704,55640,22001,54978,19996,51979,18996],[29576,-1388,30509,-1067,30829,-2338,29929,-2340,29698,-2794,28921,-2681,29576,-1388],[130687,42302,130424,42727,131068,42902,131259,43378,130982,44845,131853,45328,133113,45132,134168,47302,134751,47715,134665,48255,130960,47709,130554,48860,127551,49801,126050,52739,123609,53546,120985,53284,120095,52787,120657,52567,120682,51973,119163,50405,119260,50067,117874,49513,114296,50274,112805,49524,110710,49143,108615,49322,107916,49947,106710,50312,103305,50201,102290,50584,102113,51353,98895,52117,97836,51051,98171,50180,97361,49741,94614,50024,94251,50557,92354,50864,87418,49077,86676,49777,85233,49616,83357,50994,81467,50741,80736,51293,79987,50775,77860,53270,76485,54023,76837,54442,73407,53447,73713,54042,71092,54213,70739,55304,68978,55390,65087,54341,61231,54020,60979,53622,61534,53523,61199,53287,62084,53006,61048,52973,60774,52676,60994,52338,60029,51933,61555,51324,60943,50695,60058,50850,59525,50492,57840,51091,56490,51020,55687,50583,54643,51011,54557,50536,53336,51482,50795,51730,48624,50612,48761,49928,47429,50359,46889,49697,47033,49150,46662,48413,47292,47741,48167,47709,48959,46774,48541,46605,49247,46291,47465,45680,46716,44560,47461,43555,47648,43885,47465,43034,48573,41845,47522,41229,45639,42205,45654,42517,43825,42571,42759,43170,39977,43420,36650,45126,36794,45409,37647,45378,37932,46001,38493,46090,37766,46637,39271,47045,38202,47321,38821,47836,39779,47888,39959,48268,39645,48591,40005,48822,39685,49008,40081,49577,38047,49919,37424,50411,35592,50369,35311,51044,34213,51256,34397,51780,33734,52345,31765,52102,31257,53016,32708,53419,31754,53810,30800,54784,30908,55570,28284,56056,27639,56846,27830,57294,27351,57528,27780,57870,27434,58787,28150,59374,28057,59782,30174,59957,28514,60677,27798,60537,31538,62922,29990,63735,30527,64077,29605,64969,29623,65040,29720,65080,29810,65108,29828,65146,29716,65625,30087,65786,29065,66892,29986,67668,28687,68189,28471,68488,28773,68840,28413,68904,28564,68929,28690,68962,28899,69010,29119,69050,29389,69298,29994,69392,30159,69630,31985,69953,33007,69722,32093,69632,32377,69479,33453,69429,33140,69069,35858,69193,36618,69003,37730,68693,38429,68356,39811,68151,40967,67713,41359,67210,41190,66826,38655,66069,34483,66550,32931,67087,31895,67161,34692,65951,34407,65396,34670,65168,34803,64986,35034,64441,37442,63813,38061,64090,36578,64792,36535,64939,36787,64988,36884,65172,37140,65195,37529,65108,38011,64879,39757,64576,40445,64778,40283,64998,40142,65063,39797,65349,39818,65597,42212,66519,44106,66009,44430,66937,43782,67255,44203,68253,43332,68673,45891,68479,46691,67849,44901,67413,46493,66800,47655,66976,47875,67585,48753,67896,51994,68538,52397,68352,52724,68484,52343,68607,53801,68996,54492,68993,53797,68908,53930,68436,53261,68267,54863,68201,55417,68568,57127,68554,58175,68890,58236,68833,58355,68916,58920,69003,59057,69007,59060,68972,59111,68896,59370,68738,59100,68444,59726,68352,59896,68706,60932,68986,60857,69146,60169,69590,60911,69847,64190,69535,64896,69248,65033,69271,65735,69132,65814,69076,66084,69036,66365,68962,66415,68948,67002,68873,68503,68349,69140,68951,68543,68967,68356,69068,68118,69236,68006,69481,67625,69585,66898,69554,67286,70739,66638,71081,68269,71682,69392,72956,71499,72915,72813,72691,71866,71458,72705,70963,72471,70276,72600,69793,72528,69154,72528,69080,72579,68969,73590,68482,73068,67767,71365,66962,71538,66682,69014,66788,72067,66253,74771,67766,74393,68420,75124,68861,76459,68979,77237,68470,77176,67778,78922,67588,77590,67752,77997,68260,77651,68903,77467,68904,77327,68958,76647,69118,76002,69236,73777,69198,73579,69804,74343,70578,73086,71444,74991,72145,74785,72812,75603,72581,75279,71430,75732,71265,78321,70930,79015,70949,76031,71911,78187,71908,77410,72107,78483,72395,83105,71720,82324,71260,82162,70599,83011,70896,82684,70218,83080,70094,83735,70547,83152,71104,83533,71684,80826,72487,80581,73569,86892,73887,85794,73439,85819,73328,86676,73107,85909,73390,87573,73810,86003,74315,87231,74364,85791,74645,87468,75013,87007,75170,94157,75959,92858,75980,93261,76098,96497,75892,98661,76242,99770,76029,99539,75798,99852,75930,99824,76137,98805,76480,101598,76439,100929,76557,100907,76900,104014,77730,106059,77390,104201,77102,107430,76926,106415,76512,111113,76723,113857,75921,113569,75569,112453,75831,113727,75451,112924,75015,105144,72777,110869,73730,109666,73800,110260,74017,112147,73710,113032,73914,113489,73347,113158,72769,113666,72635,113216,72805,113885,73345,113511,73505,114062,73585,118450,73590,118936,73480,118429,73246,119750,72979,122536,72878,123623,73194,123415,73637,124541,73751,129099,73112,128599,72895,129250,72704,128419,72534,129283,72437,129283,72092,127727,72413,128912,71755,129211,71916,129459,71739,128843,71663,129761,71119,131022,70746,132652,71927,133689,71434,136090,71619,137941,71133,138232,71597,139986,71491,139359,71951,140187,72191,139140,72329,141080,72586,140806,72890,146253,72442,144295,72192,146833,72295,146113,71946,145760,72225,145756,71941,145065,71927,145188,71696,146073,71809,147261,72328,149500,72165,150015,71895,148924,71715,152510,70835,158702,70935,159912,70507,159833,69784,160909,69606,161035,69099,161139,69038,161309,68982,161341,68904,160855,68538,161564,68904,161564,69064,161481,69201,161535,69380,163202,69715,167857,69729,168303,69271,169311,69080,169416,68920,169610,68786,170539,68826,170996,69045,170996,69135,170161,69627,170485,70107,175921,69896,179867,69012,-180000,68984,-175345,67679,-175374,67358,-174848,67349,-174924,66623,-174064,66229,-173776,66434,-174550,67090,-171796,66932,-169729,66057,-170665,65622,-171450,65793,-171169,65502,-172782,65681,-172231,65455,-172663,65248,-172285,65205,-172224,65129,-172213,65049,-173066,64847,-172379,64432,-173156,64280,-175442,64816,-175853,65010,-175860,65054,-175831,65106,-175856,65233,-176094,65471,-178412,65495,-178938,66033,-178528,66401,-179683,66184,-179352,65517,-180000,65068,179827,65035,178520,64603,177750,64717,177178,65014,176882,65082,176342,65047,176450,65026,176645,65007,177037,65000,177224,64861,176062,64960,174550,64684,176058,64905,176350,64705,176141,64585,177386,64774,177689,64304,178229,64365,178693,63842,178466,63575,179572,62773,179122,62320,177023,62778,177160,62561,172858,61469,170608,60434,170352,59966,169225,60596,168462,60592,166273,59856,166352,60485,164955,59844,163494,59888,161960,58077,162392,57718,163227,57790,162763,57244,163335,56233,162839,56065,162630,56232,163037,56521,162673,56490,162086,56089,161723,55495,162104,54752,160074,54190,160023,53129,158472,53032,158105,51810,156747,50970,155563,55199,156024,56752,156848,57290,156873,57804,158274,58009,162068,60466,163710,60917,164207,62292,165398,62493,163332,62551,163087,61570,162392,61662,160175,60639,160380,61025,159789,60957,160308,61894,157086,61676,154292,59834,154148,59528,155160,59190,151326,58875,151121,59082,152262,59224,149641,59771,148726,59257,146538,59457,146048,59171,143870,59412,142329,59153,135212,54841,136796,54621,136803,53782,137156,53822,137142,54183,137667,54284,137340,54100,137836,53947,137253,53546,138528,53959,138452,53537,138657,54298,139708,54277,141375,53292,140839,53088,141487,52178,140522,50800,140112,48423,135133,43526,133160,42698,131940,43302,131158,42626,130708,42656,130687,42302],[46799,80756,48685,80633,44905,80612,46799,80756],[50280,80928,51702,80688,48386,80096,46644,80301,50280,80928],[67765,76237,61357,75315,58535,74499,58618,74227,56634,73305,54301,73350,53761,73767,56137,74496,55583,74628,56497,74958,55810,75124,58880,75855,67535,77008,68942,76708,67765,76237],[53250,73184,56429,73201,55403,72548,55298,71935,57624,70729,53722,70814,53383,70873,54157,71125,53412,71531,51814,71491,51439,71777,52624,72302,52915,72670,52552,72769,53369,72916,53250,73184],[96526,81075,97858,80699,97113,80614,97419,80324,97174,80240,93873,80010,91526,80358,93358,81032,96526,81075],[94989,80096,98016,80023,97653,79761,98596,80053,99946,79850,99680,79324,99042,79293,99928,78961,97556,78827,93070,79496,94989,80096],[102884,79254,102412,78836,103802,79148,105342,78595,99287,78037,101591,79350,102884,79254],[138207,76116,140817,75631,141487,76137,145360,75531,144021,75045,142819,75269,142941,75713,142308,75692,142200,75394,143128,74970,139680,74965,139100,74656,136947,75326,138207,76116],[146437,75558,148431,75414,150822,75156,149050,74772,146149,75199,146437,75558],[142761,54393,143326,52963,143190,51945,144712,48640,144050,49249,143103,49199,142556,47737,143582,46361,143431,46029,143283,46559,142578,46701,142077,45916,141829,46451,142182,48013,141865,48749,142207,51223,141660,52273,141825,53339,142527,53447,142707,53895,142336,54280,142761,54393],[-180000,71538,-177498,71218,-177822,71067,-178528,71015,-179158,70941,-179417,70920,-180000,70993,179881,70975,178794,70823,178650,71001,178628,71047,178682,71106,179885,71524,-180000,71538],[58049,81119,58931,80832,57210,81016,58049,81119],[50266,69186,48912,68743,48278,69040,48955,69508,50266,69186],[65436,80931,62520,80822,64576,81199,65436,80931],[57955,80122,57012,80468,59255,80343,58398,80319,57955,80122],[62167,80834,61051,80419,59287,80572,59716,80836,62167,80834],[55468,81312,58564,81419,57451,81136,55468,81312],[54719,81115,56472,80999,57692,80792,54067,80813,54719,81115],[93804,79905,92152,79685,91072,79982,93804,79905],[142185,73895,143492,73246,139687,73425,141084,73866,142185,73895],[169200,69580,168347,69665,167789,69837,169419,69856,169200,69580],[148813,45510,147657,44977,146898,44404,147924,45383,148813,45510],[113389,74401,112784,74095,111502,74354,112085,74550,113389,74401],[71632,73225,69922,73085,70350,73477,71632,73225],[60450,69936,59636,69720,58474,70267,59050,70460,60450,69936],[20958,55278,20594,54982,21188,54935,21390,55275,22567,55060,22765,54357,19604,54459,20958,55278],[33594,46097,34688,45977,35459,45316,36575,45394,36395,45066,35473,45099,33756,44399,33450,44553,33554,45097,32507,45404,33594,46097],[28212,45451,29706,45260,29558,44843,28892,44918,28586,43743,27088,44168,25497,43672,22920,43835,22495,44435,22722,44605,21361,44826,21490,45147,20241,46109,21123,46282,21998,47505,23139,48088,24892,47718,26714,48263,28071,46979,28212,45451],[51266,24607,50856,24680,50755,25400,51263,26154,51608,25053,51266,24607],[-8779,41941,-6619,41942,-6212,41533,-6928,41009,-6975,39799,-7537,39661,-6997,39057,-7342,38457,-6957,38187,-7443,37727,-7407,37179,-7835,37005,-8998,37033,-8667,38424,-9250,38656,-9020,38746,-8793,39078,-9473,38731,-8685,40753,-8779,41941],[23654,52041,24090,50530,22650,49539,22808,49020,21638,49412,18967,49397,17703,50307,16879,50426,16638,50102,16281,50655,14809,50859,15018,51253,14618,52529,14128,52878,14413,53216,14258,53730,14557,53824,14197,53919,18085,54836,18978,54350,22894,54391,23452,54143,23888,53027,23902,52704,23175,52287,23654,52041],[120599,18508,122266,18460,122151,17664,122518,17125,121391,15324,121766,14168,122212,13930,122626,14317,123101,13750,123321,14062,123814,13837,123548,13646,124142,13036,124059,12568,122594,13908,122601,13194,121777,13937,121345,13649,120635,13805,120941,14646,120585,14882,120437,14453,120081,14850,119771,16255,120369,16109,120599,18508],[117313,8439,119224,10477,119552,11314,119689,10500,117313,8439],[121917,11854,123159,11536,123119,11286,121953,10444,121917,11854],[123130,9064,122399,9823,123256,10995,123566,10781,123130,9064],[124329,11535,125027,11212,125269,10307,124988,10368,125027,10033,124329,11535],[125240,12528,125535,12191,125737,11050,125035,11342,124293,12569,125240,12528],[120340,13413,121521,13132,121237,12219,120340,13413],[126007,9321,126583,7248,126190,6309,125690,7262,125380,6689,125668,5979,125348,5599,125233,6070,124927,5875,124077,6405,124207,7396,123667,7818,123389,7408,122615,7762,122144,6950,121903,7075,122245,7945,123436,8703,123850,8432,123800,8049,124869,8972,125499,9014,125470,9757,126007,9321],[123371,9450,123386,9967,124037,11274,124005,10399,123371,9450],[-69965,-4235,-70800,-4173,-72888,-5122,-73137,-6466,-74001,-7556,-72975,-8994,-73209,-9412,-72381,-9511,-72183,-10004,-71239,-9966,-70541,-9438,-70642,-11011,-69580,-10952,-68687,-12502,-69421,-15641,-68842,-16339,-69626,-17200,-69925,-18207,-70419,-18345,-71531,-17295,-75106,-15412,-75934,-14634,-76377,-13863,-76225,-13372,-77633,-11289,-78763,-8617,-79995,-6770,-81143,-6056,-80880,-5634,-81337,-4669,-80326,-3388,-80477,-4430,-79638,-4456,-79033,-4970,-78346,-3397,-76679,-2563,-75570,-1531,-75261,-590,-75628,-123,-75225,-41,-73666,-1249,-72942,-2393,-70969,-2208,-70095,-2659,-70735,-3782,-69965,-4235],[-58178,-19818,-57829,-20998,-57955,-22109,-55849,-22307,-55417,-23951,-54244,-24046,-54755,-26532,-55716,-27414,-58603,-27314,-57646,-25328,-61033,-23755,-62650,-22234,-61757,-19646,-59089,-19286,-58178,-19818],[152967,-4756,152280,-3582,150746,-2739,150825,-2572,152031,-3251,153018,-4105,152967,-4756],[151592,-4201,152406,-4341,152078,-5459,150473,-6263,149652,-6291,148338,-5669,149832,-5523,150091,-5011,150185,-5523,150735,-5511,151671,-4883,151592,-4201],[140976,-9119,141004,-2610,144478,-3826,145767,-4824,145746,-5402,147567,-6056,147844,-6662,146955,-6834,147189,-7377,148125,-8103,148582,-9051,149198,-9032,149263,-9497,150012,-9688,149875,-10013,150851,-10237,150321,-10655,147769,-10070,146034,-8077,143654,-7461,143942,-7945,143614,-8200,142207,-8195,143110,-8475,143366,-8961,142646,-9329,140976,-9119],[155959,-6686,155343,-6721,154728,-5445,155095,-5621,155959,-6686],[-77374,8658,-77197,7972,-77899,7229,-78421,8061,-78141,8386,-77759,8134,-78101,8497,-78411,8356,-79087,8997,-80459,8214,-80013,7500,-80668,7226,-81064,7899,-81269,7625,-81726,8137,-82680,8321,-82878,8071,-83026,8337,-82803,9592,-81355,8781,-79113,9536,-77374,8658],[76765,35662,77050,35110,76596,34736,73961,34653,73903,34075,74253,33946,74004,33190,75333,32280,74555,31818,74634,31035,71869,27962,70797,27709,70404,28025,69536,27122,69508,26742,70149,26506,70102,25910,70649,25667,71045,24400,68780,24313,68114,23753,67502,23940,67171,24756,66703,24860,66700,25226,66325,25601,64658,25185,61566,25187,61843,26226,63157,26650,63301,27152,62761,27251,62758,28244,61890,28546,60842,29858,64100,29391,66232,29865,66347,30803,66829,31264,69281,31936,69500,33019,70285,33368,69889,34007,71052,34049,70966,34530,71621,35182,71185,36042,72157,36701,75145,36974,75883,36601,76146,35828,76765,35662],[53084,16649,51979,18996,54978,19996,55640,22001,55201,23034,55468,23942,55986,24063,55795,24869,56389,24980,57124,23980,58772,23517,59798,22220,58474,20407,58171,20590,57862,20244,57811,19017,56825,18753,56382,17987,55478,17843,55064,17040,53084,16649],[21595,69274,20115,69021,20349,68849,19971,68356,18304,68555,17916,67965,16785,67896,16126,67425,16404,67055,15486,66306,14542,66130,14481,65302,13650,64582,14078,64464,14064,64096,12793,64000,12174,63596,12156,61721,12879,61353,12296,61002,12487,60106,11680,59592,11644,58926,10834,59184,10597,59764,10179,59009,9556,59113,8167,58145,7004,58025,5517,58726,5611,59013,6100,58870,6363,59000,5888,59098,6403,59561,5171,59162,5305,59643,6215,59818,5729,59863,6997,60512,5146,59639,5207,60087,5690,60124,5135,60445,5647,60688,5117,60636,5009,61039,7040,60953,7605,61210,5107,61188,5002,61434,5337,61485,4930,61879,6017,61787,6730,61870,5143,62160,8095,62731,6734,62721,7573,63099,8624,62846,8159,63162,8674,63623,10021,63391,10759,63462,11457,64004,10057,63512,9567,63707,11490,64976,12508,65099,12915,65339,12134,65280,13034,65957,12786,66101,14035,66297,13120,66231,13210,66641,14110,67120,15417,67203,14442,67271,14964,67575,15594,67349,15691,67521,14798,67809,16008,68229,16314,67882,16206,68318,17552,68427,16515,68533,18261,69470,18859,69314,18614,69491,19687,69805,19640,69423,20324,69946,20108,69342,20738,69521,20623,69915,21976,69835,21357,70234,22686,70375,23355,69984,24658,71001,25767,70854,25044,70109,26505,70913,26584,70409,26988,70512,27596,71092,28392,70975,27898,70679,28273,70668,28194,70248,28831,70864,30962,70343,28780,70146,30923,69653,28964,69022,29335,69474,29140,69672,27747,70064,26073,69691,25749,68989,24943,68594,22412,68720,21595,69274],[18063,69602,19608,70019,18783,69580,18063,69602],[17001,69363,18078,69396,16810,69071,17001,69363],[15759,68561,16548,68717,14258,68191,16130,69274,15759,68561],[21609,78596,23452,78150,23118,77992,24903,77756,22801,77275,22426,77315,22686,77553,21051,77440,21652,77923,20227,78478,21609,78596],[19734,80478,22290,80049,23010,80475,23316,80424,23114,80187,24403,80355,27200,79907,23949,79194,20130,79489,19676,79591,20785,79749,18726,79761,18254,79930,18855,80037,17916,80143,19345,80117,19179,80331,19752,80227,19734,80478],[16245,80049,17833,79799,17667,79386,18398,79605,18679,79261,21390,78741,19150,78379,16699,76579,13995,77508,16915,77899,14089,77772,13682,78029,17170,78418,16450,78503,16782,78664,14690,78721,14640,78414,13149,78237,11367,78951,12404,78954,11979,79293,11209,79129,10683,79758,13693,79860,13920,79761,12555,79570,13956,79339,14593,79799,16342,78977,15828,79709,16245,80049],[128375,38623,127090,38285,126633,37781,125769,37986,125359,37724,124693,38128,125553,38686,125168,38806,125362,39526,124639,39614,124387,40104,126903,41781,128149,41387,128044,41988,128923,42038,130082,42974,130687,42302,129758,41712,129707,40857,127526,39696,127396,39208,128375,38623],[13606,13705,14618,12151,14575,11533,13700,10873,11403,6533,10143,6997,9059,6009,8293,4558,7076,4716,6925,4391,6766,4724,6860,4374,6172,4278,5589,4648,5549,5474,5200,5533,5456,5611,4430,6349,3451,6427,3717,6597,2705,6370,2774,9049,3785,10436,3487,11396,3645,12529,4423,13647,5492,13873,6298,13660,6935,13009,7832,13340,9617,12811,10474,13330,12462,13094,13606,13705],[13606,13705,12462,13094,10474,13330,9617,12811,7832,13340,6935,13009,6298,13660,4664,13732,3645,12529,3595,11696,2806,12384,2389,11897,2104,12701,1006,13024,1201,13357,164,14498,229,14963,1301,15272,3505,15356,4181,16581,4228,19144,5837,19479,7483,20873,11968,23518,13480,23180,14215,22619,14978,22996,15183,21524,15964,20347,15475,16908,13448,14380,13606,13705],[-83159,14993,-83415,14826,-83188,14340,-83512,12411,-83595,12713,-83753,12502,-83713,10786,-85744,11062,-87666,12904,-86961,13054,-86734,13764,-85733,13859,-84862,14810,-83159,14993],[173117,-41280,173948,-40924,173797,-41271,174370,-41104,174215,-41851,172526,-43465,173095,-43844,172037,-43702,172181,-43896,171241,-44264,170777,-45872,169099,-46630,166493,-45964,168368,-44082,171040,-42861,172274,-40759,172642,-40518,172944,-40519,172703,-40667,173117,-41280],[173268,-34935,174319,-35247,174722,-36841,175543,-37202,175460,-36476,176108,-37645,177275,-37994,178009,-37554,178535,-37691,177908,-39240,177077,-39223,176843,-40158,175309,-41611,174636,-41290,175212,-40200,173765,-39318,174568,-38842,174928,-37804,174586,-37098,174928,-37086,174474,-36942,174391,-36240,173916,-35909,174056,-36360,173412,-35542,173628,-35318,173315,-35443,172706,-34456,173045,-34430,173268,-34935],[5992,50751,5031,51470,4372,51357,3451,51541,4275,51471,3947,51810,4768,52942,6817,53442,7198,53282,6691,52530,7018,52266,5949,51803,6197,51451,5992,50751],[88109,27870,88055,26430,87288,26360,85193,26766,84091,27492,82734,27520,80052,28870,80614,29955,81856,30362,85996,27910,88109,27870],[20745,-18019,24734,-17517,25260,-17793,23600,-18460,23218,-18000,20976,-18319,20972,-22000,19978,-22000,19982,-28451,19161,-28939,18103,-28871,17448,-28699,17055,-28031,16447,-28617,15288,-27275,14503,-24203,14463,-22449,11778,-18002,11742,-17250,13102,-16967,14017,-17410,18398,-17399,18956,-17804,20745,-18019],[31286,-22402,32431,-21297,32993,-19984,32701,-18941,32949,-16712,30408,-15978,30231,-14990,33201,-14014,33637,-14568,34375,-14426,34555,-15141,34249,-15887,35271,-17118,35167,-16561,35754,-16059,35894,-14893,34562,-13360,34357,-12165,34620,-11620,37374,-11710,40463,-10464,40437,-12983,40844,-14719,40560,-15474,39843,-16436,37511,-17571,36405,-18769,34947,-19812,34649,-19701,35315,-22397,35541,-22302,35491,-24066,34991,-24651,32791,-25644,32885,-26850,32114,-26840,31985,-24461,31286,-22402],[-2972,35406,-1795,34752,-1679,33318,-1064,32469,-1226,32108,-2864,32075,-3767,31690,-3667,30964,-8660,28719,-8793,27120,-11392,26883,-12433,24831,-13891,23692,-14751,21501,-17005,21421,-15900,23845,-14906,24720,-14413,26254,-13578,26735,-12948,27914,-11554,28310,-10201,29381,-9668,30110,-9808,31424,-9247,32573,-6899,33969,-5924,35787,-5279,35903,-4628,35207,-2972,35406],[-8685,27657,-8681,25996,-12015,25996,-12022,23468,-13153,22820,-13016,21334,-16965,21329,-17098,20857,-17005,21421,-14751,21501,-13891,23692,-12433,24831,-12062,25990,-11392,26883,-8793,27120,-8685,27657],[19194,43533,20349,42852,19654,42628,19341,41870,18438,42522,18459,42998,19194,43533],[87814,49163,92354,50864,94251,50557,94614,50024,97361,49741,98171,50180,97836,51051,98895,52117,102113,51353,102290,50584,103305,50201,106710,50312,107916,49947,108615,49322,110710,49143,112805,49524,114296,50274,116351,49978,116683,49824,115617,47874,117352,47652,118497,47984,119897,46732,117439,46586,115682,45458,114559,45390,113587,44746,111898,45064,111401,44368,111934,43711,110401,42774,106772,42288,104982,41595,101494,42538,96386,42720,95349,44277,93516,44944,90878,45196,90662,45526,91029,46565,90330,47656,87979,48555,87814,49163],[26620,48260,27549,48479,29126,47965,29133,47489,30131,46423,28957,46458,28946,46050,28212,45451,28071,46979,26620,48260],[-117129,32533,-114724,32716,-114836,32509,-111041,31325,-108215,31330,-108212,31780,-106444,31768,-104918,30584,-104399,29573,-103258,29001,-102614,29752,-101440,29777,-99507,27548,-99107,26447,-97145,25961,-97844,22510,-97185,20716,-95921,18819,-94460,18166,-92440,18675,-91533,18456,-90741,19352,-90352,21010,-87130,21621,-86773,21150,-87688,19637,-87425,19583,-87803,18357,-88073,18835,-89160,17815,-90989,17817,-90993,17253,-91410,17257,-90446,16073,-91738,16071,-92235,14545,-93167,15448,-93916,16053,-94373,16284,-94002,16019,-94899,16418,-94798,16210,-96512,15652,-103442,18326,-105483,19977,-105670,20385,-105260,20579,-105512,20808,-105209,21491,-105792,22628,-107952,24615,-108280,25082,-108050,25067,-109029,25480,-108885,25733,-109306,25633,-109277,26534,-112161,29020,-113047,31179,-114933,31901,-114551,30023,-112870,28424,-111862,26678,-111571,26707,-110660,24341,-109421,23480,-109824,22923,-112071,24839,-112175,25912,-113155,26947,-113597,26721,-114994,27737,-114069,27676,-114047,28426,-115675,29756,-117129,32533],[-12282,14809,-13408,16059,-14535,16656,-16238,16531,-16537,15838,-16047,18223,-16515,19362,-16209,20229,-16929,21116,-17048,20807,-16965,21329,-13016,21334,-13153,22820,-12022,23468,-12015,25996,-8681,25996,-8685,27285,-4822,24996,-6593,24994,-5359,16283,-5513,15496,-9351,15677,-10950,15151,-11504,15637,-12282,14809],[-11306,12016,-12282,14809,-11504,15637,-10950,15151,-9351,15677,-5513,15496,-5359,16283,-6593,24994,-4822,24996,1147,21102,1755,20331,3130,19850,3256,19013,4228,19144,4181,16581,3505,15356,-668,15069,-2115,14168,-2587,14227,-3303,13281,-4329,13120,-4430,12338,-5287,11828,-5524,10425,-6035,10194,-6262,10724,-7018,10144,-7497,10439,-7990,10163,-8336,10991,-8667,11009,-8397,11366,-9121,12450,-10676,11899,-10932,12205,-11306,12016],[101296,2886,100263,6683,101055,6243,101112,5637,102275,6203,103096,5408,103452,4669,103438,2933,104252,1389,103982,1624,103481,1329,101296,2886],[118547,4379,115837,4334,114512,1452,113623,1237,112478,1560,111808,1011,110505,862,109547,1848,111225,1396,111243,2436,112989,3162,114011,4575,114656,4037,115027,4900,115318,4365,115419,5413,116776,6990,116787,6606,117129,6969,117647,6474,117500,5884,118004,6054,117975,5707,119257,5367,118259,4988,118547,4379],[33637,-14568,32672,-13591,33021,-12631,33511,-12348,33263,-10893,33662,-10553,32975,-9395,33997,-9495,34523,-10030,34958,-11579,34357,-12165,34562,-13360,35894,-14893,35754,-16059,35167,-16561,35271,-17118,34249,-15887,34505,-14597,33637,-14568],[49207,-12080,50406,-15629,50186,-15958,49664,-15521,49841,-16486,49362,-18337,47177,-24788,45114,-25543,44034,-24996,43263,-22383,44405,-19922,43980,-17392,44477,-16217,46399,-15925,47353,-14766,47479,-15009,47965,-14672,47940,-13662,48797,-13268,48786,-12471,49207,-12080],[21562,42248,22797,42026,22930,41356,20742,40906,20554,41863,21562,42248],[6118,50121,6489,49798,6345,49452,5791,49537,6118,50121],[22765,54357,22567,55060,21235,55265,21048,56070,22084,56407,24842,56410,26595,55667,26458,55343,26775,55273,25861,54919,25681,54140,23560,53919,22765,54357],[9520,30230,10215,30783,10276,31684,11504,32414,11504,33183,15176,32391,15705,31426,19125,30266,20112,30964,20032,32108,21062,32776,22189,32919,23089,32618,23287,32214,24950,31954,25152,31655,24702,30202,24979,29181,24979,20003,23982,19996,23982,19496,15982,23445,14215,22619,13480,23180,11968,23518,11508,24315,10327,24530,9423,26147,9895,26848,9520,30230],[-11508,6906,-10284,8484,-9664,8474,-9463,7415,-8890,7262,-8577,7677,-8296,7075,-8602,6507,-7454,5841,-7544,4351,-9131,5054,-11508,6906],[28737,-30102,27754,-30600,27056,-29626,28626,-28581,29392,-29270,28737,-30102],[35977,34629,36384,34658,36585,34221,35109,33084,35977,34629],[26595,55667,24842,56410,22084,56407,21048,56070,21033,56636,21728,57572,22556,57724,23931,57009,24381,57251,24324,57870,25281,58049,27830,57294,27639,56846,28147,56143,26595,55667],[102128,22379,102948,21682,103103,20892,104583,20647,104367,20442,104928,20018,103892,19305,105148,18651,106656,16493,107398,16043,107168,15802,107654,15255,107416,14562,106224,14475,106066,13922,105245,14201,105641,15656,104820,16467,104741,17461,103949,18319,103287,18409,102660,17817,102102,18211,100907,17585,101213,19548,100421,19645,100540,20133,100115,20258,100184,20590,101138,21567,101249,21197,101800,21213,101523,22254,102128,22379],[70516,39950,71693,40153,73137,40811,71664,41541,71394,41123,70177,41540,71229,42163,70894,42340,71423,42783,73493,42409,73558,43003,74209,43241,75365,42837,79127,42776,80247,42061,78123,41076,76909,41024,76319,40352,74836,40482,73993,40043,73716,39462,72229,39208,71470,39604,69299,39524,69529,40097,70516,39950],[48444,28542,47670,28534,47432,28990,46532,29096,47148,30001,47753,30077,48145,29572,47724,29393,48444,28542],[20065,42547,20799,43262,21753,42651,20580,41866,20065,42547],[33903,-1003,33943,174,34980,1773,33975,4221,35268,5492,35747,5344,36024,4467,36906,4412,38087,3648,39494,3455,40765,4273,41885,3978,40963,2815,40977,-871,41532,-1695,40221,-2688,39375,-4626,37799,-3674,37644,-3046,33903,-1003],[71761,42821,69155,41425,68413,40620,67934,41196,66710,41179,66498,41995,66008,42005,66102,42991,65803,42876,64907,43715,61991,43493,61008,44394,58556,45555,55975,44994,55979,41323,55435,41297,54121,42335,52494,41781,52598,42760,51295,43173,50831,44192,50255,44461,51544,44531,51011,44921,51418,45357,53200,45331,52775,45572,53070,46855,51176,47111,49232,46336,48584,46578,48959,46774,48167,47709,47292,47741,46662,48413,47033,49150,46824,49503,47504,50402,48761,49928,48624,50612,50795,51730,53336,51482,54557,50536,54643,51011,55687,50583,56490,51020,57840,51091,59525,50492,60058,50850,60943,50695,61555,51324,60029,51933,60994,52338,60774,52676,61048,52973,62084,53006,61199,53287,61534,53523,60979,53622,61231,54020,65087,54341,68978,55390,70739,55304,71092,54213,73713,54042,73407,53447,76837,54442,76485,54023,77860,53270,79987,50775,80736,51293,81467,50741,83357,50994,85233,49616,86676,49777,87324,49086,85751,48385,85485,47064,84786,46831,83029,47185,82317,45595,82522,45126,81690,45349,79872,44883,80481,44715,80355,44097,80787,43161,80203,42734,80211,42191,79127,42776,75365,42837,74209,43241,73558,43003,73493,42409,71761,42821],[35786,32735,36819,32318,38774,33372,39293,32243,36960,31492,37979,30500,36017,29190,34951,29353,35786,32735],[143823,44118,144716,43928,145371,44328,145141,43663,145342,43302,145832,43385,143971,42882,143236,42000,141850,42580,140479,42559,140328,42293,141152,41805,140036,41474,139860,42581,140432,42955,140392,43303,141375,43279,141667,45401,141937,45510,143823,44118],[130716,33927,131695,33603,131536,33275,132008,32919,131338,31405,130687,31014,130777,31707,130590,31179,130147,31408,130546,32832,130237,33177,130341,32702,129769,32572,129679,33059,129992,32851,129581,33236,130716,33927],[134359,34257,134740,33820,134182,33247,133632,33511,132804,32752,132411,33431,132033,33341,132937,34096,134359,34257],[141228,41373,141976,39429,141469,38404,140961,38149,141001,37115,140572,36231,140875,35724,140356,35181,139798,34957,140097,35585,139834,35658,138898,34629,138718,35123,138189,34596,137062,34584,137275,34773,136911,34709,136803,35051,136533,34679,136854,34325,135694,33486,135129,34007,135417,34618,134740,34766,132314,34325,132145,33839,130917,33976,131004,34393,132922,35511,135903,35606,136843,37382,137322,37523,136900,37118,137246,36754,138319,37219,139802,38882,139968,40673,140385,41229,141120,40882,141246,41206,140803,41253,141228,41373],[-77262,18458,-76351,18152,-76211,17913,-77205,17715,-78339,18288,-77262,18458],[6791,45741,7789,45921,8422,46446,8955,45829,9304,46496,10082,46229,10453,46866,12170,47083,12390,46703,13700,46520,13380,46262,13876,45614,12274,45446,12397,44224,13563,43571,14542,42245,16166,41896,15900,41512,17955,40654,18394,39904,16929,40458,16522,39748,17174,38998,15723,37939,16209,38941,15694,39989,11140,42390,10046,44020,8764,44421,7493,43767,7637,44165,6899,44336,6993,44828,6633,45069,7148,45381,6791,45741],[15576,38220,15100,37458,15111,36688,12436,37819,12735,38182,15576,38220],[9632,40882,9563,39167,8649,38927,8203,40871,9229,41257,9632,40882],[35869,33433,35552,32396,35192,32535,34955,32160,35203,31750,34879,31368,35451,31480,34904,29478,34245,31209,35109,33084,35869,33433],[35552,32396,35451,31480,34879,31368,35203,31750,35066,32460,35552,32396],[-6961,55239,-8145,54454,-6176,54053,-6028,52928,-6323,52247,-9297,51497,-10122,51600,-9599,51874,-10341,51799,-9909,52122,-10356,52207,-8782,52680,-9916,52570,-8930,53207,-10093,53412,-9578,53805,-10057,54258,-8545,54242,-8134,54641,-8764,54681,-8275,55147,-6961,55239],[41294,36384,42774,37372,44113,37302,44282,36978,44732,37165,45362,36016,46273,35773,45398,33971,46111,32957,47371,32424,47828,31794,47681,31002,48012,30990,48015,30466,48545,29962,47223,30042,46532,29096,44718,29193,42075,31080,40369,31940,39145,32125,38774,33372,40988,34429,41294,36384],[53916,37344,55381,38050,57192,38217,59302,37510,60342,36637,61170,36573,61278,35514,60486,33712,60918,33505,60562,33137,60821,31495,61660,31382,61811,30914,60842,29858,61890,28546,62750,28252,62761,27251,63305,27124,63157,26650,61843,26226,61588,25202,57336,25791,56983,26905,56357,27200,54758,26506,53707,26726,51277,28131,50071,30198,49556,30028,49002,30506,48869,30063,48433,30037,48012,30990,47681,31002,47828,31794,47371,32424,46111,32957,45398,33971,46273,35773,45362,36016,45053,36472,44210,37908,44451,38335,44023,39377,44588,39769,46169,38870,47997,39684,48321,39399,47997,38854,48869,38436,49081,37668,51119,36743,53970,36818,53916,37344],[97080,1426,97934,975,97822,565,97080,1426],[116402,-8204,116585,-8886,115858,-8789,116402,-8204],[114469,-8166,115703,-8407,115145,-8850,114469,-8166],[106044,-1669,106365,-2464,106818,-2574,106667,-3072,105998,-2826,105785,-2182,105134,-2043,105461,-1574,106044,-1669],[123181,-4551,123188,-5332,122644,-5664,122853,-4619,123181,-4551],[108215,-2697,107614,-3209,107668,-2567,108215,-2697],[95226,5565,97548,5205,98308,4092,99734,3183,100526,2190,100889,1948,101048,2257,103031,579,102549,216,103337,514,103672,289,103438,-576,104381,-1074,104846,-2093,104651,-2595,105396,-2379,106044,-3107,105749,-5818,104640,-5520,104601,-5905,101577,-3168,100310,-827,99158,351,98596,1865,97700,2358,96969,3575,95579,4662,95226,5565],[122785,-8612,121035,-8935,119807,-8698,120610,-8240,122324,-8629,122918,-8105,122785,-8612],[120013,-9376,120556,-9719,120805,-10108,120254,-10242,118958,-9520,120013,-9376],[117755,-8150,118925,-8297,119131,-8669,116787,-9006,117165,-8367,117968,-8728,118234,-8593,117755,-8150],[124891,995,123753,306,120578,528,120193,268,120063,-555,120668,-1371,121575,-829,123433,-779,121355,-1878,122291,-2907,122252,-3621,122871,-4391,121589,-4759,121618,-4093,120891,-3520,121053,-2751,120653,-2668,120261,-2949,120430,-5591,119559,-5612,119624,-4034,119469,-3513,118922,-3484,118785,-2721,119509,-907,119843,-862,119721,-88,120268,971,120603,855,121082,1327,123847,837,125110,1686,124891,995],[106073,-5914,108330,-6285,108676,-6791,110426,-6947,110836,-6424,112539,-6926,113014,-7657,114411,-7792,114584,-8770,113252,-8287,107916,-7725,105256,-6836,106073,-5914],[109630,2028,110505,862,111808,1011,112478,1560,113623,1237,114512,1452,115455,3035,115678,4193,117100,4337,117777,3690,117057,3622,118065,2318,117788,2027,118987,981,117910,1100,117561,-770,116740,-1044,116276,-1786,116564,-2300,116258,-3126,114695,-4169,114343,-3235,113705,-3456,113036,-2933,111859,-3551,111697,-2890,110257,-2966,109983,-1275,109259,-807,108946,357,109076,1495,109630,2028],[127731,848,128689,1572,128260,733,128901,216,127886,297,128426,-893,127691,-242,127429,1139,128037,2198,127731,848],[128199,-2866,130572,-3131,130806,-3859,129844,-3327,128516,-3449,128131,-3157,127904,-3496,128199,-2866],[126860,-3088,127231,-3633,126687,-3824,126057,-3421,126089,-3105,126860,-3088],[124923,-8943,124963,-9665,123645,-10311,123710,-9615,124923,-8943],[134571,-5428,134715,-6296,134442,-6334,134204,-5707,134571,-5428],[138535,-8273,137649,-8386,138081,-7567,138769,-7391,138988,-7697,138535,-8273],[140972,-2610,140976,-9119,139982,-8167,140115,-7924,138891,-8238,139089,-7587,138747,-7251,138866,-7202,139064,-7226,139176,-7190,138600,-6936,138866,-6858,138340,-5676,137278,-4945,133974,-3819,133678,-3480,133840,-3055,133401,-3898,132915,-4056,132753,-3294,131972,-2789,133192,-2438,133700,-2624,133923,-2102,132307,-2242,131929,-1560,131000,-1385,131256,-855,132393,-355,133974,-744,134193,-2308,135252,-3369,137808,-1484,140972,-2610],[114073,-6961,113126,-7225,112726,-7074,114073,-6961],[68165,23857,68723,23964,68780,24313,71045,24400,70649,25667,70102,25910,70149,26506,69508,26742,69536,27122,70404,28025,70797,27709,71869,27962,74634,31035,74555,31818,75325,32216,74004,33190,74253,33946,73903,34075,73961,34653,75711,34504,77799,35497,78328,34606,78969,34302,78727,34014,79221,32500,78389,32519,78742,31323,79105,31403,81010,30164,80401,29730,80070,28830,82734,27520,84091,27492,85240,26751,87994,26383,88141,27949,88804,28008,88739,27176,89149,26817,91997,26855,92084,27291,91634,27759,92548,27879,94622,29313,95388,29037,96036,29447,96357,29249,96137,28922,96580,28764,96281,28412,97322,28218,96875,27587,97102,27115,96191,27261,95129,26598,94128,23876,93326,24063,92908,21989,92573,21978,92246,23683,91929,23687,91619,22980,91166,23581,92469,24944,89833,25292,89671,26214,89369,26006,88368,26565,88084,25888,88951,25259,88023,24628,88725,24275,88566,23675,88930,23187,89052,21654,88746,21584,88642,22123,88584,21659,88123,21636,88195,22140,87940,22374,87947,21826,86860,21237,86752,20314,85247,19758,85441,19626,84106,18293,82360,17097,82259,16560,80293,15711,80052,15074,80308,13486,80063,13606,80344,13361,79692,11312,79840,10323,79314,10257,78940,9566,79411,9193,78421,9104,77518,8078,76553,8903,73338,16460,72669,19831,72895,20673,72615,21461,73111,21751,72543,21697,72809,22234,72183,22270,72017,21156,70483,20840,68971,22291,70177,22572,70491,23089,69238,22848,68417,23572,68777,23852,68233,23596,68165,23857],[92724,11536,92534,11873,93063,13545,92991,12538,92724,11536],[-15543,66229,-14596,66382,-15115,66102,-14474,65575,-13617,65519,-13570,65068,-14629,64417,-18654,63406,-21152,63945,-22653,63828,-22700,64083,-21462,64379,-22052,64314,-21591,64627,-24025,64863,-21894,65049,-22509,65196,-21843,65448,-24475,65524,-23287,65750,-23834,65849,-23452,66181,-22441,65908,-22948,66214,-22484,66266,-23118,66339,-22891,66441,-21408,66026,-21660,65724,-21130,65267,-20209,66101,-19489,65767,-18844,66184,-18142,65734,-18297,66158,-17552,65964,-16249,66523,-15543,66229],[22131,48406,22876,47947,20662,46145,17808,45791,16094,46864,16677,47536,16422,47675,17066,47708,17149,48006,18726,47788,20490,48527,22131,48406],[-83159,14993,-84984,14753,-85733,13859,-86759,13746,-87058,12991,-87814,13399,-87803,13890,-88483,13854,-89362,14416,-89142,15073,-87702,15911,-84973,15989,-83159,14993],[-71779,19718,-71769,18039,-73885,18041,-74461,18394,-74227,18663,-72377,18574,-72813,19072,-72705,19440,-73317,19855,-71779,19718],[-60742,5202,-61390,5939,-61145,6695,-60353,7004,-60720,7537,-59849,8248,-60018,8549,-58510,7398,-58672,6391,-58297,6879,-57228,6179,-57210,5195,-57880,4881,-58056,4101,-56483,1941,-57318,1964,-58787,1209,-59230,1376,-59993,2690,-59705,4381,-60148,4533,-60140,5238,-60742,5202],[-16713,12354,-13729,12673,-13732,11736,-14683,11509,-15043,10941,-15478,11410,-15072,11597,-15504,11724,-15079,11969,-15943,11786,-16713,12354],[-9517,8346,-10712,8335,-10500,8688,-11205,9977,-12429,9898,-13293,9049,-13689,9927,-14427,10248,-14776,10932,-15050,10835,-14683,11509,-13732,11736,-13729,12673,-11389,12404,-11306,12016,-10932,12205,-10708,11899,-9041,12403,-8397,11366,-8667,11009,-8336,10991,-7987,10278,-8138,9497,-7681,8410,-8210,8483,-8206,7590,-8660,7688,-9117,7215,-9463,7415,-9517,8346],[-92235,14545,-91738,16071,-90446,16073,-91410,17257,-90993,17253,-90989,17817,-89160,17815,-89236,15894,-88228,15729,-89171,15040,-89171,14607,-90096,13736,-92235,14545],[22869,38870,24129,38649,24579,38021,22869,38870],[23852,35535,25792,35123,26322,35314,26167,35019,24799,34934,23593,35257,23852,35535],[26322,41717,26624,41403,26109,40750,25105,40995,23762,40748,24342,40147,23730,40330,23946,39965,22628,40496,22592,40036,23326,39175,22920,39305,23067,39038,22570,38868,23967,38274,24054,37710,23503,38035,23035,37878,23488,37441,22725,37542,23161,36448,22718,36793,22426,36476,22081,37030,21739,36863,21123,37892,21404,38196,23182,38134,21184,38345,20767,38875,21120,39029,20302,39326,20000,39710,20659,40118,20965,40851,24057,41528,25922,41312,26322,41717],[-70,11116,686,8354,524,6851,1186,6089,-2003,4762,-3112,5089,-2756,5433,-3235,6807,-2507,8208,-2831,10998,-70,11116],[10183,47279,7565,47607,8134,48973,6345,49452,5949,51803,6979,52206,6691,52530,7180,52966,7205,53655,8494,53395,8620,53876,9207,53857,9585,53600,9783,53555,8645,54294,8959,54539,8671,54903,11014,54379,10917,53996,12577,54468,13725,54154,14258,53730,14413,53216,14128,52878,14618,52529,14964,51095,12091,50268,13786,48588,12760,48107,13016,47479,12210,47718,10183,47279],[43440,41107,42756,41580,41510,41517,41762,41970,41489,42659,39977,43420,42759,43170,43825,42571,45161,42675,46431,41890,46190,41625,46673,41286,46457,41071,45279,41449,43440,41107],[-16562,13587,-15108,13812,-13826,13408,-15151,13557,-15835,13156,-16764,13064,-16670,13475,-16414,13269,-15428,13469,-16562,13587],[13293,2162,13189,1280,14182,1370,14431,902,13858,-202,14474,-574,14384,-1890,13995,-2491,13732,-2138,12991,-2313,12627,-1829,12447,-2331,11605,-2343,11878,-3666,11504,-3520,11130,-3916,9625,-2367,9038,-1308,9319,-1631,9502,-1555,8703,-591,9297,-352,9355,344,9797,44,10003,195,9326,553,9617,577,9592,1032,11335,1001,11349,2299,13293,2162],[9362,43017,9556,42161,9185,41385,8566,42357,9362,43017],[7616,47593,6968,47453,5971,46215,6777,46407,7155,45401,6633,45069,6993,44828,6899,44336,7637,44165,7493,43767,6115,43073,3911,43564,3051,42915,3213,42430,2032,42354,-1481,43071,-1795,43408,-1078,44691,-1082,45533,-826,45381,-689,45093,-549,45001,-790,45468,-1197,45715,-1147,46312,-2061,46810,-2198,47163,-1744,47216,-4311,47822,-4678,48039,-4243,48303,-4761,48451,-3231,48841,-2691,48538,-1377,48652,-1856,49683,-1139,49388,416,49449,185,49702,1593,50253,1672,50885,2525,51096,4174,50246,4149,49971,4819,50154,4869,49787,5506,49511,8134,48973,7616,47593],[-54618,2327,-53992,3589,-54474,4915,-53920,5769,-52901,5426,-52004,4353,-51828,4636,-51652,4061,-52699,2363,-54618,2327],[164203,-20246,165193,-20769,166971,-22323,164927,-21290,164203,-20246],[69184,-49109,69594,-48970,69544,-49255,70555,-49201,69760,-49430,70123,-49705,68816,-49699,69004,-48661,69184,-49109],[25346,65479,23701,66253,23989,66811,23456,67460,23640,67955,20623,69036,21595,69274,22412,68720,24943,68594,26527,69915,27891,70062,29140,69672,29335,69474,28413,68904,28773,68840,28471,68488,29986,67668,29065,66892,30087,65786,29716,65625,29605,64969,30527,64077,29990,63735,31535,62886,27798,60537,26570,60625,22963,59827,23197,60021,22462,60030,22585,60381,21436,60596,21606,61592,21105,62623,21544,63205,22318,63311,24558,64800,25288,64861,25346,65479],[180000,-16169,179564,-16637,179928,-16745,178499,-16788,180000,-16169],[178279,-17372,178668,-18082,177322,-18078,177505,-17540,178279,-17372],[-180000,-16540,179986,-16523,-180000,-16490,-179899,-16432,-179928,-16479,-179928,-16504,-180000,-16540],[35268,5492,34710,6660,33014,7952,33281,8438,34094,8582,34274,10528,34933,10865,35113,11816,36125,12757,36524,14257,37259,14455,37572,14149,37885,14852,38432,14429,39073,14628,40819,14111,42378,12467,41791,11686,41798,10981,42921,11000,42842,10203,43983,9009,46979,7997,47979,7997,44941,4912,43537,4841,41885,3978,40765,4273,39494,3455,36024,4467,35747,5344,35268,5492],[27351,57528,25281,58049,24324,57870,24529,58355,23769,58362,23496,59195,25508,59639,28014,59485,27434,58787,27780,57870,27351,57528],[21861,58497,23323,58450,21998,57931,22189,58155,21861,58497],[36524,14257,36427,15132,37010,17059,38609,18005,39786,15125,39865,15470,41175,14620,43116,12708,42378,12467,40142,14456,38432,14429,37885,14852,37572,14149,37259,14455,36524,14257],[11328,2167,11335,1001,9387,1139,9801,2304,11328,2167],[-89362,14416,-88483,13854,-87731,13842,-87821,13285,-88512,13184,-90096,13736,-89362,14416],[36870,21998,24979,21996,24853,31335,25893,31620,29072,30830,31085,31603,31887,31542,32103,31092,34199,31323,34904,29478,34220,27765,33248,28568,32564,29974,32359,29631,35783,23938,35505,23779,35696,22945,36870,21998],[-75286,-107,-75628,-123,-75261,-590,-75570,-1531,-76679,-2563,-78346,-3397,-79033,-4970,-79638,-4456,-80477,-4430,-80326,-3388,-79728,-2579,-79843,-2067,-80286,-2708,-80931,-2268,-80902,-1079,-80283,-621,-80481,-367,-80034,834,-78861,1455,-77395,395,-76272,440,-75286,-107],[-91274,25,-90798,-753,-91130,-1020,-91497,-860,-91122,-558,-91598,2,-91274,25],[-71437,17635,-71999,18598,-71556,19895,-69958,19671,-69234,19272,-69623,19117,-68338,18612,-68687,18215,-71027,18274,-71437,17635],[43245,11500,42921,11000,41798,10981,41791,11686,42450,12521,43116,12708,43379,12092,42522,11573,43245,11500],[-29954,83565,-25796,83261,-31992,83086,-32031,82983,-25123,83160,-21519,82596,-29886,82055,-25148,82001,-24295,81700,-21130,81935,-21505,81438,-23071,80926,-23118,80779,-19629,81640,-17455,81398,-15450,81838,-11425,81480,-16760,80574,-15936,80428,-16490,80253,-20151,80011,-19352,79734,-19413,79348,-18992,79178,-21134,78659,-21728,77709,-19489,77718,-19294,77586,-20680,77619,-18441,77260,-18337,76921,-22606,76680,-19863,76121,-19525,75180,-22232,75119,-20986,75074,-20860,74637,-19986,74975,-19273,74343,-21130,74111,-21955,74244,-21760,74482,-21984,74567,-22333,74286,-22135,73991,-20367,73848,-20637,73463,-22347,73269,-25522,73852,-24777,73539,-26062,73253,-27272,73437,-26541,73250,-27560,73138,-27348,73067,-24133,73409,-22038,72918,-22293,72119,-24068,72498,-24630,73038,-26656,72717,-24813,72902,-24702,72507,-25202,72394,-21958,71744,-22480,71383,-21753,71479,-21523,70526,-22383,70462,-22437,70861,-22689,70437,-23326,70451,-24561,71224,-25886,71573,-27088,71626,-25666,71265,-28399,70993,-27978,70840,-29072,70444,-26509,70397,-27628,70028,-27384,69991,-25530,70354,-22207,70107,-26484,68675,-30980,68061,-32327,68437,-32165,67991,-34634,66434,-35869,66441,-35631,66141,-37755,65594,-38000,65710,-37280,66304,-38155,66385,-37752,66262,-38519,66010,-38202,65712,-40175,65556,-39577,65340,-41089,65035,-40182,64479,-41582,64299,-40617,64132,-40549,63726,-41388,63063,-42176,63209,-41636,62972,-41910,62736,-42943,62721,-42155,62568,-42111,61858,-42587,61717,-42324,61683,-43044,60523,-43922,60596,-43123,60061,-43908,59815,-44412,59922,-44225,60273,-44613,60016,-45380,60203,-44757,60665,-46046,60615,-45870,61219,-48181,60769,-47771,60999,-49290,61591,-49380,61891,-48829,62080,-49625,61999,-49553,62233,-50320,62472,-49794,63045,-50392,62821,-51547,64005,-50262,64214,-51709,64205,-50683,64679,-50010,64448,-50122,64703,-50960,65201,-50723,64797,-51922,64219,-52537,65328,-51094,65776,-52552,65462,-53200,65594,-53106,65977,-53390,66049,-51227,66882,-53614,66155,-53419,66649,-52386,66882,-53686,66986,-53797,67418,-52512,67762,-50615,67528,-52346,67837,-53736,67549,-53153,68208,-51598,68055,-51169,68385,-53383,68297,-53041,68611,-51133,68599,-50802,68791,-51248,68739,-51086,69128,-50298,69170,-51076,69210,-50323,70028,-52256,70059,-54532,70699,-50683,70397,-51774,71010,-51018,71001,-53117,71312,-51778,71684,-53441,71580,-53146,71807,-53653,72362,-53927,72319,-53477,71850,-53963,71460,-55594,71553,-54841,72380,-55583,72178,-55295,72354,-55601,72453,-54737,72873,-55669,73008,-55288,73328,-56105,73559,-55838,73760,-56227,74130,-57232,74125,-56256,74527,-58567,75354,-58250,75506,-58517,75689,-63290,76352,-68316,76091,-69482,76399,-68114,76650,-71157,77074,-66268,77515,-69353,77466,-72820,78194,-71650,78622,-65825,79175,-64180,80100,-67193,80280,-64514,81001,-61436,81133,-61202,81747,-60432,81921,-56616,81364,-59269,81982,-54550,82351,-53671,82164,-53556,81654,-53041,81871,-53023,82322,-49542,81917,-50989,82461,-50039,82473,-44729,81780,-44325,82471,-45557,82747,-41370,82751,-46478,82952,-40358,83332,-38155,82999,-37935,83160,-38749,83370,-29954,83565],[-54373,70317,-51900,69604,-53754,69260,-54182,69404,-53826,69540,-54920,69713,-54323,69942,-54830,70133,-54373,70317],[-44865,82084,-46752,82348,-47349,82600,-44916,82480,-44865,82084],[-25432,70922,-25404,70652,-26217,70455,-28035,70488,-27618,70915,-25432,70922],[-17473,80029,-18661,79720,-19140,79852,-17473,80029],[-18002,75407,-17394,75038,-18891,75072,-18855,75319,-18002,75407],[12570,55785,11864,54773,10978,55721,11626,55957,11821,55697,12220,56119,12570,55785],[9740,54825,8671,54903,8617,55419,8131,55600,8163,56606,9196,56702,9110,57044,8267,56815,10611,57737,10284,56620,10928,56443,9592,55494,9455,55039,9740,54825],[10644,55610,10626,55053,9859,55357,9862,55516,10644,55610],[18834,49511,16954,48598,14992,49001,14190,48579,12681,49414,12091,50301,14992,51015,16360,50621,16638,50102,16879,50426,17703,50307,18834,49511],[34555,35662,33475,35000,32712,35170,34555,35662],[32316,34953,33385,35163,34051,34988,32942,34577,32316,34953],[-81838,23162,-79822,22886,-74155,20168,-77716,19855,-77104,20407,-77230,20643,-78115,20761,-78727,21593,-81849,22215,-82079,22388,-81838,22673,-82738,22688,-84030,21944,-84887,21857,-84325,22074,-84045,22666,-81838,23162],[13578,45517,15338,45467,15608,46171,16321,46534,17808,45791,18906,45932,19402,45189,18942,44866,15788,45178,15738,44765,17584,42939,15986,43520,14550,45298,13862,44838,13578,45517],[-7990,10163,-7497,10439,-7018,10144,-6262,10724,-6118,10201,-5557,10439,-4624,9714,-3224,9896,-2695,9481,-2507,8208,-3245,6650,-2817,5153,-5283,5210,-5063,5131,-7544,4351,-7454,5841,-8602,6507,-8303,6981,-8487,7559,-8008,8078,-8239,8455,-7681,8410,-8138,9497,-7990,10163],[-82565,9576,-82939,9450,-82878,8071,-85024,10116,-85261,10257,-84887,9821,-85114,9582,-85625,9903,-85909,10898,-85585,11189,-83641,10917,-82565,9576],[30750,-8193,28899,-8485,28399,-9224,28482,-11813,29065,-12349,29796,-12155,29774,-13438,29112,-13394,27160,-11579,26826,-11966,26026,-11891,25350,-11624,25288,-11212,24378,-11417,23967,-10872,22279,-11195,22275,-10259,21814,-9469,21782,-7315,19874,-6987,19341,-7966,17581,-8100,16432,-5900,12516,-6004,12213,-5759,12829,-4737,13416,-4838,14359,-4299,14409,-4831,14708,-4881,15990,-3767,16216,-2178,17754,-550,18567,4257,19068,4891,19687,5122,20558,4462,22423,4136,22866,4724,25065,4967,25526,5313,27114,5198,28194,4351,29677,4587,30894,3464,30728,2455,31275,2146,29943,820,29576,-1388,28856,-2447,29223,-3053,29540,-6313,30750,-8193],[11130,-3916,11504,-3520,11878,-3666,11605,-2343,12447,-2331,12627,-1829,12991,-2313,13732,-2138,13995,-2491,14384,-1890,14474,-574,13858,-202,14431,902,14182,1370,13189,1280,13293,2162,14578,2198,16058,1676,16612,3506,18499,3605,17754,-550,16216,-2178,15871,-3935,14708,-4881,14409,-4831,14359,-4299,13416,-4838,12800,-4431,12019,-5004,11130,-3916],[-71319,11863,-72690,10835,-73367,9195,-72798,9109,-72363,8153,-72471,7524,-72006,7033,-70131,6953,-69428,6124,-67481,6181,-67855,4507,-67312,3415,-67859,2794,-67211,2389,-66883,1358,-67081,1185,-67402,2117,-67934,1749,-68194,1987,-68176,1719,-69850,1709,-69853,1060,-69313,1051,-69155,643,-70055,579,-70069,-138,-69400,-1195,-69965,-4235,-70735,-3782,-70095,-2659,-70969,-2208,-72942,-2393,-74803,-201,-76272,440,-77395,395,-79026,1624,-78576,1773,-78591,2356,-77813,2716,-77079,3914,-77521,4212,-77287,4723,-77536,5537,-77248,5780,-77899,7229,-77197,7972,-77392,8644,-76787,7932,-76920,8573,-75639,9450,-75707,10144,-74843,11109,-74400,10766,-74145,11321,-73313,11295,-71715,12420,-71261,12335,-71319,11863],[107974,21508,106664,21978,106779,22779,105274,23345,103942,22541,103622,22782,103006,22452,102470,22751,102128,22379,101706,22487,101728,21156,101249,21197,101080,21756,100148,21480,99917,22029,99172,22154,99507,22959,98862,23192,98834,24121,97563,23911,97818,25253,98657,25864,98650,27572,98297,27549,97660,28501,97322,28218,96281,28412,96580,28764,96137,28922,96357,29249,96036,29447,95388,29037,94622,29313,91979,27730,89898,28294,88890,27317,88620,28093,85996,27910,82043,30327,81111,30037,79105,31403,78756,31303,78389,32519,79221,32500,78727,34014,78969,34302,78281,34655,78043,35479,76179,35811,75840,36649,74375,37137,75120,37385,74836,38404,73803,38608,73633,39450,74836,40482,76319,40352,76909,41024,78123,41076,80236,42043,80164,42666,80787,43161,80355,44097,80481,44715,79872,44883,81690,45349,82522,45126,82317,45595,83029,47185,84786,46831,85485,47064,85650,48251,86550,48529,86885,49091,87814,49163,87979,48555,90312,47676,91029,46565,90662,45526,90878,45196,93516,44944,95349,44277,96386,42720,101494,42538,104982,41595,106772,42288,110401,42774,111934,43711,111401,44368,111898,45064,113587,44746,114559,45390,115682,45458,117439,46586,119869,46671,119710,47150,118497,47984,115898,47687,115523,48131,116683,49824,117874,49513,119260,50067,119163,50405,120751,52096,120657,52567,120045,52718,120985,53284,123609,53546,125650,53042,126341,52362,127551,49801,130554,48860,131004,47692,134665,48255,134751,47715,134168,47302,133113,45132,131853,45328,130982,44845,131259,43378,130528,42536,129898,42998,129697,42448,128044,41988,128149,41387,126723,41717,124268,39923,121165,38731,121820,39387,121269,39545,122263,40500,121834,40974,121175,40901,118976,39182,117784,39134,117655,38424,118940,38043,119113,37201,119761,37155,120751,37833,122666,37403,122342,36832,121931,36960,120812,36632,120639,36130,120182,36203,119167,34849,120268,34275,120855,32662,121834,31900,121762,31700,120520,32106,120034,31936,120715,31983,121834,31061,120196,30242,121258,30304,122083,29870,121507,29485,121967,29490,121917,29134,121449,29131,121611,28292,120747,28009,120041,26634,119588,26785,119879,26334,119138,26122,119620,26004,119624,25391,119181,25450,118655,24621,117842,24475,118058,24246,117367,23589,116909,23647,116470,22945,114015,22511,113518,23102,113551,22225,110411,21338,110156,20944,110347,20295,109882,20364,109662,20918,109932,21480,109565,21690,109148,21426,108478,21904,107974,21508],[110890,19992,111013,19656,110019,18416,109518,18218,108701,18536,108665,19303,109263,19883,110890,19992],[-70419,-18345,-69925,-18207,-69511,-17505,-69094,-18050,-68968,-18969,-68464,-19432,-68759,-20417,-67880,-22823,-67009,-23001,-67355,-24034,-68561,-24748,-68320,-26973,-68845,-27154,-69655,-28414,-70026,-29324,-69842,-30175,-70519,-31148,-69821,-33284,-69853,-34225,-70555,-35247,-70404,-36061,-71193,-36844,-70847,-38542,-71722,-39636,-71751,-42047,-72143,-42577,-71751,-43238,-71819,-44384,-71160,-44561,-72064,-44773,-71355,-45231,-71747,-45578,-71700,-46651,-72517,-47877,-72294,-48229,-72615,-48793,-73576,-49583,-73155,-50738,-72341,-50682,-72409,-51541,-71970,-51965,-69961,-52008,-68460,-52291,-69241,-52206,-70797,-52769,-70995,-53779,-71297,-53883,-72413,-53350,-71790,-53484,-71229,-52810,-72280,-53131,-72550,-53461,-73054,-53243,-72726,-52762,-71513,-52605,-72712,-52536,-73122,-53074,-73644,-52836,-73241,-52708,-73122,-52487,-74015,-52640,-74296,-52118,-73835,-52234,-72795,-51949,-72525,-52255,-72543,-51706,-73169,-51455,-72600,-51800,-73518,-52041,-74195,-51680,-73939,-51267,-75095,-50682,-74645,-50361,-74141,-50817,-73806,-50939,-73655,-50493,-73979,-50828,-74199,-50609,-73950,-50510,-74631,-50194,-73957,-49995,-74292,-49604,-73835,-49609,-73936,-49021,-74368,-49401,-74343,-48595,-74008,-48476,-74476,-48463,-74584,-48000,-73392,-48146,-73716,-47656,-74227,-47969,-74656,-47703,-74134,-47590,-74483,-47430,-74159,-47182,-74314,-46788,-74983,-46512,-75541,-46698,-75430,-46934,-75707,-46705,-74926,-46160,-75066,-45875,-74159,-45767,-73957,-45405,-74019,-46056,-74393,-46217,-73968,-46154,-73734,-45813,-73846,-46566,-73590,-45899,-73731,-45479,-72935,-45453,-73407,-45102,-72679,-44594,-73266,-44169,-72773,-42257,-72413,-42387,-72823,-41908,-72359,-41650,-72319,-41499,-73734,-41743,-73983,-40974,-73227,-39224,-73662,-37341,-73216,-37167,-72222,-35096,-71452,-32659,-71520,-28926,-70645,-26329,-70595,-23255,-70087,-21493,-70419,-18345],[-68629,-52652,-68654,-54854,-71902,-54602,-70311,-54529,-70861,-54111,-70530,-53628,-70534,-54137,-69252,-54557,-69043,-54407,-70152,-53888,-69356,-53416,-70329,-53378,-70131,-52942,-70379,-52751,-68629,-52652],[-73774,-43346,-74386,-43231,-74037,-41795,-73425,-42193,-73788,-42585,-73435,-42936,-73774,-43346],[-74476,-49147,-74595,-50007,-74724,-49423,-75030,-49837,-75549,-49791,-74897,-48732,-74476,-49147],[-73846,-53546,-72204,-53807,-72870,-54126,-72762,-53864,-73212,-53986,-73846,-53546],[-69979,-55147,-68456,-54960,-68615,-55156,-68050,-55643,-69191,-55171,-69457,-55425,-69979,-55147],[-73734,-44394,-74001,-44590,-73752,-45267,-74098,-45325,-74616,-44648,-73993,-44141,-73734,-44394],[23982,19496,23971,15722,22934,15533,21825,12790,22416,12547,22858,10920,21771,10642,20342,9127,18956,8939,19107,8656,18564,8045,15478,7524,15115,8557,13977,9691,14244,9979,15655,10007,15133,10649,14848,12502,14064,13078,13448,14380,15475,16908,15964,20347,15183,21524,14978,22996,15982,23445,23982,19496],[24147,8665,26361,6636,27402,5110,25526,5313,25065,4967,22866,4724,22423,4136,20558,4462,19500,5127,18592,4346,18610,3478,16612,3506,16184,2270,16065,2908,14730,4603,14442,6087,15478,7524,18564,8045,19107,8656,18888,8889,20630,9302,22045,10823,22858,10920,23647,9823,23539,8816,24147,8665],[-133099,54006,-132166,53956,-132534,53652,-131666,54141,-132012,53265,-132746,53310,-132426,53338,-133099,54006],[-131752,53195,-131634,52923,-131972,52879,-131454,52702,-131223,52154,-132548,53138,-131752,53195],[-127198,50640,-125481,50317,-123310,48411,-125017,48711,-125135,48822,-124851,49029,-124811,49213,-125542,48952,-125935,49402,-126550,49419,-126133,49673,-127864,50128,-127907,50445,-127465,50583,-128350,50697,-127198,50640],[-130024,55888,-131824,56589,-133401,58410,-135475,59794,-137437,58903,-139186,60084,-139078,60344,-141001,60301,-141001,69651,-135259,68684,-135910,69111,-134409,69682,-133880,69508,-134175,69253,-129538,70106,-132688,69260,-133419,68844,-133196,68739,-131788,69432,-130971,69210,-130118,69720,-128854,69752,-127684,70260,-128170,70418,-127990,70574,-125729,69380,-125171,69429,-125344,69663,-124556,70151,-124124,69691,-124340,69364,-121741,69797,-117226,68913,-115441,68941,-113965,68399,-115433,67903,-115135,67819,-110073,67993,-107988,67257,-108496,67092,-107290,66401,-107747,66962,-107157,66882,-107960,67819,-105749,68592,-108719,68297,-108345,68597,-106163,68920,-104486,68062,-102322,67736,-98412,67807,-98632,68073,-97455,67616,-97142,67797,-98193,67923,-98650,68363,-97412,68496,-96432,68311,-96720,68038,-95972,68250,-96368,67510,-95417,67014,-96422,67036,-95788,66616,-96036,66937,-95399,66950,-95259,67262,-95651,67738,-95460,68021,-93448,68620,-93851,69000,-94600,68804,-94085,69123,-94254,69314,-93531,69481,-95964,69804,-96551,70210,-95878,70548,-96548,70809,-96447,71239,-95565,71336,-95871,71573,-94611,71987,-93030,71336,-92980,70852,-91565,70179,-92321,70236,-92512,70104,-91976,70038,-92886,69668,-90417,69456,-91238,69286,-90478,68882,-90575,68476,-90248,68267,-89279,69255,-88041,68812,-87814,68345,-88347,68288,-88314,67950,-87360,67177,-86561,67483,-85690,68672,-84869,68774,-85506,69845,-82374,69642,-82756,69495,-81377,69186,-81957,68884,-81251,68743,-82554,68446,-81294,67498,-81467,67069,-83407,66372,-84538,66972,-84847,67029,-85114,66906,-84225,66682,-83868,66214,-86709,66523,-85960,66120,-87454,65339,-89751,65936,-91428,65948,-87029,65198,-88105,64184,-90042,64141,-90154,63689,-90813,63582,-93696,64148,-93560,63865,-90712,63304,-90777,62972,-92361,62820,-91936,62592,-92552,62547,-92526,62169,-93207,62365,-92904,62216,-93581,61941,-93311,61768,-94762,60499,-94956,59068,-94287,58716,-94334,58297,-94125,58737,-93178,58726,-92433,57320,-92800,56922,-90593,57225,-85675,55601,-85218,55350,-85366,55079,-83911,55315,-82392,55068,-82291,53030,-81600,52433,-81827,52225,-80657,51758,-80445,51388,-80851,51124,-80103,51282,-79347,50763,-79689,51346,-79296,51622,-78904,51201,-78983,51775,-78447,52261,-79008,54023,-79714,54673,-77777,55291,-76546,56358,-76891,57757,-78515,58683,-77727,59676,-77349,59579,-77291,60021,-77586,60089,-77604,60825,-78180,60820,-77514,61556,-78133,62281,-77374,62573,-74634,62115,-73705,62472,-72215,61587,-71639,61617,-71855,61440,-71423,61158,-69472,61011,-69673,60075,-70656,60026,-69734,59919,-69680,59342,-69346,59303,-69533,58869,-70156,58761,-68381,58744,-68356,58164,-69040,57903,-68413,58053,-68021,58485,-68064,58139,-67754,58405,-67679,57992,-66361,58790,-66001,58431,-66044,58820,-65382,59059,-65699,59214,-65476,59471,-65036,59388,-65432,59776,-64500,60268,-64770,60013,-64284,60065,-63751,59513,-63946,59381,-63416,59195,-63971,59054,-63247,59068,-62873,58672,-63539,58330,-62606,58497,-63262,58014,-61958,57912,-62495,57488,-61332,57011,-61372,56681,-62498,56801,-61426,56360,-61714,56232,-61451,55995,-60342,55785,-60191,55482,-60616,55060,-59759,55310,-59438,55176,-59838,54813,-59258,55200,-57404,54591,-60396,53654,-60101,53487,-60331,53266,-57930,54103,-58312,54202,-57415,54162,-57134,53792,-57523,53612,-57332,53470,-56526,53766,-55964,53471,-55802,52643,-56324,52544,-55673,52190,-56976,51458,-58510,51294,-60079,50254,-66412,50225,-67373,49348,-68284,49197,-69673,48199,-71020,48456,-69774,48098,-71268,46796,-74314,45531,-73975,45345,-75401,44772,-76819,43628,-78846,43583,-79170,43467,-79037,42802,-82691,41675,-83148,42142,-82137,43571,-82551,45347,-83976,46085,-84149,46543,-84563,46458,-84876,46900,-88379,48303,-91518,48058,-94622,48742,-95154,49369,-95162,48992,-123076,48980,-123231,49260,-122947,49293,-122878,49399,-123278,49345,-123188,49680,-123530,49397,-124030,49603,-123994,49735,-123818,49586,-123584,49682,-123875,49737,-123825,50145,-124282,49772,-124783,50020,-125056,50419,-124862,50638,-124858,50872,-125060,50513,-126093,50497,-126446,50588,-125906,50704,-126514,50680,-126518,51056,-127058,50867,-127709,51152,-127421,51609,-126691,51704,-127339,51707,-127713,51490,-127796,52192,-127241,52395,-126712,52060,-127195,52457,-126950,52721,-127018,52843,-127835,52251,-128102,51789,-128357,52159,-127940,52546,-128271,52364,-128051,52911,-129171,53534,-128854,53704,-128905,53560,-127929,53275,-128674,53555,-128534,53858,-128959,53841,-129563,53251,-130334,53725,-129625,54230,-130431,54421,-129560,55462,-130050,55058,-130024,55888],[-110879,78735,-109353,78369,-113291,78334,-110879,78735],[-113284,77814,-109619,78057,-110865,77834,-110152,77763,-110199,77525,-111952,77345,-113284,77814],[-115552,77364,-116330,77136,-115811,76939,-116254,76902,-115945,76711,-117233,76282,-117993,76406,-117881,76805,-118994,76145,-119581,76326,-119537,75982,-119912,75859,-120848,76183,-122903,76135,-119091,77305,-115552,77364],[-108291,76057,-106912,75680,-106678,76024,-105904,76010,-105483,75703,-106091,75090,-108831,75065,-112521,74416,-114379,74671,-111034,75227,-113713,75069,-113468,75416,-114015,75433,-115729,74968,-117601,75272,-115142,75678,-117165,75645,-114991,75897,-116665,75958,-114778,76173,-115833,76296,-114998,76498,-112697,76202,-111052,75548,-109086,75506,-108917,75675,-109871,75928,-109432,76109,-110311,76397,-108831,76821,-108467,76737,-108291,76057],[-114523,72593,-113075,72996,-111268,72713,-111675,72300,-110206,72661,-110660,73008,-110008,72984,-108755,72552,-107812,71626,-107304,71895,-108237,73151,-106484,73196,-105414,72788,-104385,71578,-104514,71064,-101091,70135,-100907,69812,-103434,69668,-103121,69205,-102153,69488,-101789,69182,-102894,68824,-105105,68920,-106660,69439,-109472,68677,-113021,68481,-113695,69194,-116513,69425,-117194,70054,-111632,70309,-113756,70691,-117586,70630,-118378,70968,-115304,71494,-117935,71392,-118227,71467,-117741,71659,-118987,71764,-118213,72264,-118375,72534,-116575,73055,-114206,73298,-114076,72908,-114523,72593],[-119735,74112,-117514,74232,-115394,73501,-118961,72684,-120178,72213,-120621,71507,-122839,71097,-125845,71979,-123796,73769,-124696,74348,-121503,74545,-119735,74112],[-73439,82945,-66422,82926,-68471,82653,-64903,82900,-61206,82341,-68687,81292,-64781,81492,-72057,80122,-70559,80070,-71387,79761,-74393,79874,-74659,79836,-73201,79596,-76899,79513,-74533,79053,-78583,79076,-74433,78725,-76416,78511,-75192,78327,-78011,77945,-78493,77369,-82057,77296,-78000,76852,-80801,76173,-80974,76470,-82529,76723,-82234,76466,-88397,76406,-88494,76774,-88545,76421,-89571,76492,-89499,76827,-88555,77072,-86813,77185,-88015,77784,-84487,77367,-83609,77442,-82594,77992,-84862,77499,-85546,77928,-84221,78176,-84909,78239,-84783,78527,-85585,78110,-87551,78176,-86809,78774,-83271,78770,-81751,78977,-84412,78996,-83577,79053,-86421,79845,-86500,80258,-83724,80228,-81687,79687,-80477,79607,-80124,79669,-82986,80322,-76863,80865,-78717,80952,-76884,81430,-81006,80655,-85146,80522,-86615,80629,-83289,81148,-87713,80657,-89265,80914,-86478,81036,-84941,81286,-89625,81032,-89981,81124,-87598,81525,-91684,81636,-88062,82096,-85045,81983,-86615,82218,-84898,82449,-79426,81855,-82446,82395,-80808,82586,-81010,82778,-78749,82680,-80157,82910,-79887,82938,-76009,82535,-75567,82608,-77125,83009,-72658,82721,-73439,82945],[-96278,77631,-93470,77765,-93128,77661,-96278,77631],[-93542,75027,-93574,74670,-94535,74637,-96598,75058,-94877,75630,-93542,75027],[-100986,73765,-97113,73791,-97628,73503,-97271,73387,-98430,72958,-96540,72699,-96803,72323,-96612,71833,-98322,71852,-98200,71441,-99168,71368,-102707,72765,-102203,73078,-101274,72722,-100130,72906,-100536,73197,-99824,73213,-101523,73486,-100522,73449,-100986,73765],[-84919,65260,-84502,65458,-82050,64644,-81676,64212,-81888,64016,-80261,63802,-81046,63462,-83303,64144,-85391,63120,-85769,63700,-87177,63596,-86251,64137,-85812,65832,-85240,65795,-84919,65260],[-97700,76466,-97530,76109,-97890,75760,-97336,75420,-97880,75416,-97660,75150,-97991,75046,-100234,75008,-100482,75189,-100144,75246,-100731,75347,-99194,75699,-102797,75600,-100972,75798,-102138,76284,-101789,76451,-99867,75925,-100112,76117,-99543,76147,-100889,76475,-97700,76466],[-103427,79315,-102578,78879,-101703,79079,-100014,78728,-98999,77998,-99957,77794,-101073,78194,-104514,78294,-104997,78518,-103373,78737,-105580,79114,-103427,79315],[-91886,81133,-88858,80166,-87673,80372,-87922,80098,-86979,79895,-87295,79581,-85647,79612,-85042,79284,-87616,78676,-88041,78996,-88253,78673,-87983,78537,-88743,78584,-88789,78192,-90039,78607,-89491,78171,-91410,78188,-94168,78973,-91299,79372,-95104,79289,-95734,79418,-94402,79737,-95856,79675,-96774,80136,-94647,80049,-94262,80195,-96393,80315,-95550,80367,-96152,80553,-95928,80721,-93927,80560,-95514,80838,-95270,81001,-93236,81129,-94179,81339,-91886,81133],[-95849,77067,-93210,76755,-93534,76447,-91306,76680,-90543,76496,-91414,76456,-89286,76301,-91407,76220,-88915,75454,-82155,75831,-79660,75449,-79509,75260,-80383,75034,-79401,74918,-81939,74473,-83523,74902,-83533,74586,-84426,74508,-88422,74494,-88534,74831,-91508,74651,-92390,75263,-92184,75847,-93092,76354,-95273,76265,-96897,76755,-95849,77067],[-98340,78751,-94917,78390,-95331,78225,-94935,78076,-96990,77807,-97656,78091,-96944,78152,-98049,78326,-98340,78751],[-93171,74161,-90356,73869,-92120,72753,-94211,72757,-93542,72437,-94143,72001,-95194,72027,-95633,73696,-93171,74161],[-98081,69833,-96299,69344,-95270,68826,-96598,68462,-99564,69035,-98502,69309,-98546,69573,-98042,69456,-98304,69670,-98081,69833],[-61105,45944,-60738,45751,-60299,46312,-59827,45965,-60673,45592,-61451,45717,-61408,46170,-60490,47010,-60493,46270,-61105,45944],[-67124,45170,-67801,45727,-67808,47083,-69241,47463,-70865,45270,-74710,45003,-72111,46552,-70519,47032,-68816,48366,-65522,49267,-64568,49105,-64255,48550,-65260,48022,-65926,48189,-66703,48022,-64702,47725,-65317,47102,-64831,47060,-64543,46241,-62750,45649,-61955,45868,-61033,45291,-64288,44550,-65483,43519,-66127,43814,-65868,44569,-66091,44505,-64450,45338,-64136,45024,-63370,45364,-64874,45355,-64316,45836,-64633,45947,-65886,45224,-67124,45170],[-55460,51537,-56033,51329,-55799,51034,-56821,49614,-56180,50116,-55504,49984,-56141,49619,-55230,49508,-55352,49079,-54503,49527,-53621,49322,-54161,48788,-53707,48656,-54114,48393,-53027,48635,-53869,48020,-53671,47649,-52865,48112,-53171,47512,-52652,47550,-53070,46682,-53588,46638,-53599,47145,-54175,46880,-53851,47440,-54193,47861,-54488,47404,-55788,46868,-54784,47664,-59258,47635,-59341,47933,-58330,48522,-59168,48558,-58405,49084,-57991,48987,-58214,49386,-57790,49491,-57037,51011,-55460,51537],[-86590,71010,-84822,71029,-84700,71632,-85913,71986,-84282,72045,-85650,72722,-84257,72796,-85456,73105,-81604,73696,-80279,72770,-81229,72312,-80610,72451,-80949,71916,-79833,72446,-78583,71880,-78699,72352,-77518,72178,-78421,72571,-77255,72736,-75070,72323,-75923,71717,-74267,72038,-75207,71710,-74703,71675,-74998,71218,-73867,71770,-74199,71404,-71639,71517,-71185,71279,-72633,70831,-70674,71052,-71891,70432,-71275,70500,-71430,70128,-70084,70830,-68496,70611,-70059,70043,-68777,70203,-69007,69979,-68744,69941,-67855,70281,-67193,69757,-69252,69512,-66678,69258,-66804,69153,-67938,69248,-69040,69099,-67751,69038,-67884,68785,-69320,68857,-66714,68446,-66923,68066,-66214,68281,-66527,67851,-65944,68071,-65400,67675,-64975,68043,-65022,67788,-63848,67566,-64590,67316,-63038,67234,-63701,66823,-62124,67047,-61300,66649,-62552,66406,-61991,66035,-62592,66035,-62383,65833,-62660,65641,-63460,65852,-63607,64929,-65400,65764,-64446,66318,-65825,65997,-65656,66205,-66988,66627,-67225,66311,-67884,66467,-67351,65931,-68460,66250,-68748,66200,-68219,66078,-67938,65564,-67117,65441,-67337,65347,-66696,64816,-65432,64726,-65530,64505,-65076,64436,-65580,64294,-64410,63707,-64666,63245,-65191,63764,-64673,62922,-65162,62932,-65108,62627,-67895,63735,-67722,63422,-68910,63703,-65980,62209,-66325,61870,-71347,63066,-71992,63417,-71380,63580,-72499,63823,-73453,64399,-73270,64582,-74065,64425,-74681,64830,-74919,64766,-74695,64497,-76855,64238,-78173,64618,-77327,65453,-75829,65227,-75451,64842,-75797,65297,-73551,65484,-74418,66167,-72219,67255,-73284,68357,-73821,68363,-73853,68701,-74422,68580,-74854,69066,-76585,68699,-76557,69010,-75649,69213,-79066,70604,-79404,70401,-78810,70179,-79095,69925,-81651,70095,-80923,69731,-85780,70036,-86395,70465,-87900,70251,-89455,71062,-87141,71012,-89693,71423,-90024,71949,-88707,73404,-86770,73835,-85009,73779,-86669,72762,-86219,71899,-85024,71354,-86590,71010],[-61800,49093,-63042,49225,-64486,49886,-62858,49706,-61800,49093],[-63992,47062,-63683,46562,-62023,46421,-62804,45973,-62977,46317,-63568,46210,-64403,46692,-63992,47062],[-82000,62955,-83015,62210,-83911,62426,-83375,62905,-82000,62955],[-80178,62212,-79271,62186,-79667,61644,-80265,61818,-80178,62212],[-76690,68255,-75063,68140,-75401,67366,-76945,67250,-77305,67686,-76690,68255],[-80862,73671,-77208,73500,-76089,72882,-79501,72757,-80776,73335,-80862,73671],[-80733,52747,-81096,52780,-82039,53049,-81136,53206,-80733,52747],[-78936,56266,-79174,55884,-79181,56212,-80009,55910,-79458,56541,-79537,56179,-79271,56601,-78936,56266],[-89833,77268,-90993,77329,-91184,77557,-90172,77595,-89833,77268],[-104558,77142,-105216,77182,-106066,77725,-105288,77642,-104558,77142],[-98790,79982,-98945,79725,-100126,80001,-99730,80143,-98790,79982],[-105288,72920,-106181,73303,-106948,73510,-104586,73578,-105288,72920],[-102729,76307,-102009,75939,-103316,75765,-103042,75920,-104406,76109,-102729,76307],[-104604,76583,-103722,76602,-103035,76432,-104604,76583],[-117500,76078,-118817,75522,-119393,75617,-117500,76078],[-129034,53280,-128509,52518,-128678,52289,-129185,52990,-129034,53280],[-73435,67970,-74479,67805,-74749,68019,-73435,67970],[-103643,75187,-104633,75062,-104889,75147,-104345,75430,-103643,75187],[8555,4756,9779,6761,10608,7063,11238,6450,11860,7117,13534,10606,14560,11493,14618,12151,14197,12384,14064,13078,14463,13022,15082,11845,15133,10649,15655,10007,14244,9979,13977,9691,15558,7738,14431,6038,15061,3947,16065,2908,16137,1724,14578,2198,9981,2167,9689,4056,9002,4092,8555,4756],[107520,14705,107538,12432,105850,11635,106163,10795,105047,10911,104428,10411,103586,10552,103532,11148,103154,10913,102318,13540,103031,14253,104777,14429,106066,13922,106224,14475,106937,14328,107520,14705],[100122,20317,98016,19749,97746,18588,97376,18519,98888,16352,98204,14975,99136,13717,99615,11781,98564,10035,98877,11720,97811,14859,97725,16569,97376,16522,97199,17095,96850,17401,96767,16710,96432,16505,96188,16769,96324,16444,95388,15724,95345,16097,94661,15904,94704,16512,94226,16017,94589,17569,94046,19288,93930,18900,93495,19369,93999,19440,93707,19913,93131,19859,93066,20378,92793,20211,92181,21293,92598,21270,92573,21978,93153,22230,93326,24063,94128,23876,95129,26598,96191,27261,97102,27115,96875,27587,97538,28511,98297,27549,98650,27572,98740,26785,98657,25864,97584,24775,97563,23911,98834,24121,98862,23192,99507,22959,99194,22126,99917,22029,100216,21463,101130,21735,100122,20317],[30555,-2400,30433,-2874,30789,-3275,29947,-4308,29403,-4449,29029,-2664,29698,-2794,29929,-2340,30555,-2400],[902,10993,-2831,10998,-2767,9425,-3224,9896,-4624,9714,-5524,10425,-5287,11828,-4430,12338,-4153,13305,-3469,13196,-2587,14227,-2115,14168,-668,15069,218,14911,430,13972,1201,13357,988,13041,2212,12538,2288,11691,902,10993],[28014,41969,26617,41965,25922,41312,24489,41555,22916,41337,23002,41739,22344,42314,22977,43187,22398,43970,22704,44237,22920,43835,25497,43672,27088,44168,28586,43743,27484,42468,28014,41969],[114994,5023,114656,4037,114065,4592,114994,5023],[-67402,2117,-66347,768,-65681,983,-65472,692,-63431,2155,-63388,2412,-64046,2502,-64223,3587,-64788,4276,-62858,3594,-62473,4139,-61004,4535,-60652,5221,-59989,5084,-60148,4533,-59550,3934,-59993,2690,-59665,1747,-58862,1204,-57120,2014,-55964,1856,-55957,2521,-52966,2183,-51461,4315,-50716,2134,-49956,1660,-49898,1164,-51284,-84,-51979,-1367,-52663,-1551,-51947,-1586,-50896,-937,-50402,-2015,-49315,-1732,-49635,-2657,-49211,-1916,-48350,-1482,-48116,-737,-47270,-645,-45459,-1357,-45330,-1718,-45078,-1466,-44653,-1746,-44757,-2265,-44383,-2366,-44721,-3204,-44228,-2471,-44192,-2810,-43379,-2376,-41481,-2916,-39966,-2862,-37176,-4912,-35549,-5129,-35235,-5567,-34807,-7289,-34965,-8407,-35595,-9540,-37359,-11252,-38241,-12844,-38853,-12790,-39156,-17703,-39649,-18252,-39782,-19571,-40956,-21238,-40999,-22000,-41705,-22310,-42043,-22948,-43155,-22725,-43224,-22991,-44639,-23055,-45463,-23802,-46867,-24236,-48203,-25416,-48732,-25369,-48401,-25597,-48750,-26269,-48800,-28576,-49747,-29364,-50921,-31258,-52040,-32115,-50582,-30438,-51299,-30036,-51284,-30751,-51972,-31385,-52652,-33138,-53372,-33742,-53531,-33171,-53124,-32737,-53761,-32056,-55604,-30852,-56004,-31079,-56832,-30107,-57610,-30188,-55727,-28204,-53837,-27121,-53668,-26288,-53891,-25670,-54614,-25576,-54244,-24046,-55417,-23951,-55799,-22354,-57955,-22109,-57829,-20998,-58160,-20165,-57862,-19979,-58132,-19745,-57494,-18215,-58394,-17234,-58344,-16285,-60176,-16269,-60583,-15099,-60274,-15089,-60508,-13790,-61789,-13526,-64993,-11976,-65389,-11247,-65396,-9712,-66574,-9900,-68622,-11110,-70642,-11011,-70541,-9438,-71239,-9966,-72183,-10004,-72381,-9511,-73209,-9412,-72975,-8994,-74001,-7556,-73137,-6466,-72888,-5122,-70800,-4173,-69972,-4301,-69400,-1195,-70069,-138,-70055,579,-69155,643,-69313,1051,-69853,1060,-69850,1709,-68176,1719,-68194,1987,-67934,1749,-67402,2117],[-50647,-274,-48393,-298,-48833,-1390,-50507,-1787,-50647,-274],[25260,-17793,26167,-19538,27700,-20531,28014,-21554,29364,-22194,27085,-23578,25443,-25715,24331,-25743,23150,-25289,21696,-26841,20684,-26822,20792,-25916,19982,-24777,19978,-22000,20972,-22000,20976,-18319,23218,-18000,23600,-18460,25260,-17793],[19496,43642,18459,42998,18456,42564,17667,42897,15738,44765,15788,45178,19348,44882,19118,44361,19582,44012,19244,43965,19496,43642],[-68471,-19410,-69626,-17200,-68842,-16339,-69421,-15641,-68687,-12502,-69580,-10952,-68622,-11110,-66574,-9900,-65396,-9712,-65389,-11247,-64993,-11976,-61789,-13526,-60508,-13790,-60274,-15089,-60583,-15099,-60176,-16269,-58344,-16285,-58394,-17234,-57494,-18215,-58092,-20151,-59089,-19286,-61757,-19646,-62650,-22234,-63859,-22007,-64324,-22828,-64604,-22229,-66221,-21802,-67196,-22821,-67708,-22889,-68759,-20417,-68471,-19410],[91634,27759,92051,26876,89765,26702,88739,27176,89981,28311,91634,27759],[1622,6217,1600,9050,787,10710,2806,12384,3595,11696,3836,10608,2774,9049,2705,6370,1622,6217],[-89160,17815,-88523,18446,-88131,18350,-88314,16633,-88894,15890,-89236,15894,-89160,17815],[4225,51386,5827,51126,5639,50843,6363,50317,5744,49919,5816,49553,4869,49787,4819,50154,4149,49971,4174,50246,2525,51096,4225,51386],[31765,52102,30757,51895,30545,51265,25785,51924,23604,51518,23654,52041,23175,52287,23917,52770,23485,53940,25749,54157,25782,54834,26775,55273,26458,55343,26595,55667,28118,56146,30908,55570,30800,54784,31754,53810,32708,53419,31257,53016,31765,52102],[89355,21722,88566,23675,88725,24275,88023,24628,88951,25259,88084,25888,88368,26565,89369,26006,89671,26214,89833,25292,92487,24904,91162,23661,91619,22980,91929,23687,92246,23683,92631,21307,92210,21359,92325,20791,91864,22350,91479,22885,90946,22596,90604,23591,90269,23456,90590,23267,90615,22362,90230,21829,89985,22466,89567,21767,89484,22275,89355,21722],[44819,39651,45783,39545,46115,38878,45481,39007,44819,39651],[48869,38436,47997,38854,48321,39399,47997,39684,46489,38906,46482,39555,45578,39977,45963,40234,45002,41291,46536,41088,46183,41658,46431,41890,47792,41199,48663,41786,50366,40279,49553,40194,48869,38436],[9527,47270,9751,47576,10183,47279,12210,47718,13016,47479,12814,48161,13815,48767,14690,48600,14992,49001,16882,48704,17149,48006,17066,47708,16422,47675,16677,47536,16454,47006,15957,46678,14550,46401,12480,46673,12170,47083,10132,46852,9527,47270],[143179,-11955,143755,-14349,144475,-14231,145288,-14943,145425,-16406,145911,-16913,146383,-18977,148759,-20290,149706,-22441,149976,-22550,150077,-22165,150674,-22418,150843,-23458,151833,-24123,153165,-25965,153119,-27194,153615,-28673,152946,-31435,152471,-32438,151293,-33581,150195,-35834,149932,-37528,147877,-37935,146217,-38728,146401,-39146,145396,-38535,145476,-38244,144961,-38500,144716,-38341,145119,-38091,144892,-37900,143539,-38822,141426,-38363,139784,-37245,139730,-36372,138970,-35580,139284,-35376,138186,-35613,138510,-35025,138088,-34169,137692,-35143,136882,-35240,137390,-34914,137934,-33579,137782,-32579,137239,-33629,136432,-34030,135968,-34982,135648,-34940,135122,-34586,135450,-34581,135219,-33959,134301,-33166,134233,-32548,131144,-31496,125917,-32298,124243,-33015,123508,-33916,119854,-33975,117863,-35054,116517,-34989,115009,-34256,114994,-33515,115358,-33640,115682,-33193,115700,-31695,115077,-30560,114857,-29143,113183,-26182,113835,-26501,113450,-25598,114217,-26289,113417,-24435,114022,-21882,114141,-22482,116708,-20654,117406,-20722,120999,-19604,122345,-18111,122331,-17059,122972,-16438,123562,-17521,123875,-16918,123605,-16224,124772,-16403,124405,-16299,124441,-15493,125063,-15443,124840,-15160,125355,-15120,125179,-14715,125629,-14257,126021,-14495,126053,-13978,126568,-14162,126903,-13743,127457,-14031,128181,-14712,128069,-15330,128577,-14774,129635,-15139,129848,-14828,129380,-14393,130622,-12431,131292,-12068,132714,-12124,132674,-11650,131821,-11302,131961,-11181,135028,-12193,135921,-11825,135705,-12210,136083,-12422,136540,-11957,136947,-12349,136461,-13226,135928,-13304,135453,-14924,139010,-16899,139248,-17328,140511,-17625,141411,-16070,141472,-13797,141930,-12740,141688,-12351,142455,-10707,143179,-11955],[130384,-11191,131270,-11190,131540,-11436,130950,-11926,130384,-11191],[137332,-35593,138124,-35853,136540,-35890,137332,-35593],[144720,-40672,146318,-41163,148215,-40854,148341,-42216,148215,-41971,148024,-42259,147981,-43156,147297,-42790,146872,-43613,146044,-43547,146206,-43316,145486,-42927,145198,-42231,145515,-42354,144766,-41391,144720,-40672],[45751,39562,43667,40127,43440,41107,45002,41291,45963,40234,45578,39977,46482,39555,46489,38906,46115,38878,45751,39562],[-57610,-30188,-58524,-34296,-57170,-35362,-57376,-35900,-56717,-36389,-56728,-36957,-58178,-38436,-61112,-38993,-62336,-38801,-62052,-39374,-62394,-40891,-63622,-41160,-65069,-40806,-64986,-42103,-64421,-42434,-63794,-42113,-63618,-42696,-64972,-42667,-64320,-42969,-65252,-43571,-65638,-45007,-66941,-45257,-67600,-46052,-66775,-47005,-65854,-47156,-65774,-47568,-66224,-47826,-65810,-47941,-67466,-48951,-67913,-49984,-68669,-49753,-68978,-50003,-68420,-50158,-69360,-51027,-69058,-51547,-69464,-51585,-68395,-52307,-71970,-51965,-72409,-51541,-72341,-50682,-73155,-50738,-73576,-49583,-72615,-48793,-72294,-48229,-72517,-47877,-71700,-46651,-71747,-45578,-71355,-45231,-72064,-44773,-71160,-44561,-71819,-44384,-71751,-43238,-72147,-42990,-72107,-42252,-71751,-42047,-71931,-40691,-71401,-38934,-70858,-38605,-71193,-36844,-70404,-36061,-70555,-35247,-69853,-34225,-69821,-33284,-70555,-31317,-69842,-30175,-70026,-29324,-69655,-28414,-68845,-27154,-68320,-26973,-68593,-26470,-68507,-24630,-67355,-24034,-67196,-22821,-66221,-21802,-64604,-22229,-64324,-22828,-63920,-22029,-62844,-21998,-61033,-23755,-57646,-25328,-58603,-27314,-55716,-27414,-54755,-26532,-54614,-25576,-53891,-25670,-53837,-27121,-55727,-28204,-57610,-30188],[-68654,-54854,-68629,-52652,-68240,-53081,-68489,-53262,-67294,-54050,-65180,-54678,-66512,-55032,-68654,-54854],[13074,-4635,12451,-5072,12505,-5695,12213,-5759,12019,-5004,12800,-4431,13074,-4635],[23967,-10872,23964,-12988,21980,-13000,22041,-16262,23380,-17641,20745,-18019,18956,-17804,18398,-17399,14017,-17410,13102,-16967,11742,-17250,11752,-15832,12552,-13438,13599,-12287,13848,-11054,12998,-9047,13380,-8370,12303,-6093,16432,-5900,17581,-8100,19341,-7966,19874,-6987,21782,-7315,22225,-11122,23967,-10872],[8577,36938,8206,36519,8246,34735,7501,33832,9045,32072,9311,30115,9805,29178,9884,26631,9423,26147,10255,24591,11508,24315,11968,23518,7483,20873,5837,19479,3256,19013,3130,19850,1755,20331,1147,21102,-8685,27285,-8678,28690,-8264,28980,-3667,30964,-3767,31690,-2864,32075,-1226,32108,-1064,32469,-1679,33318,-1795,34752,-2219,35104,1258,36519,3778,36896,5294,36648,6485,37085,8577,36938],[19341,41870,19705,42647,20522,42172,20490,41272,21030,40623,20205,39653,19323,40408,19579,41788,19341,41870],[65764,37569,68068,36950,68910,37333,69302,37116,70879,38457,71581,37910,71664,36696,73381,37462,73655,37240,74350,37418,74659,37394,74890,37231,74040,36826,72251,36734,71232,36122,71621,35182,70966,34530,71052,34049,69889,34007,70285,33368,69500,33019,69281,31936,66829,31264,66347,30803,66178,29836,64100,29391,60842,29858,61811,30914,61660,31382,60821,31495,60562,33059,60918,33505,60511,33639,60486,34094,60889,34320,61264,35620,62689,35255,63128,35846,64511,36340,64817,37132,65764,37569],[-45222,-78810,-43627,-78847,-42990,-79802,-43757,-80020,-43526,-80191,-49772,-80784,-54352,-80760,-53394,-80109,-52296,-80142,-50338,-79479,-50734,-79283,-50377,-78781,-49081,-78047,-46259,-77805,-43785,-78337,-45222,-78810],[-59323,-80196,-59827,-80734,-60583,-80947,-64270,-80748,-66772,-80293,-61634,-80343,-61195,-80257,-61685,-80020,-60580,-79741,-59323,-80196],[-70419,-68789,-68312,-70912,-68240,-71821,-69209,-72535,-73057,-72448,-70206,-72228,-71661,-72250,-71898,-72122,-70822,-71906,-72258,-71641,-73777,-71849,-73536,-72023,-73997,-72170,-75383,-71828,-74307,-71399,-72211,-71335,-73061,-71127,-72712,-71073,-69871,-71125,-69875,-70875,-71189,-70660,-69619,-70398,-71729,-70054,-71743,-69422,-72139,-69115,-70419,-68789],[-98092,-71913,-97347,-72189,-96382,-71837,-96126,-71896,-96980,-72222,-95532,-72248,-96051,-72576,-98164,-72556,-102315,-72082,-98092,-71913],[-123346,-73844,-120272,-73990,-121003,-74326,-122288,-74403,-123346,-73844],[-126331,-73286,-125265,-73667,-125798,-73802,-124541,-73740,-123836,-74226,-127213,-73724,-127429,-73446,-126331,-73286],[-159051,-79807,-161867,-79703,-164282,-79246,-163256,-78722,-162389,-78760,-159051,-79807],[166507,-77189,169275,-77455,169351,-77524,166730,-77850,166215,-77524,166507,-77189],[-31999,-79732,-30779,-79647,-29616,-79909,-30422,-80010,-31999,-79732],[-35534,-79090,-34051,-79357,-36600,-79283,-35534,-79090],[-70336,-79680,-71783,-79444,-70627,-78901,-66728,-78383,-70336,-79680],[-57926,-63806,-57480,-63962,-57221,-64221,-57908,-64410,-58438,-64113,-57926,-63806],[-63485,-64261,-62837,-64572,-64273,-64697,-63485,-64261],[-67988,-67474,-68820,-67754,-69137,-67516,-67711,-66632,-67970,-66981,-67686,-67148,-68237,-67372,-67988,-67474],[-73705,-70636,-74505,-70974,-76510,-70991,-74955,-70590,-73705,-70636],[-75682,-69882,-74440,-69950,-75804,-70038,-75682,-69882],[-74353,-73099,-74573,-73611,-76096,-73151,-75275,-73050,-75732,-72879,-75376,-72821,-74353,-73099],[-90806,-72611,-91511,-73196,-91670,-72623,-90806,-72611],[-65504,-79954,-66905,-79909,-67808,-79547,-66016,-79625,-65504,-79954],[-161636,-83027,-163047,-83097,-163796,-82843,-161636,-83027],[-160466,-81590,-163253,-81482,-163951,-81390,-162457,-81314,-160466,-81590],[-20691,-73625,-20490,-74493,-22034,-74106,-20691,-73625]],{"مازندران":[52.901,36.312,[[53862,36782,53476,36781,53403,36828,54015,36914,53265,36850,51868,36573,51038,36749,50593,36966,50433,36857,50432,36730,50360,36642,50835,36405,50848,36294,51202,36162,51445,36149,51760,36007,52006,35787,52184,35763,52568,35943,52987,35836,53065,35915,53223,35928,53371,36060,53679,36098,53881,36215,53954,36306,53880,36367,53913,36417,54131,36518,54098,36620,53869,36674,53862,36782],[54009,36649,54061,36715,54045,36821,53862,36782,53869,36674,54009,36649]]],"خراسان شمالی":[56.861,37.521,[[58371,37585,58227,37684,58155,37794,57357,37986,57371,38093,57239,38274,57010,38187,56756,38285,56424,38255,56319,38179,56310,37910,56216,37859,56001,37443,56014,37366,55908,37332,55909,37206,56009,37234,56063,37161,55994,37119,56040,37100,55984,36900,56021,36833,56226,36899,56365,36753,56361,36682,56532,36668,56721,36799,57030,36872,58054,36588,58106,36646,58099,36869,58301,36964,58159,37075,58243,37181,58420,37244,58317,37352,58371,37585]]],"کرمان":[57.483,29.933,[[59464,30517,59079,30908,59059,31008,58780,31155,58234,31580,57533,31823,56826,31960,56605,31922,56579,31711,56306,31574,56035,31570,55938,31377,55740,31275,54946,31028,54712,31066,54533,31014,54559,30583,54337,30381,54545,30189,54561,29626,54835,29580,55262,29095,55248,28747,55519,28694,56055,28879,56036,28376,56104,28235,56445,28131,56652,28143,56749,28265,56993,28241,57008,27974,57204,27895,57417,27891,57475,27793,57223,27577,57359,27574,57316,27361,57387,27266,57798,26943,58435,26732,58645,26559,58844,26483,59037,26548,58990,26759,58851,26831,58913,27000,58831,27254,58934,28030,59015,28107,59148,28127,59161,28251,59062,28416,59565,28510,59497,28961,59571,29082,59464,29374,59434,29872,59464,30517]]],"ایلام":[46.58,33.29,[[47480,33942,47318,33960,47387,33861,47295,33789,47106,33840,46997,33812,46975,33742,46725,33742,46356,33970,46299,33995,46278,33951,46055,34038,45983,33972,45867,33989,45854,33927,45969,33859,45860,33843,45770,33704,45693,33691,45772,33637,45753,33593,45907,33638,45961,33561,45863,33493,46007,33508,46190,33264,46212,33197,46040,33095,46165,33069,46097,32982,46447,32933,47168,32457,47380,32473,47567,32225,47529,32142,47664,32049,47839,32137,48035,32354,48016,32524,47901,32568,47988,32611,47910,32721,48010,32779,47994,32844,47010,33384,47024,33424,46839,33567,46885,33620,47038,33585,47068,33710,47411,33737,47514,33828,47480,33942]]],"لرستان":[48.001,33.522,[[47969,32658,48088,32689,48049,32806,48280,32997,48632,32975,48719,32896,48765,32968,48900,32885,49006,32915,49367,32845,49516,32725,49574,32737,49591,32789,49745,32825,49640,32970,49708,32982,49669,33050,49915,33066,49871,33191,50020,33364,49796,33447,49603,33641,49619,33742,49528,33688,49361,33738,49382,33695,49284,33604,49216,33613,49142,33722,49017,33699,48976,33840,49012,33906,48956,33922,49078,34015,48852,34003,48718,34124,48586,34064,48527,34107,48483,34010,48352,34007,47700,34378,47694,34276,47488,34183,47424,34076,47514,33828,47408,33735,47068,33710,47038,33585,46885,33620,46841,33556,47232,33248,47934,32900,48013,32790,47911,32724,47969,32658]]],"مرکزی":[49.676,34.255,[[49948,33387,49984,33492,50192,33531,50233,33603,50563,33628,50701,33726,50887,33706,51050,33820,51050,34038,50885,34191,50651,34256,50442,34201,50335,34442,50148,34473,50086,34584,50167,34821,50409,34752,50489,34860,50705,34868,50654,35018,50880,35210,50940,35459,50353,35571,50004,35504,49674,35529,49682,35447,49395,35386,49351,35281,49466,35179,49445,35087,49411,35034,49306,35085,49260,35042,49414,35002,49390,34917,49170,34866,49103,34754,49135,34614,49001,34597,49055,34505,48950,34390,49122,34249,49094,34163,49175,34112,48962,33950,49012,33906,48976,33840,49017,33699,49142,33722,49216,33613,49284,33604,49382,33695,49361,33738,49528,33688,49619,33742,49596,33657,49651,33586,49807,33438,49948,33387]]],"چهارمحال و بختیاری":[50.822,31.926,[[49516,32725,50446,31647,50293,31482,50354,31425,50640,31428,51149,31150,51224,31224,51330,31196,51260,31461,51305,31662,51369,31713,51285,31802,51412,31862,51429,32000,51346,32140,50973,32388,51008,32524,50887,32696,50565,32672,50527,32718,50458,32661,50518,32632,50491,32591,50315,32537,50154,32664,49982,32635,49732,32808,49516,32725]]],"کرمانشاه":[46.282,34.498,[[47480,33942,47432,34096,47487,34113,47488,34183,47694,34276,47695,34375,47887,34255,48105,34467,48047,34623,47999,34587,47866,34633,47802,34843,47928,34929,47840,34939,47729,35062,47361,35053,47308,35006,47327,34939,47173,34972,47173,34903,47081,34891,47125,34804,47067,34792,47089,34758,46783,34739,46744,34840,46556,34922,46500,35036,46158,35283,46108,35241,46201,35201,46155,35159,46191,35111,46059,35038,45922,35095,45865,34896,45788,34912,45792,34853,45690,34815,45653,34723,45743,34538,45531,34602,45521,34481,45440,34459,45496,34337,45584,34303,45582,34146,45408,33977,45512,33946,45689,33691,45770,33704,45860,33843,45969,33859,45854,33927,45867,33989,45983,33972,46055,34038,46278,33951,46299,33995,46356,33970,46725,33742,46975,33742,46997,33812,47106,33840,47295,33789,47387,33861,47318,33960,47480,33942]]],"همدان":[48.695,35.05,[[49078,34015,49175,34112,49094,34163,49122,34249,48951,34399,49055,34505,49001,34597,49135,34614,49103,34754,49163,34861,49390,34917,49414,35002,49260,35042,49306,35085,49411,35034,49445,35087,49466,35179,49351,35281,49428,35427,49161,35493,49127,35569,48780,35734,48728,35702,48775,35601,48710,35551,48252,35720,47974,35574,47889,35584,47940,35397,48034,35363,48192,35093,48144,34971,47953,34971,47802,34843,47866,34633,47999,34587,48047,34623,48101,34530,48086,34418,47989,34401,47887,34255,48054,34213,48187,34080,48379,34001,48483,34010,48527,34107,48586,34064,48718,34124,48852,34003,49078,34015]]],"قزوین":[49.882,36.084,[[50787,36437,50201,36678,49788,36559,49475,36613,49281,36816,49108,36778,48972,36553,49110,36434,49425,36327,49413,36074,49055,35878,48903,35982,48784,35884,48736,35724,49048,35617,49161,35493,49506,35403,49682,35447,49688,35534,50230,35541,50163,35614,50244,35648,50250,35807,50426,36002,50678,36115,50432,36245,50413,36309,50496,36342,50848,36294,50857,36346,50787,36437]]],"گیلان":[49.779,37.012,[[50593,36966,50310,37141,50199,37379,49918,37477,49467,37466,49097,37639,48932,37903,48882,38442,48662,38393,48582,38460,48574,38362,48690,38222,48571,37902,48592,37803,48654,37779,48612,37652,48715,37474,48905,37314,48932,37150,49475,36613,49788,36559,50201,36678,50356,36639,50432,36730,50433,36857,50593,36966]]],"زنجان":[48.427,36.56,[[48753,35570,48784,35884,48891,35974,49055,35878,49209,35982,49302,35976,49398,36046,49434,36193,49391,36268,49425,36327,49110,36434,48976,36546,49108,36778,49281,36816,48922,37177,48790,37139,48738,37186,48578,37103,48392,37252,48150,37221,47999,37112,47852,37172,47768,37077,47524,37067,47174,36792,47291,36686,47403,36413,47941,36311,47995,36140,47903,36002,47982,35971,47868,35907,48000,35933,48051,35807,48526,35588,48753,35570]]],"سمنان":[55.279,35.48,[[53017,35854,53156,35796,52383,35338,52258,35441,52035,35494,51986,35576,51930,35559,51944,35361,51873,35278,52045,35050,51834,34506,52140,34403,52564,34405,52881,34249,55912,34243,56454,35000,56691,35062,56856,35202,57000,35215,57052,35315,56991,35442,57035,35564,56722,35860,56731,36090,56800,36239,56698,36388,56817,36462,56862,36568,56769,36616,56758,36704,56361,36682,56365,36753,56221,36901,56015,36834,55979,36996,56040,37100,55994,37119,56063,37161,56009,37234,55909,37206,55908,37332,55720,37271,55564,36929,55401,36817,55010,36767,54865,36629,54649,36618,54509,36515,53939,36437,53880,36367,53954,36306,53881,36215,53679,36098,53371,36060,53223,35928,53065,35915,53017,35854]]],"اصفهان":[52.035,33.173,[[49732,32808,49982,32635,50154,32664,50315,32537,50491,32591,50518,32632,50458,32661,50527,32718,50565,32672,50887,32696,51008,32524,50973,32388,51346,32140,51429,32000,51412,31862,51285,31802,51369,31713,51305,31662,51260,31461,51337,31297,51342,31063,51508,30878,51789,30701,51968,31194,51937,31413,52130,31657,52247,31662,52381,31552,52762,31496,52998,31496,53194,31573,53010,31855,53059,32332,53015,32515,53462,32695,53842,32686,53941,32799,54224,32899,54348,33053,54745,33066,54897,33180,54992,33126,55223,33324,55386,33365,55498,33529,55479,34252,52881,34249,52564,34405,52140,34403,51801,34511,51147,34439,51012,34372,50995,34235,50908,34152,51050,34038,51024,33786,50887,33706,50701,33726,50576,33632,50233,33603,50192,33531,49984,33492,49948,33387,50015,33372,50000,33307,49871,33191,49921,33072,49722,33084,49654,33010,49708,32982,49638,32977,49749,32856,49732,32808]]],"کهگیلویه و بویراحمد":[50.832,30.852,[[50293,31482,50248,31418,50300,31358,50247,31306,49955,31211,49971,31013,49886,30964,50070,30830,50210,30932,50254,30756,50393,30731,50534,30600,50506,30531,50386,30524,50521,30390,50574,29925,50687,29996,50847,29966,50956,30156,51269,30280,51238,30336,51295,30385,51143,30564,51177,30650,51350,30563,51399,30464,51619,30444,51741,30372,51826,30436,51887,30601,51378,30997,51330,31196,51041,31179,50925,31298,50789,31314,50640,31428,50380,31417,50293,31482]]],"کردستان":[47.005,35.6,[[47840,34939,48144,34971,48192,35093,47866,35558,48252,35720,48051,35807,48000,35933,47861,35916,47982,35971,47903,36002,47995,36140,47934,36315,47371,36438,47392,36334,47346,36278,47161,36243,46789,36427,46320,36378,46145,36463,45954,36393,45955,36244,45699,36236,45641,36139,45672,36106,45554,36074,45558,35995,45764,35799,46079,35858,46168,35800,46340,35820,46277,35729,46036,35705,45985,35496,46158,35283,46500,35036,46556,34922,46744,34840,46768,34743,47089,34758,47067,34792,47125,34804,47081,34891,47173,34903,47173,34972,47327,34939,47308,35006,47400,35062,47729,35062,47840,34939]]],"آذربایجان غربی":[44.788,38.858,[[47329,36611,47102,36832,46998,36745,46878,36780,46899,36895,46789,37054,46457,37021,46496,37094,46448,37101,46200,36944,46005,37151,45751,37184,45781,37228,45541,37481,45216,38178,45082,38333,45340,38486,45233,38665,45265,38854,45453,38993,45457,39051,45320,39196,45153,39216,45087,39351,44965,39421,44897,39605,44613,39782,44467,39684,44422,39412,44051,39404,44097,39204,44226,39096,44190,38934,44315,38809,44254,38718,44322,38624,44300,38394,44513,38341,44402,38252,44393,38146,44223,37888,44388,37863,44445,37771,44621,37727,44568,37645,44614,37602,44580,37448,44799,37310,44750,37113,44906,37010,44904,36861,44837,36797,45057,36703,45002,36538,45082,36425,45272,36394,45305,36274,45266,36253,45381,36084,45349,35979,45558,35995,45554,36074,45672,36106,45641,36139,45699,36236,45955,36244,45954,36393,46117,36460,46320,36378,46789,36427,47081,36251,47313,36251,47392,36334,47329,36611]]],"فارس":[53.529,28.551,[[54561,29626,54243,29596,54103,29793,54098,29938,53864,30194,53926,30334,53929,30557,53879,30630,53471,30732,52969,31015,52832,31187,52956,31251,52968,31364,52801,31495,52381,31552,52202,31670,52046,31596,51937,31413,51968,31194,51785,30702,51887,30601,51826,30436,51741,30372,51619,30444,51399,30464,51350,30563,51177,30650,51143,30564,51295,30385,51238,30336,51269,30280,50956,30156,50847,29966,50687,29996,50603,29944,50714,29873,50644,29827,50704,29792,51000,29783,51278,29701,51321,29498,51587,29391,51960,28821,52125,28200,52388,27993,52603,27581,53050,27275,53354,27191,53410,27114,53496,27101,53542,27158,53784,27046,54035,27230,53973,27354,54353,27459,55126,27430,55579,27797,55387,27999,55453,28541,55252,28725,55262,29095,54835,29580,54561,29626]]],"بوشهر":[51.547,28.619,[[50577,30125,50200,30295,50104,30141,50168,30014,50132,29930,50238,29886,50325,29735,50661,29433,50663,29286,50674,29299,50693,29311,50701,29314,50716,29310,50716,29309,50729,29312,50682,29301,50639,29175,50652,29117,50904,29087,50891,28939,50830,28997,50805,28920,50885,28821,51028,28812,51086,28512,51283,28234,51264,28129,51403,27923,51694,27820,52050,27837,52198,27704,52433,27647,52673,27460,52670,27399,52576,27387,52694,27293,52944,27330,52603,27581,52388,27993,52158,28146,51960,28821,51587,29391,51321,29498,51278,29701,50648,29817,50714,29873,50539,29967,50577,30125],[50295,29274,50304,29216,50324,29211,50336,29260,50295,29274],[50873,29073,50863,29013,50885,28996,50899,29016,50873,29073],[51359,27989,51306,28053,51322,28003,51359,27989],[51438,27861,51463,27861,51406,27919,51438,27861],[50689,29285,50666,29289,50658,29243,50689,29285]]],"اردبیل":[48.217,38.233,[[48582,38460,48459,38608,48321,38602,48249,38726,48021,38838,48010,38907,48333,39021,48308,39109,48150,39198,48129,39265,48369,39380,48032,39693,47807,39659,47378,39455,47431,39319,47505,39295,47502,39000,47563,38978,47512,38916,47598,38819,47431,38756,47570,38616,47287,38302,47467,38250,47487,38182,47787,38251,47862,38006,47937,37950,47893,37868,47999,37895,48151,37810,48029,37663,48061,37515,48156,37478,48149,37416,48335,37239,48417,37246,48578,37103,48738,37186,48790,37139,48922,37177,48905,37314,48715,37474,48596,37691,48654,37779,48592,37803,48571,37902,48690,38222,48574,38362,48582,38460]]],"گلستان":[55.27,37.437,[[54126,36492,54509,36515,54649,36618,54865,36629,55001,36764,55401,36817,55548,36914,55720,37271,56014,37366,56001,37443,56216,37859,56310,37910,56289,38085,55756,38125,55443,38086,54840,37746,54793,37525,54674,37437,54587,37460,54245,37320,53971,37346,54046,37037,54000,36976,54045,36949,54061,36715,54009,36649,54113,36606,54126,36492]]],"خراسان رضوی":[59.22,35.633,[[56532,36668,56758,36704,56769,36616,56862,36568,56817,36462,56698,36388,56800,36239,56731,36090,56722,35860,57035,35564,56991,35442,57052,35315,57000,35215,56844,35198,56691,35062,56488,35029,56228,34710,56438,34682,56672,34754,56790,34837,56834,34954,57153,35076,57516,35071,57787,34822,57557,34598,57794,34333,58071,34235,58320,34315,58465,34127,58636,34022,58706,34100,59259,34150,59536,34104,59611,34015,59991,34005,60144,33856,60334,33984,60533,34000,60537,34151,60672,34303,60918,34305,60739,34518,61001,34643,61146,35081,61092,35264,61190,35293,61187,35400,61283,35538,61217,35676,61245,35897,61117,35962,61231,36118,61149,36317,61186,36564,61146,36646,60346,36629,60043,37021,59772,37125,59553,37136,59397,37317,59411,37436,59353,37528,59229,37512,58823,37704,58713,37649,58550,37706,58474,37641,58311,37662,58371,37585,58317,37352,58420,37244,58243,37181,58159,37075,58301,36964,58099,36869,58082,36600,57936,36585,57490,36769,57030,36872,56721,36799,56532,36668]]],"خراسان جنوبی":[59.247,32.627,[[59464,30517,59934,30753,59977,30920,60222,30951,60299,31023,60249,31124,60352,31205,60667,31289,60853,31448,60816,32027,60883,32198,60583,33130,60866,33421,60851,33482,60946,33513,60581,33597,60533,34000,60334,33984,60144,33856,59991,34005,59611,34015,59536,34104,59259,34150,58706,34100,58636,34022,58465,34127,58320,34315,58071,34235,57766,34347,57557,34598,57787,34822,57545,35065,57318,35096,56865,34974,56740,34783,56612,34732,56438,34682,56228,34710,55920,34246,55479,34252,55498,33529,55386,33365,55808,32787,56221,32594,56544,32232,56653,32087,56605,31922,56940,31954,58078,31659,59059,31008,59079,30908,59464,30517]]],"سیستان و بلوچستان":[60.561,27.2,[[58844,26483,59083,26030,58998,25938,59219,25741,59218,25468,59259,25497,59260,25439,59389,25464,59356,25481,59342,25491,59356,25547,59388,25473,59594,25393,59820,25403,59887,25342,60072,25380,60198,25324,60275,25388,60468,25287,60406,25375,60540,25442,60607,25394,60611,25285,61173,25171,61182,25124,61422,25059,61496,25181,61565,25186,61515,25246,61532,25301,61570,25180,61618,25177,61672,25648,61736,25742,61840,25745,61820,25849,61891,25883,61818,25967,61897,26263,62033,26334,62215,26268,62303,26508,62445,26567,62795,26651,63197,26647,63251,27092,63333,27118,63283,27213,63188,27261,62937,27201,62776,27253,62848,27463,62761,28026,62793,28279,62597,28248,62389,28432,61910,28564,61479,29024,61507,29062,61353,29276,61360,29378,60873,29859,61804,30835,61832,31088,61778,31302,61707,31376,60856,31487,60743,31329,60276,31150,60299,31023,60222,30951,59977,30920,59877,30710,59464,30517,59434,29872,59464,29374,59571,29082,59497,28961,59565,28510,59062,28416,59161,28251,59148,28127,59015,28107,58934,28030,58831,27254,58913,27000,58851,26831,58990,26759,59037,26548,58844,26483]]],"قم":[51.165,34.806,[[50908,34152,50995,34235,51012,34372,51127,34433,51834,34506,51965,34865,51489,35107,51170,35178,51012,35138,50849,35173,50654,35018,50705,34868,50489,34860,50409,34752,50160,34814,50086,34584,50148,34473,50335,34442,50432,34207,50651,34256,50796,34236,50908,34152]]],"البرز":[50.903,35.992,[[50848,36294,50496,36342,50413,36309,50432,36245,50678,36115,50417,35994,50250,35807,50244,35648,50169,35624,50183,35582,50230,35541,50353,35571,50397,35638,51002,35695,51026,35742,51114,35730,51093,35809,51243,35940,51413,35893,51459,36140,51202,36162,50848,36294]]],"آذربایجان شرقی":[46.424,37.988,[[48333,37243,48019,37617,48151,37810,47999,37895,47893,37868,47937,37950,47862,38006,47787,38251,47487,38182,47467,38250,47287,38302,47570,38616,47431,38756,47598,38819,47512,38916,47563,38978,47502,39000,47505,39295,47363,39422,47098,39277,47019,39167,46839,39137,46534,38867,46346,38917,46148,38842,45453,38993,45271,38865,45233,38665,45340,38489,45097,38349,45103,38264,45204,38200,45501,37546,45781,37228,45751,37184,46005,37151,46184,36950,46448,37101,46496,37094,46472,37019,46726,37070,46863,37000,46878,36780,46998,36745,47096,36831,47198,36799,47524,37067,47768,37077,47872,37175,47999,37112,48150,37221,48333,37243]]],"یزد":[54.923,32.068,[[56579,31711,56653,32087,56240,32577,55823,32774,55512,33252,55386,33365,55325,33355,54992,33126,54897,33180,54745,33066,54348,33053,54224,32899,53941,32799,53842,32686,53462,32695,53015,32515,53059,32332,53010,31855,53204,31590,52998,31496,52801,31495,52978,31323,52946,31241,52832,31187,52969,31015,53377,30825,53459,30737,53879,30630,53929,30557,53926,30334,53864,30194,54098,29938,54103,29793,54243,29596,54561,29626,54545,30189,54337,30381,54559,30583,54533,31014,54712,31066,54946,31028,55740,31275,55938,31377,56035,31570,56256,31553,56579,31711]]],"هرمزگان":[57.789,26.335,[[55248,28747,55451,28552,55387,27999,55580,27809,55257,27496,55126,27430,54629,27468,54109,27408,53969,27350,54035,27230,53793,27046,53542,27158,53496,27101,53410,27114,53354,27191,52944,27330,52738,27274,52959,27139,53460,26980,53495,26848,53726,26701,54011,26758,54192,26704,54287,26732,54391,26605,54560,26590,54624,26500,54846,26518,55253,26783,55468,26752,55574,26826,55532,26859,55677,26973,55638,26979,55773,26981,55776,26993,55755,27018,55748,27035,55751,27042,55761,27041,55760,27050,55765,27056,55771,27060,55810,26977,56139,27154,56664,27174,56651,27126,56711,27164,56755,27090,56814,27158,56782,27067,56814,27096,56834,27086,56830,27091,56834,27097,56821,27099,56819,27102,56821,27109,56830,27115,56872,27116,56834,27108,56845,27080,56794,27062,56868,27062,56824,27040,56854,27012,56858,27019,56875,27019,56898,27055,56901,27057,56908,27059,56877,27003,56882,27006,56884,27016,56887,27018,56893,27019,56902,27015,56906,27036,56935,27056,56902,27014,56876,27002,56862,27006,56911,26980,56939,26987,56940,27005,56959,27020,56954,26941,56913,26966,56947,26922,56955,26918,56966,26925,56979,26926,56986,26924,56966,26924,56963,26919,56955,26917,56948,26920,56949,26918,56929,26940,56934,26917,57012,26907,56936,26908,57087,26598,57062,26358,57215,26156,57170,26025,57273,25938,57302,25790,57739,25744,57812,25689,57765,25636,57937,25706,58129,25557,58553,25607,58810,25576,59022,25415,59109,25404,59242,25444,59224,25464,59204,25442,59134,25419,59122,25429,59137,25494,59153,25456,59214,25517,59219,25741,58998,25938,59083,26030,58844,26483,58645,26559,58435,26732,57798,26943,57387,27266,57316,27361,57359,27574,57223,27577,57475,27793,57417,27891,57204,27895,57008,27974,57000,28235,56749,28265,56652,28143,56445,28131,56136,28211,56036,28376,56055,28879,55519,28694,55248,28747],[56156,26999,55889,26902,55734,26945,55818,26789,55262,26657,55272,26555,55852,26732,55944,26690,56170,26909,56267,26928,56286,26944,56156,26999],[54023,26563,53912,26522,54042,26504,54023,26563],[53174,26850,53246,26795,53389,26797,53347,26822,53174,26850],[56413,26859,56320,26850,56335,26821,56413,26859],[56494,27086,56426,27045,56496,27043,56494,27086],[55892,26686,55845,26629,55857,26611,55902,26630,55892,26686],[54529,26255,54539,26305,54507,26314,54489,26295,54529,26255],[59218,25468,59181,25502,59157,25449,59218,25468],[53651,26687,53609,26663,53672,26678,53651,26687],[54553,25895,54503,25920,54495,25903,54553,25895],[55057,25861,55009,25876,55035,25856,55057,25861],[55323,26249,55289,26270,55296,26248,55323,26249]]],"خوزستان":[48.961,31.683,[[47664,32049,47866,31784,47683,31395,47683,30998,48032,30995,48024,30477,48151,30435,48203,30321,48273,30336,48408,30211,48383,30123,48458,29994,48679,29889,48712,30005,48690,30016,48683,30043,48646,30057,48631,30087,48595,30096,48573,30120,48564,30144,48583,30196,48553,30208,48498,30181,48483,30184,48470,30190,48497,30182,48551,30210,48579,30203,48591,30185,48590,30169,48566,30143,48581,30113,48634,30087,48650,30058,48682,30047,48694,30015,48725,30012,48741,30093,48592,30243,48647,30230,48617,30254,48615,30265,48927,30033,48940,30088,48906,30122,48911,30137,48906,30140,48899,30133,48889,30132,48858,30143,48831,30161,48822,30184,48953,30126,48901,30281,48828,30332,48786,30301,48735,30299,48695,30325,48691,30357,48736,30301,48821,30335,48879,30317,48924,30408,49056,30425,48951,30467,48998,30509,49029,30458,49059,30512,49070,30423,49117,30435,49102,30514,49146,30450,49150,30451,49155,30486,49160,30495,49156,30502,49159,30508,49167,30483,49151,30459,49161,30448,49208,30512,49242,30430,49270,30466,49322,30473,49262,30410,49189,30407,49230,30392,49239,30384,49260,30395,49262,30395,49265,30392,49269,30392,49241,30373,49230,30391,49194,30400,49267,30312,49220,30351,49260,30291,49218,30157,49493,30144,49561,30005,49942,30209,50112,30151,50200,30295,50521,30166,50521,30390,50386,30524,50506,30531,50534,30600,50393,30731,50254,30756,50210,30932,50070,30830,49886,30964,49971,31013,49955,31211,50247,31306,50300,31358,50254,31448,50446,31647,50240,31940,49937,32186,49912,32316,49367,32845,49006,32915,48900,32885,48765,32968,48719,32896,48632,32975,48271,32995,48049,32806,48088,32689,47969,32658,47988,32611,47901,32568,48016,32524,48035,32354,47976,32334,47985,32264,47664,32049],[48674,30207,48731,30021,48889,30003,48879,30056,48674,30207],[48937,30355,48916,30353,48932,30317,48937,30355]]],"تهران":[51.519,35.508,[[51459,36140,51413,35893,51243,35940,51093,35809,51114,35730,50397,35638,50353,35571,50952,35453,50869,35160,51145,35181,51489,35107,51965,34865,52045,35050,51873,35278,51944,35361,51930,35559,51986,35576,52035,35494,52258,35441,52383,35338,53156,35796,52568,35943,52237,35770,52073,35763,51878,35860,51760,36007,51459,36140]]]}]
        const rad=Math.PI/180,pi=Math.PI,cos=Math.cos,sin=Math.sin
        function vec(lon,lat){
            const r=cos(lat*rad)
            return [r*sin(lon*rad),sin(lat*rad),r*cos(lon*rad)]
        }
        function line(coords){
            const v=[]
            for(let i=0;i<coords.length;i+=2)v.push(...vec(coords[i]/1000,coords[i+1]/1000))
            return new Float32Array(v)
        }
        const land=world.map(line),states=Object.entries(iran).map(([name,[lon,lat,polys]])=>({name,lon,lat,center:vec(lon,lat),rings:polys.map(line)}))
        const net=[]
        for(let x=-180;x<180;x+=15){
            const a=[]
            for(let y=-90;y<=90;y+=2)a.push(...vec(x,y))
            net.push(a)
        }
        for(let y=-75;y<=75;y+=15){
            const a=[]
            for(let x=-180;x<=180;x+=2)a.push(...vec(x,y))
            net.push(a)
        }
        const badge=$('.kg-tag'),tip=$('.kg-tip'),select=$('#atlas .province')
        const quiet=matchMedia('(prefers-reduced-motion:reduce)')
        let lon=54,lat=32,zoom=1,w,h,r,cx,cy,sl,cl,sp,cp,dpr,frame,drag,target,hover='',selected=select.value
        const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
        const texture=document.createElement('canvas')
        texture.width=texture.height=9
        const ink=texture.getContext('2d')
        ink.fillStyle='rgba(153,246,255,.5)'
        for(const [x,y] of [[2,2],[6.5,6.5]]){
            ink.beginPath();ink.arc(x,y,.88,0,2*pi);ink.fill()
        }
        const dots=ctx.createPattern(texture,'repeat')
        function locatePoint([x,y,z]){
            const a=x*sl+z*cl
            return [cx+r*(x*cl-z*sl),cy-r*(y*cp-a*sp),a*cp+y*sp]
        }
        function trace(path,points,polygon){
            let seen=false,pen=false
            for(let i=0;i<points.length;i+=3){
                const x=points[i],y=points[i+1],z=points[i+2],a=x*sl+z*cl,depth=a*cp+y*sp
                if(depth<=0&&!polygon){pen=false;continue}
                let u=x*cl-z*sl,v=a*sp-y*cp
                if(depth<=0){
                    const d=Math.hypot(u,v)||1;u/=d;v/=d
                }else seen=true
                if(!pen)path.moveTo(cx+u*r,cy+v*r)
                else path.lineTo(cx+u*r,cy+v*r)
                pen=true
            }
            if(polygon)path.closePath()
            return seen
        }
        const ring=(x,y,n)=>{ctx.beginPath();ctx.arc(x,y,n,0,pi*2)}
        // Orthographic inverse projection, kept in sync with the province hit paths.
        const layerCanvas=document.createElement('canvas'),paint=layerCanvas.getContext('2d')
        let clouds,terrain,lastView='',bitmap
        function loadSurface(name,ready){
            const image=new Image()
            image.onload=()=>{
                const map=document.createElement('canvas')
                map.width=image.naturalWidth;map.height=image.naturalHeight
                const c=map.getContext('2d')
                try{
                    c.drawImage(image,0,0)
                    ready(c.getImageData(0,0,map.width,map.height).data)
                    lastView=''
                    schedule()
                }catch{/* Keep the vector globe if the image is unavailable. */}
            }
            image.src=window.images?.[name]||base+'assets/'+name+'.jpg'
        }
        loadSurface('kg-blue-marble',a=>clouds=a)
        loadSurface('kg-relief',a=>terrain=a)
        function surface(){
            const moving=target||drag
            const scale=Math.min(dpr,(moving?320:zoom>2?540:820)/w)
            const width=Math.max(1,Math.round(w*scale)),height=Math.max(1,Math.round(h*scale))
            const view=[lon,lat,zoom,w,h,width,height].join()
            if(view!==lastView){
                lastView=view
                if(layerCanvas.width!==width||layerCanvas.height!==height||!bitmap){
                    layerCanvas.width=width;layerCanvas.height=height
                    bitmap=paint.createImageData(width,height)
                }
                const out=bitmap.data,sky=clouds||terrain,soil=terrain||clouds
                const mix=terrain?clamp((zoom-1.25)/1.9,0,1):0
                const center=1024+(((lon%360)+540)%360-180)*1024/180,unit=1024/pi
                const dx=w/(width*r),dy=h/(height*r)
                for(let j=0,k=0;j<height;j++){
                    const y=(height*.5-j-.5)*dy,ym=1-y*y
                    for(let i=0;i<width;i++,k+=4){
                        const x=(i+.5-width*.5)*dx,z2=ym-x*x
                        if(z2<0){out[k+3]=0;continue}
                        const z=Math.sqrt(z2)
                        const uu=center+Math.atan2(x,z*cp-y*sp)*unit, u=(uu+65536)&2047
                        const vv=512-Math.asin(z*sp+y*cp)*unit, v=clamp(vv,0,1023)|0
                        const offset=(v*2048+u)*4
                        const light=.46+.64*Math.max(0,z*.87-x*.39+y*.31)
                        const ambient=1-z
                        let red=sky[offset],green=sky[offset+1],blue=sky[offset+2]
                        if(mix){
                            const tx=uu*5400/2048-3000.5,ty=vv*5400/2048-450.5
                            const alpha=mix*clamp(Math.min(tx,ty,973-tx,838-ty)/90,0,1)
                            if(alpha>0){
                                const ix=tx|0,iy=ty|0,fx=tx-ix,fy=ty-iy,j=4*(iy*975+ix)
                                const tl=alpha*(1-fx)*(1-fy),tr=alpha*fx*(1-fy),bl=alpha*(1-fx)*fy,br=alpha*fx*fy
                                red=red*(1-alpha)+soil[j]*tl+soil[j+4]*tr+soil[j+3900]*bl+soil[j+3904]*br
                                green=green*(1-alpha)+soil[j+1]*tl+soil[j+5]*tr+soil[j+3901]*bl+soil[j+3905]*br
                                blue=blue*(1-alpha)+soil[j+2]*tl+soil[j+6]*tr+soil[j+3902]*bl+soil[j+3906]*br
                            }
                        }
                        out[k]=red*light*.95+5
                        out[k+1]=green*light+9+18*ambient
                        out[k+2]=blue*light*1.04+16+48*ambient
                        out[k+3]=255
                    }
                }
                paint.putImageData(bitmap,0,0)
            }
            ctx.drawImage(layerCanvas,0,0,w,h)
        }
        function draw(){
            sl=sin(lon*rad);cl=cos(lon*rad);sp=sin(lat*rad);cp=cos(lat*rad)
            cx=w/2;cy=h/2;r=baseRadius()*zoom
            ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
            ctx.save()
            ring(cx,cy,r)
            ctx.fillStyle='#0a244d';ctx.shadowColor='#36bff6';ctx.shadowBlur=zoom>1.6?0:22*dpr;ctx.fill();ctx.shadowBlur=0;ctx.clip()
            const sea=ctx.createRadialGradient(cx-r*.38,cy-r*.52,0,cx,cy,r*1.08)
            sea.addColorStop(0,'#1c5785');sea.addColorStop(.64,'#0c315b');sea.addColorStop(1,'#040f2e')
            ctx.fillStyle=sea;ctx.fillRect(0,0,w,h)
            if(clouds)surface()
            else {
            const ground=new Path2D(),mesh=new Path2D()
            for(const l of land){
                const path=new Path2D()
                if(trace(path,l,true))ground.addPath(path)
            }
            const fill=ctx.createLinearGradient(0,0,w*.7,h)
            fill.addColorStop(0,'#51b7c8');fill.addColorStop(.57,'#24769a');fill.addColorStop(1,'#133665')
            ctx.fillStyle=fill;ctx.fill(ground,'evenodd')
            ctx.fillStyle=dots;ctx.fill(ground,'evenodd')
            ctx.lineWidth=.65;ctx.strokeStyle='#89eaf77a';ctx.stroke(ground)
            net.forEach(l=>trace(mesh,l,false))
            ctx.strokeStyle='#b9e8ff29';ctx.stroke(mesh)
            }
            const shade=ctx.createRadialGradient(cx-r*.24,cy-r*.34,r*.43,cx,cy,r)
            shade.addColorStop(0,'#071b3d00');shade.addColorStop(.86,'#00123588');shade.addColorStop(.99,'#4fc4fa66');shade.addColorStop(1,'#b3fcffbf')
            ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
            const active=states.find(s=>s.name===selected)
            const veil=new Path2D()
            veil.rect(0,0,w,h)
            for(const s of states){
                s.path=new Path2D()
                s.visible=false
                for(const poly of s.rings)if(trace(s.path,poly,true))s.visible=true
                if(s.visible)veil.addPath(s.path)
            }
            if(zoom>1.3){
                ctx.globalAlpha=clamp((zoom-1.3)/2.2,0,1)
                ctx.fillStyle='#061d4399';ctx.fill(veil,'evenodd')
                ctx.globalAlpha=1
            }
            states.forEach((s,i)=>{
                if(!s.visible)return
                ctx.fillStyle=s.name===hover?'#ffcf65dc':s===active?'#13fad5ed':zoom<2?'#4ef4cc80':['#085e6b88','#0953728c','#03665b8a','#1c538080'][i%4]

                ctx.fill(s.path)
                ctx.lineWidth=zoom>2?1.12:.45;ctx.strokeStyle=zoom>2?'#ddfffed9':'#bbfffdab';ctx.stroke(s.path)
            })
            const [px,py,depth]=locatePoint(active.center)
            badge.hidden=depth<.18||px<18||px>w-18||py<42||py>h-15
            if(!badge.hidden){
                badge.style.left=px+'px';badge.style.top=py+'px'
                badge.classList.toggle('kg-east',px>w*.65)
                if(zoom<2&&!clouds){
                    for(const to of [[12,45],[100,13],[37,8],[82,56]]){
                        const [x,y,z]=locatePoint(vec(...to))
                        if(z<.26)continue
                        ctx.beginPath();ctx.moveTo(px,py)
                        ctx.quadraticCurveTo((x+px)*.5,(y+py)*.5-Math.abs(x-px)*.37,x,y)
                        ctx.lineWidth=1;ctx.strokeStyle='#c2ffef8a';ctx.stroke()
                        ring(x,y,2);ctx.fillStyle='#dafffc';ctx.fill()
                    }
                }
            }
            ctx.restore()
            stage.classList.toggle('kg-near',zoom>1.3)
            stage.style.setProperty('--fade',clamp((zoom-1.05)/.55,0,1))
            
            $('#kgPlus').disabled=zoom>=9
            $('#kgMinus').disabled=zoom<=1
        }
        function tick(time){
            frame=0
            if(target){
                const t=clamp((time-target.start)/target.duration,0,1),k=1-(1-t)**3
                if(target.intro){
                    const ease=v=>v*v*(3-2*v)
                    const spin=ease(clamp(t/.71,0,1)),near=ease(clamp((t-.34)/.66,0,1))
                    lon=target.a+target.dx*spin
                    lat=target.b+target.dy*spin
                    zoom=Math.pow(iranZoom(),near)
                }else{
                    lon=target.a+target.dx*k;lat=target.b+target.dy*k;zoom=target.c+target.dz*k
                }
                if(t>=1)target=null
                else schedule()
            }
            draw()
        }
        function schedule(){if(!frame)frame=requestAnimationFrame(tick)}
        function fly(x,y,z,d=620){
            tip.hidden=true;hover=''
            target=null
            if(quiet.matches){lon=x;lat=y;zoom=z;draw();return}
            target={a:lon,b:lat,c:zoom,dx:((x-lon)%360+540)%360-180,dy:y-lat,dz:z-zoom,start:performance.now(),duration:d}
            schedule()
        }
        function fit(){
            const framed=w&&Math.abs(zoom-iranZoom())<.001&&Math.abs(lat-32.4)<.001
            w=canvas.clientWidth;h=canvas.clientHeight
            if(framed)zoom=iranZoom()
            dpr=Math.min(devicePixelRatio||1,2)
            canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
            draw()
        }
        fit()
        new ResizeObserver(fit).observe(canvas)
        function update(pos,changed){
            const [region,town]=places[pos]
            badge.textContent=region+' · '+town
            const s=states.find(v=>v.name===region)
            selected=region
            if(changed&&s)fly(s.lon,s.lat,6.5)
            else draw()
        }
        function baseRadius(){return Math.min(w*.465,h*.462)}
        function iranZoom(){return Math.min(w*.427/.161,h*.435/.138)/baseRadius()}
        function focusIran(){fly(53.6,32.4,iranZoom())}
        function home(){fly(54,32,1)}
        $('#kgIran').onclick=focusIran
        $('#kgReset').onclick=home
        const scale=k=>fly(lon,lat,clamp(zoom*k,1,9),330)
        $('#kgPlus').onclick=()=>scale(1.65)
        $('#kgMinus').onclick=()=>scale(1/1.65)
        function hit(x,y){
            if(Math.hypot(x-cx,y-cy)>r)return
            return states.find(s=>s.visible&&ctx.isPointInPath(s.path,x*dpr,y*dpr))
        }
        const local=e=>{const b=canvas.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
        canvas.onpointerdown=e=>{
            if(!e.isPrimary||e.button!==0)return
            target=null;tip.hidden=true;hover=''
            canvas.setPointerCapture(e.pointerId)
            drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:lon,b:lat,moved:false}
        }
        canvas.onpointermove=e=>{
            if(drag){
                if(e.pointerId!==drag.id)return
                const dx=e.clientX-drag.x,dy=e.clientY-drag.y
                if(Math.hypot(dx,dy)>4)drag.moved=true
                if(!drag.moved)return
                lon=drag.a-dx*65/r;lat=clamp(drag.b+dy*65/r,-86,86)
                schedule();return
            }
            if(target||e.pointerType!=='mouse')return
            const [x,y]=local(e),s=hit(x,y),name=s?.name||''
            canvas.style.cursor=name?'pointer':'grab'
            if(name!==hover){hover=name;schedule()}
            tip.hidden=!name
            if(name){tip.textContent=name;tip.style.left=clamp(x,68,w-68)+'px';tip.style.top=Math.max(42,y-10)+'px'}
        }
        canvas.onpointerup=e=>{
            if(drag?.id!==e.pointerId)return
            const moved=drag.moved;drag=null
            schedule()
            if(moved)return
            const [x,y]=local(e),s=hit(x,y)
            if(s){
                if(select.value!==s.name){select.value=s.name;select.dispatchEvent(new Event('change',{bubbles:true}))}
                else fly(s.lon,s.lat,6.5)
            }else if(zoom<2){
                const [u,v,z]=locatePoint(vec(53.6,32.4))
                if(z>0&&Math.hypot(x-u,y-v)<r*.28)focusIran()
            }
        }
        canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null;schedule()}
        canvas.onpointerleave=()=>{tip.hidden=true;if(hover){hover='';schedule()}}
        canvas.onkeydown=e=>{
            const step=14/zoom
            const commands={ArrowLeft:()=>fly(lon+step,lat,zoom,210),ArrowRight:()=>fly(lon-step,lat,zoom,210),ArrowUp:()=>fly(lon,Math.min(86,lat+step),zoom,210),ArrowDown:()=>fly(lon,Math.max(-86,lat-step),zoom,210),Home:home,Enter:focusIran,'+':()=>scale(1.65),'-':()=>scale(1/1.65)}
            if(commands[e.key]){e.preventDefault();commands[e.key]()}
        }
        if(quiet.matches)focusIran()
        else{
            lon=-9;lat=19
            fly(53.6,32.4,iranZoom(),2850)
            target.intro=true
        }
        return update
    }

    function landing() {
        $('#atlas').innerHTML = `
          <div class="intro"><small>${ico('compass')} راهنمای محلی ${brand}</small>
          <h1>کجای <span>ایران</span> هستید؟</h1>
          <p>روی استان بزنید و شهر خودتان را انتخاب کنید.</p>
          ${pair}<button id="discover"></button></div>
          <div class="kg-cosmos">
            <div class="kg-stage">
              <div class="kg-orbit"></div><div class="kg-orbit second"></div>
              <canvas tabindex="0" id="kgEarth" aria-label="کره زمین، چرخش با کلیدهای جهت، نمای ایران با اینتر و بازگشت با هوم"></canvas>
              <span class="kg-tag" hidden></span><span class="kg-tip" hidden></span>
            </div>
            <div class="kg-tools">
              <button id="kgIran">${ico('map-pin')}نمای نزدیک ایران</button>
              <button id="kgPlus" title="بزرگ‌نمایی" aria-label="بزرگ‌نمایی">${ico('plus')}</button>
              <button id="kgMinus" title="کوچک‌نمایی" aria-label="کوچک‌نمایی">${ico('minus')}</button>
              <button id="kgReset" title="بازگشت به نمای زمین" aria-label="بازگشت به نمای زمین">${ico('globe')}</button>
              <button id="kgInfo" title="راهنمای نقشه" aria-label="راهنمای نقشه">${ico('info')}</button>
            </div>
          </div>`
        $('#kgInfo').onclick=()=>show('choose','راهنمای کره زمین','<p>با کشیدن کره، زمین را بچرخانید. برای انتخاب راحت‌تر، نمای نزدیک ایران را بزنید و روی استان موردنظر بزنید. شهر را از فهرست انتخاب کنید. نشانگر، محدوده استان را مشخص می‌کند و موقعیت دقیق شهر نیست.</p><p>برای چرخاندن با صفحه‌کلید از کلیدهای جهت و برای بزرگ‌نمایی از + و − استفاده کنید. کلید Home نمای اول را برمی‌گرداند.</p><small>مرزها برای نمایش ساده شده‌اند. منابع نقشه</small><p dir="ltr"><a href="https://www.naturalearthdata.com/">Natural Earth</a> · <a href="https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/">NASA Blue Marble / Reto Stöckli, NASA Earth Observatory / Blue Marble Next Generation, August 2004</a> · <a href="https://www.geoboundaries.org/">geoBoundaries gbOpen IRN ADM1 (2017)</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> / Wambacher · <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a></p>')
        const updateEarth=mountEarth()
        locate($('#atlas'), cityIndex, (pos, changed) => {
            updateEarth(pos,changed)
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
