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
    const mg=regions['مازندران']
    if(mg.indexOf('گلوگاه')!==mg.lastIndexOf('گلوگاه'))mg[mg.lastIndexOf('گلوگاه')]='گلوگاه (بابل)'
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
    const groups = expandedDirectory.map(([name, icon, items],group16) => ({
        name,
        icon,
        children: items.map((name) => ({ name,g:group16 })),
    }))
    function link(n) {
        return (
            '<a href="' +
            url(
                'category',
                services.findIndex((x) => x.name === n.name && (n.g==null||x.g===n.g)),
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
                '<div class="btTitle"><strong><a class="dLink" href="'+d16Browse(groups.indexOf(g))+'">' +
                esc(g.name) +
                ' · همهٔ زیردسته‌ها</a></strong><small>' +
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
            '<a class="dAll" href="'+d16Browse()+'">نمایش همهٔ دسته‌بندی‌ها '+ico('arrow-left')+'</a>'+familySearch()+'<div class="k6hits" hidden></div><div class="btAcc">' +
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
    // Pinsu Navigation 3
    const kvNav = header.querySelector('nav')
    const kvDock = $('.dock')
    header.classList.add('kn3')
    kvDock.classList.add('kn3dock')
    const here = page==='home'?kvDock.firstElementChild:page==='category'?
        kvDock.querySelector('[data-open=cats]'):kvDock.querySelector('[data-open="'+page+'"]')
    here?.setAttribute('aria-current','page')
    for(const a of kvNav.querySelectorAll('a')){
        if(a.getAttribute('href')===url(page))a.setAttribute('aria-current','page')
    }
    const searchTrigger=header.querySelector('[data-open=search]')
    searchTrigger.insertAdjacentHTML('beforeend','<kbd dir="ltr">Ctrl K</kbd>')
    for(const el of document.querySelectorAll('header [data-open],.dock [data-open]')){
        if(['search','menu','place','cats'].includes(el.dataset.open))el.setAttribute('aria-haspopup','dialog')
    }
    const links3=$('#menu').content.querySelector('.links')
    Array.from(links3.children).forEach((a,i)=>{
        if(i===0)a.innerHTML=ico('map-pin')+'<span>'+esc(city)+'</span><small>تغییر شهر</small>'
        else a.insertAdjacentHTML('afterbegin',ico(['','layers','book-open','circle-help','phone','info','heart','store'][i]||'link'))
        a.insertAdjacentHTML('beforeend',ico('chevron-left'))
        if(a.getAttribute('href')===url(page))a.setAttribute('aria-current','page')
    })
    links3.querySelector('button').insertAdjacentHTML('afterend','<button data-open="cats">'+ico('layout-grid')+'دسته‌بندی‌ها'+ico('chevron-left')+'</button>')
    links3.insertAdjacentHTML('beforebegin','<div class="kn-start">'+ico('compass')+'<b>کاوش در '+esc(city)+'</b><button data-open="search" aria-label="جست‌وجو">'+ico('search')+'</button></div>')
    buttons.forEach((b,i)=>{
        b.setAttribute('aria-controls','kn-pane')
        b.setAttribute('aria-label',groups[i].name+'، '+fa(groups[i].children.length)+' زیردسته')
    })
    pane.id='kn-pane'
    pane.setAttribute('aria-label','زیردسته‌ها')
    pane.setAttribute('role','region')
    document.addEventListener('keydown',e=>{
        if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&layer.hidden&&!document.body.classList.contains('ow-active')){
            e.preventDefault();hide();live()
        }
    })
    body.addEventListener('toggle',e=>{
        const item=e.target
        if(item.matches('.btAcc details[open]')){
            const scroller=layer.querySelector('section')
            scroller.scrollTop+=item.getBoundingClientRect().top-scroller.getBoundingClientRect().top-layer.querySelector('.bar').offsetHeight-8
        }
    },true)
    function live(){
        hide()
        show('live','جست‌وجو در پینسو',`
          <div class="kn-field">${ico('search')}<input id="instant" type="search" autocomplete="off" maxlength="90" placeholder="نام کسب‌وکار، خدمت یا محله" aria-label="جست‌وجو" enterkeyhint="search">
          <button id="kn-location" aria-controls="kn-area" aria-expanded="false">${ico('map-pin')}<b></b>${ico('chevron-down')}</button></div>
          <div id="kn-area" hidden>${pair}<button id="kn-apply">جست‌وجو در این شهر</button></div>
          <div id="found"></div>`)
        const input=$('#instant'),area=$('#kn-area'),loc=$('#kn-location'),found=$('#found')
        let pos=cityIndex,stock,index,timer
        const local=read('recentNav',[])
        let recent=Array.isArray(local)?local.filter(x=>typeof x==='string').slice(0,4):[]
        const terms=(arr,icon)=>arr.map(t=>`<button data-knterm="${esc(t)}">${ico(icon)}${esc(t)}</button>`).join('')
        function toggleArea(on){
            area.hidden=!on
            loc.setAttribute('aria-expanded',on)
            if(!on)input.focus()
        }
        loc.onclick=()=>toggleArea(area.hidden)
        $('#kn-apply').onclick=()=>toggleArea(false)
        locate(body,cityIndex,p=>{
            pos=p
            loc.querySelector('b').textContent=places[p][1]
            stock=catalog(p)
            index=stock.map(x=>normalize([x.n,x.z,services[x.cat].name,services[x.cat].group,...tagsFor(x)].join(' ')))
            update()
        })
        function update(){
            clearTimeout(timer)
            if(!input.isConnected)return
            const text=input.value.trim(),parts=text.split(/\s+/).map(normalize).filter(Boolean)
            const list=parts.length?stock.filter((x,i)=>parts.every(t=>index[i].includes(t))):stock
            const types=parts.length?services.filter(s=>parts.every(t=>normalize(s.name+s.group).includes(t))).slice(0,5):[]
            const cityName=esc(places[pos][1])
            let html=''
            if(!text){
                if(recent.length)html+='<div class="kn-row">جست‌وجوهای اخیر<button id="kn-clear">پاک کردن</button></div><div class="kn-chips">'+terms(recent,'history')+'</div>'
                html+='<div class="kn-row">جست‌وجوی سریع</div><div class="kn-chips">'+terms(['کافه','داروخانه','آرایشگاه','باشگاه','کارواش'],'search')+'</div>'
            }else if(types.length)html+='<div class="kn-row">خدمات مرتبط</div><div class="kn-chips">'+types.map(link).join('')+'</div>'
            if(list.length){
                html+=`<div class="kn-row" role="status">${text?fa(list.length)+' نتیجه در ':'پیشنهادهای '}${cityName}<small>فهرست نمایشی</small></div>`
                html+=list.slice(0,text?6:3).map(x=>`<a class="kn-hit" href="${url('business',x.i)}">${identity(x)}<span><b>${esc(x.n)}</b><small>${esc(x.city+'، '+x.z)}</small></span><em>${ico('star')}${fa(x.r)}</em>${ico('chevron-left')}</a>`).join('')
                html+=`<a class="kn-all" href="${url(text?'search':'categories')}${text?'?kn='+encodeURIComponent(text):''}">${text?'مشاهده همه نتایج':'همه خدمات '+cityName}${ico('arrow-left')}</a>`
            }else html+='<div class="kn-none" role="status">'+ico('search-x')+'<b>در '+cityName+' نتیجه‌ای پیدا نشد</b><span>عبارت کوتاه‌تری بنویسید یا شهر را تغییر دهید.</span><button data-knterm="">پاک کردن جست‌وجو</button></div>'
            found.innerHTML=html
            found.scrollTop=0
            lucide.createIcons({root:found})
            if(found.querySelector('[data-lucide]:not(svg)'))icons()
        }
        found.onclick=e=>{
            const b=e.target.closest('button')
            if(b?.id==='kn-clear'){recent=[];write('recentNav',[]);update();input.focus();return}
            if(b?.hasAttribute('data-knterm')){input.value=b.dataset.knterm;toggleArea(false);update();return}
            const a=e.target.closest('a')
            if(!a)return
            commit(pos)
            const t=input.value.trim()
            if(t)write('recentNav',[t,...recent.filter(v=>v!==t)].slice(0,4))
            if(a.href===location.href){e.preventDefault();history.replaceState(null,'');location.reload()}
        }
        input.oninput=()=>{clearTimeout(timer);timer=setTimeout(update,110)}
        input.onkeydown=e=>{
            if(e.isComposing)return
            if(e.key==='Enter'||e.key==='ArrowDown'){
                e.preventDefault();update()
                if(e.key==='Enter')found.querySelector('.kn-all')?.click()
                else found.querySelector('.kn-hit')?.focus()
            }
        }
        found.onkeydown=e=>{
            if(!e.target.matches('.kn-hit')||!['ArrowDown','ArrowUp'].includes(e.key))return
            e.preventDefault()
            const hits=[...found.querySelectorAll('.kn-hit')],i=hits.indexOf(e.target)
            ;(e.key==='ArrowDown'?hits[i+1]||found.querySelector('.kn-all'):hits[i-1]||input).focus()
        }
    }
    if(page==='categories'&&params.has('kn')&&history.state?.kxCity!==city){
        try{history.replaceState({kxCity:city,term:params.get('kn').slice(0,90)},'')}catch{}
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
        const address = x.demo ? (x.city + '، ' + x.z) : (x.a || (x.city + '، ' + x.z))
        const profileState = x.demo ? 'نمونه نمایشی' : 'پروفایل کسب‌وکار'
        return `<article class="kv-place kv-place--premium" data-cafe="${x.i}" data-category="${x.cat}">
            <div class="kv-body">
              <div class="kv-place__identity">
                <div class="kv-place__brand">${identity(x)}<div class="kv-place__heading"><small>${esc(s.group)} <span>·</span> ${esc(s.name)}</small><h3><a href="${detail}">${esc(x.n)}</a></h3></div></div>
                ${like(x.i)}
              </div>
              <div class="kv-place__trust"><div class="kv-place__rating">${score(x)}</div>${availability(x)}</div>
              <div class="kv-place__details">
                <p class="kv-address kv-place__address">${ico('map-pin')}<span>${esc(address)}</span></p>
                <div class="kv-tags">${tagsFor(x).map(t=>'<span>'+esc(t)+'</span>').join('')}</div>
              </div>
              <div class="kv-place__footnote"><span>${ico('map-pinned')}${esc(x.city+'، '+x.z)}</span><span>${ico('store')} ${profileState}</span></div>
            </div>
            <a class="kv-place__media" href="${detail}" aria-label="مشاهده صفحه ${esc(x.n)}">
              <span class="kv-place__image">${visual(x)}</span>
              <span class="kv-place__media-shade"></span>
              <span class="kv-place__media-top"><span class="kv-place__category-pill">${ico(s.icon)}${esc(s.name)}</span><span class="kv-place__media-count">${ico('images')} تصاویر مجموعه</span></span>
              <span class="kv-place__media-bottom"><span>${ico('scan-eye')} مشاهده فضای کسب‌وکار</span>${ico('arrow-up-left')}</span>
            </a>
            <div class="kv-actions kv-place__actions">
                <button type="button" data-ways="${x.i}">${ico('message-circle')}ارتباط</button>
                ${compareButton(x)}
                <a class="kv-place__profile-link" href="${detail}">${ico('arrow-left')}صفحه کسب‌وکار</a>
                <a class="kv-place__booking" href="${url('booking',x.i)}">${ico('calendar-days')}رزرو</a>
            </div>
        </article>`
    };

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
        // Pinsu Selection 14
        let tray=$('#kvTray')
        if(!tray){
            tray=document.createElement('div')
            tray.id='kvTray'
            document.body.appendChild(tray)
        }
        tray.hidden=!compared.length||matrixPage
        tray.innerHTML=`<button data-clear-match aria-label="پاک کردن مقایسه">${ico('x')}</button>
          <div class="qAvatars">${compared.map(i=>'<a href="'+url('business',i)+'" aria-label="'+esc(record(i).n)+'">'+visual(record(i))+'</a>').join('')}</div>
          <button data-show-match>${ico('columns-2')} مقایسه (${fa(compared.length)} از ۳) ${ico('arrow-left')}</button>`
        all('[data-match]').forEach(b=>b.setAttribute('aria-pressed',String(compared.includes(+b.dataset.match))))
        all('.qTotal').forEach(el=>el.textContent=fa(compared.length))
        icons()
    }
    const savedPage14=page==='favorites',matrixPage=savedPage14&&params.get('view')==='compare'
    const compareURL=url('favorites')+'?view=compare'
    // K14 seed
    let differences=false,search14='',sort14='new',scope14='all',open14=false
    const location14=x=>x.city+'، '+x.z
    const detail14=x=>url('business',x.i)
    const rating14=x=>fa(x.r)+' از ۵'
    const fields14=[
        ['امتیاز کاربران','star',rating14],
        ['تعداد دیدگاه‌ها','message-square',x=>fa(x.v)+' دیدگاه'],
        ['نوع فعالیت','store',x=>services[x.cat].name],
        ['شهر و محله','map-pin',location14],
        ['وضعیت فعلی','clock',x=>hours(x)[0]],
        ['خدمات','layers',x=>tagsFor(x).join('، ')],
        ['نشانی','navigation',x=>x.a||location14(x)]
    ]
    function compareTable14(compact=false){
        const list=compared.map(record)
        if(!list.length)return ''
        const fields=fields14.filter(([, ,value])=>!differences||list.length<2||new Set(list.map(value)).size>1)
        return `<div class="qMatrix" style="--qty:${list.length}">
            <div class="qLine qHeads">${list.map(x=>`<div><a href="${detail14(x)}">${visual(x)}<strong>${esc(x.n)}</strong></a>
            <button data-match="${x.i}" aria-label="حذف ${esc(x.n)} از مقایسه">${ico('x')}</button></div>`).join('')}</div>
            ${fields.map(([name,ic,value])=>`<div class="qRow"><h3>${ico(ic)}${name}</h3>
            <div class="qLine">${list.map(x=>`<div>${value===rating14?'<b>'+ico('star')+esc(value(x))+'</b>':esc(value(x))}</div>`).join('')}</div></div>`).join('')||'<p class="qNo">در این معیارها تفاوتی وجود ندارد.</p>'}
            <div class="qLine qReserve">${list.map(x=>`<div><a href="${url('booking',x.i)}" aria-label="رزرو ${esc(x.n)}">${ico('calendar-days')} رزرو</a>${compact?'':`<button data-ways="${x.i}">ارتباط</button>`}</div>`).join('')}</div></div>`
    }
    function comparison(limit=false){
        if(!compared.length)return close()
        show('compareSheet','مقایسهٔ کسب‌وکارها',`
           ${limit?'<p role="alert">حداکثر سه مجموعه را می‌توانید مقایسه کنید. ابتدا یکی را حذف کنید.</p>':''}
           <div class="qMini"><a href="${compareURL}">${compared.length<3?'افزودن و مقایسه در صفحهٔ کامل':'نمایش صفحهٔ کامل'} ${ico('arrow-left')}</a></div>
           ${compareTable14(true)}`)
    }
    function notify14(text,undo){
        let toast=$('#qToast')
        if(!toast){toast=document.createElement('div');toast.id='qToast';toast.setAttribute('role','status');document.body.appendChild(toast)}
        clearTimeout(notify14.timer)
        toast.hidden=false
        toast.textContent=text
        if(undo){
            const b=document.createElement('button');b.textContent='برگرداندن'
            b.onclick=()=>{toast.hidden=true;undo()}
            toast.appendChild(b)
        }
        notify14.timer=setTimeout(()=>toast.hidden=true,5500)
    }
    function commit14(next){
        if(!write(compareKey,next)){notify14('ذخیرهٔ مقایسه در مرورگر انجام نشد.');return false}
        compared=next;updateTray()
        if(matrixPage)renderMatrix14()
        return true
    }
    function savedCard14(x,i){
        const title=esc(x.n)
        return `<article class="qCard" style="--delay:${Math.min(i,5)*48}ms">
          <div class="qMain">
            <a class="qImage" aria-label="${title}" href="${detail14(x)}">${visual(x)}<b>${ico('star')}${fa(x.r)}</b></a>
            <div class="qInfo"><div>${identity(x)}<span>${esc(services[x.cat].name)}</span></div>
            <h2><a href="${detail14(x)}">${title}</a></h2>
            <p>${ico('map-pin')}${esc(location14(x))}</p>
            <div>${availability(x)}<small>${fa(x.v)} نظر</small></div></div>
            <button data-qremove="${x.i}" aria-label="حذف ${title} از علاقه‌مندی‌ها" title="حذف از علاقه‌مندی‌ها">${ico('heart')}</button>
          </div><div class="qActions">${compareButton(x)}<button data-ways="${x.i}">${ico('phone')}ارتباط</button>
          <a href="${detail14(x)}">مشاهدهٔ پروفایل ${ico('arrow-left')}</a></div></article>`
    }
    function results14(){
        const filtered=[...fav].reverse().map(record).filter(x=>(scope14==='all'||x.city===city)&&(!open14||hours(x)[1])&&normalize([x.n,services[x.cat].name,x.city,x.z,...tagsFor(x)].join(' ')).includes(normalize(search14)))
        if(sort14==='best')filtered.sort((a,b)=>b.r-a.r||b.v-a.v)
        if(sort14==='reviews')filtered.sort((a,b)=>b.v-a.v)
        if(sort14==='old')filtered.reverse()
        $('#qCount').textContent=fa(fav.length)
        $('#qFound').textContent=fa(filtered.length)+' مجموعه'
        $('#qList').innerHTML=filtered.map(savedCard14).join('')||`<div class="qBlank">${ico(fav.length?'search':'heart')}<h2>${fav.length?'مجموعه‌ای با این مشخصات پیدا نشد':'هنوز جایی را ذخیره نکرده‌اید'}</h2>${fav.length?'<button id="qReset">پاک کردن فیلترها</button>':'<p>با لمس قلب روی کارت هر کسب‌وکار، آن را به این فهرست اضافه کنید.</p><a href="'+url('categories')+'">کشف کسب‌وکارها</a>'}</div>`
        if($('#qReset'))$('#qReset').onclick=()=>{search14='';sort14='new';scope14='all';open14=false;renderSaved14()}
        icons()
    }
    function renderSaved14(){
        $('#qBody').innerHTML=`<div class="qTools">
          <label>${ico('search')}<input type="search" aria-label="جست‌وجو در علاقه‌مندی‌ها" placeholder="نام، محله یا نوع خدمت" id="qSearch" value="${esc(search14)}"></label>
          <select aria-label="شهر" id="qCity"><option value="all">همهٔ شهرها</option><option value="city">فقط ${esc(city)}</option></select>
          <button id="qOpen" aria-pressed="${open14}">${ico('clock')}الان باز</button>
          <select aria-label="ترتیب نمایش" id="qSort"><option value="new">تازه‌ترین</option><option value="old">قدیمی‌ترین</option><option value="best">بالاترین امتیاز</option><option value="reviews">بیشترین نظر</option></select>
          </div>
          <div class="qCaption"><h2>ذخیره‌های من</h2><span id="qFound" role="status"></span></div><div id="qList"></div>`
        $('#qSearch').oninput=e=>{search14=e.target.value;results14()}
        $('#qSort').value=sort14;$('#qCity').value=scope14
        $('#qSort').onchange=e=>{sort14=e.target.value;results14()}
        $('#qCity').onchange=e=>{scope14=e.target.value;results14()}
        $('#qOpen').onclick=e=>{open14=!open14;e.currentTarget.setAttribute('aria-pressed',open14);results14()}
        results14()
    }
    function picker14(){
        show('qPicker','افزودن کسب‌وکار',`<label class="qPickSearch">${ico('search')}<input id="qPick" type="search" aria-label="نام، محله یا خدمت" placeholder="نام، محله یا خدمت"></label><p>از ذخیره‌ها و مجموعه‌های ${esc(city)} انتخاب کنید.</p><div id="qOptions"></div>`)
        const pool=[...new Set([...fav].reverse().concat(compared.flatMap(i=>listFor(record(i).cat).map(x=>x.i)),catalog(cityIndex).map(x=>x.i)))]
        const find=()=>{
            const q=normalize($('#qPick').value),hits=[]
            for(const i of pool){
                if(compared.includes(i))continue
                const x=record(i)
                if(!normalize(x.n+x.city+x.z+services[x.cat].name).includes(q))continue
                hits.push(x)
                if(hits.length>=30)break
            }
            $('#qOptions').innerHTML=hits.map(x=>`<button data-qadd="${x.i}">${visual(x)}<span><b>${esc(x.n)}</b><small>${esc(location14(x))}${fav.includes(x.i)?' · ذخیره‌شده':''}</small></span>${ico('plus')}</button>`).join('')||'<p>نتیجه‌ای پیدا نشد. عبارت کوتاه‌تری بنویسید.</p>'
            icons()
        }
        $('#qPick').oninput=find;find()
    }
    function renderMatrix14(){
        const n=compared.length
        $('#qBody').innerHTML=`<div class="qTools qCommands">
          <b>${fa(n)} از ۳ مجموعه</b>
          ${n>1?`<button aria-pressed="${differences}" id="qDiff">${ico('list-filter')}فقط تفاوت‌ها</button>`:''}
          ${n?'<button data-clear-match>پاک کردن</button>':''}
          ${n<3?`<button id="qAdd">${ico('plus')}افزودن مجموعه</button>`:''}</div>
          ${n===0?`<div class="qBlank">${ico('columns-2')}<h2>اولین مجموعه را انتخاب کنید</h2><p>تا سه کسب‌وکار را از فهرست ذخیره‌ها یا شهر خودتان کنار هم ببینید.</p><button id="qStart">انتخاب کسب‌وکار</button></div>`:(n===1?'<p class="qNo">برای دیدن تفاوت‌ها یک مجموعهٔ دیگر اضافه کنید.</p>':'')+compareTable14()}`
        if($('#qDiff'))$('#qDiff').onclick=()=>{differences=!differences;renderMatrix14();$('#qDiff').focus({preventScroll:true})}
        if($('#qAdd'))$('#qAdd').onclick=picker14
        if($('#qStart'))$('#qStart').onclick=picker14
        icons()
    }
    if(savedPage14)queueMicrotask(()=>{
        const host=$('#view')
        host.classList.add('q14')
        document.title=(matrixPage?'مقایسهٔ کسب‌وکارها':'علاقه‌مندی‌ها')+' | '+brand
        host.innerHTML=`<div class="qHero"><div><span>${ico('map-pin')}${esc(city)}</span>
          <h1>${matrixPage?'مقایسهٔ <em>کسب‌وکارها</em>':'علاقه‌مندی‌های <em>من</em>'}</h1>
          <p>${matrixPage?'امتیاز، ساعت کار و خدمات را کنار هم ببینید.':'جاهایی که برای مراجعهٔ بعدی ذخیره کرده‌اید.'}</p></div><svg class="qArt" viewBox="0 0 430 206" aria-hidden="true">
<defs>
<linearGradient id="qMint" x2="0" y2="1"><stop stop-color="#c1fff2"/><stop offset="1" stop-color="#48ccb5"/></linearGradient>
<linearGradient id="qRed" x2=".8" y2="1"><stop stop-color="#ffac94"/><stop offset=".46" stop-color="#ff7279"/><stop offset="1" stop-color="#e44369"/></linearGradient>
<clipPath id="qFold"><path d="M37 161 94 68l90 19 75-26 83 21 55 96-121-23-97 32Z"/></clipPath>
<path id="qStar" d="M0-10Q1 0 10 0Q0 1 0 10Q-1 0-10 0Q0-1 0-10" fill="#ffe5ab"/>
</defs>
<ellipse cx="221" cy="170" rx="177" ry="23" fill="#011b35" opacity=".32"/>
<g class="qMap">
<path fill="#247a83" d="M37 161v8l142 27 97-32 121 23v-9l-121-29-97 31Z"/>
<g clip-path="url(#qFold)"><rect width="430" height="200" fill="url(#qMint)"/>
<path fill="#8ad2dc" d="M96 60Q143 84 139 119T231 199H164Q108 153 112 121T53 82"/>
<path d="M40 118L202 155 323 104 374 115M171 36l-74 161m215-149 40 170M35 83l173 36 85-46M205 66l21 131m28-74 147 36" stroke="#fff9db" stroke-width="9" fill="none"/>
<path d="M184 87L179 190 276 155 259 61" fill="#0b5376" opacity=".22"/>
<path class="qRoute" d="M105 131Q126 94 187 130T298 120L322 142" stroke="#0a6674" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
</g></g>
<g fill="#183c60"><ellipse cx="112" cy="128" rx="11" ry="4"/><ellipse cx="314" cy="135" rx="11" ry="4"/><ellipse cx="218" cy="132" rx="30" ry="7" opacity=".3"/></g>
<g class="qFloater"><path fill="#ffd493" d="M111 121q-24-25-24-40a24 24 0 0 1 48 0q0 15-24 40"/><circle fill="#fff9dd" cx="111" cy="81" r="10"/></g>
<g class="qFloater qDelay"><path fill="#27b5a4" d="M315 127q-28-30-28-48a28 28 0 0 1 56 0q0 18-28 48"/><path d="M304 78l8 9 15-17" stroke="white" fill="none" stroke-width="6" stroke-linecap="round"/></g>
<g class="qPin"><path fill="url(#qRed)" d="M217 127q-48-46-48-72a48 48 0 0 1 96 0q0 26-48 72"/><path fill="#fff9ee" d="M217 80Q180 56 195 40q11-10 22 2 11-12 22-2Q254 56 217 80"/></g>
<g class="qShine"><use href="#qStar" x="48" y="58"/><use href="#qStar" x="281" y="28"/><use href="#qStar" x="385" y="86"/></g>
</svg>
</div>
          <div class="qTabs"><a href="${url('favorites')}" ${!matrixPage?'aria-current="page"':''}>${ico('heart')}ذخیره‌ها <b id="qCount">${fa(fav.length)}</b></a>
          <a href="${compareURL}" ${matrixPage?'aria-current="page"':''}>${ico('columns-2')}مقایسه <b class="qTotal">${fa(compared.length)}</b></a></div>
          <div id="qBody"></div>`
        if(matrixPage)renderMatrix14();else renderSaved14()
        updateTray()
    })
    document.addEventListener('click',e=>{
        const el=e.target.closest('button')
        if(!el)return
        const d=el.dataset
        if(d.ways!=null)ways(record(+d.ways))
        if('showMatch' in d){
            if(savedPage14)location.href=compareURL
            else comparison()
        }
        if('clearMatch' in d){
            const before=[...compared]
            if(commit14([]))notify14('فهرست مقایسه پاک شد.',()=>commit14(before))
        }
        if(d.qadd!=null&&compared.length<3&&!compared.includes(+d.qadd)){
            if(commit14([...compared,+d.qadd]))close()
        }
        if(d.qremove!=null){
            const id=+d.qremove,index=fav.indexOf(id)
            if(index<0)return
            const next=fav.filter(i=>i!==id)
            if(!write('fav',next))return notify14('تغییر ذخیره نشد.')
            fav=next;save();results14()
            notify14('از ذخیره‌ها حذف شد.',()=>{
                if(fav.includes(id))return
                const restored=[...fav];restored.splice(index,0,id)
                if(write('fav',restored)){fav=restored;save();results14()}
            })
        }
        if(d.match!=null){
            const id=+d.match,inside=!!el.closest('.compareSheet')
            if(compared.includes(id))commit14(compared.filter(n=>n!==id))
            else if(compared.length<3)commit14([...compared,id])
            else return comparison(true)
            if(inside)comparison()
        }
    })


    function directoryPage() {
        // Pinsu Explorer 2
        const source = catalog(cityIndex)
        const zones = [...new Set(source.map(x=>x.z).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'fa'))
        const index = source.map(x=>normalize([x.n,x.z,services[x.cat].name,services[x.cat].group,...tagsFor(x)].join(' ')))
        const chips = [['nowOpen','clock','اکنون باز'],['highRated','star','امتیاز ۴٫۵ به بالا'],['likedOnly','heart','ذخیره‌شده‌ها']]
        const screen=out.closest('main')
        screen.classList.add('kx-directory')
        screen.querySelector('h1').hidden=true
        out.innerHTML=`<section class="kx-hero">
          <svg class="kx-art" viewBox="0 0 640 230" aria-hidden="true" preserveAspectRatio="xMinYMax slice">
<defs>
<linearGradient id="kxSky" x2="0.8" y2="1"><stop stop-color="#11304e"/><stop offset="1" stop-color="#1b827f"/></linearGradient>
<linearGradient id="kxDusk"><stop stop-color="#102749" stop-opacity="0" offset=".44"/><stop offset="1" stop-color="#102749"/></linearGradient>
<linearGradient id="kxSun" x2="0" y2="1"><stop stop-color="#ffe2a6"/><stop offset="1" stop-color="#ff9957"/></linearGradient>
<pattern id="kxWindows" width="13" height="13" patternUnits="userSpaceOnUse"><rect x="3" y="4" width="5" height="6" fill="#ffdb92"/></pattern>
<g id="kxTree"><path fill="#092540" d="M0 0q-19-3 0-82Q19-3 0 0"/><path d="M0-57V6" stroke="#286369" stroke-width="2"/></g>
<g id="kxHouse"><path fill="#286174" d="M0 0h68v39H0z"/><path fill="#112947" d="M-7 0L13-16H55L75 0Z"/><path fill="url(#kxWindows)" d="M5 6H59V29H5z"/></g></defs>
<path fill="url(#kxSky)" d="M0 0h640v230H0z"/>
<circle cx="170" cy="122" r="115" fill="#fece8b" opacity=".04"/><circle cx="170" cy="122" r="89" fill="#fece8b" opacity=".08"/>
<circle cx="170" cy="122" r="62" fill="url(#kxSun)"/>
<path fill="#44868a" d="M0 119L63 92L116 123L146 115L207 149L314 84L347 91L433 38L640 154V230H0Z"/>
<path fill="#275771" d="M0 84L45 111L89 119L155 155L224 133L253 139L341 113L388 126L486 76L640 92V230H0Z"/>
<path fill="#133b55" d="M0 152Q87 112 210 174Q299 123 403 146L640 109V230H0Z"/>
<g fill="none" stroke="#102749" stroke-width="2"><path d="M135 89q6-2 10 4q2-7 10-9M163 76q5-2 8 3q2-6 7-6M119 77q4 0 6 3q1-5 5-6"/></g>
<use href="#kxHouse" x="30" y="163"/><use href="#kxHouse" x="150" y="177"/><use href="#kxHouse" x="316" y="166"/><use href="#kxHouse" x="396" y="158"/>
<g transform="translate(255 36)"><path fill="#d89160" d="M-20 177L-14 54H14L21 177Z"/><path fill="#764554" d="M0 54H14L21 177H0Z"/><path fill="#ffcb82" d="M-18 54L0 0L18 54Z"/><path fill="#af5950" d="M0 0V54H18Z"/><path stroke="#603b48" stroke-width="3" d="M-18 55H18M-15 62H15M-11 65L-15 174M-5 65L-7 174M4 65L5 174M10 65L14 174"/></g>
<use href="#kxTree" x="23" y="201"/><use href="#kxTree" x="122" y="213"/><use href="#kxTree" x="302" y="195"/><use href="#kxTree" x="385" y="220"/>
<path fill="#0b233f" d="M0 187Q95 204 165 194T310 193T640 164V230H0Z"/>
<use href="#kxHouse" x="70" y="209"/><use href="#kxHouse" x="202" y="211"/>
<path fill="url(#kxDusk)" d="M0 0h640v230H0z"/>
<g class="kx-pin" transform="translate(351 65)"><path fill="#59efd3" d="M0 29Q-21 8-21-2a21 21 0 1 1 42 0Q21 8 0 29"/><circle cy="-2" r="8" fill="#103452"/></g></svg>
          <div class="kx-copy"><div class="kx-label">${ico('compass')} همه خدمات پینسو</div>
          <h1>کسب‌وکارهای <span>${esc(city)}</span></h1>
          <div class="kx-search"><button data-open="place">${ico('map-pin')}<span>${esc(city)}</span>${ico('chevron-down')}</button>
          <input type="search" id="filterBiz" aria-label="جست‌وجوی کسب‌وکار" placeholder="نام کسب‌وکار، خدمت یا محله" maxlength="100">
          <button id="kxGo" aria-label="رفتن به نتایج">${ico('search')}</button></div></div></section>
          <div class="kx-filters">
          <label>${ico('map')}<select id="kxZone" aria-label="محله"><option value="">همه محله‌ها</option>${zones.map(z=>'<option>'+esc(z)+'</option>').join('')}</select></label>
          ${chips.map(([id,icon,label])=>`<button id="${id}" aria-pressed="false">${ico(icon)}${label}</button>`).join('')}
          <button id="kxReset" hidden>${ico('rotate-ccw')}حذف فیلترها</button></div>
          <div class="kx-head" tabindex="-1"><div id="countBiz" role="status"></div>
          <label>${ico('arrow-down-wide-narrow')}<select aria-label="مرتب‌سازی" id="orderBiz"><option>پیشنهادی</option><option>بالاترین امتیاز</option><option>بیشترین نظر</option></select></label>
          <div class="kx-view"><button aria-label="نمای شبکه‌ای">${ico('layout-grid')}</button><button aria-label="نمای فهرستی">${ico('list')}</button></div></div>
          <div class="showcase"></div><nav class="kx-pages" aria-label="صفحات نتایج"></nav>`
        const q=$('#filterBiz'), zone=$('#kxZone'), sort=$('#orderBiz'), grid=$('.kx-directory .showcase'), pager=$('.kx-pages')
        const state=history.state?.kxCity===city?history.state:{}
        q.value=state.term||''
        if(zones.includes(state.zone))zone.value=state.zone
        sort.selectedIndex=state.sort||0
        let current=state.current||1, timer
        const filters=chips.map(([id])=>$('#'+id))
        const active=b=>b.getAttribute('aria-pressed')==='true'
        filters.forEach((b,i)=>b.setAttribute('aria-pressed',!!state.flags?.[i]))
        function layout(list){
            grid.classList.toggle('kx-list',list&&wide.matches)
            all('.kx-view button').forEach((b,i)=>{
                b.setAttribute('aria-pressed',list===!!i)
                b.onclick=()=>{layout(!!i);remember()}
            })
        }
        const wide=matchMedia("(min-width:951px)")
        wide.addEventListener("change",()=>layout(active(all(".kx-view button")[1])))
        layout(!!state.list)
        function remember(){
            try {history.replaceState({...history.state,kxCity:city,term:q.value,zone:zone.value,sort:sort.selectedIndex,current,flags:filters.map(active),list:grid.classList.contains('kx-list')},'')}catch{}
        }
        function focusResults(){
            const h=$('.kx-head')
            h.focus({preventScroll:true})
            h.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
        }
        function render(){
            clearTimeout(timer)
            const terms=q.value.trim().split(/\s+/).map(normalize).filter(Boolean)
            const [open,top,liked]=filters.map(active)
            const hoursCache=new Map()
            function isOpen(x){
                const k=JSON.stringify(x.h)
                if(!hoursCache.has(k))hoursCache.set(k,hours(x)[1])
                return hoursCache.get(k)
            }
            const rows=source.filter((x,i)=>(!zone.value||zone.value===x.z)&&(!top||x.r>=4.5)&&(!liked||fav.includes(x.i))&&terms.every(t=>index[i].includes(t))&&(!open||isOpen(x)))
            if(sort.selectedIndex)rows.sort((a,b)=>sort.selectedIndex===1?b.r-a.r:b.v-a.v)
            const n=Math.ceil(rows.length/12)
            current=Math.min(current,n||1)
            $('#kxReset').hidden=!(q.value||zone.value||top||open||liked||sort.selectedIndex)
            $('#countBiz').innerHTML='<strong>'+rows.length.toLocaleString('fa-IR')+' کسب‌وکار</strong><small>فهرست نمایشی</small>'
            grid.innerHTML=rows.slice((current-1)*12,current*12).map(card).join('')||
                `<div class="kx-empty">${ico('search-x')}<h2>${liked&&!fav.length?'هنوز کسب‌وکاری ذخیره نکرده‌اید':'نتیجه‌ای با این مشخصات پیدا نشد'}</h2><p>${liked&&!fav.length?'برای ذخیره، روی قلب کنار نام کسب‌وکار بزنید.':'نام را کوتاه‌تر بنویسید یا یکی از فیلترها را بردارید.'}</p><button>نمایش همه کسب‌وکارها</button></div>`
            if(!n)$('.kx-empty button').onclick=reset
            const btn=(p,label,alt)=>`<button data-kxp="${p}" aria-label="${alt}" ${p===current?'aria-current="page"':''} ${p<1||p>n?'disabled':''}>${label}</button>`
            let links='',last=0
            for(const p of new Set([1,Math.max(1,current-1),current,Math.min(n,current+1),n])){
                if(p-last>1)links+='…'
                links+=btn(p,fa(p),'صفحه '+fa(p));last=p
            }
            pager.innerHTML=n>1?btn(current-1,ico('chevron-right'),'قبلی')+links+btn(current+1,ico('chevron-left'),'بعدی'):''
            icons();save();remember()
        }
        function restart(){current=1;render()}
        function reset(){
            q.value=zone.value='';sort.selectedIndex=0
            filters.forEach(b=>b.setAttribute('aria-pressed',false))
            restart();q.focus()
        }
        pager.onclick=e=>{
            const b=e.target.closest('[data-kxp]')
            if(b&&!b.disabled){current=+b.dataset.kxp;render();focusResults()}
        }
        filters.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',!active(b));restart()})
        $('#kxReset').onclick=reset
        zone.onchange=sort.onchange=restart
        q.oninput=e=>{clearTimeout(timer);if(!e)render();else timer=setTimeout(restart,150)}
        $('#kxGo').onclick=()=>{restart();focusResults()}
        q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#kxGo').click()}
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
    function mapPointForBusiness(business, center, index=0){
        const rawLat=business.mapLat??business.latitude??business.lat??business.coordinates?.lat
        const rawLng=business.mapLng??business.longitude??business.lng??business.lon??business.coordinates?.lng
        const lat=rawLat==null||rawLat===''?NaN:Number(rawLat)
        const lng=rawLng==null||rawLng===''?NaN:Number(rawLng)
        if(Number.isFinite(lat)&&Number.isFinite(lng)&&lat>=-90&&lat<=90&&lng>=-180&&lng<=180){
            return {lat,lng,accuracy:'exact'}
        }
        const seed=Math.abs(Number(business.i)||index+1)+1
        const angle=seed*2.399963229728653
        const radius=.0018+((seed*7)%7)*.00135
        const latOffset=Math.sin(angle)*radius
        const lngOffset=Math.cos(angle)*radius/Math.max(.35,Math.cos(center[1]*Math.PI/180))
        return {lat:center[1]+latOffset,lng:center[0]+lngOffset,accuracy:'approximate'}
    }
    function mapCategoryGlyph(icon){
        const glyphs={
            coffee:'☕',pill:'💊',scissors:'✂️',dumbbell:'🏋️','bed-double':'🛏️',scale:'⚖️',car:'🚗','flower-2':'🌸',
            smartphone:'📱',shirt:'👕',armchair:'🪑','shopping-basket':'🛒',baby:'🧸','hard-hat':'🏗️',ruler:'📐',
            'spray-can':'🧹',truck:'🚚','party-popper':'🎉',camera:'📷',megaphone:'📣',monitor:'💻','ferris-wheel':'🎡',
            palette:'🎨','paw-print':'🐾',tractor:'🚜',factory:'🏭',hammer:'🔨',zap:'⚡',calculator:'🧮',files:'📁',
            boxes:'📦',gift:'🎁','heart-handshake':'🤝',leaf:'🍃',bike:'🚲','map-pin':'📍','shopping-bag':'🛍️',
            'map-pinned':'📍',wrench:'🔧',stethoscope:'🩺',graduation:'🎓',store:'🏬'
        }
        return glyphs[icon]||'📍'
    }

    function globeWheelDecision(mode, zoom, deltaY, iranZoom){
        if(mode==='city')return {action:'leaflet'}
        const delta=Math.max(-160,Math.min(160,Number(deltaY)||0))
        if(!delta)return {action:'none'}
        const next=Math.max(1,Math.min(190,zoom*Math.exp(-delta*.001)))
        if(delta>0&&mode==='region'&&next<iranZoom*1.35)return {action:'world'}
        if(delta>0&&mode==='country'&&next<iranZoom*.88)return {action:'world'}
        return {action:'zoom',zoom:next}
    }

    function mountEarth(){
        const stage=$('.kg-stage'),canvas=$('#kgEarth'),ctx=canvas.getContext('2d')
        if(!ctx){stage.parentElement.innerHTML=mapArt;return ()=>{}}
        // Simplified Natural Earth via world-atlas. Province coordinates adapted from
        // geoBoundaries gbOpen IRN ADM1 (OSM contributors/Wambacher), ODbL 1.0.
        const [world,iran]=[[[31286,-22402,29364,-22194,28014,-21554,27700,-20531,26167,-19538,25260,-17793,27020,-17958,27931,-16896,28759,-16531,28914,-15988,29731,-15644,32949,-16712,32701,-18941,32993,-19984,32431,-21297,31286,-22402],[30397,-15643,28914,-15988,28759,-16531,26779,-18042,24734,-17517,23380,-17641,22041,-16262,21980,-13000,23964,-12988,23967,-10872,24378,-11417,25288,-11212,25350,-11624,26026,-11891,26826,-11966,27160,-11579,29014,-13368,29774,-13438,29796,-12155,29065,-12349,28356,-11483,28647,-10551,28399,-9224,28899,-8485,30750,-8193,33194,-9626,33662,-10553,33263,-10893,33511,-12348,33021,-12631,32672,-13591,33201,-14014,30231,-14990,30397,-15643],[53084,16649,52328,16293,52217,15656,51605,15336,44005,12607,43487,12699,42659,15232,43346,17486,46727,17265,47144,16947,48174,18157,49445,18656,51979,18996,53084,16649],[107974,21508,106682,21001,105623,18966,106354,17765,108820,15378,109446,12599,108986,11337,107261,10398,107006,10660,106606,10465,106595,9859,106138,10222,106574,9641,105832,10000,106167,9396,104770,8597,105094,9944,104428,10411,105047,10911,106163,10795,105850,11635,107506,12364,107330,14126,107654,15255,107168,15802,107398,16043,106656,16493,105148,18651,103892,19305,104928,20018,104367,20442,104583,20647,103103,20892,102948,21682,102128,22379,102470,22751,103942,22541,105274,23345,106779,22779,106664,21978,107974,21508],[-60018,8549,-59849,8248,-60720,7537,-60353,7004,-61145,6695,-61390,5939,-60626,4893,-62711,4018,-62858,3594,-64788,4276,-64223,3587,-64046,2502,-63395,2223,-65555,688,-66876,1223,-67211,2389,-67859,2794,-67312,3415,-67855,4507,-67481,6181,-69428,6124,-70131,6953,-72006,7033,-72471,7524,-72363,8153,-72798,9109,-73367,9195,-72690,10835,-71959,11667,-71319,11863,-71956,11569,-71596,10658,-72114,9816,-71686,9073,-71243,9160,-71052,9707,-71545,10779,-69806,11474,-70285,11885,-70005,12179,-69630,11479,-68399,11161,-68140,10493,-66246,10632,-65130,10069,-63733,10503,-64298,10635,-61879,10741,-62912,10531,-62322,9783,-62077,9976,-61735,9632,-61588,9894,-60792,9361,-61246,8601,-61620,8597,-60018,8549],[166568,-14643,166809,-15158,167076,-14936,167094,-15580,166629,-15406,166568,-14643],[69155,41425,71229,42163,70177,41540,71394,41123,71664,41541,73137,40811,71693,40153,70602,40213,70368,40411,70750,40739,70401,41035,69356,40767,69274,40198,68629,40167,68971,40090,68507,39562,67427,39465,67358,39217,68132,38927,68352,38212,67758,37172,66523,37349,66574,38010,63762,39161,62484,39976,61904,41094,60090,41399,59986,42212,58589,42779,58153,42628,58474,42300,58027,42488,56965,41857,57019,41264,55979,41323,55975,44994,58556,45555,61008,44394,61991,43493,64907,43715,65803,42876,66102,42991,66008,42005,66498,41995,66710,41179,67934,41196,68413,40620,69155,41425],[-53372,-33742,-53786,-34381,-54902,-34933,-57872,-34447,-58438,-33720,-57646,-30227,-56832,-30107,-56004,-31079,-55604,-30852,-53761,-32056,-53124,-32737,-53531,-33171,-53372,-33742],[-67157,18499,-65620,18243,-67196,17994,-67157,18499],[-171792,63426,-170431,63698,-168717,63311,-169675,62957,-171792,63426],[-166136,60384,-165593,59914,-166147,59764,-167436,60207,-166136,60384],[-153842,57863,-152215,57577,-152942,57499,-152679,57344,-153972,56775,-153792,56990,-154339,56921,-154706,57336,-154116,57652,-153687,57304,-153842,57863],[-130024,55888,-130035,55298,-130575,54770,-131047,55157,-130748,55318,-131032,56087,-132120,55570,-131551,56207,-133466,57172,-133650,57643,-133117,57567,-133538,57863,-133196,57877,-134031,58072,-133876,58518,-134208,58233,-134776,58454,-135363,59419,-135090,58245,-135896,58400,-135828,58898,-136134,59040,-136227,58766,-136990,59035,-136062,58454,-136609,58244,-139773,59526,-139514,59954,-139287,59612,-138988,59835,-139431,60013,-140421,59710,-141408,60118,-144147,60016,-144900,60335,-144691,60669,-145249,60381,-146570,60729,-146383,61136,-148341,61061,-148557,60802,-148284,60610,-148640,60490,-147963,60485,-148431,59990,-149396,60106,-150933,59249,-151949,59264,-151045,59771,-151855,59782,-151322,60743,-149076,60877,-150055,61170,-149432,61500,-153025,60295,-152629,60040,-154177,59155,-153439,58756,-156629,57009,-158414,56436,-158504,56061,-161179,55390,-161517,55619,-163335,54839,-161697,55907,-160293,55804,-160538,56006,-160301,56315,-157460,57506,-157611,58051,-157194,58195,-157525,58421,-156809,59134,-158191,58615,-158504,58851,-158079,58978,-158810,58974,-158951,58405,-160362,59051,-162144,58645,-161643,59110,-161982,59146,-161827,59589,-162421,60283,-161946,60684,-162684,60269,-162572,59990,-163908,59806,-165355,60542,-164804,60893,-163731,60591,-163422,60757,-163908,60854,-163587,60903,-165114,60933,-164869,61111,-165567,61103,-166169,61651,-164757,62497,-164408,63215,-163289,63047,-160927,63660,-160988,64252,-161492,64434,-160887,64795,-162713,64377,-163202,64653,-163145,64424,-166143,64583,-166928,65156,-166158,65287,-168087,65658,-164462,66589,-163728,66616,-163638,66575,-164034,66215,-163695,66083,-161035,66189,-161917,66411,-162608,66894,-162360,66948,-161589,66460,-160232,66420,-161856,66700,-161719,67021,-163533,67102,-164124,67608,-166788,68359,-166208,68885,-163868,69036,-161881,70331,-162075,70161,-160117,70592,-159865,70279,-159386,70524,-160081,70635,-159681,70786,-157910,70861,-156470,71408,-155581,71121,-155973,70842,-154944,71083,-152301,70847,-152471,70654,-151945,70453,-143218,70116,-141001,69651,-141001,60301,-139078,60344,-139186,60084,-137437,58903,-135475,59794,-133401,58410,-131824,56589,-130024,55888],[-163476,54980,-163083,54669,-164905,54544,-164480,54907,-163476,54980],[-130978,55489,-131187,55206,-131842,55358,-131270,55955,-130978,55489],[-133981,57009,-132955,56881,-133005,56624,-133329,56830,-133214,56464,-133981,57009],[-135450,57534,-134632,56763,-134683,56216,-135453,57249,-135813,57009,-135450,57534],[-134924,58355,-134240,58145,-133822,57629,-134308,58035,-133909,57369,-134434,57056,-134924,58355],[-135730,58244,-134956,58016,-135338,57768,-134931,57481,-135910,57447,-136569,57973,-135730,58244],[-133567,56339,-132174,55480,-132512,55594,-132631,55473,-131976,55209,-132022,54726,-133682,55785,-133243,55921,-133743,55964,-133567,56339],[-167810,53324,-166230,53933,-166770,53476,-167810,53324],[-155581,19012,-156049,19749,-155833,20275,-154803,19524,-155581,19012],[-74710,45003,-70865,45270,-69241,47463,-67808,47083,-67801,45727,-66988,44828,-68532,44258,-68762,44571,-69137,44038,-70271,43672,-71045,42331,-70426,41757,-70001,41826,-70109,42078,-69979,41962,-69947,41677,-71167,41489,-71391,41795,-71524,41378,-72924,41285,-73986,40752,-73871,41055,-73968,41250,-74263,40529,-73972,40401,-74080,39788,-74796,39002,-75523,39489,-75073,39984,-75588,39641,-75394,39092,-75088,38778,-75037,38427,-75934,37151,-75660,37953,-76341,38710,-75873,39510,-76571,39269,-76395,38370,-76668,38538,-76341,38087,-77003,38444,-77233,38408,-77017,38778,-77032,38889,-77262,38601,-77273,38352,-76265,37894,-76492,37682,-76942,38095,-77111,38165,-76549,37668,-76305,37571,-76452,37274,-76758,37505,-76283,37052,-76402,36991,-76632,37222,-77251,37330,-76488,36898,-75999,36913,-75534,35820,-75948,36660,-75819,36113,-76733,36229,-76085,35691,-75757,35844,-76175,35354,-77039,35528,-76513,35271,-76974,35024,-76441,34842,-77413,34731,-77928,33939,-77953,34169,-78843,33724,-80578,32287,-80801,32448,-81381,31353,-81251,29794,-80049,26808,-80484,25230,-81111,25138,-81715,25983,-81827,26686,-82039,26553,-82014,26961,-82291,26870,-82716,27499,-82407,27863,-82842,27846,-82651,28888,-83695,29926,-85319,29681,-85603,30287,-87202,30339,-86997,30570,-87281,30339,-88005,30231,-88012,30695,-88134,30367,-90330,30278,-89401,30046,-89722,29619,-89016,29204,-89376,28981,-90158,29537,-90212,29105,-91292,29289,-91248,29565,-91893,29836,-92260,29556,-93826,29724,-93840,29980,-94758,29384,-94528,29547,-95021,29702,-94888,29370,-95273,28964,-96234,28488,-96011,28633,-96641,28709,-96422,28457,-97156,28145,-97440,27329,-97768,27457,-97149,26065,-97358,25871,-99107,26447,-99507,27548,-101379,29742,-102344,29865,-103258,29001,-104399,29573,-104918,30584,-106444,31768,-108212,31780,-108215,31330,-111041,31325,-114836,32509,-114724,32716,-117129,32533,-117467,33295,-118508,34018,-120646,34580,-120632,35077,-121877,36332,-121809,36851,-122500,37543,-122446,37799,-122072,37477,-122313,38007,-121525,38056,-122997,37988,-124325,40252,-124073,41460,-124541,42812,-124149,43692,-123991,46220,-123220,46154,-124073,46279,-123843,46963,-124138,46954,-124711,48380,-122777,48138,-123137,47355,-122533,47920,-122579,47293,-123026,47138,-122702,47111,-122353,47371,-122241,48012,-122788,48992,-95162,48992,-94938,49350,-94622,48742,-91518,48058,-88379,48303,-84876,46900,-84563,46458,-84124,46527,-83976,46085,-82551,45347,-82137,43571,-83148,42142,-82691,41675,-79037,42802,-79170,43467,-78846,43583,-76819,43628,-74710,45003],[-72510,40986,-71902,41061,-74033,40639,-72273,41153,-72510,40986],[-38018,-54008,-36326,-54251,-35797,-54763,-38018,-54008],[-58852,-51270,-57793,-51637,-59532,-52236,-59572,-51925,-58852,-51270],[-60569,-51357,-59388,-51361,-59269,-51427,-60385,-52154,-60961,-52057,-60238,-51772,-60583,-51713,-60245,-51639,-60569,-51357],[-2432,51740,-3562,51414,-5261,51879,-4149,52326,-4102,52916,-4682,52806,-4268,53145,-2749,53310,-3065,53513,-2867,54178,-3591,54565,-3037,54954,-5135,54858,-4678,55501,-4801,56159,-5384,56020,-5557,55390,-5769,55364,-5189,56758,-6133,56718,-5729,56853,-5744,57669,-5157,57881,-5413,58070,-4977,58580,-3055,58634,-4135,57577,-1867,57612,-2500,56636,-3310,56363,-2673,56254,-3789,56094,-2147,55903,-1233,54704,-85,54119,117,53608,-272,53737,-661,53725,272,53336,45,52905,1273,52924,1744,52579,1276,51845,423,51466,1417,51364,959,50926,-3001,50716,-3681,50241,-5654,50077,-4189,51188,-3137,51206,-2432,51740],[-6219,54089,-7051,54409,-7605,54143,-8145,54454,-7220,55093,-6129,55218,-5470,54501,-6219,54089],[56080,26063,56389,24980,55795,24869,55986,24063,55468,23942,55118,22624,52555,22933,51572,24128,53894,24077,56080,26063],[38213,47091,35826,46624,35203,46170,35016,46105,35232,46440,34850,46190,34947,45729,33806,46208,31830,46282,32010,46430,31556,46555,32363,46475,32579,46616,32046,46642,31941,46982,31758,47213,31873,46651,30797,46552,29630,45722,29706,45260,28762,45234,28212,45451,28946,46050,28957,46458,30131,46423,29133,47489,29126,47965,27549,48479,24892,47718,22876,47947,22142,48569,22840,49039,22707,49607,24090,50530,23607,51610,24363,51867,30545,51265,30980,52046,33734,52345,34397,51780,34213,51256,35311,51044,35592,50369,37424,50411,38047,49919,40081,49577,39685,49008,40005,48822,39645,48591,39959,48268,39779,47888,38367,47611,38213,47091],[33903,-1003,30811,-994,29576,-1388,29943,820,31254,2044,30728,2455,31049,3724,32136,3520,33489,3756,33975,4221,34436,3651,34976,1719,33943,174,33903,-1003],[55435,41297,57019,41264,56965,41857,58027,42488,58474,42300,58153,42628,58589,42779,59986,42212,60090,41399,61904,41094,62484,39976,63762,39161,66574,38010,66523,37349,65764,37569,64817,37132,64511,36340,62308,35170,61264,35620,61120,36642,60342,36637,59302,37510,57192,38217,55381,38050,53916,37344,53869,38950,53156,39266,53236,39609,53603,39547,53488,39910,53034,39774,52735,40399,52944,41038,53869,40649,54704,41071,53804,42118,52969,41975,52850,41199,52494,41781,53056,42147,54121,42335,55435,41297],[41510,41517,42788,41564,43631,40929,43667,40127,44401,39996,44819,39651,44023,39377,44451,38335,44210,37908,44765,37142,42774,37372,39357,36682,36657,36802,36636,36234,36128,35832,35811,36309,36049,36910,35394,36575,34703,36816,32795,36037,30645,36866,30447,36269,29688,36156,28971,36715,27456,36712,28244,37030,27261,36976,27535,37163,27067,37658,27232,37979,26289,38278,26440,38641,26674,38335,27142,38451,26764,38710,26898,39550,26113,39467,26181,39989,26739,40401,29007,40390,28788,40535,29846,40738,29115,40937,29148,41220,31254,41107,33284,42005,35005,42064,36405,41274,38382,40925,40265,40962,41510,41517],[28014,41969,28957,41009,27499,40974,26203,40075,26793,40627,26037,40727,26624,41403,26329,41772,28014,41969],[11504,33183,11504,32414,10276,31684,10215,30783,9520,30230,9045,32072,7501,33832,8246,34735,8206,36519,8577,36938,9689,37340,10413,36731,11054,37073,10478,36175,11119,35240,10039,34141,11504,33183],[-60918,10840,-61174,10078,-61904,10069,-61498,10269,-61652,10719,-60918,10840],[902,10993,765,10387,1330,9997,1600,9050,1777,6295,1186,6089,524,6851,527,9399,232,9464,380,10292,-92,10715,-70,11116,902,10993],[125067,-9513,125179,-8648,127295,-8424,126914,-8716,125067,-9513],[98016,19749,100518,20178,100515,19553,101213,19548,100958,17541,102102,18211,102660,17817,103287,18409,103949,18319,104741,17461,104820,16467,105641,15656,105476,14531,105072,14227,103200,14333,102318,13540,102934,11706,101836,12640,100896,12654,100961,13432,100018,13354,99989,12170,99161,9734,99255,9266,99834,9288,100425,7188,101498,6865,102102,6242,101872,5825,101112,5637,101055,6243,100263,6683,100119,6441,99597,7356,98240,8424,98758,10661,99615,11781,99136,13717,98204,14975,98888,16352,97376,18519,97746,18588,98016,19749],[34321,-9731,30969,-8551,29540,-6313,29403,-4449,29947,-4308,30811,-3201,30426,-2824,30876,-2143,30519,-1062,33979,-1003,37644,-3046,37608,-3497,39221,-4692,38803,-6070,39545,-7023,39303,-8443,39725,-10000,40463,-10464,37374,-11710,34958,-11579,34321,-9731],[67758,37172,68352,38212,68132,38927,67358,39217,67427,39465,68464,39536,68971,40090,68629,40167,69274,40198,69356,40767,70401,41035,70750,40722,70372,40384,70948,40187,69529,40097,69299,39524,71470,39604,72229,39208,73633,39450,73803,38608,74811,38460,75120,37385,73381,37462,71664,36696,71581,37910,70879,38457,69302,37116,67758,37172],[121928,24973,120841,21925,120232,22718,120131,23654,121042,25032,121593,25275,121928,24973],[35894,35917,36636,36234,36657,36802,39357,36682,42360,37109,41294,36384,40988,34429,36819,32318,35786,32735,35970,33733,36585,34221,36384,34658,35977,34629,35894,35917],[9524,47524,9488,47062,10456,46899,10129,46239,9304,46496,8955,45829,8422,46446,7789,45921,7054,45904,6759,46416,5971,46151,7054,47489,8573,47775,9524,47524],[19075,57836,18909,57398,18146,56921,18135,57556,19075,57836],[11389,59037,11644,58926,11680,59592,12487,60106,12296,61002,12879,61353,12156,61721,12001,63292,12793,64000,14143,64174,13650,64582,14481,65302,14542,66130,15486,66306,16404,67055,16195,67505,17325,68104,17916,67965,18164,68528,19971,68356,20349,68849,20115,69021,23640,67955,23456,67460,23989,66811,23701,66253,24154,65806,22401,65863,21411,65318,21573,65125,21138,64809,21519,64464,20763,63868,17379,62462,17635,62233,17131,61575,17250,60700,18992,59829,17966,59360,18618,59327,18286,59110,16213,58636,16926,58492,15921,56167,14715,56134,14175,55396,12886,55412,12472,56291,12883,56617,11248,58369,11389,59037],[31949,-25958,31959,-27307,31063,-27112,30786,-26614,31088,-25980,31383,-25743,31949,-25958],[-54053,5808,-54449,4485,-53992,3589,-54402,2462,-55957,2521,-55964,1856,-56706,2037,-57304,3377,-58031,4002,-57880,4881,-57307,5049,-56969,5993,-55896,5700,-55828,5962,-54355,5910,-54053,5808],[35268,5492,33489,3756,32136,3520,31153,3785,30840,3490,29551,4636,28078,4424,26361,6636,24208,8370,25022,10236,25857,10406,26552,9526,27880,9602,28050,9328,28845,9326,30005,10278,31153,9771,32420,11088,32071,12007,33198,12217,33129,10746,33907,10182,34101,8677,33281,8438,33000,7899,34710,6660,35268,5492],[34080,9462,33907,10182,33129,10746,33198,12217,32723,12224,32071,12007,32420,11088,31153,9771,30005,10278,28845,9326,26660,9484,25800,10420,25065,10293,24532,8887,23539,8816,23647,9823,22858,10920,22351,12661,21825,12790,22934,15533,23971,15722,23982,19996,24979,20003,24979,21996,36870,21998,37471,18821,38609,18005,37010,17059,36125,12757,35113,11816,34933,10865,34343,10658,34080,9462],[79984,9813,80711,9366,81874,7288,81636,6426,80725,5979,80095,6153,79858,6830,79714,8182,80085,9578,80427,9481,79984,9813],[2371,39573,3461,39698,3073,39302,2371,39573],[-1795,43408,-41,42689,3213,42430,3249,41944,715,40823,-326,39519,200,38759,-520,38318,-722,37630,-1640,37387,-2111,36776,-4369,36719,-5625,36026,-6385,36637,-6215,36913,-7407,37179,-6997,39057,-7537,39661,-6975,39799,-6928,41009,-6212,41533,-6619,41942,-8851,41927,-8728,42411,-9178,43173,-7699,43765,-1795,43408],[126633,37781,127090,38285,128375,38623,129419,37059,129563,35948,129214,35182,127713,34955,127324,34464,127249,34755,126532,34314,126291,35155,126752,35872,126489,36695,126161,36773,126975,36939,126633,37781],[29364,-22194,31286,-22402,31952,-24329,31949,-25958,31207,-25843,30807,-26786,31743,-27310,31995,-26817,32885,-26850,32377,-28498,30289,-30970,27859,-33055,25573,-34035,22552,-34009,20022,-34785,18751,-34082,18463,-34346,17851,-32827,18326,-32504,18211,-31742,16447,-28617,16875,-28128,17358,-28270,17448,-28699,19248,-28902,19982,-28451,19982,-24777,20792,-25916,20684,-26822,21696,-26841,23056,-25312,25443,-25715,27085,-23578,29364,-22194],[41532,-1695,40977,-871,40977,2842,42025,4138,43584,4854,44941,4912,47979,7997,48937,9451,48937,11259,50791,11984,51256,11831,51032,10444,51194,10554,51385,10387,50932,10335,50824,9429,47976,4497,46050,2474,43469,622,41532,-1695],[48937,11259,48937,9451,47979,7997,46979,7997,44023,8986,42655,10601,43245,11500,44387,10431,48937,11259],[159750,-9273,160355,-9422,160819,-9863,159854,-9792,159750,-9273],[22538,49072,22110,48393,20490,48527,18726,47788,17635,47810,16864,48387,17134,48841,19442,49598,19802,49192,21350,49428,22538,49072],[16515,46499,15637,46201,15241,45442,13614,45477,13876,45614,13380,46262,16094,46864,16515,46499],[-10284,8484,-11508,6906,-12883,7856,-13272,8429,-12894,8630,-13182,8576,-13293,9049,-12429,9898,-11274,9997,-10690,9314,-10712,8335,-10284,8484],[22642,44651,22369,43781,22941,43097,22466,42842,22423,42330,21562,42248,21753,42670,20799,43262,20346,42828,19219,43449,19496,43642,19244,43965,19582,44043,19118,44361,19348,44882,18996,44904,19399,45213,18841,45836,20209,46126,21490,45147,21361,44826,22642,44651],[-12282,14809,-11389,12404,-15198,12680,-16713,12354,-16443,12609,-16767,12628,-16648,13154,-15151,13557,-13826,13408,-15108,13812,-16562,13587,-16620,14040,-17534,14755,-16843,15295,-16238,16531,-14960,16678,-13506,16135,-12282,14809],[51979,18996,49041,18581,48174,18157,47144,16947,46727,17265,43418,17517,42799,16371,40758,19755,39275,20973,39062,22593,38465,23713,37543,24291,35181,28035,34623,28065,34951,29353,36067,29200,36755,29867,37471,29995,37979,30500,36960,31492,39145,32125,40369,31940,42075,31080,44689,29202,47432,28990,47670,28534,48444,28542,48797,27725,50150,26662,50032,26110,50557,25086,51410,24570,52555,22933,55187,22704,55640,22001,54978,19996,51979,18996],[29576,-1388,30509,-1067,30829,-2338,29929,-2340,29698,-2794,28921,-2681,29576,-1388],[130687,42302,130424,42727,131068,42902,131259,43378,130982,44845,131853,45328,133113,45132,134168,47302,134751,47715,134665,48255,130960,47709,130554,48860,127551,49801,126050,52739,123609,53546,120985,53284,120095,52787,120657,52567,120682,51973,119163,50405,119260,50067,117874,49513,114296,50274,112805,49524,110710,49143,108615,49322,107916,49947,106710,50312,103305,50201,102290,50584,102113,51353,98895,52117,97836,51051,98171,50180,97361,49741,94614,50024,94251,50557,92354,50864,87418,49077,86676,49777,85233,49616,83357,50994,81467,50741,80736,51293,79987,50775,77860,53270,76485,54023,76837,54442,73407,53447,73713,54042,71092,54213,70739,55304,68978,55390,65087,54341,61231,54020,60979,53622,61534,53523,61199,53287,62084,53006,61048,52973,60774,52676,60994,52338,60029,51933,61555,51324,60943,50695,60058,50850,59525,50492,57840,51091,56490,51020,55687,50583,54643,51011,54557,50536,53336,51482,50795,51730,48624,50612,48761,49928,47429,50359,46889,49697,47033,49150,46662,48413,47292,47741,48167,47709,48959,46774,48541,46605,49247,46291,47465,45680,46716,44560,47461,43555,47648,43885,47465,43034,48573,41845,47522,41229,45639,42205,45654,42517,43825,42571,42759,43170,39977,43420,36650,45126,36794,45409,37647,45378,37932,46001,38493,46090,37766,46637,39271,47045,38202,47321,38821,47836,39779,47888,39959,48268,39645,48591,40005,48822,39685,49008,40081,49577,38047,49919,37424,50411,35592,50369,35311,51044,34213,51256,34397,51780,33734,52345,31765,52102,31257,53016,32708,53419,31754,53810,30800,54784,30908,55570,28284,56056,27639,56846,27830,57294,27351,57528,27780,57870,27434,58787,28150,59374,28057,59782,30174,59957,28514,60677,27798,60537,31538,62922,29990,63735,30527,64077,29605,64969,29623,65040,29720,65080,29810,65108,29828,65146,29716,65625,30087,65786,29065,66892,29986,67668,28687,68189,28471,68488,28773,68840,28413,68904,28564,68929,28690,68962,28899,69010,29119,69050,29389,69298,29994,69392,30159,69630,31985,69953,33007,69722,32093,69632,32377,69479,33453,69429,33140,69069,35858,69193,36618,69003,37730,68693,38429,68356,39811,68151,40967,67713,41359,67210,41190,66826,38655,66069,34483,66550,32931,67087,31895,67161,34692,65951,34407,65396,34670,65168,34803,64986,35034,64441,37442,63813,38061,64090,36578,64792,36535,64939,36787,64988,36884,65172,37140,65195,37529,65108,38011,64879,39757,64576,40445,64778,40283,64998,40142,65063,39797,65349,39818,65597,42212,66519,44106,66009,44430,66937,43782,67255,44203,68253,43332,68673,45891,68479,46691,67849,44901,67413,46493,66800,47655,66976,47875,67585,48753,67896,51994,68538,52397,68352,52724,68484,52343,68607,53801,68996,54492,68993,53797,68908,53930,68436,53261,68267,54863,68201,55417,68568,57127,68554,58175,68890,58236,68833,58355,68916,58920,69003,59057,69007,59060,68972,59111,68896,59370,68738,59100,68444,59726,68352,59896,68706,60932,68986,60857,69146,60169,69590,60911,69847,64190,69535,64896,69248,65033,69271,65735,69132,65814,69076,66084,69036,66365,68962,66415,68948,67002,68873,68503,68349,69140,68951,68543,68967,68356,69068,68118,69236,68006,69481,67625,69585,66898,69554,67286,70739,66638,71081,68269,71682,69392,72956,71499,72915,72813,72691,71866,71458,72705,70963,72471,70276,72600,69793,72528,69154,72528,69080,72579,68969,73590,68482,73068,67767,71365,66962,71538,66682,69014,66788,72067,66253,74771,67766,74393,68420,75124,68861,76459,68979,77237,68470,77176,67778,78922,67588,77590,67752,77997,68260,77651,68903,77467,68904,77327,68958,76647,69118,76002,69236,73777,69198,73579,69804,74343,70578,73086,71444,74991,72145,74785,72812,75603,72581,75279,71430,75732,71265,78321,70930,79015,70949,76031,71911,78187,71908,77410,72107,78483,72395,83105,71720,82324,71260,82162,70599,83011,70896,82684,70218,83080,70094,83735,70547,83152,71104,83533,71684,80826,72487,80581,73569,86892,73887,85794,73439,85819,73328,86676,73107,85909,73390,87573,73810,86003,74315,87231,74364,85791,74645,87468,75013,87007,75170,94157,75959,92858,75980,93261,76098,96497,75892,98661,76242,99770,76029,99539,75798,99852,75930,99824,76137,98805,76480,101598,76439,100929,76557,100907,76900,104014,77730,106059,77390,104201,77102,107430,76926,106415,76512,111113,76723,113857,75921,113569,75569,112453,75831,113727,75451,112924,75015,105144,72777,110869,73730,109666,73800,110260,74017,112147,73710,113032,73914,113489,73347,113158,72769,113666,72635,113216,72805,113885,73345,113511,73505,114062,73585,118450,73590,118936,73480,118429,73246,119750,72979,122536,72878,123623,73194,123415,73637,124541,73751,129099,73112,128599,72895,129250,72704,128419,72534,129283,72437,129283,72092,127727,72413,128912,71755,129211,71916,129459,71739,128843,71663,129761,71119,131022,70746,132652,71927,133689,71434,136090,71619,137941,71133,138232,71597,139986,71491,139359,71951,140187,72191,139140,72329,141080,72586,140806,72890,146253,72442,144295,72192,146833,72295,146113,71946,145760,72225,145756,71941,145065,71927,145188,71696,146073,71809,147261,72328,149500,72165,150015,71895,148924,71715,152510,70835,158702,70935,159912,70507,159833,69784,160909,69606,161035,69099,161139,69038,161309,68982,161341,68904,160855,68538,161564,68904,161564,69064,161481,69201,161535,69380,163202,69715,167857,69729,168303,69271,169311,69080,169416,68920,169610,68786,170539,68826,170996,69045,170996,69135,170161,69627,170485,70107,175921,69896,179867,69012,-180000,68984,-175345,67679,-175374,67358,-174848,67349,-174924,66623,-174064,66229,-173776,66434,-174550,67090,-171796,66932,-169729,66057,-170665,65622,-171450,65793,-171169,65502,-172782,65681,-172231,65455,-172663,65248,-172285,65205,-172224,65129,-172213,65049,-173066,64847,-172379,64432,-173156,64280,-175442,64816,-175853,65010,-175860,65054,-175831,65106,-175856,65233,-176094,65471,-178412,65495,-178938,66033,-178528,66401,-179683,66184,-179352,65517,-180000,65068,179827,65035,178520,64603,177750,64717,177178,65014,176882,65082,176342,65047,176450,65026,176645,65007,177037,65000,177224,64861,176062,64960,174550,64684,176058,64905,176350,64705,176141,64585,177386,64774,177689,64304,178229,64365,178693,63842,178466,63575,179572,62773,179122,62320,177023,62778,177160,62561,172858,61469,170608,60434,170352,59966,169225,60596,168462,60592,166273,59856,166352,60485,164955,59844,163494,59888,161960,58077,162392,57718,163227,57790,162763,57244,163335,56233,162839,56065,162630,56232,163037,56521,162673,56490,162086,56089,161723,55495,162104,54752,160074,54190,160023,53129,158472,53032,158105,51810,156747,50970,155563,55199,156024,56752,156848,57290,156873,57804,158274,58009,162068,60466,163710,60917,164207,62292,165398,62493,163332,62551,163087,61570,162392,61662,160175,60639,160380,61025,159789,60957,160308,61894,157086,61676,154292,59834,154148,59528,155160,59190,151326,58875,151121,59082,152262,59224,149641,59771,148726,59257,146538,59457,146048,59171,143870,59412,142329,59153,135212,54841,136796,54621,136803,53782,137156,53822,137142,54183,137667,54284,137340,54100,137836,53947,137253,53546,138528,53959,138452,53537,138657,54298,139708,54277,141375,53292,140839,53088,141487,52178,140522,50800,140112,48423,135133,43526,133160,42698,131940,43302,131158,42626,130708,42656,130687,42302],[46799,80756,48685,80633,44905,80612,46799,80756],[50280,80928,51702,80688,48386,80096,46644,80301,50280,80928],[67765,76237,61357,75315,58535,74499,58618,74227,56634,73305,54301,73350,53761,73767,56137,74496,55583,74628,56497,74958,55810,75124,58880,75855,67535,77008,68942,76708,67765,76237],[53250,73184,56429,73201,55403,72548,55298,71935,57624,70729,53722,70814,53383,70873,54157,71125,53412,71531,51814,71491,51439,71777,52624,72302,52915,72670,52552,72769,53369,72916,53250,73184],[96526,81075,97858,80699,97113,80614,97419,80324,97174,80240,93873,80010,91526,80358,93358,81032,96526,81075],[94989,80096,98016,80023,97653,79761,98596,80053,99946,79850,99680,79324,99042,79293,99928,78961,97556,78827,93070,79496,94989,80096],[102884,79254,102412,78836,103802,79148,105342,78595,99287,78037,101591,79350,102884,79254],[138207,76116,140817,75631,141487,76137,145360,75531,144021,75045,142819,75269,142941,75713,142308,75692,142200,75394,143128,74970,139680,74965,139100,74656,136947,75326,138207,76116],[146437,75558,148431,75414,150822,75156,149050,74772,146149,75199,146437,75558],[142761,54393,143326,52963,143190,51945,144712,48640,144050,49249,143103,49199,142556,47737,143582,46361,143431,46029,143283,46559,142578,46701,142077,45916,141829,46451,142182,48013,141865,48749,142207,51223,141660,52273,141825,53339,142527,53447,142707,53895,142336,54280,142761,54393],[-180000,71538,-177498,71218,-177822,71067,-178528,71015,-179158,70941,-179417,70920,-180000,70993,179881,70975,178794,70823,178650,71001,178628,71047,178682,71106,179885,71524,-180000,71538],[58049,81119,58931,80832,57210,81016,58049,81119],[50266,69186,48912,68743,48278,69040,48955,69508,50266,69186],[65436,80931,62520,80822,64576,81199,65436,80931],[57955,80122,57012,80468,59255,80343,58398,80319,57955,80122],[62167,80834,61051,80419,59287,80572,59716,80836,62167,80834],[55468,81312,58564,81419,57451,81136,55468,81312],[54719,81115,56472,80999,57692,80792,54067,80813,54719,81115],[93804,79905,92152,79685,91072,79982,93804,79905],[142185,73895,143492,73246,139687,73425,141084,73866,142185,73895],[169200,69580,168347,69665,167789,69837,169419,69856,169200,69580],[148813,45510,147657,44977,146898,44404,147924,45383,148813,45510],[113389,74401,112784,74095,111502,74354,112085,74550,113389,74401],[71632,73225,69922,73085,70350,73477,71632,73225],[60450,69936,59636,69720,58474,70267,59050,70460,60450,69936],[20958,55278,20594,54982,21188,54935,21390,55275,22567,55060,22765,54357,19604,54459,20958,55278],[33594,46097,34688,45977,35459,45316,36575,45394,36395,45066,35473,45099,33756,44399,33450,44553,33554,45097,32507,45404,33594,46097],[28212,45451,29706,45260,29558,44843,28892,44918,28586,43743,27088,44168,25497,43672,22920,43835,22495,44435,22722,44605,21361,44826,21490,45147,20241,46109,21123,46282,21998,47505,23139,48088,24892,47718,26714,48263,28071,46979,28212,45451],[51266,24607,50856,24680,50755,25400,51263,26154,51608,25053,51266,24607],[-8779,41941,-6619,41942,-6212,41533,-6928,41009,-6975,39799,-7537,39661,-6997,39057,-7342,38457,-6957,38187,-7443,37727,-7407,37179,-7835,37005,-8998,37033,-8667,38424,-9250,38656,-9020,38746,-8793,39078,-9473,38731,-8685,40753,-8779,41941],[23654,52041,24090,50530,22650,49539,22808,49020,21638,49412,18967,49397,17703,50307,16879,50426,16638,50102,16281,50655,14809,50859,15018,51253,14618,52529,14128,52878,14413,53216,14258,53730,14557,53824,14197,53919,18085,54836,18978,54350,22894,54391,23452,54143,23888,53027,23902,52704,23175,52287,23654,52041],[120599,18508,122266,18460,122151,17664,122518,17125,121391,15324,121766,14168,122212,13930,122626,14317,123101,13750,123321,14062,123814,13837,123548,13646,124142,13036,124059,12568,122594,13908,122601,13194,121777,13937,121345,13649,120635,13805,120941,14646,120585,14882,120437,14453,120081,14850,119771,16255,120369,16109,120599,18508],[117313,8439,119224,10477,119552,11314,119689,10500,117313,8439],[121917,11854,123159,11536,123119,11286,121953,10444,121917,11854],[123130,9064,122399,9823,123256,10995,123566,10781,123130,9064],[124329,11535,125027,11212,125269,10307,124988,10368,125027,10033,124329,11535],[125240,12528,125535,12191,125737,11050,125035,11342,124293,12569,125240,12528],[120340,13413,121521,13132,121237,12219,120340,13413],[126007,9321,126583,7248,126190,6309,125690,7262,125380,6689,125668,5979,125348,5599,125233,6070,124927,5875,124077,6405,124207,7396,123667,7818,123389,7408,122615,7762,122144,6950,121903,7075,122245,7945,123436,8703,123850,8432,123800,8049,124869,8972,125499,9014,125470,9757,126007,9321],[123371,9450,123386,9967,124037,11274,124005,10399,123371,9450],[-69965,-4235,-70800,-4173,-72888,-5122,-73137,-6466,-74001,-7556,-72975,-8994,-73209,-9412,-72381,-9511,-72183,-10004,-71239,-9966,-70541,-9438,-70642,-11011,-69580,-10952,-68687,-12502,-69421,-15641,-68842,-16339,-69626,-17200,-69925,-18207,-70419,-18345,-71531,-17295,-75106,-15412,-75934,-14634,-76377,-13863,-76225,-13372,-77633,-11289,-78763,-8617,-79995,-6770,-81143,-6056,-80880,-5634,-81337,-4669,-80326,-3388,-80477,-4430,-79638,-4456,-79033,-4970,-78346,-3397,-76679,-2563,-75570,-1531,-75261,-590,-75628,-123,-75225,-41,-73666,-1249,-72942,-2393,-70969,-2208,-70095,-2659,-70735,-3782,-69965,-4235],[-58178,-19818,-57829,-20998,-57955,-22109,-55849,-22307,-55417,-23951,-54244,-24046,-54755,-26532,-55716,-27414,-58603,-27314,-57646,-25328,-61033,-23755,-62650,-22234,-61757,-19646,-59089,-19286,-58178,-19818],[152967,-4756,152280,-3582,150746,-2739,150825,-2572,152031,-3251,153018,-4105,152967,-4756],[151592,-4201,152406,-4341,152078,-5459,150473,-6263,149652,-6291,148338,-5669,149832,-5523,150091,-5011,150185,-5523,150735,-5511,151671,-4883,151592,-4201],[140976,-9119,141004,-2610,144478,-3826,145767,-4824,145746,-5402,147567,-6056,147844,-6662,146955,-6834,147189,-7377,148125,-8103,148582,-9051,149198,-9032,149263,-9497,150012,-9688,149875,-10013,150851,-10237,150321,-10655,147769,-10070,146034,-8077,143654,-7461,143942,-7945,143614,-8200,142207,-8195,143110,-8475,143366,-8961,142646,-9329,140976,-9119],[155959,-6686,155343,-6721,154728,-5445,155095,-5621,155959,-6686],[-77374,8658,-77197,7972,-77899,7229,-78421,8061,-78141,8386,-77759,8134,-78101,8497,-78411,8356,-79087,8997,-80459,8214,-80013,7500,-80668,7226,-81064,7899,-81269,7625,-81726,8137,-82680,8321,-82878,8071,-83026,8337,-82803,9592,-81355,8781,-79113,9536,-77374,8658],[76765,35662,77050,35110,76596,34736,73961,34653,73903,34075,74253,33946,74004,33190,75333,32280,74555,31818,74634,31035,71869,27962,70797,27709,70404,28025,69536,27122,69508,26742,70149,26506,70102,25910,70649,25667,71045,24400,68780,24313,68114,23753,67502,23940,67171,24756,66703,24860,66700,25226,66325,25601,64658,25185,61566,25187,61843,26226,63157,26650,63301,27152,62761,27251,62758,28244,61890,28546,60842,29858,64100,29391,66232,29865,66347,30803,66829,31264,69281,31936,69500,33019,70285,33368,69889,34007,71052,34049,70966,34530,71621,35182,71185,36042,72157,36701,75145,36974,75883,36601,76146,35828,76765,35662],[53084,16649,51979,18996,54978,19996,55640,22001,55201,23034,55468,23942,55986,24063,55795,24869,56389,24980,57124,23980,58772,23517,59798,22220,58474,20407,58171,20590,57862,20244,57811,19017,56825,18753,56382,17987,55478,17843,55064,17040,53084,16649],[21595,69274,20115,69021,20349,68849,19971,68356,18304,68555,17916,67965,16785,67896,16126,67425,16404,67055,15486,66306,14542,66130,14481,65302,13650,64582,14078,64464,14064,64096,12793,64000,12174,63596,12156,61721,12879,61353,12296,61002,12487,60106,11680,59592,11644,58926,10834,59184,10597,59764,10179,59009,9556,59113,8167,58145,7004,58025,5517,58726,5611,59013,6100,58870,6363,59000,5888,59098,6403,59561,5171,59162,5305,59643,6215,59818,5729,59863,6997,60512,5146,59639,5207,60087,5690,60124,5135,60445,5647,60688,5117,60636,5009,61039,7040,60953,7605,61210,5107,61188,5002,61434,5337,61485,4930,61879,6017,61787,6730,61870,5143,62160,8095,62731,6734,62721,7573,63099,8624,62846,8159,63162,8674,63623,10021,63391,10759,63462,11457,64004,10057,63512,9567,63707,11490,64976,12508,65099,12915,65339,12134,65280,13034,65957,12786,66101,14035,66297,13120,66231,13210,66641,14110,67120,15417,67203,14442,67271,14964,67575,15594,67349,15691,67521,14798,67809,16008,68229,16314,67882,16206,68318,17552,68427,16515,68533,18261,69470,18859,69314,18614,69491,19687,69805,19640,69423,20324,69946,20108,69342,20738,69521,20623,69915,21976,69835,21357,70234,22686,70375,23355,69984,24658,71001,25767,70854,25044,70109,26505,70913,26584,70409,26988,70512,27596,71092,28392,70975,27898,70679,28273,70668,28194,70248,28831,70864,30962,70343,28780,70146,30923,69653,28964,69022,29335,69474,29140,69672,27747,70064,26073,69691,25749,68989,24943,68594,22412,68720,21595,69274],[18063,69602,19608,70019,18783,69580,18063,69602],[17001,69363,18078,69396,16810,69071,17001,69363],[15759,68561,16548,68717,14258,68191,16130,69274,15759,68561],[21609,78596,23452,78150,23118,77992,24903,77756,22801,77275,22426,77315,22686,77553,21051,77440,21652,77923,20227,78478,21609,78596],[19734,80478,22290,80049,23010,80475,23316,80424,23114,80187,24403,80355,27200,79907,23949,79194,20130,79489,19676,79591,20785,79749,18726,79761,18254,79930,18855,80037,17916,80143,19345,80117,19179,80331,19752,80227,19734,80478],[16245,80049,17833,79799,17667,79386,18398,79605,18679,79261,21390,78741,19150,78379,16699,76579,13995,77508,16915,77899,14089,77772,13682,78029,17170,78418,16450,78503,16782,78664,14690,78721,14640,78414,13149,78237,11367,78951,12404,78954,11979,79293,11209,79129,10683,79758,13693,79860,13920,79761,12555,79570,13956,79339,14593,79799,16342,78977,15828,79709,16245,80049],[128375,38623,127090,38285,126633,37781,125769,37986,125359,37724,124693,38128,125553,38686,125168,38806,125362,39526,124639,39614,124387,40104,126903,41781,128149,41387,128044,41988,128923,42038,130082,42974,130687,42302,129758,41712,129707,40857,127526,39696,127396,39208,128375,38623],[13606,13705,14618,12151,14575,11533,13700,10873,11403,6533,10143,6997,9059,6009,8293,4558,7076,4716,6925,4391,6766,4724,6860,4374,6172,4278,5589,4648,5549,5474,5200,5533,5456,5611,4430,6349,3451,6427,3717,6597,2705,6370,2774,9049,3785,10436,3487,11396,3645,12529,4423,13647,5492,13873,6298,13660,6935,13009,7832,13340,9617,12811,10474,13330,12462,13094,13606,13705],[13606,13705,12462,13094,10474,13330,9617,12811,7832,13340,6935,13009,6298,13660,4664,13732,3645,12529,3595,11696,2806,12384,2389,11897,2104,12701,1006,13024,1201,13357,164,14498,229,14963,1301,15272,3505,15356,4181,16581,4228,19144,5837,19479,7483,20873,11968,23518,13480,23180,14215,22619,14978,22996,15183,21524,15964,20347,15475,16908,13448,14380,13606,13705],[-83159,14993,-83415,14826,-83188,14340,-83512,12411,-83595,12713,-83753,12502,-83713,10786,-85744,11062,-87666,12904,-86961,13054,-86734,13764,-85733,13859,-84862,14810,-83159,14993],[173117,-41280,173948,-40924,173797,-41271,174370,-41104,174215,-41851,172526,-43465,173095,-43844,172037,-43702,172181,-43896,171241,-44264,170777,-45872,169099,-46630,166493,-45964,168368,-44082,171040,-42861,172274,-40759,172642,-40518,172944,-40519,172703,-40667,173117,-41280],[173268,-34935,174319,-35247,174722,-36841,175543,-37202,175460,-36476,176108,-37645,177275,-37994,178009,-37554,178535,-37691,177908,-39240,177077,-39223,176843,-40158,175309,-41611,174636,-41290,175212,-40200,173765,-39318,174568,-38842,174928,-37804,174586,-37098,174928,-37086,174474,-36942,174391,-36240,173916,-35909,174056,-36360,173412,-35542,173628,-35318,173315,-35443,172706,-34456,173045,-34430,173268,-34935],[5992,50751,5031,51470,4372,51357,3451,51541,4275,51471,3947,51810,4768,52942,6817,53442,7198,53282,6691,52530,7018,52266,5949,51803,6197,51451,5992,50751],[88109,27870,88055,26430,87288,26360,85193,26766,84091,27492,82734,27520,80052,28870,80614,29955,81856,30362,85996,27910,88109,27870],[20745,-18019,24734,-17517,25260,-17793,23600,-18460,23218,-18000,20976,-18319,20972,-22000,19978,-22000,19982,-28451,19161,-28939,18103,-28871,17448,-28699,17055,-28031,16447,-28617,15288,-27275,14503,-24203,14463,-22449,11778,-18002,11742,-17250,13102,-16967,14017,-17410,18398,-17399,18956,-17804,20745,-18019],[31286,-22402,32431,-21297,32993,-19984,32701,-18941,32949,-16712,30408,-15978,30231,-14990,33201,-14014,33637,-14568,34375,-14426,34555,-15141,34249,-15887,35271,-17118,35167,-16561,35754,-16059,35894,-14893,34562,-13360,34357,-12165,34620,-11620,37374,-11710,40463,-10464,40437,-12983,40844,-14719,40560,-15474,39843,-16436,37511,-17571,36405,-18769,34947,-19812,34649,-19701,35315,-22397,35541,-22302,35491,-24066,34991,-24651,32791,-25644,32885,-26850,32114,-26840,31985,-24461,31286,-22402],[-2972,35406,-1795,34752,-1679,33318,-1064,32469,-1226,32108,-2864,32075,-3767,31690,-3667,30964,-8660,28719,-8793,27120,-11392,26883,-12433,24831,-13891,23692,-14751,21501,-17005,21421,-15900,23845,-14906,24720,-14413,26254,-13578,26735,-12948,27914,-11554,28310,-10201,29381,-9668,30110,-9808,31424,-9247,32573,-6899,33969,-5924,35787,-5279,35903,-4628,35207,-2972,35406],[-8685,27657,-8681,25996,-12015,25996,-12022,23468,-13153,22820,-13016,21334,-16965,21329,-17098,20857,-17005,21421,-14751,21501,-13891,23692,-12433,24831,-12062,25990,-11392,26883,-8793,27120,-8685,27657],[19194,43533,20349,42852,19654,42628,19341,41870,18438,42522,18459,42998,19194,43533],[87814,49163,92354,50864,94251,50557,94614,50024,97361,49741,98171,50180,97836,51051,98895,52117,102113,51353,102290,50584,103305,50201,106710,50312,107916,49947,108615,49322,110710,49143,112805,49524,114296,50274,116351,49978,116683,49824,115617,47874,117352,47652,118497,47984,119897,46732,117439,46586,115682,45458,114559,45390,113587,44746,111898,45064,111401,44368,111934,43711,110401,42774,106772,42288,104982,41595,101494,42538,96386,42720,95349,44277,93516,44944,90878,45196,90662,45526,91029,46565,90330,47656,87979,48555,87814,49163],[26620,48260,27549,48479,29126,47965,29133,47489,30131,46423,28957,46458,28946,46050,28212,45451,28071,46979,26620,48260],[-117129,32533,-114724,32716,-114836,32509,-111041,31325,-108215,31330,-108212,31780,-106444,31768,-104918,30584,-104399,29573,-103258,29001,-102614,29752,-101440,29777,-99507,27548,-99107,26447,-97145,25961,-97844,22510,-97185,20716,-95921,18819,-94460,18166,-92440,18675,-91533,18456,-90741,19352,-90352,21010,-87130,21621,-86773,21150,-87688,19637,-87425,19583,-87803,18357,-88073,18835,-89160,17815,-90989,17817,-90993,17253,-91410,17257,-90446,16073,-91738,16071,-92235,14545,-93167,15448,-93916,16053,-94373,16284,-94002,16019,-94899,16418,-94798,16210,-96512,15652,-103442,18326,-105483,19977,-105670,20385,-105260,20579,-105512,20808,-105209,21491,-105792,22628,-107952,24615,-108280,25082,-108050,25067,-109029,25480,-108885,25733,-109306,25633,-109277,26534,-112161,29020,-113047,31179,-114933,31901,-114551,30023,-112870,28424,-111862,26678,-111571,26707,-110660,24341,-109421,23480,-109824,22923,-112071,24839,-112175,25912,-113155,26947,-113597,26721,-114994,27737,-114069,27676,-114047,28426,-115675,29756,-117129,32533],[-12282,14809,-13408,16059,-14535,16656,-16238,16531,-16537,15838,-16047,18223,-16515,19362,-16209,20229,-16929,21116,-17048,20807,-16965,21329,-13016,21334,-13153,22820,-12022,23468,-12015,25996,-8681,25996,-8685,27285,-4822,24996,-6593,24994,-5359,16283,-5513,15496,-9351,15677,-10950,15151,-11504,15637,-12282,14809],[-11306,12016,-12282,14809,-11504,15637,-10950,15151,-9351,15677,-5513,15496,-5359,16283,-6593,24994,-4822,24996,1147,21102,1755,20331,3130,19850,3256,19013,4228,19144,4181,16581,3505,15356,-668,15069,-2115,14168,-2587,14227,-3303,13281,-4329,13120,-4430,12338,-5287,11828,-5524,10425,-6035,10194,-6262,10724,-7018,10144,-7497,10439,-7990,10163,-8336,10991,-8667,11009,-8397,11366,-9121,12450,-10676,11899,-10932,12205,-11306,12016],[101296,2886,100263,6683,101055,6243,101112,5637,102275,6203,103096,5408,103452,4669,103438,2933,104252,1389,103982,1624,103481,1329,101296,2886],[118547,4379,115837,4334,114512,1452,113623,1237,112478,1560,111808,1011,110505,862,109547,1848,111225,1396,111243,2436,112989,3162,114011,4575,114656,4037,115027,4900,115318,4365,115419,5413,116776,6990,116787,6606,117129,6969,117647,6474,117500,5884,118004,6054,117975,5707,119257,5367,118259,4988,118547,4379],[33637,-14568,32672,-13591,33021,-12631,33511,-12348,33263,-10893,33662,-10553,32975,-9395,33997,-9495,34523,-10030,34958,-11579,34357,-12165,34562,-13360,35894,-14893,35754,-16059,35167,-16561,35271,-17118,34249,-15887,34505,-14597,33637,-14568],[49207,-12080,50406,-15629,50186,-15958,49664,-15521,49841,-16486,49362,-18337,47177,-24788,45114,-25543,44034,-24996,43263,-22383,44405,-19922,43980,-17392,44477,-16217,46399,-15925,47353,-14766,47479,-15009,47965,-14672,47940,-13662,48797,-13268,48786,-12471,49207,-12080],[21562,42248,22797,42026,22930,41356,20742,40906,20554,41863,21562,42248],[6118,50121,6489,49798,6345,49452,5791,49537,6118,50121],[22765,54357,22567,55060,21235,55265,21048,56070,22084,56407,24842,56410,26595,55667,26458,55343,26775,55273,25861,54919,25681,54140,23560,53919,22765,54357],[9520,30230,10215,30783,10276,31684,11504,32414,11504,33183,15176,32391,15705,31426,19125,30266,20112,30964,20032,32108,21062,32776,22189,32919,23089,32618,23287,32214,24950,31954,25152,31655,24702,30202,24979,29181,24979,20003,23982,19996,23982,19496,15982,23445,14215,22619,13480,23180,11968,23518,11508,24315,10327,24530,9423,26147,9895,26848,9520,30230],[-11508,6906,-10284,8484,-9664,8474,-9463,7415,-8890,7262,-8577,7677,-8296,7075,-8602,6507,-7454,5841,-7544,4351,-9131,5054,-11508,6906],[28737,-30102,27754,-30600,27056,-29626,28626,-28581,29392,-29270,28737,-30102],[35977,34629,36384,34658,36585,34221,35109,33084,35977,34629],[26595,55667,24842,56410,22084,56407,21048,56070,21033,56636,21728,57572,22556,57724,23931,57009,24381,57251,24324,57870,25281,58049,27830,57294,27639,56846,28147,56143,26595,55667],[102128,22379,102948,21682,103103,20892,104583,20647,104367,20442,104928,20018,103892,19305,105148,18651,106656,16493,107398,16043,107168,15802,107654,15255,107416,14562,106224,14475,106066,13922,105245,14201,105641,15656,104820,16467,104741,17461,103949,18319,103287,18409,102660,17817,102102,18211,100907,17585,101213,19548,100421,19645,100540,20133,100115,20258,100184,20590,101138,21567,101249,21197,101800,21213,101523,22254,102128,22379],[70516,39950,71693,40153,73137,40811,71664,41541,71394,41123,70177,41540,71229,42163,70894,42340,71423,42783,73493,42409,73558,43003,74209,43241,75365,42837,79127,42776,80247,42061,78123,41076,76909,41024,76319,40352,74836,40482,73993,40043,73716,39462,72229,39208,71470,39604,69299,39524,69529,40097,70516,39950],[48444,28542,47670,28534,47432,28990,46532,29096,47148,30001,47753,30077,48145,29572,47724,29393,48444,28542],[20065,42547,20799,43262,21753,42651,20580,41866,20065,42547],[33903,-1003,33943,174,34980,1773,33975,4221,35268,5492,35747,5344,36024,4467,36906,4412,38087,3648,39494,3455,40765,4273,41885,3978,40963,2815,40977,-871,41532,-1695,40221,-2688,39375,-4626,37799,-3674,37644,-3046,33903,-1003],[71761,42821,69155,41425,68413,40620,67934,41196,66710,41179,66498,41995,66008,42005,66102,42991,65803,42876,64907,43715,61991,43493,61008,44394,58556,45555,55975,44994,55979,41323,55435,41297,54121,42335,52494,41781,52598,42760,51295,43173,50831,44192,50255,44461,51544,44531,51011,44921,51418,45357,53200,45331,52775,45572,53070,46855,51176,47111,49232,46336,48584,46578,48959,46774,48167,47709,47292,47741,46662,48413,47033,49150,46824,49503,47504,50402,48761,49928,48624,50612,50795,51730,53336,51482,54557,50536,54643,51011,55687,50583,56490,51020,57840,51091,59525,50492,60058,50850,60943,50695,61555,51324,60029,51933,60994,52338,60774,52676,61048,52973,62084,53006,61199,53287,61534,53523,60979,53622,61231,54020,65087,54341,68978,55390,70739,55304,71092,54213,73713,54042,73407,53447,76837,54442,76485,54023,77860,53270,79987,50775,80736,51293,81467,50741,83357,50994,85233,49616,86676,49777,87324,49086,85751,48385,85485,47064,84786,46831,83029,47185,82317,45595,82522,45126,81690,45349,79872,44883,80481,44715,80355,44097,80787,43161,80203,42734,80211,42191,79127,42776,75365,42837,74209,43241,73558,43003,73493,42409,71761,42821],[35786,32735,36819,32318,38774,33372,39293,32243,36960,31492,37979,30500,36017,29190,34951,29353,35786,32735],[143823,44118,144716,43928,145371,44328,145141,43663,145342,43302,145832,43385,143971,42882,143236,42000,141850,42580,140479,42559,140328,42293,141152,41805,140036,41474,139860,42581,140432,42955,140392,43303,141375,43279,141667,45401,141937,45510,143823,44118],[130716,33927,131695,33603,131536,33275,132008,32919,131338,31405,130687,31014,130777,31707,130590,31179,130147,31408,130546,32832,130237,33177,130341,32702,129769,32572,129679,33059,129992,32851,129581,33236,130716,33927],[134359,34257,134740,33820,134182,33247,133632,33511,132804,32752,132411,33431,132033,33341,132937,34096,134359,34257],[141228,41373,141976,39429,141469,38404,140961,38149,141001,37115,140572,36231,140875,35724,140356,35181,139798,34957,140097,35585,139834,35658,138898,34629,138718,35123,138189,34596,137062,34584,137275,34773,136911,34709,136803,35051,136533,34679,136854,34325,135694,33486,135129,34007,135417,34618,134740,34766,132314,34325,132145,33839,130917,33976,131004,34393,132922,35511,135903,35606,136843,37382,137322,37523,136900,37118,137246,36754,138319,37219,139802,38882,139968,40673,140385,41229,141120,40882,141246,41206,140803,41253,141228,41373],[-77262,18458,-76351,18152,-76211,17913,-77205,17715,-78339,18288,-77262,18458],[6791,45741,7789,45921,8422,46446,8955,45829,9304,46496,10082,46229,10453,46866,12170,47083,12390,46703,13700,46520,13380,46262,13876,45614,12274,45446,12397,44224,13563,43571,14542,42245,16166,41896,15900,41512,17955,40654,18394,39904,16929,40458,16522,39748,17174,38998,15723,37939,16209,38941,15694,39989,11140,42390,10046,44020,8764,44421,7493,43767,7637,44165,6899,44336,6993,44828,6633,45069,7148,45381,6791,45741],[15576,38220,15100,37458,15111,36688,12436,37819,12735,38182,15576,38220],[9632,40882,9563,39167,8649,38927,8203,40871,9229,41257,9632,40882],[35869,33433,35552,32396,35192,32535,34955,32160,35203,31750,34879,31368,35451,31480,34904,29478,34245,31209,35109,33084,35869,33433],[35552,32396,35451,31480,34879,31368,35203,31750,35066,32460,35552,32396],[-6961,55239,-8145,54454,-6176,54053,-6028,52928,-6323,52247,-9297,51497,-10122,51600,-9599,51874,-10341,51799,-9909,52122,-10356,52207,-8782,52680,-9916,52570,-8930,53207,-10093,53412,-9578,53805,-10057,54258,-8545,54242,-8134,54641,-8764,54681,-8275,55147,-6961,55239],[41294,36384,42774,37372,44113,37302,44282,36978,44732,37165,45362,36016,46273,35773,45398,33971,46111,32957,47371,32424,47828,31794,47681,31002,48012,30990,48015,30466,48545,29962,47223,30042,46532,29096,44718,29193,42075,31080,40369,31940,39145,32125,38774,33372,40988,34429,41294,36384],[53916,37344,55381,38050,57192,38217,59302,37510,60342,36637,61170,36573,61278,35514,60486,33712,60918,33505,60562,33137,60821,31495,61660,31382,61811,30914,60842,29858,61890,28546,62750,28252,62761,27251,63305,27124,63157,26650,61843,26226,61588,25202,57336,25791,56983,26905,56357,27200,54758,26506,53707,26726,51277,28131,50071,30198,49556,30028,49002,30506,48869,30063,48433,30037,48012,30990,47681,31002,47828,31794,47371,32424,46111,32957,45398,33971,46273,35773,45362,36016,45053,36472,44210,37908,44451,38335,44023,39377,44588,39769,46169,38870,47997,39684,48321,39399,47997,38854,48869,38436,49081,37668,51119,36743,53970,36818,53916,37344],[97080,1426,97934,975,97822,565,97080,1426],[116402,-8204,116585,-8886,115858,-8789,116402,-8204],[114469,-8166,115703,-8407,115145,-8850,114469,-8166],[106044,-1669,106365,-2464,106818,-2574,106667,-3072,105998,-2826,105785,-2182,105134,-2043,105461,-1574,106044,-1669],[123181,-4551,123188,-5332,122644,-5664,122853,-4619,123181,-4551],[108215,-2697,107614,-3209,107668,-2567,108215,-2697],[95226,5565,97548,5205,98308,4092,99734,3183,100526,2190,100889,1948,101048,2257,103031,579,102549,216,103337,514,103672,289,103438,-576,104381,-1074,104846,-2093,104651,-2595,105396,-2379,106044,-3107,105749,-5818,104640,-5520,104601,-5905,101577,-3168,100310,-827,99158,351,98596,1865,97700,2358,96969,3575,95579,4662,95226,5565],[122785,-8612,121035,-8935,119807,-8698,120610,-8240,122324,-8629,122918,-8105,122785,-8612],[120013,-9376,120556,-9719,120805,-10108,120254,-10242,118958,-9520,120013,-9376],[117755,-8150,118925,-8297,119131,-8669,116787,-9006,117165,-8367,117968,-8728,118234,-8593,117755,-8150],[124891,995,123753,306,120578,528,120193,268,120063,-555,120668,-1371,121575,-829,123433,-779,121355,-1878,122291,-2907,122252,-3621,122871,-4391,121589,-4759,121618,-4093,120891,-3520,121053,-2751,120653,-2668,120261,-2949,120430,-5591,119559,-5612,119624,-4034,119469,-3513,118922,-3484,118785,-2721,119509,-907,119843,-862,119721,-88,120268,971,120603,855,121082,1327,123847,837,125110,1686,124891,995],[106073,-5914,108330,-6285,108676,-6791,110426,-6947,110836,-6424,112539,-6926,113014,-7657,114411,-7792,114584,-8770,113252,-8287,107916,-7725,105256,-6836,106073,-5914],[109630,2028,110505,862,111808,1011,112478,1560,113623,1237,114512,1452,115455,3035,115678,4193,117100,4337,117777,3690,117057,3622,118065,2318,117788,2027,118987,981,117910,1100,117561,-770,116740,-1044,116276,-1786,116564,-2300,116258,-3126,114695,-4169,114343,-3235,113705,-3456,113036,-2933,111859,-3551,111697,-2890,110257,-2966,109983,-1275,109259,-807,108946,357,109076,1495,109630,2028],[127731,848,128689,1572,128260,733,128901,216,127886,297,128426,-893,127691,-242,127429,1139,128037,2198,127731,848],[128199,-2866,130572,-3131,130806,-3859,129844,-3327,128516,-3449,128131,-3157,127904,-3496,128199,-2866],[126860,-3088,127231,-3633,126687,-3824,126057,-3421,126089,-3105,126860,-3088],[124923,-8943,124963,-9665,123645,-10311,123710,-9615,124923,-8943],[134571,-5428,134715,-6296,134442,-6334,134204,-5707,134571,-5428],[138535,-8273,137649,-8386,138081,-7567,138769,-7391,138988,-7697,138535,-8273],[140972,-2610,140976,-9119,139982,-8167,140115,-7924,138891,-8238,139089,-7587,138747,-7251,138866,-7202,139064,-7226,139176,-7190,138600,-6936,138866,-6858,138340,-5676,137278,-4945,133974,-3819,133678,-3480,133840,-3055,133401,-3898,132915,-4056,132753,-3294,131972,-2789,133192,-2438,133700,-2624,133923,-2102,132307,-2242,131929,-1560,131000,-1385,131256,-855,132393,-355,133974,-744,134193,-2308,135252,-3369,137808,-1484,140972,-2610],[114073,-6961,113126,-7225,112726,-7074,114073,-6961],[68165,23857,68723,23964,68780,24313,71045,24400,70649,25667,70102,25910,70149,26506,69508,26742,69536,27122,70404,28025,70797,27709,71869,27962,74634,31035,74555,31818,75325,32216,74004,33190,74253,33946,73903,34075,73961,34653,75711,34504,77799,35497,78328,34606,78969,34302,78727,34014,79221,32500,78389,32519,78742,31323,79105,31403,81010,30164,80401,29730,80070,28830,82734,27520,84091,27492,85240,26751,87994,26383,88141,27949,88804,28008,88739,27176,89149,26817,91997,26855,92084,27291,91634,27759,92548,27879,94622,29313,95388,29037,96036,29447,96357,29249,96137,28922,96580,28764,96281,28412,97322,28218,96875,27587,97102,27115,96191,27261,95129,26598,94128,23876,93326,24063,92908,21989,92573,21978,92246,23683,91929,23687,91619,22980,91166,23581,92469,24944,89833,25292,89671,26214,89369,26006,88368,26565,88084,25888,88951,25259,88023,24628,88725,24275,88566,23675,88930,23187,89052,21654,88746,21584,88642,22123,88584,21659,88123,21636,88195,22140,87940,22374,87947,21826,86860,21237,86752,20314,85247,19758,85441,19626,84106,18293,82360,17097,82259,16560,80293,15711,80052,15074,80308,13486,80063,13606,80344,13361,79692,11312,79840,10323,79314,10257,78940,9566,79411,9193,78421,9104,77518,8078,76553,8903,73338,16460,72669,19831,72895,20673,72615,21461,73111,21751,72543,21697,72809,22234,72183,22270,72017,21156,70483,20840,68971,22291,70177,22572,70491,23089,69238,22848,68417,23572,68777,23852,68233,23596,68165,23857],[92724,11536,92534,11873,93063,13545,92991,12538,92724,11536],[-15543,66229,-14596,66382,-15115,66102,-14474,65575,-13617,65519,-13570,65068,-14629,64417,-18654,63406,-21152,63945,-22653,63828,-22700,64083,-21462,64379,-22052,64314,-21591,64627,-24025,64863,-21894,65049,-22509,65196,-21843,65448,-24475,65524,-23287,65750,-23834,65849,-23452,66181,-22441,65908,-22948,66214,-22484,66266,-23118,66339,-22891,66441,-21408,66026,-21660,65724,-21130,65267,-20209,66101,-19489,65767,-18844,66184,-18142,65734,-18297,66158,-17552,65964,-16249,66523,-15543,66229],[22131,48406,22876,47947,20662,46145,17808,45791,16094,46864,16677,47536,16422,47675,17066,47708,17149,48006,18726,47788,20490,48527,22131,48406],[-83159,14993,-84984,14753,-85733,13859,-86759,13746,-87058,12991,-87814,13399,-87803,13890,-88483,13854,-89362,14416,-89142,15073,-87702,15911,-84973,15989,-83159,14993],[-71779,19718,-71769,18039,-73885,18041,-74461,18394,-74227,18663,-72377,18574,-72813,19072,-72705,19440,-73317,19855,-71779,19718],[-60742,5202,-61390,5939,-61145,6695,-60353,7004,-60720,7537,-59849,8248,-60018,8549,-58510,7398,-58672,6391,-58297,6879,-57228,6179,-57210,5195,-57880,4881,-58056,4101,-56483,1941,-57318,1964,-58787,1209,-59230,1376,-59993,2690,-59705,4381,-60148,4533,-60140,5238,-60742,5202],[-16713,12354,-13729,12673,-13732,11736,-14683,11509,-15043,10941,-15478,11410,-15072,11597,-15504,11724,-15079,11969,-15943,11786,-16713,12354],[-9517,8346,-10712,8335,-10500,8688,-11205,9977,-12429,9898,-13293,9049,-13689,9927,-14427,10248,-14776,10932,-15050,10835,-14683,11509,-13732,11736,-13729,12673,-11389,12404,-11306,12016,-10932,12205,-10708,11899,-9041,12403,-8397,11366,-8667,11009,-8336,10991,-7987,10278,-8138,9497,-7681,8410,-8210,8483,-8206,7590,-8660,7688,-9117,7215,-9463,7415,-9517,8346],[-92235,14545,-91738,16071,-90446,16073,-91410,17257,-90993,17253,-90989,17817,-89160,17815,-89236,15894,-88228,15729,-89171,15040,-89171,14607,-90096,13736,-92235,14545],[22869,38870,24129,38649,24579,38021,22869,38870],[23852,35535,25792,35123,26322,35314,26167,35019,24799,34934,23593,35257,23852,35535],[26322,41717,26624,41403,26109,40750,25105,40995,23762,40748,24342,40147,23730,40330,23946,39965,22628,40496,22592,40036,23326,39175,22920,39305,23067,39038,22570,38868,23967,38274,24054,37710,23503,38035,23035,37878,23488,37441,22725,37542,23161,36448,22718,36793,22426,36476,22081,37030,21739,36863,21123,37892,21404,38196,23182,38134,21184,38345,20767,38875,21120,39029,20302,39326,20000,39710,20659,40118,20965,40851,24057,41528,25922,41312,26322,41717],[-70,11116,686,8354,524,6851,1186,6089,-2003,4762,-3112,5089,-2756,5433,-3235,6807,-2507,8208,-2831,10998,-70,11116],[10183,47279,7565,47607,8134,48973,6345,49452,5949,51803,6979,52206,6691,52530,7180,52966,7205,53655,8494,53395,8620,53876,9207,53857,9585,53600,9783,53555,8645,54294,8959,54539,8671,54903,11014,54379,10917,53996,12577,54468,13725,54154,14258,53730,14413,53216,14128,52878,14618,52529,14964,51095,12091,50268,13786,48588,12760,48107,13016,47479,12210,47718,10183,47279],[43440,41107,42756,41580,41510,41517,41762,41970,41489,42659,39977,43420,42759,43170,43825,42571,45161,42675,46431,41890,46190,41625,46673,41286,46457,41071,45279,41449,43440,41107],[-16562,13587,-15108,13812,-13826,13408,-15151,13557,-15835,13156,-16764,13064,-16670,13475,-16414,13269,-15428,13469,-16562,13587],[13293,2162,13189,1280,14182,1370,14431,902,13858,-202,14474,-574,14384,-1890,13995,-2491,13732,-2138,12991,-2313,12627,-1829,12447,-2331,11605,-2343,11878,-3666,11504,-3520,11130,-3916,9625,-2367,9038,-1308,9319,-1631,9502,-1555,8703,-591,9297,-352,9355,344,9797,44,10003,195,9326,553,9617,577,9592,1032,11335,1001,11349,2299,13293,2162],[9362,43017,9556,42161,9185,41385,8566,42357,9362,43017],[7616,47593,6968,47453,5971,46215,6777,46407,7155,45401,6633,45069,6993,44828,6899,44336,7637,44165,7493,43767,6115,43073,3911,43564,3051,42915,3213,42430,2032,42354,-1481,43071,-1795,43408,-1078,44691,-1082,45533,-826,45381,-689,45093,-549,45001,-790,45468,-1197,45715,-1147,46312,-2061,46810,-2198,47163,-1744,47216,-4311,47822,-4678,48039,-4243,48303,-4761,48451,-3231,48841,-2691,48538,-1377,48652,-1856,49683,-1139,49388,416,49449,185,49702,1593,50253,1672,50885,2525,51096,4174,50246,4149,49971,4819,50154,4869,49787,5506,49511,8134,48973,7616,47593],[-54618,2327,-53992,3589,-54474,4915,-53920,5769,-52901,5426,-52004,4353,-51828,4636,-51652,4061,-52699,2363,-54618,2327],[164203,-20246,165193,-20769,166971,-22323,164927,-21290,164203,-20246],[69184,-49109,69594,-48970,69544,-49255,70555,-49201,69760,-49430,70123,-49705,68816,-49699,69004,-48661,69184,-49109],[25346,65479,23701,66253,23989,66811,23456,67460,23640,67955,20623,69036,21595,69274,22412,68720,24943,68594,26527,69915,27891,70062,29140,69672,29335,69474,28413,68904,28773,68840,28471,68488,29986,67668,29065,66892,30087,65786,29716,65625,29605,64969,30527,64077,29990,63735,31535,62886,27798,60537,26570,60625,22963,59827,23197,60021,22462,60030,22585,60381,21436,60596,21606,61592,21105,62623,21544,63205,22318,63311,24558,64800,25288,64861,25346,65479],[180000,-16169,179564,-16637,179928,-16745,178499,-16788,180000,-16169],[178279,-17372,178668,-18082,177322,-18078,177505,-17540,178279,-17372],[-180000,-16540,179986,-16523,-180000,-16490,-179899,-16432,-179928,-16479,-179928,-16504,-180000,-16540],[35268,5492,34710,6660,33014,7952,33281,8438,34094,8582,34274,10528,34933,10865,35113,11816,36125,12757,36524,14257,37259,14455,37572,14149,37885,14852,38432,14429,39073,14628,40819,14111,42378,12467,41791,11686,41798,10981,42921,11000,42842,10203,43983,9009,46979,7997,47979,7997,44941,4912,43537,4841,41885,3978,40765,4273,39494,3455,36024,4467,35747,5344,35268,5492],[27351,57528,25281,58049,24324,57870,24529,58355,23769,58362,23496,59195,25508,59639,28014,59485,27434,58787,27780,57870,27351,57528],[21861,58497,23323,58450,21998,57931,22189,58155,21861,58497],[36524,14257,36427,15132,37010,17059,38609,18005,39786,15125,39865,15470,41175,14620,43116,12708,42378,12467,40142,14456,38432,14429,37885,14852,37572,14149,37259,14455,36524,14257],[11328,2167,11335,1001,9387,1139,9801,2304,11328,2167],[-89362,14416,-88483,13854,-87731,13842,-87821,13285,-88512,13184,-90096,13736,-89362,14416],[36870,21998,24979,21996,24853,31335,25893,31620,29072,30830,31085,31603,31887,31542,32103,31092,34199,31323,34904,29478,34220,27765,33248,28568,32564,29974,32359,29631,35783,23938,35505,23779,35696,22945,36870,21998],[-75286,-107,-75628,-123,-75261,-590,-75570,-1531,-76679,-2563,-78346,-3397,-79033,-4970,-79638,-4456,-80477,-4430,-80326,-3388,-79728,-2579,-79843,-2067,-80286,-2708,-80931,-2268,-80902,-1079,-80283,-621,-80481,-367,-80034,834,-78861,1455,-77395,395,-76272,440,-75286,-107],[-91274,25,-90798,-753,-91130,-1020,-91497,-860,-91122,-558,-91598,2,-91274,25],[-71437,17635,-71999,18598,-71556,19895,-69958,19671,-69234,19272,-69623,19117,-68338,18612,-68687,18215,-71027,18274,-71437,17635],[43245,11500,42921,11000,41798,10981,41791,11686,42450,12521,43116,12708,43379,12092,42522,11573,43245,11500],[-29954,83565,-25796,83261,-31992,83086,-32031,82983,-25123,83160,-21519,82596,-29886,82055,-25148,82001,-24295,81700,-21130,81935,-21505,81438,-23071,80926,-23118,80779,-19629,81640,-17455,81398,-15450,81838,-11425,81480,-16760,80574,-15936,80428,-16490,80253,-20151,80011,-19352,79734,-19413,79348,-18992,79178,-21134,78659,-21728,77709,-19489,77718,-19294,77586,-20680,77619,-18441,77260,-18337,76921,-22606,76680,-19863,76121,-19525,75180,-22232,75119,-20986,75074,-20860,74637,-19986,74975,-19273,74343,-21130,74111,-21955,74244,-21760,74482,-21984,74567,-22333,74286,-22135,73991,-20367,73848,-20637,73463,-22347,73269,-25522,73852,-24777,73539,-26062,73253,-27272,73437,-26541,73250,-27560,73138,-27348,73067,-24133,73409,-22038,72918,-22293,72119,-24068,72498,-24630,73038,-26656,72717,-24813,72902,-24702,72507,-25202,72394,-21958,71744,-22480,71383,-21753,71479,-21523,70526,-22383,70462,-22437,70861,-22689,70437,-23326,70451,-24561,71224,-25886,71573,-27088,71626,-25666,71265,-28399,70993,-27978,70840,-29072,70444,-26509,70397,-27628,70028,-27384,69991,-25530,70354,-22207,70107,-26484,68675,-30980,68061,-32327,68437,-32165,67991,-34634,66434,-35869,66441,-35631,66141,-37755,65594,-38000,65710,-37280,66304,-38155,66385,-37752,66262,-38519,66010,-38202,65712,-40175,65556,-39577,65340,-41089,65035,-40182,64479,-41582,64299,-40617,64132,-40549,63726,-41388,63063,-42176,63209,-41636,62972,-41910,62736,-42943,62721,-42155,62568,-42111,61858,-42587,61717,-42324,61683,-43044,60523,-43922,60596,-43123,60061,-43908,59815,-44412,59922,-44225,60273,-44613,60016,-45380,60203,-44757,60665,-46046,60615,-45870,61219,-48181,60769,-47771,60999,-49290,61591,-49380,61891,-48829,62080,-49625,61999,-49553,62233,-50320,62472,-49794,63045,-50392,62821,-51547,64005,-50262,64214,-51709,64205,-50683,64679,-50010,64448,-50122,64703,-50960,65201,-50723,64797,-51922,64219,-52537,65328,-51094,65776,-52552,65462,-53200,65594,-53106,65977,-53390,66049,-51227,66882,-53614,66155,-53419,66649,-52386,66882,-53686,66986,-53797,67418,-52512,67762,-50615,67528,-52346,67837,-53736,67549,-53153,68208,-51598,68055,-51169,68385,-53383,68297,-53041,68611,-51133,68599,-50802,68791,-51248,68739,-51086,69128,-50298,69170,-51076,69210,-50323,70028,-52256,70059,-54532,70699,-50683,70397,-51774,71010,-51018,71001,-53117,71312,-51778,71684,-53441,71580,-53146,71807,-53653,72362,-53927,72319,-53477,71850,-53963,71460,-55594,71553,-54841,72380,-55583,72178,-55295,72354,-55601,72453,-54737,72873,-55669,73008,-55288,73328,-56105,73559,-55838,73760,-56227,74130,-57232,74125,-56256,74527,-58567,75354,-58250,75506,-58517,75689,-63290,76352,-68316,76091,-69482,76399,-68114,76650,-71157,77074,-66268,77515,-69353,77466,-72820,78194,-71650,78622,-65825,79175,-64180,80100,-67193,80280,-64514,81001,-61436,81133,-61202,81747,-60432,81921,-56616,81364,-59269,81982,-54550,82351,-53671,82164,-53556,81654,-53041,81871,-53023,82322,-49542,81917,-50989,82461,-50039,82473,-44729,81780,-44325,82471,-45557,82747,-41370,82751,-46478,82952,-40358,83332,-38155,82999,-37935,83160,-38749,83370,-29954,83565],[-54373,70317,-51900,69604,-53754,69260,-54182,69404,-53826,69540,-54920,69713,-54323,69942,-54830,70133,-54373,70317],[-44865,82084,-46752,82348,-47349,82600,-44916,82480,-44865,82084],[-25432,70922,-25404,70652,-26217,70455,-28035,70488,-27618,70915,-25432,70922],[-17473,80029,-18661,79720,-19140,79852,-17473,80029],[-18002,75407,-17394,75038,-18891,75072,-18855,75319,-18002,75407],[12570,55785,11864,54773,10978,55721,11626,55957,11821,55697,12220,56119,12570,55785],[9740,54825,8671,54903,8617,55419,8131,55600,8163,56606,9196,56702,9110,57044,8267,56815,10611,57737,10284,56620,10928,56443,9592,55494,9455,55039,9740,54825],[10644,55610,10626,55053,9859,55357,9862,55516,10644,55610],[18834,49511,16954,48598,14992,49001,14190,48579,12681,49414,12091,50301,14992,51015,16360,50621,16638,50102,16879,50426,17703,50307,18834,49511],[34555,35662,33475,35000,32712,35170,34555,35662],[32316,34953,33385,35163,34051,34988,32942,34577,32316,34953],[-81838,23162,-79822,22886,-74155,20168,-77716,19855,-77104,20407,-77230,20643,-78115,20761,-78727,21593,-81849,22215,-82079,22388,-81838,22673,-82738,22688,-84030,21944,-84887,21857,-84325,22074,-84045,22666,-81838,23162],[13578,45517,15338,45467,15608,46171,16321,46534,17808,45791,18906,45932,19402,45189,18942,44866,15788,45178,15738,44765,17584,42939,15986,43520,14550,45298,13862,44838,13578,45517],[-7990,10163,-7497,10439,-7018,10144,-6262,10724,-6118,10201,-5557,10439,-4624,9714,-3224,9896,-2695,9481,-2507,8208,-3245,6650,-2817,5153,-5283,5210,-5063,5131,-7544,4351,-7454,5841,-8602,6507,-8303,6981,-8487,7559,-8008,8078,-8239,8455,-7681,8410,-8138,9497,-7990,10163],[-82565,9576,-82939,9450,-82878,8071,-85024,10116,-85261,10257,-84887,9821,-85114,9582,-85625,9903,-85909,10898,-85585,11189,-83641,10917,-82565,9576],[30750,-8193,28899,-8485,28399,-9224,28482,-11813,29065,-12349,29796,-12155,29774,-13438,29112,-13394,27160,-11579,26826,-11966,26026,-11891,25350,-11624,25288,-11212,24378,-11417,23967,-10872,22279,-11195,22275,-10259,21814,-9469,21782,-7315,19874,-6987,19341,-7966,17581,-8100,16432,-5900,12516,-6004,12213,-5759,12829,-4737,13416,-4838,14359,-4299,14409,-4831,14708,-4881,15990,-3767,16216,-2178,17754,-550,18567,4257,19068,4891,19687,5122,20558,4462,22423,4136,22866,4724,25065,4967,25526,5313,27114,5198,28194,4351,29677,4587,30894,3464,30728,2455,31275,2146,29943,820,29576,-1388,28856,-2447,29223,-3053,29540,-6313,30750,-8193],[11130,-3916,11504,-3520,11878,-3666,11605,-2343,12447,-2331,12627,-1829,12991,-2313,13732,-2138,13995,-2491,14384,-1890,14474,-574,13858,-202,14431,902,14182,1370,13189,1280,13293,2162,14578,2198,16058,1676,16612,3506,18499,3605,17754,-550,16216,-2178,15871,-3935,14708,-4881,14409,-4831,14359,-4299,13416,-4838,12800,-4431,12019,-5004,11130,-3916],[-71319,11863,-72690,10835,-73367,9195,-72798,9109,-72363,8153,-72471,7524,-72006,7033,-70131,6953,-69428,6124,-67481,6181,-67855,4507,-67312,3415,-67859,2794,-67211,2389,-66883,1358,-67081,1185,-67402,2117,-67934,1749,-68194,1987,-68176,1719,-69850,1709,-69853,1060,-69313,1051,-69155,643,-70055,579,-70069,-138,-69400,-1195,-69965,-4235,-70735,-3782,-70095,-2659,-70969,-2208,-72942,-2393,-74803,-201,-76272,440,-77395,395,-79026,1624,-78576,1773,-78591,2356,-77813,2716,-77079,3914,-77521,4212,-77287,4723,-77536,5537,-77248,5780,-77899,7229,-77197,7972,-77392,8644,-76787,7932,-76920,8573,-75639,9450,-75707,10144,-74843,11109,-74400,10766,-74145,11321,-73313,11295,-71715,12420,-71261,12335,-71319,11863],[107974,21508,106664,21978,106779,22779,105274,23345,103942,22541,103622,22782,103006,22452,102470,22751,102128,22379,101706,22487,101728,21156,101249,21197,101080,21756,100148,21480,99917,22029,99172,22154,99507,22959,98862,23192,98834,24121,97563,23911,97818,25253,98657,25864,98650,27572,98297,27549,97660,28501,97322,28218,96281,28412,96580,28764,96137,28922,96357,29249,96036,29447,95388,29037,94622,29313,91979,27730,89898,28294,88890,27317,88620,28093,85996,27910,82043,30327,81111,30037,79105,31403,78756,31303,78389,32519,79221,32500,78727,34014,78969,34302,78281,34655,78043,35479,76179,35811,75840,36649,74375,37137,75120,37385,74836,38404,73803,38608,73633,39450,74836,40482,76319,40352,76909,41024,78123,41076,80236,42043,80164,42666,80787,43161,80355,44097,80481,44715,79872,44883,81690,45349,82522,45126,82317,45595,83029,47185,84786,46831,85485,47064,85650,48251,86550,48529,86885,49091,87814,49163,87979,48555,90312,47676,91029,46565,90662,45526,90878,45196,93516,44944,95349,44277,96386,42720,101494,42538,104982,41595,106772,42288,110401,42774,111934,43711,111401,44368,111898,45064,113587,44746,114559,45390,115682,45458,117439,46586,119869,46671,119710,47150,118497,47984,115898,47687,115523,48131,116683,49824,117874,49513,119260,50067,119163,50405,120751,52096,120657,52567,120045,52718,120985,53284,123609,53546,125650,53042,126341,52362,127551,49801,130554,48860,131004,47692,134665,48255,134751,47715,134168,47302,133113,45132,131853,45328,130982,44845,131259,43378,130528,42536,129898,42998,129697,42448,128044,41988,128149,41387,126723,41717,124268,39923,121165,38731,121820,39387,121269,39545,122263,40500,121834,40974,121175,40901,118976,39182,117784,39134,117655,38424,118940,38043,119113,37201,119761,37155,120751,37833,122666,37403,122342,36832,121931,36960,120812,36632,120639,36130,120182,36203,119167,34849,120268,34275,120855,32662,121834,31900,121762,31700,120520,32106,120034,31936,120715,31983,121834,31061,120196,30242,121258,30304,122083,29870,121507,29485,121967,29490,121917,29134,121449,29131,121611,28292,120747,28009,120041,26634,119588,26785,119879,26334,119138,26122,119620,26004,119624,25391,119181,25450,118655,24621,117842,24475,118058,24246,117367,23589,116909,23647,116470,22945,114015,22511,113518,23102,113551,22225,110411,21338,110156,20944,110347,20295,109882,20364,109662,20918,109932,21480,109565,21690,109148,21426,108478,21904,107974,21508],[110890,19992,111013,19656,110019,18416,109518,18218,108701,18536,108665,19303,109263,19883,110890,19992],[-70419,-18345,-69925,-18207,-69511,-17505,-69094,-18050,-68968,-18969,-68464,-19432,-68759,-20417,-67880,-22823,-67009,-23001,-67355,-24034,-68561,-24748,-68320,-26973,-68845,-27154,-69655,-28414,-70026,-29324,-69842,-30175,-70519,-31148,-69821,-33284,-69853,-34225,-70555,-35247,-70404,-36061,-71193,-36844,-70847,-38542,-71722,-39636,-71751,-42047,-72143,-42577,-71751,-43238,-71819,-44384,-71160,-44561,-72064,-44773,-71355,-45231,-71747,-45578,-71700,-46651,-72517,-47877,-72294,-48229,-72615,-48793,-73576,-49583,-73155,-50738,-72341,-50682,-72409,-51541,-71970,-51965,-69961,-52008,-68460,-52291,-69241,-52206,-70797,-52769,-70995,-53779,-71297,-53883,-72413,-53350,-71790,-53484,-71229,-52810,-72280,-53131,-72550,-53461,-73054,-53243,-72726,-52762,-71513,-52605,-72712,-52536,-73122,-53074,-73644,-52836,-73241,-52708,-73122,-52487,-74015,-52640,-74296,-52118,-73835,-52234,-72795,-51949,-72525,-52255,-72543,-51706,-73169,-51455,-72600,-51800,-73518,-52041,-74195,-51680,-73939,-51267,-75095,-50682,-74645,-50361,-74141,-50817,-73806,-50939,-73655,-50493,-73979,-50828,-74199,-50609,-73950,-50510,-74631,-50194,-73957,-49995,-74292,-49604,-73835,-49609,-73936,-49021,-74368,-49401,-74343,-48595,-74008,-48476,-74476,-48463,-74584,-48000,-73392,-48146,-73716,-47656,-74227,-47969,-74656,-47703,-74134,-47590,-74483,-47430,-74159,-47182,-74314,-46788,-74983,-46512,-75541,-46698,-75430,-46934,-75707,-46705,-74926,-46160,-75066,-45875,-74159,-45767,-73957,-45405,-74019,-46056,-74393,-46217,-73968,-46154,-73734,-45813,-73846,-46566,-73590,-45899,-73731,-45479,-72935,-45453,-73407,-45102,-72679,-44594,-73266,-44169,-72773,-42257,-72413,-42387,-72823,-41908,-72359,-41650,-72319,-41499,-73734,-41743,-73983,-40974,-73227,-39224,-73662,-37341,-73216,-37167,-72222,-35096,-71452,-32659,-71520,-28926,-70645,-26329,-70595,-23255,-70087,-21493,-70419,-18345],[-68629,-52652,-68654,-54854,-71902,-54602,-70311,-54529,-70861,-54111,-70530,-53628,-70534,-54137,-69252,-54557,-69043,-54407,-70152,-53888,-69356,-53416,-70329,-53378,-70131,-52942,-70379,-52751,-68629,-52652],[-73774,-43346,-74386,-43231,-74037,-41795,-73425,-42193,-73788,-42585,-73435,-42936,-73774,-43346],[-74476,-49147,-74595,-50007,-74724,-49423,-75030,-49837,-75549,-49791,-74897,-48732,-74476,-49147],[-73846,-53546,-72204,-53807,-72870,-54126,-72762,-53864,-73212,-53986,-73846,-53546],[-69979,-55147,-68456,-54960,-68615,-55156,-68050,-55643,-69191,-55171,-69457,-55425,-69979,-55147],[-73734,-44394,-74001,-44590,-73752,-45267,-74098,-45325,-74616,-44648,-73993,-44141,-73734,-44394],[23982,19496,23971,15722,22934,15533,21825,12790,22416,12547,22858,10920,21771,10642,20342,9127,18956,8939,19107,8656,18564,8045,15478,7524,15115,8557,13977,9691,14244,9979,15655,10007,15133,10649,14848,12502,14064,13078,13448,14380,15475,16908,15964,20347,15183,21524,14978,22996,15982,23445,23982,19496],[24147,8665,26361,6636,27402,5110,25526,5313,25065,4967,22866,4724,22423,4136,20558,4462,19500,5127,18592,4346,18610,3478,16612,3506,16184,2270,16065,2908,14730,4603,14442,6087,15478,7524,18564,8045,19107,8656,18888,8889,20630,9302,22045,10823,22858,10920,23647,9823,23539,8816,24147,8665],[-133099,54006,-132166,53956,-132534,53652,-131666,54141,-132012,53265,-132746,53310,-132426,53338,-133099,54006],[-131752,53195,-131634,52923,-131972,52879,-131454,52702,-131223,52154,-132548,53138,-131752,53195],[-127198,50640,-125481,50317,-123310,48411,-125017,48711,-125135,48822,-124851,49029,-124811,49213,-125542,48952,-125935,49402,-126550,49419,-126133,49673,-127864,50128,-127907,50445,-127465,50583,-128350,50697,-127198,50640],[-130024,55888,-131824,56589,-133401,58410,-135475,59794,-137437,58903,-139186,60084,-139078,60344,-141001,60301,-141001,69651,-135259,68684,-135910,69111,-134409,69682,-133880,69508,-134175,69253,-129538,70106,-132688,69260,-133419,68844,-133196,68739,-131788,69432,-130971,69210,-130118,69720,-128854,69752,-127684,70260,-128170,70418,-127990,70574,-125729,69380,-125171,69429,-125344,69663,-124556,70151,-124124,69691,-124340,69364,-121741,69797,-117226,68913,-115441,68941,-113965,68399,-115433,67903,-115135,67819,-110073,67993,-107988,67257,-108496,67092,-107290,66401,-107747,66962,-107157,66882,-107960,67819,-105749,68592,-108719,68297,-108345,68597,-106163,68920,-104486,68062,-102322,67736,-98412,67807,-98632,68073,-97455,67616,-97142,67797,-98193,67923,-98650,68363,-97412,68496,-96432,68311,-96720,68038,-95972,68250,-96368,67510,-95417,67014,-96422,67036,-95788,66616,-96036,66937,-95399,66950,-95259,67262,-95651,67738,-95460,68021,-93448,68620,-93851,69000,-94600,68804,-94085,69123,-94254,69314,-93531,69481,-95964,69804,-96551,70210,-95878,70548,-96548,70809,-96447,71239,-95565,71336,-95871,71573,-94611,71987,-93030,71336,-92980,70852,-91565,70179,-92321,70236,-92512,70104,-91976,70038,-92886,69668,-90417,69456,-91238,69286,-90478,68882,-90575,68476,-90248,68267,-89279,69255,-88041,68812,-87814,68345,-88347,68288,-88314,67950,-87360,67177,-86561,67483,-85690,68672,-84869,68774,-85506,69845,-82374,69642,-82756,69495,-81377,69186,-81957,68884,-81251,68743,-82554,68446,-81294,67498,-81467,67069,-83407,66372,-84538,66972,-84847,67029,-85114,66906,-84225,66682,-83868,66214,-86709,66523,-85960,66120,-87454,65339,-89751,65936,-91428,65948,-87029,65198,-88105,64184,-90042,64141,-90154,63689,-90813,63582,-93696,64148,-93560,63865,-90712,63304,-90777,62972,-92361,62820,-91936,62592,-92552,62547,-92526,62169,-93207,62365,-92904,62216,-93581,61941,-93311,61768,-94762,60499,-94956,59068,-94287,58716,-94334,58297,-94125,58737,-93178,58726,-92433,57320,-92800,56922,-90593,57225,-85675,55601,-85218,55350,-85366,55079,-83911,55315,-82392,55068,-82291,53030,-81600,52433,-81827,52225,-80657,51758,-80445,51388,-80851,51124,-80103,51282,-79347,50763,-79689,51346,-79296,51622,-78904,51201,-78983,51775,-78447,52261,-79008,54023,-79714,54673,-77777,55291,-76546,56358,-76891,57757,-78515,58683,-77727,59676,-77349,59579,-77291,60021,-77586,60089,-77604,60825,-78180,60820,-77514,61556,-78133,62281,-77374,62573,-74634,62115,-73705,62472,-72215,61587,-71639,61617,-71855,61440,-71423,61158,-69472,61011,-69673,60075,-70656,60026,-69734,59919,-69680,59342,-69346,59303,-69533,58869,-70156,58761,-68381,58744,-68356,58164,-69040,57903,-68413,58053,-68021,58485,-68064,58139,-67754,58405,-67679,57992,-66361,58790,-66001,58431,-66044,58820,-65382,59059,-65699,59214,-65476,59471,-65036,59388,-65432,59776,-64500,60268,-64770,60013,-64284,60065,-63751,59513,-63946,59381,-63416,59195,-63971,59054,-63247,59068,-62873,58672,-63539,58330,-62606,58497,-63262,58014,-61958,57912,-62495,57488,-61332,57011,-61372,56681,-62498,56801,-61426,56360,-61714,56232,-61451,55995,-60342,55785,-60191,55482,-60616,55060,-59759,55310,-59438,55176,-59838,54813,-59258,55200,-57404,54591,-60396,53654,-60101,53487,-60331,53266,-57930,54103,-58312,54202,-57415,54162,-57134,53792,-57523,53612,-57332,53470,-56526,53766,-55964,53471,-55802,52643,-56324,52544,-55673,52190,-56976,51458,-58510,51294,-60079,50254,-66412,50225,-67373,49348,-68284,49197,-69673,48199,-71020,48456,-69774,48098,-71268,46796,-74314,45531,-73975,45345,-75401,44772,-76819,43628,-78846,43583,-79170,43467,-79037,42802,-82691,41675,-83148,42142,-82137,43571,-82551,45347,-83976,46085,-84149,46543,-84563,46458,-84876,46900,-88379,48303,-91518,48058,-94622,48742,-95154,49369,-95162,48992,-123076,48980,-123231,49260,-122947,49293,-122878,49399,-123278,49345,-123188,49680,-123530,49397,-124030,49603,-123994,49735,-123818,49586,-123584,49682,-123875,49737,-123825,50145,-124282,49772,-124783,50020,-125056,50419,-124862,50638,-124858,50872,-125060,50513,-126093,50497,-126446,50588,-125906,50704,-126514,50680,-126518,51056,-127058,50867,-127709,51152,-127421,51609,-126691,51704,-127339,51707,-127713,51490,-127796,52192,-127241,52395,-126712,52060,-127195,52457,-126950,52721,-127018,52843,-127835,52251,-128102,51789,-128357,52159,-127940,52546,-128271,52364,-128051,52911,-129171,53534,-128854,53704,-128905,53560,-127929,53275,-128674,53555,-128534,53858,-128959,53841,-129563,53251,-130334,53725,-129625,54230,-130431,54421,-129560,55462,-130050,55058,-130024,55888],[-110879,78735,-109353,78369,-113291,78334,-110879,78735],[-113284,77814,-109619,78057,-110865,77834,-110152,77763,-110199,77525,-111952,77345,-113284,77814],[-115552,77364,-116330,77136,-115811,76939,-116254,76902,-115945,76711,-117233,76282,-117993,76406,-117881,76805,-118994,76145,-119581,76326,-119537,75982,-119912,75859,-120848,76183,-122903,76135,-119091,77305,-115552,77364],[-108291,76057,-106912,75680,-106678,76024,-105904,76010,-105483,75703,-106091,75090,-108831,75065,-112521,74416,-114379,74671,-111034,75227,-113713,75069,-113468,75416,-114015,75433,-115729,74968,-117601,75272,-115142,75678,-117165,75645,-114991,75897,-116665,75958,-114778,76173,-115833,76296,-114998,76498,-112697,76202,-111052,75548,-109086,75506,-108917,75675,-109871,75928,-109432,76109,-110311,76397,-108831,76821,-108467,76737,-108291,76057],[-114523,72593,-113075,72996,-111268,72713,-111675,72300,-110206,72661,-110660,73008,-110008,72984,-108755,72552,-107812,71626,-107304,71895,-108237,73151,-106484,73196,-105414,72788,-104385,71578,-104514,71064,-101091,70135,-100907,69812,-103434,69668,-103121,69205,-102153,69488,-101789,69182,-102894,68824,-105105,68920,-106660,69439,-109472,68677,-113021,68481,-113695,69194,-116513,69425,-117194,70054,-111632,70309,-113756,70691,-117586,70630,-118378,70968,-115304,71494,-117935,71392,-118227,71467,-117741,71659,-118987,71764,-118213,72264,-118375,72534,-116575,73055,-114206,73298,-114076,72908,-114523,72593],[-119735,74112,-117514,74232,-115394,73501,-118961,72684,-120178,72213,-120621,71507,-122839,71097,-125845,71979,-123796,73769,-124696,74348,-121503,74545,-119735,74112],[-73439,82945,-66422,82926,-68471,82653,-64903,82900,-61206,82341,-68687,81292,-64781,81492,-72057,80122,-70559,80070,-71387,79761,-74393,79874,-74659,79836,-73201,79596,-76899,79513,-74533,79053,-78583,79076,-74433,78725,-76416,78511,-75192,78327,-78011,77945,-78493,77369,-82057,77296,-78000,76852,-80801,76173,-80974,76470,-82529,76723,-82234,76466,-88397,76406,-88494,76774,-88545,76421,-89571,76492,-89499,76827,-88555,77072,-86813,77185,-88015,77784,-84487,77367,-83609,77442,-82594,77992,-84862,77499,-85546,77928,-84221,78176,-84909,78239,-84783,78527,-85585,78110,-87551,78176,-86809,78774,-83271,78770,-81751,78977,-84412,78996,-83577,79053,-86421,79845,-86500,80258,-83724,80228,-81687,79687,-80477,79607,-80124,79669,-82986,80322,-76863,80865,-78717,80952,-76884,81430,-81006,80655,-85146,80522,-86615,80629,-83289,81148,-87713,80657,-89265,80914,-86478,81036,-84941,81286,-89625,81032,-89981,81124,-87598,81525,-91684,81636,-88062,82096,-85045,81983,-86615,82218,-84898,82449,-79426,81855,-82446,82395,-80808,82586,-81010,82778,-78749,82680,-80157,82910,-79887,82938,-76009,82535,-75567,82608,-77125,83009,-72658,82721,-73439,82945],[-96278,77631,-93470,77765,-93128,77661,-96278,77631],[-93542,75027,-93574,74670,-94535,74637,-96598,75058,-94877,75630,-93542,75027],[-100986,73765,-97113,73791,-97628,73503,-97271,73387,-98430,72958,-96540,72699,-96803,72323,-96612,71833,-98322,71852,-98200,71441,-99168,71368,-102707,72765,-102203,73078,-101274,72722,-100130,72906,-100536,73197,-99824,73213,-101523,73486,-100522,73449,-100986,73765],[-84919,65260,-84502,65458,-82050,64644,-81676,64212,-81888,64016,-80261,63802,-81046,63462,-83303,64144,-85391,63120,-85769,63700,-87177,63596,-86251,64137,-85812,65832,-85240,65795,-84919,65260],[-97700,76466,-97530,76109,-97890,75760,-97336,75420,-97880,75416,-97660,75150,-97991,75046,-100234,75008,-100482,75189,-100144,75246,-100731,75347,-99194,75699,-102797,75600,-100972,75798,-102138,76284,-101789,76451,-99867,75925,-100112,76117,-99543,76147,-100889,76475,-97700,76466],[-103427,79315,-102578,78879,-101703,79079,-100014,78728,-98999,77998,-99957,77794,-101073,78194,-104514,78294,-104997,78518,-103373,78737,-105580,79114,-103427,79315],[-91886,81133,-88858,80166,-87673,80372,-87922,80098,-86979,79895,-87295,79581,-85647,79612,-85042,79284,-87616,78676,-88041,78996,-88253,78673,-87983,78537,-88743,78584,-88789,78192,-90039,78607,-89491,78171,-91410,78188,-94168,78973,-91299,79372,-95104,79289,-95734,79418,-94402,79737,-95856,79675,-96774,80136,-94647,80049,-94262,80195,-96393,80315,-95550,80367,-96152,80553,-95928,80721,-93927,80560,-95514,80838,-95270,81001,-93236,81129,-94179,81339,-91886,81133],[-95849,77067,-93210,76755,-93534,76447,-91306,76680,-90543,76496,-91414,76456,-89286,76301,-91407,76220,-88915,75454,-82155,75831,-79660,75449,-79509,75260,-80383,75034,-79401,74918,-81939,74473,-83523,74902,-83533,74586,-84426,74508,-88422,74494,-88534,74831,-91508,74651,-92390,75263,-92184,75847,-93092,76354,-95273,76265,-96897,76755,-95849,77067],[-98340,78751,-94917,78390,-95331,78225,-94935,78076,-96990,77807,-97656,78091,-96944,78152,-98049,78326,-98340,78751],[-93171,74161,-90356,73869,-92120,72753,-94211,72757,-93542,72437,-94143,72001,-95194,72027,-95633,73696,-93171,74161],[-98081,69833,-96299,69344,-95270,68826,-96598,68462,-99564,69035,-98502,69309,-98546,69573,-98042,69456,-98304,69670,-98081,69833],[-61105,45944,-60738,45751,-60299,46312,-59827,45965,-60673,45592,-61451,45717,-61408,46170,-60490,47010,-60493,46270,-61105,45944],[-67124,45170,-67801,45727,-67808,47083,-69241,47463,-70865,45270,-74710,45003,-72111,46552,-70519,47032,-68816,48366,-65522,49267,-64568,49105,-64255,48550,-65260,48022,-65926,48189,-66703,48022,-64702,47725,-65317,47102,-64831,47060,-64543,46241,-62750,45649,-61955,45868,-61033,45291,-64288,44550,-65483,43519,-66127,43814,-65868,44569,-66091,44505,-64450,45338,-64136,45024,-63370,45364,-64874,45355,-64316,45836,-64633,45947,-65886,45224,-67124,45170],[-55460,51537,-56033,51329,-55799,51034,-56821,49614,-56180,50116,-55504,49984,-56141,49619,-55230,49508,-55352,49079,-54503,49527,-53621,49322,-54161,48788,-53707,48656,-54114,48393,-53027,48635,-53869,48020,-53671,47649,-52865,48112,-53171,47512,-52652,47550,-53070,46682,-53588,46638,-53599,47145,-54175,46880,-53851,47440,-54193,47861,-54488,47404,-55788,46868,-54784,47664,-59258,47635,-59341,47933,-58330,48522,-59168,48558,-58405,49084,-57991,48987,-58214,49386,-57790,49491,-57037,51011,-55460,51537],[-86590,71010,-84822,71029,-84700,71632,-85913,71986,-84282,72045,-85650,72722,-84257,72796,-85456,73105,-81604,73696,-80279,72770,-81229,72312,-80610,72451,-80949,71916,-79833,72446,-78583,71880,-78699,72352,-77518,72178,-78421,72571,-77255,72736,-75070,72323,-75923,71717,-74267,72038,-75207,71710,-74703,71675,-74998,71218,-73867,71770,-74199,71404,-71639,71517,-71185,71279,-72633,70831,-70674,71052,-71891,70432,-71275,70500,-71430,70128,-70084,70830,-68496,70611,-70059,70043,-68777,70203,-69007,69979,-68744,69941,-67855,70281,-67193,69757,-69252,69512,-66678,69258,-66804,69153,-67938,69248,-69040,69099,-67751,69038,-67884,68785,-69320,68857,-66714,68446,-66923,68066,-66214,68281,-66527,67851,-65944,68071,-65400,67675,-64975,68043,-65022,67788,-63848,67566,-64590,67316,-63038,67234,-63701,66823,-62124,67047,-61300,66649,-62552,66406,-61991,66035,-62592,66035,-62383,65833,-62660,65641,-63460,65852,-63607,64929,-65400,65764,-64446,66318,-65825,65997,-65656,66205,-66988,66627,-67225,66311,-67884,66467,-67351,65931,-68460,66250,-68748,66200,-68219,66078,-67938,65564,-67117,65441,-67337,65347,-66696,64816,-65432,64726,-65530,64505,-65076,64436,-65580,64294,-64410,63707,-64666,63245,-65191,63764,-64673,62922,-65162,62932,-65108,62627,-67895,63735,-67722,63422,-68910,63703,-65980,62209,-66325,61870,-71347,63066,-71992,63417,-71380,63580,-72499,63823,-73453,64399,-73270,64582,-74065,64425,-74681,64830,-74919,64766,-74695,64497,-76855,64238,-78173,64618,-77327,65453,-75829,65227,-75451,64842,-75797,65297,-73551,65484,-74418,66167,-72219,67255,-73284,68357,-73821,68363,-73853,68701,-74422,68580,-74854,69066,-76585,68699,-76557,69010,-75649,69213,-79066,70604,-79404,70401,-78810,70179,-79095,69925,-81651,70095,-80923,69731,-85780,70036,-86395,70465,-87900,70251,-89455,71062,-87141,71012,-89693,71423,-90024,71949,-88707,73404,-86770,73835,-85009,73779,-86669,72762,-86219,71899,-85024,71354,-86590,71010],[-61800,49093,-63042,49225,-64486,49886,-62858,49706,-61800,49093],[-63992,47062,-63683,46562,-62023,46421,-62804,45973,-62977,46317,-63568,46210,-64403,46692,-63992,47062],[-82000,62955,-83015,62210,-83911,62426,-83375,62905,-82000,62955],[-80178,62212,-79271,62186,-79667,61644,-80265,61818,-80178,62212],[-76690,68255,-75063,68140,-75401,67366,-76945,67250,-77305,67686,-76690,68255],[-80862,73671,-77208,73500,-76089,72882,-79501,72757,-80776,73335,-80862,73671],[-80733,52747,-81096,52780,-82039,53049,-81136,53206,-80733,52747],[-78936,56266,-79174,55884,-79181,56212,-80009,55910,-79458,56541,-79537,56179,-79271,56601,-78936,56266],[-89833,77268,-90993,77329,-91184,77557,-90172,77595,-89833,77268],[-104558,77142,-105216,77182,-106066,77725,-105288,77642,-104558,77142],[-98790,79982,-98945,79725,-100126,80001,-99730,80143,-98790,79982],[-105288,72920,-106181,73303,-106948,73510,-104586,73578,-105288,72920],[-102729,76307,-102009,75939,-103316,75765,-103042,75920,-104406,76109,-102729,76307],[-104604,76583,-103722,76602,-103035,76432,-104604,76583],[-117500,76078,-118817,75522,-119393,75617,-117500,76078],[-129034,53280,-128509,52518,-128678,52289,-129185,52990,-129034,53280],[-73435,67970,-74479,67805,-74749,68019,-73435,67970],[-103643,75187,-104633,75062,-104889,75147,-104345,75430,-103643,75187],[8555,4756,9779,6761,10608,7063,11238,6450,11860,7117,13534,10606,14560,11493,14618,12151,14197,12384,14064,13078,14463,13022,15082,11845,15133,10649,15655,10007,14244,9979,13977,9691,15558,7738,14431,6038,15061,3947,16065,2908,16137,1724,14578,2198,9981,2167,9689,4056,9002,4092,8555,4756],[107520,14705,107538,12432,105850,11635,106163,10795,105047,10911,104428,10411,103586,10552,103532,11148,103154,10913,102318,13540,103031,14253,104777,14429,106066,13922,106224,14475,106937,14328,107520,14705],[100122,20317,98016,19749,97746,18588,97376,18519,98888,16352,98204,14975,99136,13717,99615,11781,98564,10035,98877,11720,97811,14859,97725,16569,97376,16522,97199,17095,96850,17401,96767,16710,96432,16505,96188,16769,96324,16444,95388,15724,95345,16097,94661,15904,94704,16512,94226,16017,94589,17569,94046,19288,93930,18900,93495,19369,93999,19440,93707,19913,93131,19859,93066,20378,92793,20211,92181,21293,92598,21270,92573,21978,93153,22230,93326,24063,94128,23876,95129,26598,96191,27261,97102,27115,96875,27587,97538,28511,98297,27549,98650,27572,98740,26785,98657,25864,97584,24775,97563,23911,98834,24121,98862,23192,99507,22959,99194,22126,99917,22029,100216,21463,101130,21735,100122,20317],[30555,-2400,30433,-2874,30789,-3275,29947,-4308,29403,-4449,29029,-2664,29698,-2794,29929,-2340,30555,-2400],[902,10993,-2831,10998,-2767,9425,-3224,9896,-4624,9714,-5524,10425,-5287,11828,-4430,12338,-4153,13305,-3469,13196,-2587,14227,-2115,14168,-668,15069,218,14911,430,13972,1201,13357,988,13041,2212,12538,2288,11691,902,10993],[28014,41969,26617,41965,25922,41312,24489,41555,22916,41337,23002,41739,22344,42314,22977,43187,22398,43970,22704,44237,22920,43835,25497,43672,27088,44168,28586,43743,27484,42468,28014,41969],[114994,5023,114656,4037,114065,4592,114994,5023],[-67402,2117,-66347,768,-65681,983,-65472,692,-63431,2155,-63388,2412,-64046,2502,-64223,3587,-64788,4276,-62858,3594,-62473,4139,-61004,4535,-60652,5221,-59989,5084,-60148,4533,-59550,3934,-59993,2690,-59665,1747,-58862,1204,-57120,2014,-55964,1856,-55957,2521,-52966,2183,-51461,4315,-50716,2134,-49956,1660,-49898,1164,-51284,-84,-51979,-1367,-52663,-1551,-51947,-1586,-50896,-937,-50402,-2015,-49315,-1732,-49635,-2657,-49211,-1916,-48350,-1482,-48116,-737,-47270,-645,-45459,-1357,-45330,-1718,-45078,-1466,-44653,-1746,-44757,-2265,-44383,-2366,-44721,-3204,-44228,-2471,-44192,-2810,-43379,-2376,-41481,-2916,-39966,-2862,-37176,-4912,-35549,-5129,-35235,-5567,-34807,-7289,-34965,-8407,-35595,-9540,-37359,-11252,-38241,-12844,-38853,-12790,-39156,-17703,-39649,-18252,-39782,-19571,-40956,-21238,-40999,-22000,-41705,-22310,-42043,-22948,-43155,-22725,-43224,-22991,-44639,-23055,-45463,-23802,-46867,-24236,-48203,-25416,-48732,-25369,-48401,-25597,-48750,-26269,-48800,-28576,-49747,-29364,-50921,-31258,-52040,-32115,-50582,-30438,-51299,-30036,-51284,-30751,-51972,-31385,-52652,-33138,-53372,-33742,-53531,-33171,-53124,-32737,-53761,-32056,-55604,-30852,-56004,-31079,-56832,-30107,-57610,-30188,-55727,-28204,-53837,-27121,-53668,-26288,-53891,-25670,-54614,-25576,-54244,-24046,-55417,-23951,-55799,-22354,-57955,-22109,-57829,-20998,-58160,-20165,-57862,-19979,-58132,-19745,-57494,-18215,-58394,-17234,-58344,-16285,-60176,-16269,-60583,-15099,-60274,-15089,-60508,-13790,-61789,-13526,-64993,-11976,-65389,-11247,-65396,-9712,-66574,-9900,-68622,-11110,-70642,-11011,-70541,-9438,-71239,-9966,-72183,-10004,-72381,-9511,-73209,-9412,-72975,-8994,-74001,-7556,-73137,-6466,-72888,-5122,-70800,-4173,-69972,-4301,-69400,-1195,-70069,-138,-70055,579,-69155,643,-69313,1051,-69853,1060,-69850,1709,-68176,1719,-68194,1987,-67934,1749,-67402,2117],[-50647,-274,-48393,-298,-48833,-1390,-50507,-1787,-50647,-274],[25260,-17793,26167,-19538,27700,-20531,28014,-21554,29364,-22194,27085,-23578,25443,-25715,24331,-25743,23150,-25289,21696,-26841,20684,-26822,20792,-25916,19982,-24777,19978,-22000,20972,-22000,20976,-18319,23218,-18000,23600,-18460,25260,-17793],[19496,43642,18459,42998,18456,42564,17667,42897,15738,44765,15788,45178,19348,44882,19118,44361,19582,44012,19244,43965,19496,43642],[-68471,-19410,-69626,-17200,-68842,-16339,-69421,-15641,-68687,-12502,-69580,-10952,-68622,-11110,-66574,-9900,-65396,-9712,-65389,-11247,-64993,-11976,-61789,-13526,-60508,-13790,-60274,-15089,-60583,-15099,-60176,-16269,-58344,-16285,-58394,-17234,-57494,-18215,-58092,-20151,-59089,-19286,-61757,-19646,-62650,-22234,-63859,-22007,-64324,-22828,-64604,-22229,-66221,-21802,-67196,-22821,-67708,-22889,-68759,-20417,-68471,-19410],[91634,27759,92051,26876,89765,26702,88739,27176,89981,28311,91634,27759],[1622,6217,1600,9050,787,10710,2806,12384,3595,11696,3836,10608,2774,9049,2705,6370,1622,6217],[-89160,17815,-88523,18446,-88131,18350,-88314,16633,-88894,15890,-89236,15894,-89160,17815],[4225,51386,5827,51126,5639,50843,6363,50317,5744,49919,5816,49553,4869,49787,4819,50154,4149,49971,4174,50246,2525,51096,4225,51386],[31765,52102,30757,51895,30545,51265,25785,51924,23604,51518,23654,52041,23175,52287,23917,52770,23485,53940,25749,54157,25782,54834,26775,55273,26458,55343,26595,55667,28118,56146,30908,55570,30800,54784,31754,53810,32708,53419,31257,53016,31765,52102],[89355,21722,88566,23675,88725,24275,88023,24628,88951,25259,88084,25888,88368,26565,89369,26006,89671,26214,89833,25292,92487,24904,91162,23661,91619,22980,91929,23687,92246,23683,92631,21307,92210,21359,92325,20791,91864,22350,91479,22885,90946,22596,90604,23591,90269,23456,90590,23267,90615,22362,90230,21829,89985,22466,89567,21767,89484,22275,89355,21722],[44819,39651,45783,39545,46115,38878,45481,39007,44819,39651],[48869,38436,47997,38854,48321,39399,47997,39684,46489,38906,46482,39555,45578,39977,45963,40234,45002,41291,46536,41088,46183,41658,46431,41890,47792,41199,48663,41786,50366,40279,49553,40194,48869,38436],[9527,47270,9751,47576,10183,47279,12210,47718,13016,47479,12814,48161,13815,48767,14690,48600,14992,49001,16882,48704,17149,48006,17066,47708,16422,47675,16677,47536,16454,47006,15957,46678,14550,46401,12480,46673,12170,47083,10132,46852,9527,47270],[143179,-11955,143755,-14349,144475,-14231,145288,-14943,145425,-16406,145911,-16913,146383,-18977,148759,-20290,149706,-22441,149976,-22550,150077,-22165,150674,-22418,150843,-23458,151833,-24123,153165,-25965,153119,-27194,153615,-28673,152946,-31435,152471,-32438,151293,-33581,150195,-35834,149932,-37528,147877,-37935,146217,-38728,146401,-39146,145396,-38535,145476,-38244,144961,-38500,144716,-38341,145119,-38091,144892,-37900,143539,-38822,141426,-38363,139784,-37245,139730,-36372,138970,-35580,139284,-35376,138186,-35613,138510,-35025,138088,-34169,137692,-35143,136882,-35240,137390,-34914,137934,-33579,137782,-32579,137239,-33629,136432,-34030,135968,-34982,135648,-34940,135122,-34586,135450,-34581,135219,-33959,134301,-33166,134233,-32548,131144,-31496,125917,-32298,124243,-33015,123508,-33916,119854,-33975,117863,-35054,116517,-34989,115009,-34256,114994,-33515,115358,-33640,115682,-33193,115700,-31695,115077,-30560,114857,-29143,113183,-26182,113835,-26501,113450,-25598,114217,-26289,113417,-24435,114022,-21882,114141,-22482,116708,-20654,117406,-20722,120999,-19604,122345,-18111,122331,-17059,122972,-16438,123562,-17521,123875,-16918,123605,-16224,124772,-16403,124405,-16299,124441,-15493,125063,-15443,124840,-15160,125355,-15120,125179,-14715,125629,-14257,126021,-14495,126053,-13978,126568,-14162,126903,-13743,127457,-14031,128181,-14712,128069,-15330,128577,-14774,129635,-15139,129848,-14828,129380,-14393,130622,-12431,131292,-12068,132714,-12124,132674,-11650,131821,-11302,131961,-11181,135028,-12193,135921,-11825,135705,-12210,136083,-12422,136540,-11957,136947,-12349,136461,-13226,135928,-13304,135453,-14924,139010,-16899,139248,-17328,140511,-17625,141411,-16070,141472,-13797,141930,-12740,141688,-12351,142455,-10707,143179,-11955],[130384,-11191,131270,-11190,131540,-11436,130950,-11926,130384,-11191],[137332,-35593,138124,-35853,136540,-35890,137332,-35593],[144720,-40672,146318,-41163,148215,-40854,148341,-42216,148215,-41971,148024,-42259,147981,-43156,147297,-42790,146872,-43613,146044,-43547,146206,-43316,145486,-42927,145198,-42231,145515,-42354,144766,-41391,144720,-40672],[45751,39562,43667,40127,43440,41107,45002,41291,45963,40234,45578,39977,46482,39555,46489,38906,46115,38878,45751,39562],[-57610,-30188,-58524,-34296,-57170,-35362,-57376,-35900,-56717,-36389,-56728,-36957,-58178,-38436,-61112,-38993,-62336,-38801,-62052,-39374,-62394,-40891,-63622,-41160,-65069,-40806,-64986,-42103,-64421,-42434,-63794,-42113,-63618,-42696,-64972,-42667,-64320,-42969,-65252,-43571,-65638,-45007,-66941,-45257,-67600,-46052,-66775,-47005,-65854,-47156,-65774,-47568,-66224,-47826,-65810,-47941,-67466,-48951,-67913,-49984,-68669,-49753,-68978,-50003,-68420,-50158,-69360,-51027,-69058,-51547,-69464,-51585,-68395,-52307,-71970,-51965,-72409,-51541,-72341,-50682,-73155,-50738,-73576,-49583,-72615,-48793,-72294,-48229,-72517,-47877,-71700,-46651,-71747,-45578,-71355,-45231,-72064,-44773,-71160,-44561,-71819,-44384,-71751,-43238,-72147,-42990,-72107,-42252,-71751,-42047,-71931,-40691,-71401,-38934,-70858,-38605,-71193,-36844,-70404,-36061,-70555,-35247,-69853,-34225,-69821,-33284,-70555,-31317,-69842,-30175,-70026,-29324,-69655,-28414,-68845,-27154,-68320,-26973,-68593,-26470,-68507,-24630,-67355,-24034,-67196,-22821,-66221,-21802,-64604,-22229,-64324,-22828,-63920,-22029,-62844,-21998,-61033,-23755,-57646,-25328,-58603,-27314,-55716,-27414,-54755,-26532,-54614,-25576,-53891,-25670,-53837,-27121,-55727,-28204,-57610,-30188],[-68654,-54854,-68629,-52652,-68240,-53081,-68489,-53262,-67294,-54050,-65180,-54678,-66512,-55032,-68654,-54854],[13074,-4635,12451,-5072,12505,-5695,12213,-5759,12019,-5004,12800,-4431,13074,-4635],[23967,-10872,23964,-12988,21980,-13000,22041,-16262,23380,-17641,20745,-18019,18956,-17804,18398,-17399,14017,-17410,13102,-16967,11742,-17250,11752,-15832,12552,-13438,13599,-12287,13848,-11054,12998,-9047,13380,-8370,12303,-6093,16432,-5900,17581,-8100,19341,-7966,19874,-6987,21782,-7315,22225,-11122,23967,-10872],[8577,36938,8206,36519,8246,34735,7501,33832,9045,32072,9311,30115,9805,29178,9884,26631,9423,26147,10255,24591,11508,24315,11968,23518,7483,20873,5837,19479,3256,19013,3130,19850,1755,20331,1147,21102,-8685,27285,-8678,28690,-8264,28980,-3667,30964,-3767,31690,-2864,32075,-1226,32108,-1064,32469,-1679,33318,-1795,34752,-2219,35104,1258,36519,3778,36896,5294,36648,6485,37085,8577,36938],[19341,41870,19705,42647,20522,42172,20490,41272,21030,40623,20205,39653,19323,40408,19579,41788,19341,41870],[65764,37569,68068,36950,68910,37333,69302,37116,70879,38457,71581,37910,71664,36696,73381,37462,73655,37240,74350,37418,74659,37394,74890,37231,74040,36826,72251,36734,71232,36122,71621,35182,70966,34530,71052,34049,69889,34007,70285,33368,69500,33019,69281,31936,66829,31264,66347,30803,66178,29836,64100,29391,60842,29858,61811,30914,61660,31382,60821,31495,60562,33059,60918,33505,60511,33639,60486,34094,60889,34320,61264,35620,62689,35255,63128,35846,64511,36340,64817,37132,65764,37569],[-45222,-78810,-43627,-78847,-42990,-79802,-43757,-80020,-43526,-80191,-49772,-80784,-54352,-80760,-53394,-80109,-52296,-80142,-50338,-79479,-50734,-79283,-50377,-78781,-49081,-78047,-46259,-77805,-43785,-78337,-45222,-78810],[-59323,-80196,-59827,-80734,-60583,-80947,-64270,-80748,-66772,-80293,-61634,-80343,-61195,-80257,-61685,-80020,-60580,-79741,-59323,-80196],[-70419,-68789,-68312,-70912,-68240,-71821,-69209,-72535,-73057,-72448,-70206,-72228,-71661,-72250,-71898,-72122,-70822,-71906,-72258,-71641,-73777,-71849,-73536,-72023,-73997,-72170,-75383,-71828,-74307,-71399,-72211,-71335,-73061,-71127,-72712,-71073,-69871,-71125,-69875,-70875,-71189,-70660,-69619,-70398,-71729,-70054,-71743,-69422,-72139,-69115,-70419,-68789],[-98092,-71913,-97347,-72189,-96382,-71837,-96126,-71896,-96980,-72222,-95532,-72248,-96051,-72576,-98164,-72556,-102315,-72082,-98092,-71913],[-123346,-73844,-120272,-73990,-121003,-74326,-122288,-74403,-123346,-73844],[-126331,-73286,-125265,-73667,-125798,-73802,-124541,-73740,-123836,-74226,-127213,-73724,-127429,-73446,-126331,-73286],[-159051,-79807,-161867,-79703,-164282,-79246,-163256,-78722,-162389,-78760,-159051,-79807],[166507,-77189,169275,-77455,169351,-77524,166730,-77850,166215,-77524,166507,-77189],[-31999,-79732,-30779,-79647,-29616,-79909,-30422,-80010,-31999,-79732],[-35534,-79090,-34051,-79357,-36600,-79283,-35534,-79090],[-70336,-79680,-71783,-79444,-70627,-78901,-66728,-78383,-70336,-79680],[-57926,-63806,-57480,-63962,-57221,-64221,-57908,-64410,-58438,-64113,-57926,-63806],[-63485,-64261,-62837,-64572,-64273,-64697,-63485,-64261],[-67988,-67474,-68820,-67754,-69137,-67516,-67711,-66632,-67970,-66981,-67686,-67148,-68237,-67372,-67988,-67474],[-73705,-70636,-74505,-70974,-76510,-70991,-74955,-70590,-73705,-70636],[-75682,-69882,-74440,-69950,-75804,-70038,-75682,-69882],[-74353,-73099,-74573,-73611,-76096,-73151,-75275,-73050,-75732,-72879,-75376,-72821,-74353,-73099],[-90806,-72611,-91511,-73196,-91670,-72623,-90806,-72611],[-65504,-79954,-66905,-79909,-67808,-79547,-66016,-79625,-65504,-79954],[-161636,-83027,-163047,-83097,-163796,-82843,-161636,-83027],[-160466,-81590,-163253,-81482,-163951,-81390,-162457,-81314,-160466,-81590],[-20691,-73625,-20490,-74493,-22034,-74106,-20691,-73625]],{"مازندران":[52.901,36.312,[[53862,36782,53711,36784,53671,36799,53655,36785,53599,36778,53534,36788,53476,36781,53447,36791,53454,36799,53423,36814,53440,36822,53403,36828,53412,36839,53439,36842,53583,36825,53596,36832,53592,36846,53581,36835,53512,36853,53615,36869,53696,36859,53781,36880,53825,36876,54019,36902,54015,36914,53986,36922,53369,36860,53274,36842,53265,36850,53267,36843,53112,36814,52871,36750,52440,36680,52078,36590,51868,36573,51624,36608,51510,36660,51503,36654,51512,36663,51472,36665,51428,36686,51247,36703,51038,36749,50691,36904,50655,36941,50593,36966,50513,36875,50477,36878,50433,36857,50432,36730,50360,36642,50486,36591,50592,36527,50680,36500,50835,36405,50857,36346,50848,36294,51123,36199,51202,36162,51268,36184,51316,36154,51445,36149,51494,36118,51587,36090,51760,36007,51825,35942,51878,35860,52006,35787,52073,35763,52184,35763,52237,35770,52292,35816,52378,35849,52436,35912,52463,35925,52568,35943,52705,35928,52921,35838,52987,35836,53017,35854,53025,35889,53065,35915,53223,35928,53225,35968,53371,36060,53679,36098,53790,36177,53881,36215,53930,36260,53954,36306,53940,36327,53880,36367,53913,36417,53939,36437,54012,36446,54126,36492,54131,36518,54128,36570,54098,36620,53997,36651,53965,36675,53869,36674,53862,36782],[54009,36649,54061,36715,54059,36785,54045,36821,54022,36801,53973,36788,53888,36776,53862,36782,53869,36674,53965,36675,54009,36649]]],"خراسان شمالی":[56.861,37.521,[[58311,37662,58227,37684,58229,37730,58208,37771,58155,37794,58126,37783,58122,37796,58100,37788,58095,37801,58028,37806,57946,37851,57893,37861,57892,37871,57825,37863,57796,37900,57754,37897,57720,37922,57629,37922,57580,37938,57512,37919,57494,37937,57450,37939,57357,37986,57348,37999,57371,38093,57342,38117,57325,38150,57288,38171,57278,38220,57251,38239,57239,38274,57205,38283,57165,38276,57135,38236,57076,38199,57051,38194,57025,38202,57010,38187,56992,38214,56910,38215,56840,38230,56793,38252,56756,38285,56710,38269,56664,38268,56614,38241,56547,38266,56424,38255,56319,38179,56327,38148,56344,38143,56352,38117,56333,38099,56335,38077,56289,38085,56309,38007,56310,37910,56280,37867,56216,37859,56119,37635,56061,37572,56058,37519,56001,37443,55997,37410,56014,37366,55908,37332,55909,37206,55951,37204,56009,37234,56063,37161,55994,37119,56040,37100,56025,37079,56032,37053,56015,37007,55983,37006,55979,36996,55984,36900,56005,36880,55998,36861,56021,36833,56226,36899,56265,36838,56317,36805,56365,36753,56372,36721,56361,36682,56447,36694,56497,36665,56532,36668,56541,36685,56651,36768,56721,36799,57030,36872,57124,36844,57349,36810,57546,36751,57589,36734,57659,36681,57822,36616,57964,36579,58054,36588,58092,36608,58106,36646,58088,36723,58111,36773,58095,36809,58099,36869,58122,36874,58134,36865,58186,36895,58259,36911,58301,36964,58293,37003,58250,37020,58244,37047,58159,37075,58243,37181,58305,37168,58324,37199,58383,37208,58420,37244,58423,37256,58369,37288,58327,37326,58317,37352,58318,37368,58355,37408,58356,37527,58371,37585,58311,37662]]],"کرمان":[57.483,29.933,[[59464,30517,59194,30817,59079,30908,59074,30986,59059,31008,58780,31155,58622,31274,58500,31392,58234,31580,58005,31690,57747,31756,57533,31823,57368,31843,57254,31878,57103,31900,57000,31943,56826,31960,56605,31922,56606,31861,56579,31711,56539,31708,56306,31574,56213,31548,56161,31553,56121,31591,56035,31570,56024,31554,56013,31465,55964,31431,55938,31377,55740,31275,55601,31244,55495,31186,55211,31091,55022,31056,54946,31028,54712,31066,54533,31014,54526,30971,54555,30744,54566,30620,54559,30583,54530,30532,54480,30478,54337,30381,54403,30307,54520,30221,54545,30189,54552,30102,54541,29892,54561,29626,54615,29611,54773,29609,54835,29580,54984,29395,55081,29328,55167,29250,55262,29095,55281,28995,55248,28843,55248,28747,55334,28741,55448,28696,55519,28694,55640,28736,55816,28820,55980,28870,56055,28879,56060,28730,56035,28505,56036,28376,56056,28295,56104,28235,56136,28211,56255,28161,56382,28133,56445,28131,56652,28143,56749,28265,56993,28241,57005,28207,57008,27974,57204,27895,57417,27891,57425,27810,57475,27793,57380,27747,57326,27706,57253,27628,57223,27577,57229,27560,57261,27566,57302,27598,57359,27574,57309,27469,57325,27438,57316,27361,57325,27336,57387,27266,57544,27185,57598,27101,57749,27000,57798,26943,57992,26916,58060,26860,58124,26835,58192,26779,58373,26753,58435,26732,58500,26686,58577,26604,58645,26559,58844,26483,58922,26515,59000,26500,59006,26528,59037,26548,59000,26596,59018,26656,58998,26685,58990,26759,58906,26788,58851,26831,58864,26909,58913,27000,58877,27037,58849,27102,58834,27164,58831,27254,58854,27393,58901,27576,58903,27803,58890,27898,58932,27973,58934,28030,59015,28107,59034,28115,59128,28112,59148,28127,59161,28251,59126,28298,59123,28363,59062,28416,59172,28464,59231,28476,59395,28484,59536,28473,59561,28490,59565,28510,59546,28624,59563,28690,59551,28816,59534,28884,59497,28961,59506,29000,59571,29082,59494,29245,59464,29374,59434,29872,59449,29993,59425,30253,59468,30490,59464,30517]]],"ایلام":[46.58,33.29,[[47480,33942,47421,33952,47391,33930,47318,33960,47320,33939,47377,33885,47387,33861,47343,33816,47316,33820,47295,33789,47177,33817,47137,33815,47106,33840,47093,33824,47052,33833,47031,33814,46997,33812,46999,33782,46975,33742,46920,33769,46900,33744,46860,33734,46760,33771,46739,33743,46725,33742,46695,33757,46621,33831,46356,33970,46299,33995,46290,33954,46278,33951,46149,33990,46055,34038,46014,33985,45983,33972,45919,33969,45867,33989,45845,33949,45854,33927,45973,33867,45969,33859,45922,33838,45879,33850,45860,33843,45850,33833,45851,33795,45770,33704,45726,33704,45693,33691,45721,33660,45772,33637,45753,33593,45808,33616,45815,33628,45907,33638,45917,33628,45905,33606,45933,33593,45961,33561,45863,33493,45934,33492,45939,33482,45962,33501,46007,33508,46005,33489,46026,33481,46045,33447,46036,33443,46046,33420,46078,33390,46081,33352,46116,33326,46115,33309,46134,33292,46190,33264,46194,33238,46181,33206,46215,33204,46212,33197,46125,33117,46054,33128,46040,33095,46165,33069,46132,33036,46130,33021,46099,33020,46097,32982,46159,32955,46266,32972,46447,32933,46556,32875,46623,32822,46721,32786,46887,32632,46956,32598,47071,32512,47168,32457,47247,32464,47277,32481,47283,32496,47336,32475,47380,32473,47465,32391,47466,32377,47435,32352,47454,32344,47463,32314,47519,32305,47522,32289,47500,32278,47542,32232,47567,32225,47565,32193,47528,32171,47529,32142,47551,32134,47566,32112,47597,32117,47621,32104,47651,32083,47646,32060,47664,32049,47788,32103,47839,32137,47884,32186,47985,32264,47986,32278,47962,32295,47976,32334,48035,32354,48018,32419,48016,32524,47981,32536,47980,32526,47943,32517,47956,32536,47933,32535,47944,32562,47918,32554,47901,32568,47933,32582,47915,32603,47988,32611,47955,32635,47969,32658,47950,32690,47910,32721,47939,32762,47997,32768,48010,32779,47994,32844,47983,32845,47934,32900,47892,32912,47872,32938,47849,32936,47810,32972,47776,32980,47753,32998,47691,33002,47641,33034,47592,33045,47552,33086,47542,33079,47522,33105,47493,33111,47474,33145,47437,33153,47437,33170,47416,33177,47400,33198,47372,33210,47357,33202,47351,33218,47312,33220,47288,33238,47273,33232,47254,33252,47232,33248,47225,33273,47196,33283,47202,33302,47180,33302,47151,33339,47106,33332,47100,33349,47010,33384,47006,33398,47024,33424,46864,33520,46839,33567,46864,33578,46846,33610,46885,33620,46942,33620,46992,33586,47014,33595,47038,33585,47022,33628,47042,33658,47060,33665,47055,33672,47072,33688,47062,33697,47068,33710,47087,33697,47110,33706,47156,33703,47179,33723,47242,33726,47258,33746,47304,33724,47411,33737,47426,33767,47446,33770,47441,33781,47454,33785,47457,33805,47487,33826,47514,33828,47499,33897,47507,33907,47484,33925,47480,33942]]],"لرستان":[48.001,33.522,[[47969,32658,47991,32656,48002,32675,48065,32675,48088,32689,48086,32705,48064,32709,48086,32720,48060,32740,48059,32759,48069,32764,48054,32772,48068,32789,48055,32786,48049,32806,48101,32834,48129,32870,48119,32899,48134,32918,48180,32901,48258,32986,48280,32997,48390,32965,48505,32962,48547,32984,48589,32971,48603,32980,48632,32975,48709,32936,48719,32896,48769,32923,48765,32968,48831,32949,48854,32911,48873,32908,48900,32885,48928,32897,48955,32893,49006,32915,49014,32899,49055,32905,49094,32886,49115,32888,49137,32870,49161,32872,49172,32884,49218,32852,49258,32862,49319,32839,49367,32845,49402,32819,49428,32779,49516,32725,49574,32737,49591,32789,49660,32779,49735,32809,49745,32825,49749,32856,49732,32875,49682,32899,49640,32970,49642,32979,49676,32970,49708,32982,49655,33007,49668,33022,49669,33050,49722,33084,49837,33050,49864,33069,49915,33066,49924,33090,49877,33132,49891,33145,49871,33191,49890,33220,49947,33230,49938,33247,49999,33304,49996,33323,50020,33364,50006,33376,49977,33372,49935,33385,49909,33407,49796,33447,49786,33493,49762,33526,49712,33569,49651,33586,49636,33625,49603,33641,49597,33673,49633,33697,49619,33742,49600,33734,49597,33717,49561,33717,49545,33691,49528,33688,49436,33700,49431,33736,49410,33750,49361,33738,49382,33695,49356,33677,49351,33653,49316,33659,49296,33650,49284,33604,49247,33617,49216,33613,49205,33625,49209,33646,49195,33686,49142,33722,49076,33718,49070,33689,49051,33703,49017,33699,49017,33727,49005,33742,49012,33768,48988,33782,48982,33798,48994,33830,48976,33840,49006,33867,48994,33890,49012,33906,48982,33913,48964,33905,48956,33922,48969,33960,49009,33982,49042,33976,49054,34002,49078,34015,49011,34022,48948,34003,48916,34029,48904,34006,48852,34003,48842,34036,48766,34072,48731,34121,48718,34124,48709,34092,48661,34079,48617,34096,48586,34064,48560,34067,48546,34102,48527,34107,48519,34051,48483,34010,48352,34007,48305,34021,48304,34057,48241,34049,48177,34086,48138,34141,48108,34147,48054,34213,47985,34222,47939,34246,47900,34239,47848,34279,47828,34324,47732,34373,47700,34378,47679,34351,47694,34276,47641,34227,47594,34213,47565,34182,47488,34183,47477,34159,47487,34113,47434,34099,47424,34076,47445,34031,47499,33976,47493,33949,47480,33942,47484,33925,47507,33907,47499,33897,47514,33828,47487,33826,47457,33805,47454,33785,47441,33781,47446,33770,47426,33767,47408,33735,47304,33724,47258,33746,47242,33726,47179,33723,47156,33703,47110,33706,47087,33697,47068,33710,47062,33697,47072,33688,47055,33672,47060,33665,47042,33658,47022,33628,47038,33585,47014,33595,46992,33586,46942,33620,46885,33620,46846,33610,46864,33578,46843,33575,46841,33556,46864,33520,46914,33483,47024,33424,47006,33398,47010,33384,47100,33349,47106,33332,47151,33339,47180,33302,47202,33302,47196,33283,47225,33273,47232,33248,47254,33252,47273,33232,47288,33238,47312,33220,47351,33218,47357,33202,47372,33210,47400,33198,47416,33177,47437,33170,47437,33153,47474,33145,47493,33111,47522,33105,47542,33079,47552,33086,47592,33045,47641,33034,47691,33002,47753,32998,47821,32965,47849,32936,47872,32938,47892,32912,47934,32900,47983,32845,47994,32844,48013,32790,47997,32768,47939,32762,47911,32724,47950,32690,47969,32658]]],"مرکزی":[49.676,34.255,[[49948,33387,49960,33416,49990,33420,49990,33440,49972,33468,49984,33492,50192,33531,50233,33603,50273,33582,50316,33595,50337,33616,50425,33623,50454,33635,50563,33628,50596,33662,50701,33726,50887,33706,50954,33735,51009,33773,51050,33820,51032,33853,51049,33937,51025,33956,51020,33982,51050,34038,50896,34159,50885,34191,50816,34207,50796,34236,50728,34215,50651,34256,50626,34253,50596,34217,50517,34190,50442,34201,50428,34211,50436,34246,50425,34277,50370,34335,50353,34382,50332,34407,50335,34442,50292,34438,50270,34453,50148,34473,50157,34509,50118,34537,50086,34584,50108,34624,50102,34669,50125,34716,50122,34756,50167,34821,50251,34815,50341,34760,50409,34752,50434,34757,50451,34827,50489,34860,50517,34866,50572,34855,50640,34870,50705,34868,50692,34952,50650,35000,50654,35018,50758,35097,50807,35152,50847,35171,50880,35210,50965,35426,50964,35440,50940,35459,50875,35485,50768,35487,50626,35547,50353,35571,50275,35558,50194,35524,50004,35504,49925,35519,49880,35547,49851,35544,49793,35513,49714,35534,49674,35529,49670,35518,49694,35481,49682,35447,49623,35449,49551,35404,49432,35419,49395,35386,49407,35364,49351,35281,49375,35263,49370,35235,49426,35222,49441,35193,49466,35179,49445,35087,49411,35034,49356,35057,49353,35074,49306,35085,49260,35042,49289,35006,49379,35014,49414,35002,49407,34956,49389,34945,49390,34917,49304,34912,49253,34884,49212,34842,49196,34861,49170,34866,49149,34797,49103,34754,49131,34676,49135,34614,49107,34587,49081,34585,49060,34635,49044,34616,49001,34597,49055,34505,49004,34466,49016,34448,49004,34424,48956,34404,48950,34390,49007,34384,49016,34345,49009,34324,49021,34310,49070,34284,49084,34263,49122,34249,49115,34222,49123,34191,49100,34179,49094,34163,49138,34119,49175,34112,49167,34094,49103,34045,49092,34022,49054,34002,49042,33976,49009,33982,48962,33950,48958,33910,49012,33906,48994,33890,49006,33867,48976,33840,48994,33830,48982,33798,48988,33782,49012,33768,49005,33742,49017,33727,49017,33699,49051,33703,49070,33689,49076,33718,49142,33722,49195,33686,49209,33646,49205,33625,49216,33613,49247,33617,49284,33604,49296,33650,49316,33659,49351,33653,49356,33677,49382,33695,49361,33738,49410,33750,49431,33736,49436,33700,49528,33688,49545,33691,49561,33717,49597,33717,49600,33734,49619,33742,49633,33697,49597,33673,49596,33657,49603,33641,49636,33625,49651,33586,49712,33569,49762,33526,49807,33438,49948,33387]]],"چهارمحال و بختیاری":[50.822,31.926,[[49516,32725,49500,32703,49587,32609,49782,32446,49843,32374,49912,32316,49926,32284,49937,32186,50000,32113,50051,32080,50118,32016,50240,31940,50250,31909,50290,31870,50283,31850,50313,31826,50386,31730,50404,31688,50446,31647,50458,31614,50427,31593,50392,31601,50395,31591,50358,31555,50376,31542,50293,31482,50354,31425,50401,31415,50445,31421,50476,31428,50500,31453,50542,31440,50575,31409,50640,31428,50720,31383,50789,31314,50857,31290,50892,31309,50925,31298,50963,31260,50969,31227,51031,31182,51078,31189,51149,31150,51179,31175,51180,31210,51224,31224,51252,31207,51330,31196,51337,31297,51293,31366,51314,31379,51314,31393,51288,31445,51260,31461,51277,31503,51297,31516,51290,31550,51305,31662,51359,31693,51369,31713,51340,31739,51331,31768,51285,31802,51297,31823,51412,31862,51428,31927,51413,31952,51434,31970,51429,32000,51414,32032,51378,32053,51386,32092,51346,32140,51234,32174,51144,32288,50973,32388,50968,32434,51000,32484,51008,32524,50997,32555,50965,32567,50932,32599,50917,32665,50887,32696,50852,32712,50779,32700,50652,32711,50615,32688,50579,32691,50565,32672,50562,32688,50555,32675,50549,32680,50550,32714,50527,32718,50478,32691,50458,32661,50466,32647,50495,32647,50518,32632,50491,32591,50459,32588,50355,32542,50315,32537,50256,32564,50213,32622,50154,32664,50045,32627,49982,32635,49795,32760,49767,32764,49732,32808,49660,32779,49591,32789,49578,32740,49516,32725]]],"کرمانشاه":[46.282,34.498,[[47480,33942,47493,33949,47499,33976,47424,34065,47432,34096,47487,34113,47477,34159,47488,34183,47565,34182,47594,34213,47641,34227,47694,34276,47679,34351,47695,34375,47732,34373,47828,34324,47848,34279,47887,34255,47952,34345,47994,34365,47989,34401,48048,34391,48086,34418,48105,34467,48091,34494,48101,34530,48083,34555,48086,34574,48047,34623,48034,34589,48021,34597,47999,34587,47955,34623,47866,34633,47854,34661,47865,34722,47802,34843,47859,34856,47909,34888,47928,34929,47840,34939,47805,34981,47811,34999,47803,35015,47729,35062,47560,35073,47534,35064,47505,35068,47471,35051,47400,35062,47361,35053,47355,35018,47321,35017,47308,35006,47333,34955,47327,34939,47282,34928,47260,34951,47243,34953,47214,34937,47194,34944,47187,34967,47173,34972,47160,34961,47174,34934,47173,34903,47112,34906,47081,34891,47072,34851,47125,34804,47106,34788,47067,34792,47060,34781,47089,34770,47089,34758,47042,34760,47013,34746,46962,34757,46927,34752,46895,34764,46783,34739,46765,34746,46735,34787,46734,34805,46750,34830,46744,34840,46640,34869,46556,34922,46500,35036,46477,35036,46447,35054,46347,35171,46257,35213,46158,35283,46108,35241,46131,35228,46178,35228,46201,35201,46196,35185,46155,35159,46155,35129,46191,35111,46159,35087,46117,35074,46093,35088,46072,35083,46069,35059,46080,35056,46059,35038,46053,35053,46030,35053,46015,35071,45998,35062,45948,35091,45932,35081,45922,35095,45920,35056,45931,35045,45903,35047,45877,35032,45875,35007,45897,34960,45872,34935,45865,34896,45788,34912,45798,34872,45792,34853,45754,34829,45737,34831,45737,34846,45690,34815,45704,34790,45693,34783,45699,34770,45678,34763,45671,34737,45653,34723,45703,34694,45697,34670,45711,34669,45725,34635,45743,34538,45717,34538,45683,34560,45664,34550,45634,34559,45628,34549,45595,34550,45566,34566,45556,34592,45537,34592,45531,34602,45523,34560,45512,34552,45527,34528,45521,34481,45504,34471,45469,34478,45440,34459,45468,34379,45496,34337,45508,34352,45538,34352,45584,34303,45581,34240,45555,34195,45582,34146,45515,34113,45495,34083,45474,34076,45466,34063,45479,34059,45480,34043,45467,34010,45408,33977,45432,33946,45503,33953,45512,33946,45603,33803,45644,33772,45642,33734,45689,33691,45770,33704,45851,33795,45850,33833,45860,33843,45879,33850,45922,33838,45969,33859,45973,33867,45854,33927,45845,33949,45867,33989,45919,33969,45983,33972,46014,33985,46055,34038,46149,33990,46278,33951,46290,33954,46299,33995,46356,33970,46621,33831,46695,33757,46725,33742,46739,33743,46760,33771,46860,33734,46900,33744,46920,33769,46975,33742,46999,33782,46997,33812,47031,33814,47052,33833,47093,33824,47106,33840,47137,33815,47177,33817,47295,33789,47316,33820,47343,33816,47387,33861,47377,33885,47320,33939,47318,33960,47391,33930,47421,33952,47480,33942]]],"همدان":[48.695,35.05,[[49078,34015,49167,34094,49175,34112,49138,34119,49094,34163,49100,34179,49123,34191,49115,34222,49122,34249,49084,34263,49070,34284,49021,34310,49009,34324,49016,34345,49007,34384,48955,34383,48951,34399,49004,34424,49016,34448,49004,34466,49055,34505,49001,34597,49044,34616,49060,34635,49081,34585,49107,34587,49135,34614,49131,34676,49103,34754,49149,34797,49168,34849,49163,34861,49196,34861,49212,34842,49253,34884,49304,34912,49390,34917,49389,34945,49407,34956,49414,35002,49379,35014,49289,35006,49260,35042,49306,35085,49353,35074,49356,35057,49411,35034,49445,35087,49466,35179,49441,35193,49426,35222,49370,35235,49375,35263,49351,35281,49407,35364,49395,35386,49428,35413,49428,35427,49391,35425,49292,35467,49161,35493,49134,35522,49138,35554,49127,35569,48884,35699,48819,35712,48780,35734,48736,35724,48728,35702,48739,35687,48770,35679,48775,35601,48753,35570,48710,35551,48697,35554,48664,35599,48608,35603,48543,35585,48496,35599,48498,35621,48484,35645,48443,35656,48414,35641,48392,35643,48296,35681,48252,35720,48211,35687,48164,35673,48123,35673,48097,35652,48049,35639,48006,35614,47974,35574,47889,35584,47866,35552,47940,35397,47962,35376,48022,35373,48034,35363,48090,35269,48096,35228,48140,35222,48181,35165,48153,35118,48185,35106,48192,35093,48176,34999,48144,34971,48074,34962,48041,34986,48000,34961,47953,34971,47923,34952,47927,34916,47909,34888,47859,34856,47802,34843,47865,34722,47854,34661,47866,34633,47955,34623,47999,34587,48021,34597,48034,34589,48047,34623,48086,34574,48083,34555,48101,34530,48091,34494,48105,34467,48086,34418,48048,34391,47989,34401,47994,34365,47952,34345,47887,34255,47900,34239,47939,34246,47985,34222,48054,34213,48101,34154,48138,34141,48187,34080,48241,34049,48304,34057,48305,34021,48379,34001,48483,34010,48519,34051,48527,34107,48546,34102,48560,34067,48586,34064,48617,34096,48661,34079,48709,34092,48718,34124,48731,34121,48766,34072,48842,34036,48852,34003,48904,34006,48916,34029,48948,34003,49011,34022,49078,34015]]],"قزوین":[49.882,36.084,[[50360,36642,50313,36641,50242,36676,50201,36678,50128,36649,50058,36604,50027,36611,49980,36596,49939,36603,49936,36572,49901,36583,49788,36559,49616,36607,49500,36601,49475,36613,49454,36648,49404,36679,49281,36816,49189,36761,49158,36778,49108,36778,49066,36719,49062,36680,49019,36651,48972,36553,49061,36496,49110,36434,49191,36429,49278,36388,49337,36389,49349,36357,49371,36339,49425,36327,49391,36268,49434,36193,49411,36137,49413,36074,49362,36011,49302,35976,49209,35982,49152,35930,49072,35924,49076,35890,49055,35878,48934,35931,48903,35982,48784,35884,48775,35845,48726,35760,48736,35724,48780,35734,48819,35712,48884,35699,49012,35625,49048,35617,49134,35563,49134,35522,49161,35493,49292,35467,49345,35438,49391,35425,49416,35432,49506,35403,49572,35410,49623,35449,49682,35447,49694,35481,49670,35518,49688,35534,49793,35513,49851,35544,49880,35547,49925,35519,50004,35504,50194,35524,50230,35541,50168,35596,50163,35614,50179,35629,50244,35648,50250,35807,50297,35822,50373,35898,50426,36002,50547,36018,50578,36082,50678,36115,50601,36167,50531,36190,50513,36210,50432,36245,50413,36309,50435,36329,50496,36342,50568,36329,50653,36335,50848,36294,50857,36346,50839,36401,50787,36437,50664,36508,50592,36527,50486,36591,50360,36642]]],"گیلان":[49.779,37.012,[[50593,36966,50474,37026,50463,37042,50310,37141,50226,37309,50224,37346,50199,37379,50029,37412,49964,37438,49967,37430,49957,37431,49948,37458,49918,37477,49890,37461,49901,37452,49842,37446,49555,37466,49464,37483,49467,37466,49461,37482,49356,37505,49245,37548,49097,37639,49001,37734,48975,37795,48979,37833,48932,37903,48939,37966,48921,38006,48910,38084,48917,38143,48891,38216,48874,38340,48882,38442,48791,38452,48738,38411,48662,38393,48602,38417,48582,38460,48569,38414,48574,38362,48639,38291,48672,38290,48673,38244,48690,38222,48667,38179,48683,38152,48633,38113,48621,38013,48571,37902,48592,37803,48654,37779,48639,37722,48599,37703,48612,37652,48637,37621,48680,37593,48676,37568,48715,37474,48800,37392,48905,37314,48911,37298,48895,37226,48932,37150,49057,37054,49170,36919,49214,36901,49238,36850,49306,36798,49341,36742,49404,36679,49444,36658,49475,36613,49500,36601,49616,36607,49788,36559,49901,36583,49936,36572,49939,36603,49980,36596,50027,36611,50058,36604,50128,36649,50201,36678,50242,36676,50313,36641,50356,36639,50409,36691,50432,36730,50433,36857,50477,36878,50513,36875,50593,36966]]],"زنجان":[48.427,36.56,[[48733,35692,48726,35760,48775,35845,48784,35884,48891,35974,48903,35982,48922,35946,48953,35918,49008,35904,49032,35883,49055,35878,49076,35890,49072,35924,49152,35930,49209,35982,49302,35976,49362,36011,49398,36046,49416,36096,49411,36137,49434,36193,49391,36268,49425,36327,49371,36339,49349,36357,49337,36389,49278,36388,49191,36429,49110,36434,49061,36496,48976,36546,48973,36563,49019,36651,49062,36680,49066,36719,49108,36778,49158,36778,49189,36761,49281,36816,49231,36858,49214,36901,49170,36919,49057,37054,48932,37150,48922,37177,48904,37176,48870,37146,48815,37154,48790,37139,48738,37186,48656,37129,48578,37103,48569,37119,48548,37121,48546,37135,48509,37138,48494,37176,48478,37181,48488,37196,48474,37210,48441,37212,48419,37224,48424,37241,48392,37252,48150,37221,48100,37156,48044,37151,47999,37112,47972,37155,47902,37173,47852,37172,47779,37132,47768,37077,47659,37098,47634,37079,47630,37059,47599,37038,47570,37059,47524,37067,47513,37021,47492,37000,47301,36895,47291,36878,47257,36866,47198,36799,47174,36792,47213,36734,47291,36686,47329,36611,47354,36478,47371,36438,47403,36413,47426,36409,47467,36429,47522,36426,47660,36381,47782,36372,47827,36342,47899,36331,47941,36311,47956,36281,47942,36264,47955,36240,47947,36222,47971,36198,47976,36166,47995,36140,47955,36050,47903,36002,47982,35971,47862,35941,47856,35932,47868,35907,47910,35889,47973,35929,48000,35933,48051,35807,48172,35789,48184,35775,48193,35729,48249,35724,48313,35672,48392,35643,48414,35641,48443,35656,48484,35645,48498,35621,48495,35600,48526,35588,48608,35603,48664,35599,48697,35554,48710,35551,48753,35570,48775,35601,48770,35679,48733,35692]]],"سمنان":[55.279,35.48,[[53021,35884,53021,35836,53041,35822,53140,35818,53156,35796,53110,35773,53088,35745,53021,35711,52996,35679,52899,35642,52801,35549,52779,35541,52728,35556,52698,35552,52638,35508,52555,35412,52422,35366,52383,35338,52360,35347,52258,35441,52035,35494,51986,35576,51958,35578,51930,35559,51912,35414,51944,35361,51934,35347,51918,35348,51873,35278,51955,35151,52035,35091,52045,35050,52037,35003,52002,34919,51959,34858,51928,34734,51889,34636,51862,34583,51840,34568,51834,34506,51978,34442,52140,34403,52233,34404,52394,34429,52564,34405,52749,34333,52842,34283,52881,34249,55298,34254,55500,34253,55581,34239,55912,34243,56164,34626,56288,34799,56454,35000,56488,35029,56537,35048,56627,35065,56691,35062,56742,35100,56775,35148,56856,35202,56895,35204,56937,35221,57000,35215,57052,35315,57020,35364,56991,35442,57000,35487,57046,35532,57035,35564,57000,35604,56965,35619,56915,35693,56760,35813,56722,35860,56714,35964,56731,36090,56800,36239,56733,36313,56731,36334,56698,36388,56768,36418,56817,36462,56864,36521,56862,36568,56842,36590,56769,36616,56753,36659,56769,36687,56758,36704,56689,36699,56594,36669,56497,36665,56447,36694,56361,36682,56372,36721,56365,36753,56317,36805,56265,36838,56221,36901,56169,36875,56130,36873,56015,36834,55997,36864,56005,36880,55984,36900,55979,36996,55983,37006,56015,37007,56032,37053,56025,37079,56040,37100,55994,37119,56063,37161,56009,37234,55951,37204,55909,37206,55908,37332,55809,37318,55720,37271,55706,37192,55621,37099,55596,36998,55564,36929,55548,36914,55500,36901,55401,36817,55010,36767,54987,36755,54912,36664,54865,36629,54778,36600,54747,36604,54701,36633,54649,36618,54571,36545,54509,36515,54379,36521,54155,36500,54012,36446,53939,36437,53880,36367,53940,36327,53954,36306,53930,36260,53881,36215,53790,36177,53679,36098,53371,36060,53225,35968,53223,35928,53065,35915,53021,35884]]],"اصفهان":[52.035,33.173,[[49732,32808,49767,32764,49795,32760,49982,32635,50045,32627,50154,32664,50213,32622,50256,32564,50315,32537,50355,32542,50459,32588,50491,32591,50518,32632,50495,32647,50466,32647,50458,32661,50478,32691,50527,32718,50550,32714,50549,32680,50555,32675,50562,32688,50565,32672,50579,32691,50615,32688,50652,32711,50779,32700,50852,32712,50887,32696,50917,32665,50932,32599,50965,32567,50997,32555,51008,32524,51000,32484,50968,32434,50973,32388,51144,32288,51234,32174,51346,32140,51386,32092,51378,32053,51414,32032,51429,32000,51434,31970,51413,31952,51428,31927,51412,31862,51297,31823,51285,31802,51331,31768,51340,31739,51369,31713,51359,31693,51305,31662,51290,31550,51297,31516,51277,31503,51260,31461,51288,31445,51304,31421,51314,31379,51293,31366,51337,31297,51327,31121,51342,31063,51378,30997,51508,30878,51595,30829,51740,30719,51789,30701,51833,30740,51859,30800,51832,30876,51835,30893,51898,30989,51899,31027,51968,31194,51937,31413,52010,31550,52046,31596,52130,31657,52202,31670,52247,31662,52345,31572,52381,31552,52560,31512,52762,31496,52998,31496,53083,31520,53194,31573,53204,31590,53198,31613,53140,31680,53053,31746,53029,31785,53010,31855,53042,31990,53059,32332,53051,32415,53015,32515,53187,32618,53462,32695,53541,32699,53747,32679,53842,32686,53941,32799,54164,32866,54224,32899,54284,32960,54308,33030,54348,33053,54550,33091,54745,33066,54790,33118,54897,33180,54992,33126,55104,33236,55223,33324,55270,33344,55386,33365,55488,33502,55498,33529,55479,34252,52881,34249,52842,34283,52749,34333,52564,34405,52394,34429,52233,34404,52140,34403,52015,34431,51834,34506,51801,34511,51326,34441,51147,34439,51068,34408,51012,34372,51003,34343,51014,34287,50995,34235,50908,34152,51050,34038,51021,33995,51024,33958,51049,33937,51050,33908,51032,33853,51050,33820,51024,33786,50954,33735,50887,33706,50701,33726,50596,33662,50576,33632,50454,33635,50425,33623,50337,33616,50316,33595,50273,33582,50233,33603,50192,33531,49984,33492,49972,33468,49990,33440,49990,33420,49960,33416,49948,33387,49977,33372,50015,33372,50018,33360,49996,33323,50000,33307,49938,33247,49947,33230,49890,33220,49871,33191,49891,33145,49877,33132,49919,33100,49921,33072,49897,33062,49864,33069,49837,33050,49722,33084,49669,33050,49668,33022,49654,33010,49708,32982,49676,32970,49638,32977,49682,32899,49732,32875,49749,32856,49744,32821,49732,32808]]],"کهگیلویه و بویراحمد":[50.832,30.852,[[50293,31482,50254,31448,50248,31418,50300,31358,50247,31306,50225,31307,50219,31286,50153,31252,50100,31258,50034,31231,49997,31233,49955,31211,49954,31185,49990,31121,49974,31091,49948,31075,49967,31051,49958,31040,49971,31013,49886,30964,49924,30928,49934,30938,49951,30929,49956,30877,50033,30871,50070,30830,50210,30932,50243,30833,50232,30791,50254,30756,50335,30709,50360,30727,50393,30731,50412,30718,50424,30665,50514,30620,50534,30600,50550,30563,50506,30531,50386,30524,50453,30432,50521,30390,50514,30166,50565,30144,50577,30125,50543,30082,50528,30020,50536,29973,50574,29925,50630,29970,50667,29977,50687,29996,50761,29992,50816,29967,50847,29966,50865,29981,50867,30006,50903,30035,50920,30066,50925,30115,50956,30156,50992,30177,51050,30181,51066,30200,51092,30191,51100,30200,51107,30188,51142,30216,51178,30206,51197,30235,51238,30252,51269,30280,51269,30297,51241,30318,51238,30336,51268,30364,51295,30372,51295,30385,51220,30454,51179,30531,51143,30564,51137,30598,51177,30650,51211,30653,51252,30617,51350,30563,51363,30544,51357,30515,51367,30486,51399,30464,51447,30468,51575,30422,51619,30444,51640,30422,51741,30372,51761,30375,51826,30436,51843,30470,51834,30519,51887,30601,51834,30666,51785,30702,51740,30719,51595,30829,51508,30878,51378,30997,51330,31102,51330,31196,51252,31207,51224,31224,51180,31210,51179,31175,51153,31150,51078,31189,51041,31179,50969,31227,50963,31260,50925,31298,50892,31309,50857,31290,50789,31314,50720,31383,50640,31428,50575,31409,50542,31440,50500,31453,50476,31428,50380,31417,50354,31425,50293,31482]]],"کردستان":[47.005,35.6,[[47922,34935,47923,34952,47953,34971,48000,34961,48041,34986,48074,34962,48144,34971,48176,34999,48192,35093,48185,35106,48153,35118,48181,35161,48151,35210,48127,35229,48096,35228,48090,35269,48027,35371,47981,35372,47945,35390,47902,35464,47866,35558,47892,35586,47936,35572,47974,35574,48006,35614,48049,35639,48097,35652,48123,35673,48164,35673,48211,35687,48252,35720,48193,35729,48184,35775,48172,35789,48051,35807,48000,35933,47973,35929,47910,35889,47861,35916,47862,35941,47982,35971,47903,36002,47955,36050,47995,36140,47976,36166,47971,36198,47947,36222,47955,36240,47942,36264,47956,36281,47934,36315,47827,36342,47782,36372,47660,36381,47522,36426,47467,36429,47412,36410,47371,36438,47366,36388,47392,36334,47346,36278,47299,36248,47161,36243,47119,36256,47081,36251,47066,36280,47018,36319,46922,36323,46907,36334,46897,36383,46854,36412,46812,36408,46812,36420,46789,36427,46755,36406,46729,36415,46672,36396,46573,36396,46500,36419,46458,36416,46417,36386,46320,36378,46280,36388,46213,36447,46145,36463,45994,36425,45954,36393,45985,36281,45955,36244,45830,36219,45740,36238,45699,36236,45674,36214,45679,36172,45641,36139,45672,36106,45554,36074,45558,35995,45575,35975,45591,35977,45600,35960,45622,35959,45666,35927,45681,35898,45694,35899,45697,35886,45715,35878,45764,35799,45773,35813,45798,35815,45800,35827,45831,35810,45862,35819,45875,35811,45896,35838,45954,35823,45964,35844,45978,35834,46025,35834,46079,35858,46137,35844,46139,35823,46168,35800,46184,35812,46212,35795,46235,35815,46280,35819,46295,35836,46315,35820,46340,35820,46347,35787,46333,35763,46306,35762,46277,35729,46233,35715,46200,35722,46176,35710,46165,35689,46140,35698,46101,35688,46036,35705,46009,35679,46011,35649,45993,35635,46013,35628,46013,35597,46030,35577,45972,35581,45999,35548,45997,35534,46018,35521,45993,35519,45985,35496,46053,35386,46127,35334,46158,35283,46257,35213,46347,35171,46447,35054,46477,35036,46500,35036,46556,34922,46640,34869,46744,34840,46750,34830,46733,34798,46768,34743,46895,34764,46927,34752,46962,34757,47013,34746,47042,34760,47089,34758,47089,34770,47060,34781,47067,34792,47106,34788,47125,34804,47072,34851,47081,34891,47112,34906,47173,34903,47174,34934,47160,34961,47173,34972,47187,34967,47194,34944,47214,34937,47243,34953,47260,34951,47282,34928,47327,34939,47333,34955,47308,35006,47321,35017,47355,35018,47361,35053,47400,35062,47461,35050,47505,35068,47534,35064,47560,35073,47729,35062,47803,35015,47811,34999,47805,34981,47840,34939,47884,34927,47922,34935]]],"آذربایجان غربی":[44.788,38.858,[[47213,36734,47141,36832,47102,36832,47022,36791,47018,36765,46998,36745,46987,36755,46947,36749,46878,36780,46872,36793,46899,36895,46837,36938,46832,36976,46863,37000,46789,37054,46709,37072,46642,37041,46529,37020,46457,37021,46460,37043,46495,37065,46496,37094,46448,37101,46412,37056,46325,37009,46286,36972,46244,36970,46200,36944,46177,36958,46175,36996,46129,37041,46056,37088,46005,37151,45927,37171,45852,37163,45751,37184,45777,37206,45781,37228,45718,37262,45541,37481,45501,37546,45216,38178,45160,38262,45103,38264,45093,38322,45082,38333,45118,38370,45189,38401,45210,38430,45270,38442,45340,38486,45293,38534,45262,38590,45253,38645,45233,38665,45276,38732,45265,38768,45265,38854,45280,38873,45329,38892,45378,38963,45453,38993,45437,39012,45457,39051,45403,39073,45402,39092,45355,39126,45363,39151,45350,39171,45304,39166,45325,39181,45320,39196,45301,39201,45286,39183,45248,39186,45185,39221,45153,39216,45148,39263,45135,39272,45142,39284,45118,39287,45129,39301,45109,39309,45101,39333,45080,39334,45087,39351,45057,39364,45058,39381,45045,39380,45022,39404,44965,39421,44961,39442,44977,39449,44940,39460,44948,39472,44937,39481,44951,39484,44938,39487,44952,39492,44910,39525,44919,39533,44907,39540,44916,39566,44888,39582,44897,39605,44876,39593,44876,39615,44856,39602,44822,39611,44799,39649,44755,39671,44750,39687,44715,39714,44668,39714,44648,39727,44613,39782,44467,39684,44488,39643,44480,39610,44416,39556,44440,39505,44408,39471,44433,39443,44422,39412,44378,39412,44295,39375,44219,39418,44130,39390,44130,39405,44097,39412,44051,39404,44058,39386,44032,39372,44080,39325,44081,39294,44108,39284,44084,39256,44103,39243,44097,39204,44116,39189,44178,39170,44214,39130,44208,39114,44226,39096,44191,39077,44206,39055,44195,39041,44211,39020,44181,39011,44172,38992,44191,38975,44180,38956,44200,38948,44190,38934,44218,38917,44211,38891,44245,38870,44245,38851,44277,38854,44301,38841,44295,38826,44315,38809,44286,38783,44293,38764,44277,38746,44280,38733,44254,38718,44283,38675,44272,38646,44322,38624,44325,38577,44309,38530,44325,38502,44302,38447,44317,38432,44320,38409,44300,38394,44319,38373,44362,38375,44380,38359,44449,38385,44463,38359,44490,38358,44495,38344,44513,38341,44498,38334,44493,38304,44402,38252,44399,38239,44412,38220,44398,38198,44393,38146,44351,38135,44365,38104,44329,38098,44329,38079,44311,38073,44321,38063,44303,38055,44301,38033,44275,38016,44268,37994,44241,37965,44251,37943,44229,37918,44223,37888,44267,37867,44319,37877,44388,37863,44405,37847,44394,37823,44424,37799,44448,37807,44445,37771,44473,37764,44527,37783,44555,37781,44587,37764,44621,37727,44625,37707,44574,37666,44568,37645,44614,37602,44599,37581,44613,37571,44601,37556,44613,37546,44601,37514,44585,37507,44580,37448,44631,37432,44656,37402,44657,37386,44721,37376,44732,37342,44799,37310,44815,37278,44758,37228,44785,37145,44764,37136,44750,37113,44784,37092,44778,37076,44799,37068,44807,37044,44855,37047,44868,37032,44894,37029,44906,37010,44883,36954,44912,36917,44904,36861,44861,36846,44867,36832,44838,36816,44837,36797,44859,36773,44885,36783,44919,36775,44940,36786,44972,36749,45013,36753,45057,36703,45070,36630,45063,36615,45027,36604,45038,36561,45011,36556,45002,36538,45013,36519,45054,36507,45054,36482,45076,36455,45082,36425,45114,36405,45149,36404,45155,36417,45237,36434,45253,36402,45272,36394,45269,36371,45283,36337,45261,36301,45305,36274,45266,36253,45312,36238,45315,36222,45331,36214,45337,36202,45316,36184,45327,36140,45381,36084,45372,36051,45342,36009,45349,35979,45367,35973,45363,35980,45373,35982,45374,35970,45393,35967,45440,35999,45456,35989,45480,36002,45558,35995,45554,36074,45672,36106,45641,36139,45679,36172,45674,36214,45699,36236,45740,36238,45830,36219,45955,36244,45985,36281,45954,36393,45994,36425,46117,36460,46192,36457,46280,36388,46320,36378,46417,36386,46458,36416,46500,36419,46573,36396,46672,36396,46729,36415,46755,36406,46789,36427,46812,36420,46812,36408,46854,36412,46897,36383,46907,36334,46922,36323,47018,36319,47066,36280,47081,36251,47119,36256,47190,36242,47313,36251,47392,36334,47366,36388,47371,36438,47334,36554,47329,36611,47291,36686,47213,36734]]],"فارس":[53.529,28.551,[[54615,29611,54472,29641,54368,29610,54243,29596,54167,29715,54103,29793,54089,29854,54104,29909,54098,29938,54047,29991,53940,30062,53906,30107,53864,30194,53926,30334,53899,30446,53928,30525,53929,30557,53879,30630,53839,30657,53735,30689,53471,30732,53377,30825,53035,30997,52969,31015,52949,31036,52912,31121,52832,31187,52851,31214,52956,31251,52978,31308,52968,31364,52935,31405,52849,31448,52801,31495,52560,31512,52381,31552,52345,31572,52247,31662,52202,31670,52130,31657,52046,31596,52010,31550,51937,31413,51968,31194,51899,31027,51898,30989,51835,30893,51832,30876,51859,30800,51833,30740,51785,30702,51834,30666,51887,30601,51834,30519,51843,30470,51826,30436,51761,30375,51741,30372,51640,30422,51619,30444,51575,30422,51447,30468,51399,30464,51367,30486,51357,30515,51363,30544,51350,30563,51252,30617,51211,30653,51177,30650,51137,30598,51143,30564,51179,30531,51220,30454,51295,30385,51295,30372,51268,30364,51238,30336,51241,30318,51269,30297,51269,30280,51238,30252,51197,30235,51178,30206,51142,30216,51107,30188,51100,30200,51092,30191,51066,30200,51050,30181,50992,30177,50956,30156,50925,30115,50920,30066,50903,30035,50867,30006,50865,29981,50847,29966,50816,29967,50761,29992,50687,29996,50667,29977,50630,29970,50603,29944,50646,29935,50714,29873,50675,29863,50667,29839,50644,29827,50666,29806,50704,29792,50837,29773,51000,29783,51051,29771,51173,29714,51278,29701,51300,29678,51270,29608,51297,29531,51321,29498,51365,29463,51379,29472,51409,29462,51428,29475,51484,29463,51489,29449,51509,29453,51587,29391,51633,29292,51674,29234,51759,29140,51809,29100,51815,29068,51794,29045,51867,28980,51924,28865,51960,28821,52035,28541,52054,28428,52123,28262,52125,28200,52171,28130,52265,28044,52365,28015,52388,27993,52402,27948,52502,27786,52543,27663,52603,27581,52755,27503,52881,27402,52918,27350,53050,27275,53131,27272,53354,27191,53382,27138,53410,27114,53496,27101,53542,27158,53632,27098,53784,27046,53811,27051,53860,27090,53933,27124,54035,27230,54016,27274,53996,27273,53971,27307,53973,27354,54158,27421,54353,27459,54445,27452,54629,27468,54781,27448,55126,27430,55277,27511,55331,27572,55437,27643,55488,27736,55529,27753,55579,27797,55576,27821,55501,27923,55459,27962,55387,27999,55401,28068,55395,28146,55408,28418,55427,28503,55453,28541,55426,28586,55351,28660,55252,28725,55248,28843,55281,28995,55262,29095,55167,29250,55081,29328,54984,29395,54835,29580,54773,29609,54615,29611]]],"بوشهر":[51.547,28.619,[[50514,30166,50417,30182,50284,30242,50200,30295,50163,30207,50104,30141,50129,30110,50144,30059,50154,30061,50156,30060,50144,30058,50146,30038,50149,30038,50153,30037,50158,30040,50161,30040,50153,30037,50146,30037,50145,30019,50150,30017,50156,30011,50165,30015,50166,30015,50168,30014,50156,30010,50145,30017,50132,29930,50175,29914,50178,29922,50180,29923,50176,29913,50198,29892,50195,29904,50199,29902,50207,29883,50215,29897,50226,29887,50214,29880,50238,29886,50227,29878,50208,29881,50232,29860,50231,29862,50233,29863,50241,29863,50241,29867,50241,29863,50232,29859,50250,29840,50253,29845,50265,29852,50250,29840,50281,29796,50285,29799,50289,29799,50282,29795,50308,29758,50321,29758,50312,29756,50325,29735,50339,29734,50331,29730,50356,29708,50353,29723,50354,29725,50357,29725,50358,29728,50360,29728,50361,29733,50360,29727,50354,29722,50366,29693,50378,29693,50410,29655,50443,29640,50438,29647,50439,29650,50473,29616,50469,29620,50470,29623,50471,29625,50468,29628,50468,29629,50501,29584,50508,29549,50596,29477,50588,29488,50602,29503,50595,29508,50592,29513,50589,29513,50592,29513,50611,29495,50601,29497,50595,29484,50613,29468,50606,29464,50638,29456,50661,29433,50653,29433,50670,29363,50663,29286,50674,29299,50693,29311,50701,29314,50716,29310,50716,29309,50729,29312,50716,29308,50698,29312,50682,29301,50691,29285,50671,29269,50681,29258,50669,29254,50684,29251,50690,29245,50666,29252,50648,29197,50656,29203,50659,29210,50663,29215,50670,29216,50676,29211,50662,29213,50663,29207,50644,29188,50644,29179,50651,29184,50649,29173,50639,29175,50652,29117,50661,29115,50652,29125,50665,29134,50667,29127,50678,29132,50671,29141,50690,29132,50661,29124,50676,29123,50677,29114,50696,29101,50700,29129,50835,29130,50850,29124,50848,29113,50883,29105,50904,29087,50898,29070,50921,29059,50913,29000,50923,28997,50893,29000,50859,28977,50867,28967,50886,28972,50890,28962,50870,28966,50885,28953,50881,28951,50893,28942,50891,28939,50830,28997,50805,28920,50885,28821,51007,28807,51014,28812,51000,28830,51028,28812,51027,28779,51055,28736,51061,28737,51065,28740,51068,28740,51061,28737,51056,28735,51056,28723,51073,28677,51076,28573,51095,28526,51093,28526,51091,28516,51087,28516,51086,28512,51175,28351,51202,28326,51201,28333,51204,28334,51207,28316,51283,28234,51288,28203,51264,28129,51274,28132,51281,28098,51289,28106,51291,28106,51295,28104,51281,28097,51297,28071,51319,28070,51311,28083,51319,28077,51329,28048,51379,27997,51403,27923,51433,27922,51434,27949,51448,27945,51476,27912,51493,27913,51482,27900,51499,27890,51493,27881,51508,27874,51545,27887,51575,27872,51589,27855,51574,27837,51607,27849,51652,27844,51694,27820,51750,27827,51759,27847,51758,27827,51799,27838,51795,27839,51790,27844,51787,27851,51799,27838,51837,27851,51833,27843,51928,27826,51965,27839,51959,27840,51958,27844,51960,27847,51978,27836,52050,27837,52198,27704,52269,27677,52346,27665,52357,27650,52433,27647,52505,27601,52602,27473,52642,27454,52673,27449,52673,27460,52653,27465,52673,27460,52676,27422,52666,27399,52679,27411,52679,27410,52683,27417,52686,27421,52686,27422,52686,27421,52678,27407,52670,27402,52670,27399,52606,27401,52576,27387,52694,27293,52738,27274,52790,27312,52828,27324,52861,27293,52885,27293,52944,27330,52881,27402,52755,27503,52603,27581,52543,27663,52502,27786,52402,27948,52388,27993,52365,28015,52265,28044,52158,28146,52125,28200,52123,28262,52054,28428,52035,28541,51960,28821,51924,28865,51867,28980,51794,29045,51815,29068,51809,29100,51759,29140,51674,29234,51633,29292,51587,29391,51509,29453,51489,29449,51484,29463,51428,29475,51409,29462,51379,29472,51365,29463,51321,29498,51297,29531,51270,29608,51300,29678,51278,29701,51173,29714,51051,29771,51000,29783,50815,29775,50704,29792,50648,29817,50644,29827,50667,29839,50675,29863,50714,29873,50642,29937,50603,29944,50574,29925,50539,29967,50528,30020,50539,30073,50577,30125,50565,30144,50514,30166],[50295,29274,50282,29269,50304,29216,50324,29211,50336,29260,50295,29274],[50873,29073,50863,29013,50885,28996,50899,29016,50890,29066,50873,29073],[51322,28062,51306,28053,51318,28045,51308,28035,51322,28037,51311,28032,51322,28003,51359,27989,51364,27996,51335,28007,51348,28007,51322,28027,51326,28038,51316,28040,51324,28047,51322,28062],[51455,27846,51463,27861,51406,27919,51438,27861,51455,27846],[50689,29285,50673,29294,50680,29289,50677,29283,50674,29292,50669,29286,50671,29291,50669,29291,50666,29289,50658,29243,50669,29275,50689,29285]]],"اردبیل":[48.217,38.233,[[48582,38460,48513,38518,48506,38547,48465,38561,48454,38583,48459,38608,48425,38613,48361,38595,48321,38602,48306,38613,48295,38647,48253,38662,48248,38692,48259,38709,48249,38726,48206,38740,48192,38756,48107,38769,48107,38789,48078,38794,48021,38838,48010,38907,48019,38912,48028,38899,48069,38911,48088,38947,48147,38946,48271,38967,48333,39021,48339,39034,48317,39085,48305,39091,48308,39109,48235,39130,48218,39163,48150,39198,48136,39218,48142,39224,48129,39265,48168,39304,48211,39329,48265,39333,48265,39343,48369,39380,48332,39429,48032,39693,47982,39709,47973,39693,47941,39683,47917,39661,47880,39671,47807,39659,47753,39606,47670,39578,47563,39514,47421,39465,47395,39469,47378,39455,47363,39422,47439,39337,47431,39319,47505,39295,47481,39273,47508,39243,47506,39221,47518,39222,47520,39187,47507,39169,47519,39151,47497,39128,47512,39120,47515,39092,47527,39081,47523,39048,47505,39035,47522,39011,47502,39000,47563,38978,47527,38959,47536,38950,47512,38916,47520,38899,47550,38888,47552,38860,47598,38819,47534,38814,47469,38791,47431,38756,47422,38738,47437,38700,47526,38670,47565,38642,47570,38616,47502,38584,47464,38478,47415,38416,47380,38396,47346,38357,47291,38332,47287,38302,47353,38274,47399,38238,47467,38250,47480,38232,47474,38186,47487,38182,47509,38196,47539,38191,47612,38218,47725,38212,47787,38251,47808,38203,47836,38180,47852,38147,47846,38092,47862,38006,47910,37991,47937,37950,47888,37898,47893,37868,47975,37875,47999,37895,48047,37871,48060,37849,48099,37853,48115,37830,48151,37810,48135,37752,48067,37729,48063,37706,48029,37663,48019,37617,48068,37595,48079,37578,48053,37533,48061,37515,48156,37478,48149,37416,48226,37366,48249,37337,48244,37327,48260,37329,48260,37318,48295,37286,48335,37266,48335,37239,48392,37252,48417,37246,48421,37222,48478,37207,48488,37196,48478,37181,48494,37176,48509,37138,48546,37135,48548,37121,48569,37119,48578,37103,48656,37129,48738,37186,48790,37139,48815,37154,48870,37146,48904,37176,48922,37177,48895,37226,48911,37298,48905,37314,48800,37392,48715,37474,48676,37568,48680,37593,48625,37633,48596,37691,48599,37703,48639,37722,48654,37779,48592,37803,48571,37902,48621,38013,48633,38113,48683,38152,48667,38179,48690,38222,48673,38244,48672,38290,48639,38291,48574,38362,48569,38414,48582,38460]]],"گلستان":[55.27,37.437,[[54126,36492,54379,36521,54509,36515,54571,36545,54649,36618,54701,36633,54747,36604,54778,36600,54865,36629,54912,36664,55001,36764,55401,36817,55500,36901,55548,36914,55579,36956,55621,37099,55706,37192,55720,37271,55809,37318,55921,37334,56014,37366,55997,37410,56001,37443,56058,37519,56061,37572,56119,37635,56216,37859,56280,37867,56310,37910,56309,38007,56289,38085,56216,38072,56164,38095,55962,38078,55935,38092,55861,38096,55806,38123,55756,38125,55443,38086,55385,38042,55227,37979,55202,37947,55170,37961,55156,37950,55128,37949,55041,37880,55023,37843,54958,37812,54942,37790,54912,37783,54891,37763,54866,37767,54855,37749,54840,37746,54846,37740,54824,37726,54823,37700,54800,37677,54805,37661,54783,37634,54790,37619,54810,37617,54815,37606,54793,37525,54771,37515,54770,37498,54730,37491,54704,37456,54674,37437,54587,37460,54577,37447,54489,37419,54398,37361,54348,37349,54285,37352,54245,37320,53971,37346,53994,37250,53987,37209,54046,37037,54033,36989,54000,36976,54027,36972,54045,36949,54041,36898,54051,36885,54036,36818,54045,36821,54058,36793,54061,36715,54009,36649,54048,36642,54113,36606,54128,36570,54126,36492]]],"خراسان رضوی":[59.22,35.633,[[56532,36668,56628,36673,56689,36699,56758,36704,56769,36687,56753,36659,56769,36616,56842,36590,56862,36568,56864,36521,56817,36462,56768,36418,56698,36388,56731,36334,56733,36313,56800,36239,56731,36090,56714,35964,56722,35860,56760,35813,56915,35693,56965,35619,57000,35604,57035,35564,57046,35532,57000,35487,56991,35442,57020,35364,57052,35315,57000,35215,56937,35221,56844,35198,56775,35148,56742,35100,56691,35062,56627,35065,56488,35029,56454,35000,56288,34799,56228,34710,56277,34696,56438,34682,56488,34690,56672,34754,56740,34783,56790,34837,56852,34919,56844,34935,56821,34937,56834,34954,56880,34980,57001,34998,57153,35076,57318,35096,57483,35068,57516,35071,57553,35059,57573,35000,57712,34920,57787,34822,57702,34774,57624,34692,57557,34598,57640,34521,57694,34429,57757,34379,57749,34367,57766,34347,57794,34333,57916,34322,57964,34299,58035,34239,58071,34235,58189,34242,58264,34321,58320,34315,58371,34289,58398,34243,58397,34225,58440,34195,58465,34127,58636,34022,58668,34072,58706,34100,58786,34082,58825,34108,58864,34114,58980,34095,59044,34124,59162,34119,59259,34150,59297,34122,59347,34108,59536,34104,59591,34024,59611,34015,59709,34005,59991,34005,60088,33928,60144,33856,60183,33867,60288,33958,60334,33984,60533,34000,60518,34072,60537,34151,60586,34213,60669,34273,60672,34303,60686,34311,60918,34305,60850,34368,60844,34408,60822,34430,60809,34472,60739,34518,60742,34527,60790,34538,60849,34542,60897,34567,60922,34623,60984,34620,61001,34643,61004,34711,61055,34783,61068,34813,61063,34838,61075,34844,61068,34864,61081,34876,61056,34905,61074,34909,61062,34917,61084,34952,61097,34952,61104,34997,61122,35004,61100,35024,61117,35039,61112,35061,61126,35059,61117,35074,61146,35081,61126,35095,61141,35105,61131,35107,61133,35136,61106,35164,61087,35165,61118,35210,61098,35218,61092,35264,61109,35283,61155,35285,61158,35275,61169,35290,61190,35293,61191,35320,61176,35343,61184,35371,61200,35374,61187,35400,61227,35422,61233,35433,61222,35443,61236,35450,61234,35463,61256,35481,61283,35538,61270,35560,61280,35581,61274,35609,61247,35627,61247,35645,61226,35651,61217,35676,61246,35718,61262,35813,61241,35874,61245,35897,61228,35899,61224,35921,61202,35944,61117,35962,61170,35995,61165,36035,61192,36054,61183,36067,61211,36107,61231,36118,61211,36128,61225,36141,61216,36149,61227,36164,61219,36192,61192,36227,61187,36270,61149,36317,61161,36320,61160,36331,61149,36337,61157,36355,61142,36393,61166,36414,61162,36452,61176,36464,61172,36480,61157,36486,61157,36507,61182,36526,61176,36538,61186,36564,61146,36646,60675,36622,60346,36629,60267,36757,60104,36924,60089,36972,60043,37021,59981,37047,59931,37042,59900,37051,59835,37099,59772,37125,59747,37108,59727,37127,59679,37141,59653,37142,59643,37119,59553,37136,59544,37158,59552,37178,59475,37215,59492,37230,59483,37248,59437,37285,59433,37305,59397,37317,59378,37408,59383,37421,59411,37436,59381,37450,59392,37479,59353,37528,59319,37530,59278,37509,59240,37521,59229,37512,59060,37630,59024,37632,58941,37667,58876,37669,58823,37704,58804,37667,58749,37667,58713,37649,58665,37655,58550,37706,58503,37651,58474,37641,58422,37641,58388,37627,58366,37637,58360,37661,58311,37662,58371,37585,58356,37527,58355,37408,58318,37368,58317,37352,58327,37326,58369,37288,58423,37256,58420,37244,58383,37208,58324,37199,58305,37168,58243,37181,58159,37075,58244,37047,58250,37020,58293,37003,58301,36964,58259,36911,58186,36895,58134,36865,58122,36874,58099,36869,58095,36809,58111,36773,58088,36723,58106,36646,58082,36600,58017,36582,57936,36585,57752,36641,57659,36681,57589,36734,57490,36769,57349,36810,57124,36844,57030,36872,56721,36799,56651,36768,56541,36685,56532,36668]]],"خراسان جنوبی":[59.247,32.627,[[59464,30517,59785,30663,59877,30710,59934,30753,59952,30882,59977,30920,60001,30929,60166,30932,60222,30951,60250,30993,60299,31023,60280,31042,60249,31124,60352,31205,60424,31236,60667,31289,60754,31337,60829,31406,60853,31448,60856,31487,60813,31709,60822,31964,60833,31980,60816,32027,60843,32069,60883,32198,60859,32266,60815,32481,60710,32696,60629,33021,60583,33130,60634,33228,60824,33400,60866,33421,60863,33462,60851,33482,60882,33505,60929,33497,60946,33513,60903,33540,60703,33546,60655,33557,60581,33597,60551,33640,60547,33731,60582,33805,60533,34000,60334,33984,60288,33958,60183,33867,60144,33856,60088,33928,59991,34005,59709,34005,59611,34015,59591,34024,59536,34104,59347,34108,59297,34122,59259,34150,59162,34119,59044,34124,58980,34095,58864,34114,58825,34108,58786,34082,58706,34100,58668,34072,58636,34022,58465,34127,58440,34195,58397,34225,58398,34243,58371,34289,58320,34315,58264,34321,58189,34242,58071,34235,58035,34239,57964,34299,57916,34322,57889,34330,57815,34327,57766,34347,57749,34367,57757,34379,57694,34429,57640,34521,57557,34598,57624,34692,57702,34774,57787,34822,57704,34926,57573,35000,57558,35051,57545,35065,57318,35096,57153,35076,57001,34998,56865,34974,56822,34944,56844,34935,56852,34919,56740,34783,56612,34732,56438,34682,56277,34696,56228,34710,55995,34380,55920,34246,55581,34239,55479,34252,55498,33529,55488,33502,55386,33365,55512,33252,55667,32999,55686,32931,55808,32787,55876,32753,55972,32740,56086,32682,56221,32594,56362,32406,56544,32232,56653,32087,56597,32000,56605,31922,56773,31956,56940,31954,57000,31943,57103,31900,57254,31878,57368,31843,57533,31823,57747,31756,57944,31711,58078,31659,58234,31580,58390,31477,58500,31392,58622,31274,58780,31155,59059,31008,59074,30986,59079,30908,59194,30817,59464,30517]]],"سیستان و بلوچستان":[60.561,27.2,[[58844,26483,58884,26424,58880,26353,58901,26337,58943,26336,58976,26287,58983,26217,59029,26167,59022,26131,59083,26030,59080,25996,59019,25973,58998,25938,59032,25908,59072,25894,59084,25851,59219,25741,59211,25691,59236,25637,59210,25558,59218,25468,59259,25497,59231,25466,59293,25461,59264,25455,59260,25439,59389,25464,59356,25481,59342,25491,59372,25477,59356,25504,59359,25518,59355,25537,59356,25547,59367,25491,59372,25496,59388,25473,59405,25464,59440,25472,59487,25466,59543,25413,59594,25393,59653,25392,59643,25393,59653,25403,59658,25392,59697,25403,59820,25403,59848,25393,59856,25382,59848,25373,59891,25352,59887,25342,59902,25342,59896,25345,59893,25355,59909,25371,59958,25386,59894,25352,59974,25374,60072,25380,60108,25371,60116,25346,60198,25324,60210,25332,60189,25346,60202,25368,60275,25388,60310,25369,60313,25360,60296,25354,60314,25332,60420,25314,60433,25303,60425,25299,60468,25287,60472,25297,60448,25315,60454,25331,60407,25341,60406,25375,60446,25429,60465,25435,60433,25411,60486,25438,60540,25442,60577,25429,60607,25394,60608,25363,60595,25347,60613,25335,60627,25301,60609,25288,60604,25298,60611,25285,60750,25270,61051,25202,61174,25162,61170,25167,61173,25171,61182,25124,61422,25059,61409,25071,61416,25086,61482,25102,61478,25126,61502,25157,61502,25165,61490,25165,61496,25181,61495,25170,61565,25186,61560,25199,61563,25220,61569,25227,61539,25231,61550,25236,61532,25242,61524,25250,61515,25246,61524,25252,61537,25245,61532,25284,61538,25289,61545,25277,61543,25298,61532,25301,61544,25298,61545,25283,61549,25290,61546,25276,61538,25267,61537,25254,61549,25260,61538,25250,61552,25237,61549,25230,61578,25237,61573,25247,61571,25257,61581,25239,61575,25220,61565,25220,61568,25193,61583,25208,61595,25199,61584,25201,61570,25180,61618,25177,61654,25333,61672,25648,61696,25668,61691,25693,61704,25691,61729,25714,61725,25726,61736,25742,61798,25718,61809,25738,61840,25745,61836,25799,61852,25816,61838,25826,61843,25840,61824,25840,61820,25849,61844,25866,61842,25878,61891,25883,61857,25915,61832,25911,61818,25967,61846,26019,61829,26031,61841,26036,61833,26059,61841,26065,61860,26176,61893,26233,61897,26263,61917,26254,61961,26260,62022,26303,62033,26334,62085,26319,62098,26307,62098,26286,62125,26274,62215,26268,62234,26317,62228,26330,62250,26320,62272,26328,62250,26347,62257,26367,62285,26380,62259,26408,62258,26446,62285,26440,62307,26463,62315,26484,62299,26490,62303,26508,62370,26539,62421,26533,62424,26551,62445,26567,62510,26578,62604,26576,62652,26611,62689,26600,62727,26618,62738,26613,62733,26630,62754,26645,62779,26639,62795,26651,62824,26638,62990,26650,63049,26628,63064,26642,63092,26640,63108,26652,63197,26647,63190,26666,63201,26674,63188,26695,63204,26718,63191,26770,63209,26773,63188,26798,63195,26811,63186,26837,63243,26841,63246,26850,63249,26868,63237,26881,63239,26898,63253,26904,63251,27092,63263,27094,63276,27118,63297,27116,63307,27130,63333,27118,63283,27213,63251,27227,63225,27226,63188,27261,63117,27236,63090,27235,63086,27245,63041,27237,62937,27201,62891,27213,62873,27229,62852,27216,62821,27218,62776,27253,62776,27260,62809,27264,62825,27299,62826,27310,62791,27339,62848,27463,62829,27764,62761,28026,62794,28227,62793,28279,62597,28248,62512,28323,62489,28373,62463,28378,62389,28432,62044,28510,62005,28535,61963,28540,61910,28564,61888,28593,61809,28649,61734,28734,61646,28803,61576,28915,61533,29010,61479,29024,61492,29044,61511,29048,61507,29062,61471,29091,61480,29101,61474,29123,61421,29136,61413,29175,61430,29199,61383,29231,61353,29276,61352,29289,61370,29297,61372,29321,61360,29378,61350,29388,61334,29380,61309,29395,61163,29533,60873,29859,61804,30835,61782,30911,61790,30944,61835,30974,61824,31001,61828,31032,61839,31036,61828,31052,61832,31088,61811,31114,61805,31166,61772,31206,61778,31302,61707,31376,60856,31487,60853,31448,60837,31416,60743,31329,60658,31286,60388,31225,60276,31150,60249,31124,60249,31110,60299,31023,60250,30993,60222,30951,60166,30932,60001,30929,59977,30920,59952,30882,59942,30766,59877,30710,59464,30517,59468,30490,59425,30253,59449,29993,59434,29872,59464,29374,59494,29245,59571,29082,59506,29000,59497,28961,59534,28884,59551,28816,59563,28690,59546,28624,59565,28510,59561,28490,59536,28473,59395,28484,59231,28476,59172,28464,59062,28416,59123,28363,59126,28298,59161,28251,59148,28127,59128,28112,59034,28115,59015,28107,58934,28030,58932,27973,58890,27898,58903,27803,58901,27576,58854,27393,58831,27254,58834,27164,58849,27102,58877,27037,58913,27000,58864,26909,58851,26831,58906,26788,58990,26759,58998,26685,59018,26656,59000,26596,59037,26548,59006,26528,59000,26500,58922,26515,58844,26483]]],"قم":[51.165,34.806,[[50908,34152,50995,34235,51014,34287,51003,34343,51012,34372,51127,34433,51181,34445,51326,34441,51801,34511,51834,34506,51840,34568,51862,34583,51914,34697,51965,34865,51733,35002,51599,35018,51582,35049,51489,35107,51170,35178,51103,35178,51012,35138,50917,35143,50849,35173,50807,35152,50758,35097,50654,35018,50650,35000,50692,34952,50705,34868,50640,34870,50572,34855,50517,34866,50489,34860,50451,34827,50434,34757,50409,34752,50341,34760,50251,34815,50160,34814,50122,34756,50125,34716,50102,34669,50108,34624,50086,34584,50118,34537,50157,34509,50148,34473,50270,34453,50292,34438,50335,34442,50332,34407,50353,34382,50360,34349,50425,34277,50436,34246,50432,34207,50465,34191,50517,34190,50596,34217,50626,34253,50651,34256,50728,34215,50796,34236,50816,34207,50885,34191,50908,34152]]],"البرز":[50.903,35.992,[[50848,36294,50653,36335,50568,36329,50496,36342,50435,36329,50413,36309,50432,36245,50513,36210,50531,36190,50601,36167,50678,36115,50578,36082,50547,36018,50417,35994,50373,35898,50297,35822,50250,35807,50244,35648,50169,35624,50165,35603,50183,35582,50230,35541,50353,35571,50373,35592,50372,35619,50397,35638,50527,35661,50687,35671,50741,35693,50887,35714,50900,35714,50914,35690,50925,35692,50930,35717,50957,35716,50956,35726,50974,35722,50969,35705,51002,35695,51007,35705,50994,35707,51004,35714,50994,35721,51026,35742,51086,35720,51098,35732,51114,35730,51089,35743,51094,35758,51108,35752,51093,35809,51147,35846,51243,35940,51413,35893,51419,35931,51407,35977,51457,36061,51459,36140,51432,36151,51316,36154,51268,36184,51202,36162,51123,36199,50848,36294]]],"آذربایجان شرقی":[46.424,37.988,[[48333,37243,48335,37266,48295,37286,48260,37318,48260,37329,48244,37327,48249,37337,48226,37366,48149,37416,48156,37478,48061,37515,48053,37533,48079,37565,48075,37590,48019,37617,48029,37663,48063,37706,48067,37729,48135,37752,48151,37810,48115,37830,48099,37853,48060,37849,48047,37871,47999,37895,47975,37875,47893,37868,47888,37898,47937,37950,47910,37991,47862,38006,47846,38092,47852,38147,47836,38180,47808,38203,47787,38251,47725,38212,47612,38218,47539,38191,47509,38196,47487,38182,47474,38186,47480,38232,47467,38250,47399,38238,47353,38274,47287,38302,47291,38332,47346,38357,47380,38396,47415,38416,47464,38478,47502,38584,47570,38616,47565,38642,47526,38670,47437,38700,47422,38738,47431,38756,47469,38791,47534,38814,47598,38819,47552,38860,47550,38888,47520,38899,47512,38916,47536,38950,47527,38959,47563,38978,47502,39000,47522,39011,47505,39035,47523,39048,47527,39081,47515,39092,47512,39120,47497,39128,47519,39151,47507,39169,47520,39187,47518,39222,47506,39221,47508,39243,47481,39273,47505,39295,47431,39319,47439,39337,47363,39422,47342,39413,47315,39369,47252,39348,47216,39319,47159,39311,47126,39278,47098,39277,47058,39240,47054,39194,47019,39167,46998,39167,46993,39155,46962,39140,46950,39140,46926,39165,46839,39137,46834,39114,46768,39070,46753,39026,46714,39013,46697,39019,46683,39006,46690,38995,46655,38954,46640,38951,46601,38906,46534,38867,46523,38889,46484,38885,46454,38898,46423,38883,46394,38904,46346,38917,46317,38902,46283,38901,46184,38841,46148,38842,46065,38887,46042,38872,46012,38872,45945,38897,45909,38874,45861,38893,45864,38900,45847,38910,45815,38905,45798,38925,45737,38928,45692,38951,45616,38941,45613,38958,45585,38967,45582,38979,45542,38965,45453,38993,45378,38963,45329,38892,45271,38865,45261,38825,45276,38732,45233,38665,45253,38645,45262,38590,45293,38534,45340,38489,45270,38442,45210,38430,45172,38388,45118,38370,45097,38349,45082,38333,45093,38322,45103,38264,45160,38262,45204,38200,45501,37546,45541,37481,45718,37262,45781,37228,45777,37206,45751,37184,45852,37163,45927,37171,46005,37151,46056,37088,46129,37041,46175,36996,46184,36950,46200,36944,46244,36970,46286,36972,46325,37009,46412,37056,46448,37101,46496,37094,46495,37065,46460,37043,46454,37024,46472,37019,46642,37041,46703,37072,46726,37070,46802,37049,46863,37000,46837,36984,46831,36968,46843,36928,46899,36895,46872,36793,46878,36780,46947,36749,46987,36755,46998,36745,47018,36765,47022,36791,47096,36831,47141,36832,47174,36792,47198,36799,47257,36866,47492,37000,47513,37021,47524,37067,47570,37059,47599,37038,47630,37059,47634,37079,47659,37098,47768,37077,47779,37132,47842,37169,47872,37175,47972,37155,47999,37112,48044,37151,48100,37156,48150,37221,48295,37245,48333,37243]]],"یزد":[54.923,32.068,[[56606,31861,56597,32000,56653,32087,56544,32232,56362,32406,56240,32577,56086,32682,55972,32740,55876,32753,55823,32774,55686,32931,55667,32999,55512,33252,55386,33365,55325,33355,55254,33338,55183,33299,54992,33126,54897,33180,54790,33118,54745,33066,54550,33091,54348,33053,54308,33030,54284,32960,54224,32899,54164,32866,53941,32799,53842,32686,53747,32679,53541,32699,53462,32695,53187,32618,53015,32515,53051,32415,53059,32332,53042,31990,53010,31855,53029,31785,53053,31746,53140,31680,53198,31613,53204,31590,53194,31573,53136,31542,52998,31496,52801,31495,52849,31448,52951,31390,52978,31323,52972,31277,52946,31241,52876,31226,52851,31214,52832,31187,52912,31121,52949,31036,52969,31015,53035,30997,53377,30825,53459,30737,53529,30718,53735,30689,53839,30657,53879,30630,53929,30557,53928,30525,53899,30446,53926,30334,53864,30194,53906,30107,53940,30062,54047,29991,54098,29938,54104,29909,54089,29854,54103,29793,54167,29715,54243,29596,54368,29610,54472,29641,54561,29626,54541,29892,54552,30102,54545,30189,54520,30221,54403,30307,54337,30381,54480,30478,54530,30532,54559,30583,54566,30620,54555,30744,54526,30971,54533,31014,54712,31066,54946,31028,55022,31056,55211,31091,55495,31186,55601,31244,55740,31275,55938,31377,55964,31431,56013,31465,56024,31554,56035,31570,56121,31591,56161,31553,56256,31553,56367,31605,56539,31708,56579,31711,56606,31861]]],"هرمزگان":[57.789,26.335,[[55248,28747,55254,28722,55351,28660,55451,28552,55448,28523,55427,28503,55408,28418,55395,28146,55401,28068,55387,27999,55459,27962,55501,27923,55580,27809,55567,27781,55471,27719,55437,27643,55331,27572,55257,27496,55126,27430,54781,27448,54629,27468,54445,27452,54353,27459,54109,27408,53969,27350,53971,27307,53996,27273,54016,27274,54035,27230,53933,27124,53793,27046,53632,27098,53542,27158,53496,27101,53410,27114,53382,27138,53354,27191,53131,27272,53050,27275,52944,27330,52885,27293,52861,27293,52839,27322,52817,27324,52738,27274,52790,27249,52833,27203,52909,27173,52959,27139,53066,27099,53117,27093,53365,26998,53369,27005,53372,26993,53460,26980,53482,26951,53484,26868,53495,26848,53609,26771,53697,26735,53726,26701,53753,26721,53752,26731,53754,26721,53777,26720,53774,26727,53778,26730,53779,26720,53834,26708,53940,26723,54011,26758,54090,26722,54192,26704,54270,26728,54293,26722,54287,26732,54308,26714,54321,26719,54312,26712,54338,26691,54391,26605,54440,26585,54512,26599,54560,26590,54624,26500,54724,26515,54793,26496,54814,26520,54846,26518,54899,26566,54948,26597,54951,26590,54971,26619,55003,26626,54996,26646,55003,26627,55010,26641,55012,26630,55056,26642,55076,26669,55070,26672,55100,26696,55139,26701,55156,26720,55215,26732,55235,26775,55253,26783,55332,26787,55384,26753,55468,26752,55538,26797,55523,26801,55529,26802,55529,26804,55529,26807,55528,26810,55535,26816,55529,26802,55542,26797,55549,26813,55563,26816,55560,26830,55569,26820,55574,26826,55539,26846,55562,26837,55573,26852,55556,26851,55532,26859,55574,26853,55569,26865,55557,26862,55563,26870,55549,26869,55583,26875,55593,26874,55589,26903,55573,26887,55556,26889,55572,26890,55578,26902,55571,26897,55551,26895,55574,26914,55569,26898,55588,26906,55600,26931,55591,26931,55609,26942,55595,26939,55580,26921,55595,26940,55677,26973,55638,26979,55742,26972,55742,26980,55745,26972,55773,26981,55776,26993,55755,27018,55748,27035,55751,27042,55761,27041,55760,27050,55765,27056,55771,27060,55761,27039,55751,27040,55750,27031,55760,27027,55756,27022,55773,27005,55781,26980,55810,26977,55811,27006,55836,26984,55892,26990,55958,27020,55976,27031,55959,27040,55966,27050,55985,27050,55983,27038,55988,27057,56028,27081,56070,27087,56048,27089,56060,27096,56056,27104,56069,27100,56067,27109,56081,27097,56068,27092,56078,27092,56098,27127,56139,27154,56202,27128,56203,27153,56216,27144,56206,27129,56266,27174,56340,27184,56450,27149,56535,27155,56579,27145,56580,27153,56572,27154,56561,27159,56559,27164,56585,27153,56583,27163,56586,27170,56588,27172,56591,27171,56591,27173,56589,27156,56581,27145,56607,27143,56619,27145,56609,27160,56618,27176,56613,27156,56630,27158,56628,27164,56630,27169,56632,27159,56621,27139,56644,27138,56647,27139,56643,27148,56643,27154,56644,27158,56648,27164,56651,27165,56657,27166,56657,27160,56661,27162,56661,27171,56664,27174,56661,27162,56658,27160,56650,27165,56644,27155,56651,27126,56661,27137,56670,27128,56670,27149,56675,27160,56672,27149,56682,27151,56686,27167,56687,27152,56671,27148,56673,27130,56715,27127,56707,27138,56711,27164,56713,27142,56720,27157,56716,27127,56751,27125,56755,27090,56775,27120,56804,27123,56806,27133,56813,27137,56811,27145,56814,27158,56813,27137,56804,27121,56809,27113,56803,27121,56790,27115,56782,27067,56792,27063,56805,27080,56823,27087,56816,27091,56814,27096,56834,27086,56830,27091,56834,27097,56821,27099,56819,27102,56821,27109,56830,27115,56821,27099,56834,27108,56872,27116,56834,27108,56826,27101,56835,27098,56835,27087,56839,27087,56840,27094,56842,27096,56845,27080,56815,27082,56794,27062,56816,27055,56823,27041,56835,27051,56834,27048,56851,27051,56859,27048,56862,27051,56857,27052,56858,27055,56861,27058,56866,27059,56868,27062,56866,27059,56858,27054,56862,27052,56860,27048,56831,27043,56847,27043,56840,27042,56861,27020,56838,27043,56824,27040,56854,27012,56858,27019,56875,27019,56898,27055,56901,27057,56908,27059,56876,27019,56854,27012,56859,27008,56862,27010,56877,27003,56882,27006,56884,27016,56887,27018,56893,27019,56902,27015,56906,27036,56935,27056,56923,27039,56907,27036,56904,27017,56907,27025,56914,27026,56902,27014,56887,27018,56883,27006,56876,27002,56862,27006,56895,26987,56896,26999,56898,27002,56911,26980,56920,26990,56939,26987,56940,27005,56959,27020,56941,27002,56960,27009,56945,26998,56946,26982,56965,26969,56965,26965,56944,26979,56926,26974,56949,26953,56954,26941,56936,26963,56913,26966,56947,26922,56955,26918,56966,26925,56979,26926,56986,26924,56966,26924,56963,26919,56955,26917,56948,26920,56949,26918,56929,26940,56942,26910,56934,26917,56941,26908,56957,26897,56982,26902,57001,26898,57012,26907,57002,26897,56989,26899,56994,26894,56957,26897,56936,26908,57013,26825,57061,26700,57087,26598,57089,26529,57083,26535,57072,26481,57051,26455,57056,26440,57088,26441,57096,26449,57099,26451,57103,26450,57106,26447,57089,26440,57053,26438,57063,26422,57062,26358,57095,26367,57069,26350,57086,26309,57077,26337,57080,26347,57083,26332,57101,26345,57083,26331,57082,26332,57081,26335,57079,26335,57090,26318,57093,26330,57100,26323,57104,26329,57108,26330,57111,26335,57113,26330,57091,26310,57106,26297,57126,26229,57170,26218,57215,26156,57172,26099,57170,26025,57245,25980,57273,25938,57292,25861,57300,25872,57304,25870,57292,25859,57301,25802,57314,25792,57312,25807,57315,25807,57326,25796,57316,25788,57325,25793,57330,25789,57312,25787,57301,25800,57302,25790,57324,25782,57406,25772,57401,25775,57401,25778,57420,25764,57445,25770,57432,25765,57467,25756,57485,25766,57502,25759,57506,25744,57519,25745,57513,25752,57583,25747,57589,25745,57590,25744,57567,25743,57657,25725,57697,25745,57739,25744,57790,25702,57794,25683,57790,25670,57806,25669,57809,25674,57806,25679,57809,25691,57812,25689,57808,25670,57803,25667,57796,25667,57790,25669,57787,25672,57788,25701,57779,25699,57777,25655,57764,25649,57765,25636,57879,25692,57937,25706,57977,25682,58004,25644,58022,25652,58013,25642,58031,25644,58010,25641,58012,25640,58013,25638,58016,25637,58019,25634,58021,25635,58020,25634,57999,25645,58029,25602,58029,25616,58040,25618,58033,25608,58041,25598,58047,25600,58056,25602,58057,25605,58053,25609,58053,25611,58054,25613,58053,25614,58060,25612,58058,25612,58058,25604,58056,25601,58042,25597,58037,25601,58038,25593,58129,25557,58121,25574,58131,25562,58137,25559,58135,25562,58150,25562,58153,25567,58159,25569,58150,25561,58139,25558,58175,25559,58204,25565,58202,25567,58191,25565,58181,25568,58196,25568,58192,25580,58205,25566,58212,25576,58219,25576,58214,25584,58219,25576,58210,25567,58242,25572,58247,25562,58299,25579,58283,25587,58302,25590,58303,25577,58347,25590,58335,25601,58329,25612,58350,25588,58386,25600,58374,25612,58374,25616,58387,25600,58391,25601,58407,25600,58381,25592,58454,25586,58464,25595,58460,25584,58500,25595,58498,25586,58530,25590,58521,25595,58529,25599,58559,25593,58553,25607,58563,25591,58684,25568,58810,25576,58795,25575,58842,25553,58834,25540,58875,25536,58917,25513,58993,25431,59022,25415,59109,25404,59242,25444,59224,25464,59204,25442,59158,25437,59134,25419,59122,25429,59134,25423,59149,25441,59122,25440,59143,25459,59137,25472,59145,25480,59140,25481,59138,25483,59137,25494,59149,25496,59138,25484,59149,25483,59141,25473,59153,25456,59187,25491,59178,25503,59214,25517,59210,25558,59236,25637,59211,25691,59219,25741,59084,25851,59072,25894,59032,25908,58998,25938,59019,25973,59080,25996,59083,26030,59022,26131,59029,26167,58983,26217,58976,26287,58943,26336,58901,26337,58880,26353,58884,26424,58844,26483,58645,26559,58577,26604,58500,26686,58435,26732,58373,26753,58192,26779,58124,26835,58060,26860,57992,26916,57798,26943,57749,27000,57598,27101,57544,27185,57387,27266,57325,27336,57316,27361,57325,27438,57309,27469,57359,27574,57302,27598,57261,27566,57229,27560,57223,27577,57253,27628,57326,27706,57380,27747,57475,27793,57425,27810,57417,27891,57204,27895,57008,27974,57000,28235,56749,28265,56652,28143,56445,28131,56305,28148,56136,28211,56074,28263,56056,28295,56036,28376,56035,28505,56060,28730,56055,28879,55980,28870,55816,28820,55640,28736,55519,28694,55448,28696,55334,28741,55248,28747],[56156,26999,56065,26965,55984,26950,55954,26927,55889,26902,55851,26903,55788,26946,55734,26945,55734,26919,55772,26888,55783,26862,55791,26871,55799,26864,55789,26855,55809,26841,55818,26789,55744,26764,55672,26769,55641,26748,55569,26731,55578,26725,55565,26714,55529,26713,55347,26655,55262,26657,55250,26641,55251,26620,55273,26596,55272,26555,55294,26537,55298,26547,55321,26546,55333,26565,55358,26559,55459,26595,55490,26589,55548,26623,55621,26641,55688,26685,55761,26682,55852,26732,55883,26732,55912,26709,55916,26690,55944,26690,55978,26713,55972,26721,56071,26776,56100,26811,56111,26809,56114,26825,56141,26841,56170,26909,56199,26922,56267,26928,56286,26944,56273,26968,56217,26994,56156,26999],[53956,26574,53898,26548,53912,26522,53983,26494,54042,26504,54049,26523,54027,26540,54023,26563,53956,26574],[53266,26828,53157,26847,53171,26827,53246,26795,53299,26786,53389,26797,53347,26822,53266,26828],[56358,26889,56320,26850,56322,26827,56335,26821,56373,26829,56413,26859,56417,26872,56403,26883,56358,26889],[56454,27101,56425,27076,56426,27045,56459,27033,56496,27043,56502,27068,56494,27086,56454,27101],[55892,26686,55878,26681,55845,26629,55857,26611,55902,26630,55915,26660,55892,26686],[54529,26255,54543,26287,54539,26305,54507,26314,54489,26295,54510,26256,54529,26255],[59214,25517,59196,25500,59181,25502,59191,25490,59179,25464,59167,25468,59157,25449,59180,25449,59218,25468,59214,25517],[53610,26695,53594,26683,53609,26663,53648,26656,53672,26678,53610,26695],[54544,25933,54503,25920,54495,25903,54553,25895,54544,25933],[55040,25900,55009,25876,55035,25856,55057,25861,55040,25900],[55316,26282,55289,26270,55296,26248,55323,26249,55316,26282]]],"خوزستان":[48.961,31.683,[[47664,32049,47671,32032,47688,32030,47690,32013,47699,32023,47712,32019,47701,32014,47715,32000,47705,31994,47718,31986,47712,31971,47725,31963,47732,31939,47759,31912,47782,31907,47789,31887,47810,31881,47799,31864,47805,31843,47853,31818,47866,31784,47683,31395,47683,30998,48032,30995,48024,30477,48151,30435,48182,30399,48203,30321,48217,30316,48252,30340,48273,30336,48358,30248,48408,30211,48416,30171,48383,30123,48438,30073,48458,29994,48511,29963,48615,29932,48673,29883,48679,29889,48673,29918,48694,29920,48697,29970,48712,29982,48712,30005,48690,30016,48683,30043,48646,30057,48631,30087,48595,30096,48573,30120,48564,30144,48586,30165,48583,30196,48553,30208,48498,30181,48483,30184,48470,30190,48497,30182,48551,30210,48579,30203,48591,30185,48590,30169,48566,30143,48581,30113,48634,30087,48650,30058,48682,30047,48694,30015,48725,30012,48722,30037,48742,30059,48741,30093,48715,30154,48684,30191,48657,30197,48660,30207,48638,30231,48623,30231,48606,30240,48602,30236,48592,30243,48606,30240,48596,30248,48647,30230,48641,30246,48633,30247,48617,30254,48615,30265,48643,30246,48649,30232,48644,30226,48661,30209,48723,30197,48755,30164,48750,30158,48764,30161,48771,30158,48776,30159,48778,30158,48781,30157,48769,30154,48798,30139,48804,30133,48779,30146,48782,30141,48796,30137,48798,30135,48782,30141,48784,30134,48800,30132,48808,30129,48789,30132,48797,30126,48797,30123,48783,30135,48779,30146,48770,30152,48768,30158,48750,30156,48794,30106,48854,30062,48881,30057,48872,30036,48895,30021,48927,30033,48940,30088,48906,30122,48911,30137,48906,30140,48899,30133,48889,30132,48858,30143,48831,30161,48822,30184,48831,30161,48858,30144,48891,30133,48905,30140,48911,30139,48914,30130,48906,30123,48923,30112,48953,30126,48954,30189,48901,30281,48828,30332,48786,30301,48735,30299,48727,30314,48710,30314,48695,30325,48691,30357,48697,30326,48730,30315,48736,30301,48786,30304,48821,30335,48879,30317,48882,30359,48924,30408,49012,30399,49056,30425,49029,30441,49025,30456,48961,30460,48951,30467,48952,30481,48963,30463,49004,30466,48996,30484,49003,30480,49007,30497,49010,30501,48984,30501,48998,30509,49021,30504,49008,30496,49006,30470,49029,30458,49037,30465,49038,30481,49047,30491,49038,30465,49067,30464,49062,30498,49046,30506,49062,30505,49059,30512,49078,30456,49031,30456,49070,30423,49117,30435,49101,30470,49106,30495,49122,30498,49102,30514,49144,30492,49138,30462,49146,30450,49150,30451,49155,30486,49160,30495,49156,30502,49159,30508,49163,30495,49156,30483,49167,30483,49151,30459,49161,30448,49193,30474,49208,30512,49218,30495,49196,30474,49204,30479,49214,30475,49193,30469,49219,30459,49220,30469,49232,30473,49222,30459,49246,30465,49219,30457,49235,30450,49219,30446,49242,30430,49252,30432,49250,30443,49252,30447,49253,30433,49259,30448,49266,30437,49270,30466,49267,30436,49281,30470,49290,30463,49279,30446,49285,30452,49305,30467,49322,30473,49283,30448,49296,30450,49292,30445,49299,30446,49295,30444,49307,30442,49311,30437,49294,30444,49301,30439,49303,30434,49286,30448,49274,30441,49281,30438,49283,30436,49248,30428,49262,30410,49251,30419,49230,30413,49248,30413,49249,30408,49217,30408,49229,30402,49189,30407,49230,30392,49239,30384,49260,30395,49262,30395,49265,30392,49269,30392,49265,30391,49260,30395,49253,30385,49238,30383,49241,30373,49230,30391,49194,30400,49217,30389,49219,30382,49203,30389,49225,30363,49247,30363,49234,30362,49251,30356,49239,30358,49249,30348,49226,30361,49224,30343,49237,30341,49248,30319,49267,30312,49254,30315,49254,30306,49238,30334,49226,30341,49233,30329,49228,30329,49220,30351,49221,30326,49232,30322,49242,30310,49226,30320,49243,30298,49235,30301,49237,30292,49245,30288,49248,30288,49252,30291,49257,30293,49260,30291,49253,30291,49253,30288,49245,30287,49258,30269,49236,30258,49234,30232,49218,30212,49226,30213,49238,30202,49244,30184,49218,30157,49233,30160,49228,30150,49246,30131,49350,30145,49382,30132,49447,30143,49475,30112,49485,30147,49493,30144,49513,30123,49513,30060,49561,30005,49707,30078,49881,30184,49942,30209,50038,30210,50086,30189,50112,30151,50163,30207,50200,30295,50284,30242,50417,30182,50521,30166,50509,30228,50521,30390,50453,30432,50386,30524,50506,30531,50550,30563,50534,30600,50514,30620,50424,30665,50412,30718,50393,30731,50360,30727,50335,30709,50254,30756,50232,30791,50243,30833,50210,30932,50070,30830,50033,30871,49956,30877,49951,30929,49934,30938,49924,30928,49886,30964,49971,31013,49958,31040,49967,31051,49948,31075,49974,31091,49990,31121,49954,31185,49955,31211,49997,31233,50034,31231,50100,31258,50153,31252,50219,31286,50225,31307,50247,31306,50300,31358,50248,31418,50254,31448,50376,31542,50358,31555,50395,31591,50392,31601,50427,31593,50458,31614,50446,31647,50404,31688,50386,31730,50313,31826,50283,31850,50290,31870,50250,31909,50240,31940,50118,32016,50051,32080,50000,32113,49937,32186,49926,32284,49912,32316,49843,32374,49782,32446,49587,32609,49500,32703,49516,32725,49504,32738,49428,32779,49402,32819,49367,32845,49319,32839,49258,32862,49218,32852,49172,32884,49161,32872,49137,32870,49115,32888,49094,32886,49055,32905,49014,32899,49006,32915,48955,32893,48928,32897,48900,32885,48873,32908,48854,32911,48831,32949,48765,32968,48769,32923,48719,32896,48709,32936,48632,32975,48603,32980,48589,32971,48547,32984,48505,32962,48390,32965,48271,32995,48180,32901,48134,32918,48119,32899,48129,32870,48101,32834,48049,32806,48055,32786,48068,32789,48054,32772,48069,32764,48059,32759,48060,32740,48086,32720,48064,32709,48086,32705,48088,32689,48065,32675,48002,32675,47991,32656,47969,32658,47955,32635,47988,32611,47915,32603,47933,32582,47901,32568,47918,32554,47944,32562,47933,32535,47956,32536,47943,32517,47980,32526,47981,32536,48016,32524,48018,32419,48035,32354,47976,32334,47962,32295,47986,32278,47985,32264,47810,32116,47664,32049],[48674,30207,48657,30199,48684,30192,48715,30155,48743,30092,48744,30059,48726,30037,48731,30021,48818,30015,48867,29997,48889,30003,48895,30017,48867,30036,48879,30056,48855,30059,48812,30089,48753,30147,48744,30168,48704,30194,48722,30188,48674,30207],[48937,30355,48916,30353,48932,30317,48937,30355]]],"تهران":[51.519,35.508,[[51459,36140,51457,36061,51407,35977,51419,35931,51413,35893,51243,35940,51147,35846,51093,35809,51108,35752,51094,35758,51089,35743,51114,35730,51098,35732,51086,35720,51028,35742,50994,35721,51004,35714,50994,35707,51007,35705,51002,35695,50969,35705,50974,35722,50956,35726,50957,35716,50930,35717,50925,35692,50914,35690,50900,35714,50887,35714,50741,35693,50687,35671,50527,35661,50397,35638,50372,35619,50373,35592,50353,35571,50626,35547,50768,35487,50875,35485,50952,35453,50967,35436,50957,35397,50891,35227,50849,35173,50869,35160,50917,35143,51012,35138,51103,35178,51145,35181,51243,35167,51489,35107,51582,35049,51599,35018,51733,35002,51965,34865,52002,34919,52037,35003,52045,35050,52035,35091,51955,35151,51873,35278,51918,35348,51934,35347,51944,35361,51912,35414,51930,35559,51958,35578,51986,35576,52035,35494,52258,35441,52360,35347,52383,35338,52422,35366,52555,35412,52638,35508,52698,35552,52728,35556,52779,35541,52801,35549,52899,35642,52996,35679,53021,35711,53088,35745,53110,35773,53156,35796,53140,35818,53041,35822,53021,35836,53017,35854,52987,35836,52937,35834,52705,35928,52568,35943,52475,35929,52436,35912,52378,35849,52292,35816,52237,35770,52073,35763,52006,35787,51878,35860,51825,35942,51760,36007,51459,36140]]]}]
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
        // The separate Bandar Gaz polygon belongs to Golestan.
        iran['گلستان'][2].push(iran['مازندران'][2].pop())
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
        let selectedPos=cityIndex,cityMap=null,cityMarkerLayer=null,leafletPromise=null,cityMapItems=[]
        const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
        /* GeoNames CC BY 4.0, Wikipedia contributors, city coordinates normalized from the following MIT sources:
MIT License

Copyright (c) 2024 Mohammad Tafakori

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

MIT License

Copyright (c) 2026 arnpacc

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
        // City centres by province, in geographic [longitude, latitude] order.
        const centres={"آذربایجان شرقی":{"تبریز":[46.2919,38.08],"آبش احمد":[47.317,39.0432],"آذرشهر":[45.9783,37.759],"آقکند":[48.06547,37.25777],"اچاچی":[47.7961,37.3959],"اربطان":[45.7172,38.4838],"اسکو":[46.12258,37.91504],"اهر":[47.0699,38.4774],"ایلخچی":[45.979,37.9373],"باسمنج":[46.4748,37.9958],"بخشایش":[46.946,38.1325],"بستان آباد":[46.83542,37.84633],"بناب":[46.0561,37.3404],"بناب مرند":[45.90722,38.42806],"تبریز1-":[46.2919,38.08],"تبریز2-":[46.2919,38.08],"تبریز3-":[46.2919,38.08],"تبریز4-":[46.2919,38.08],"ترک":[47.771,37.6163],"ترکمانچای":[47.3911,37.5817],"تسوج":[45.35953,38.31625],"تیکمه داش":[46.9376,37.7257],"تیمورلو":[45.4773,37.9233],"جلفا":[45.63329,38.93788],"جوان قلعه":[45.9733,37.4968],"خاروانا":[46.1698,38.6851],"خامنه":[45.6298,38.1935],"خداجو(خراجو)":[46.53028,37.31083],"خسروشاه":[46.05305,37.9568],"خمارلو":[47.03288,39.15889],"خواجه":[46.5828,38.1529],"خوشه مهر":[46.14028,37.30944],"دوزدوزان":[47.1199,37.9497],"زرنق":[47.0828,38.0911],"زنوز":[45.8302,38.588],"سراب":[47.5367,37.9408],"سردرود":[46.14763,38.02613],"سهند":[46.1103,37.95104],"سیس":[45.8126,38.1998],"سیه رود":[46.0023,38.8694],"شبستر":[45.7028,38.1804],"شربیان":[47.1012,37.8817],"شرفخانه":[45.48815,38.17706],"شندآباد":[45.62973,38.14373],"صوفیان":[45.9806,38.2775],"عجب شیر":[45.8943,37.4776],"قره آغاج":[46.9768,37.1303],"کشکسرای":[45.56708,38.45838],"کلوانق":[46.9894,38.1002],"کلیبر":[47.03909,38.86509],"کوزه کنان":[45.5795,38.1911],"گوگان":[45.904,37.7831],"لیلان":[46.2065,37.01099],"مبارک شهر":[46.05814,37.18161],"مراغه":[46.23909,37.39206],"مرند":[45.7749,38.4329],"ملکان":[46.10345,37.14258],"ممقان":[45.9757,37.843],"مهربان":[47.13169,38.0813],"میانه":[47.715,37.421],"نظرکهریزی":[46.763,37.347],"وایقان":[45.713,38.1294],"ورزقان":[46.6488,38.5088],"هادیشهر":[45.6623,38.8479],"هریس":[47.11678,38.24816],"هشترود":[47.0508,37.4779],"هوراند":[47.3683,38.8605],"یامچی":[45.6377,38.5234]},"آذربایجان غربی":{"ارومیه":[45.07605,37.55274],"آواجیق":[44.1539,39.3302],"اشنویه":[45.0983,37.0397],"ایواوغلی":[45.20648,38.7146],"باروق":[46.3249,36.9583],"بازرگان":[44.3875,39.3915],"بوکان":[46.2089,36.521],"پلدشت":[45.071,39.348],"پیرانشهر":[45.1413,36.701],"تازه شهر":[44.6921,38.1757],"تازه کندنصرت آباد":[47.2187,36.6111],"تکاب":[47.1133,36.4009],"چهاربرج":[45.9772,37.125],"حاجیلار":[45.0938,38.8659],"خلیفان":[45.7967,36.5076],"خوی":[44.9521,38.5503],"دیزج دیز":[45.02447,38.4619],"ربط":[45.5542,36.2092],"زرآباد":[44.58444,38.805],"سردشت":[45.4788,36.1552],"سرو":[44.6424,37.727],"سلماس":[44.7653,38.1973],"سیلوانه":[44.7987,37.3879],"سیمینه":[46.1534,36.7303],"سیه چشمه":[44.38416,39.06508],"شاهین دژ":[46.5669,36.6793],"شوط":[44.77,39.2192],"فیرورق":[44.8359,38.58],"قره ضیاءالدین":[45.0255,38.8915],"قطور":[46.5436,36.8579],"قوشچی":[45.0371,37.993],"کشاورز":[46.3574,36.8355],"گوگ تپه":[45.80472,36.86972],"لاجان":[45.265,36.80889],"ماکو":[44.46035,39.28992],"محمدیار":[45.5169,36.9861],"محمودآباد":[46.5244,36.7178],"مرگنلر":[44.95306,39.14611],"مهاباد":[45.7222,36.7631],"میاندوآب":[46.10961,36.96667],"میرآباد":[45.372,36.4053],"نازک علیا":[45.05861,39.01111],"نالوس":[45.1439,36.9834],"نقده":[45.388,36.9553],"نلاس":[45.4934,36.2644],"نوشین":[45.0513,37.7349],"یولاگلدی":[44.818,39.2848]},"اردبیل":{"اردبیل":[48.2933,38.2498],"آبی بیگلو":[48.55092,38.28126],"اردیموسی":[48.13222,38.20056],"اسلام اباد":[47.71484,39.58335],"اصلاندوز":[47.4056,39.4439],"بیله سوار":[48.35463,39.37961],"پارس آباد":[47.9174,39.6482],"تازه کندانگوت":[47.74417,39.04583],"ثمرین":[48.135,38.3558],"جعفرآباد":[48.6409,37.17833],"خلخال":[48.52928,37.61837],"رضی":[48.09461,38.62935],"زهرا":[48.292,39.0472],"سرعین":[48.0746,38.1494],"عنبران":[48.43194,38.4875],"فخراباد":[47.8628,38.5241],"قصابه":[47.54541,38.38879],"کلور":[48.72238,37.38846],"کوراییم":[48.23586,37.95509],"گرمی":[48.0801,39.0215],"گیوی":[48.34204,37.68585],"لاهرود":[47.83215,38.50886],"مرادلو":[47.7478,38.7471],"مشگین شهر":[47.682,38.399],"مغان سر":[48.01583,39.57556],"نمین":[48.4839,38.4269],"نیر":[47.9986,38.0346],"هشتجین":[48.32155,37.36885],"هیر":[48.5065,38.0802]},"اصفهان":{"اصفهان":[51.67462,32.65246],"آران وبیدگل":[51.48291,34.05751],"ابریشم":[51.57325,32.55613],"ابوزیدآباد":[51.76737,33.9023],"اردستان":[52.36981,33.37939],"اژیه":[52.3789,32.4401],"اصغرآباد":[51.48042,32.65236],"افوس":[50.093,33.0241],"انارک":[53.69947,33.31077],"ایمانشهر":[51.47704,32.47352],"بادرود":[52.0085,33.6908],"باغ بهادران":[51.1883,32.3773],"باغشاد":[51.23194,32.37889],"بافران":[53.14232,32.83728],"برزک":[51.2253,33.7828],"برف انبار":[50.19366,33.00315],"بویین ومیاندشت":[50.16432,33.07612],"بهاران شهر":[51.54243,32.51216],"بهارستان":[51.77312,32.48814],"بیده":[51.65215,30.9472],"پیربکران":[51.55969,32.46786],"تودشک":[52.6835,32.7339],"تیران":[51.15381,32.70328],"جندق":[54.415,34.0423],"جوزدان":[51.37297,32.55605],"جوشقان قالی":[51.212,33.5888],"چادگان":[50.62873,32.76825],"چرمهین":[51.19474,32.33892],"چمگردان":[51.33943,32.39333],"حبیب آباد":[51.77633,32.83057],"حسن اباد":[50.0589,33.3782],"حنا":[51.7245,31.1972],"خالدآباد":[51.98833,33.70087],"خمینی شهر":[51.53609,32.6856],"خوانسار":[50.31497,33.22052],"خور":[55.08329,33.77512],"خورزوق":[51.64685,32.778],"داران":[50.4108,32.98741],"دامنه":[50.48862,33.01616],"درچه":[51.55743,32.61228],"دستگرد":[51.66361,32.80208],"دولت آباد":[51.69553,32.79978],"ده سرخ":[51.66466,32.40984],"دهاقان":[51.64731,31.93986],"دهق":[50.95855,33.10391],"دیزیچه":[51.51022,32.38753],"رزوه":[50.56967,32.83602],"رضوانشهر":[51.104,32.7055],"زازران":[51.49825,32.60368],"زاینده رود":[51.2699,32.3881],"زرین شهر":[51.3737,32.3887],"زواره":[52.4949,33.4469],"زیار":[51.93766,32.5095],"زیباشهر":[51.56779,32.38244],"سجزی":[52.1243,32.6907],"سده لنجان":[51.31601,32.37872],"سفیدشهر":[51.3518,34.1265],"سمیرم":[51.56667,31.41667],"سین":[51.65636,32.85339],"شاپورآباد":[51.7432,32.8435],"شاهین شهر":[51.5529,32.85788],"شهرضا":[51.86407,32.00877],"طالخونچه":[51.5639,32.2662],"طرق رود":[51.79908,33.35353],"عسگران":[50.85293,32.86513],"علویجه":[51.08331,33.0548],"فتح آباد":[51.5425,31.60028],"فرخی":[54.9471,33.8449],"فریدونشهر":[50.11991,32.94195],"فلاورجان":[51.50973,32.5553],"فولادشهر":[51.39673,32.48664],"قمصر":[51.43202,33.75],"قهجاورستان":[51.83882,32.70247],"قهدریجان":[51.45367,32.5773],"کاشان":[51.42769,33.98237],"کامو و چوگان":[51.26872,33.62537],"کرکوند":[51.44584,32.34244],"کلیشادوسودرجان":[51.52758,32.55118],"کمشچه":[51.8098,32.9054],"کمه":[51.59382,31.06711],"کوشک":[51.49955,32.64219],"کوهپایه":[52.43892,32.71511],"کهریزسنگ":[51.48164,32.62716],"گرگاب":[51.59732,32.86591],"گزبرخوار":[51.6212,32.8126],"گلپایگان":[50.28836,33.4537],"گلدشت":[51.43926,32.62837],"گلشن":[51.7523,31.9355],"گلشهر":[50.4755,33.513],"گوگد":[50.35249,33.47558],"لای بید":[50.69433,33.4597],"مبارکه":[51.50205,32.34612],"مجلسی":[51.5,32.19891],"محمدآباد":[51.3824,34.1025],"مشکات":[51.2651,34.1769],"منظریه":[51.86722,31.94528],"مهاباد":[52.2133,33.5252],"میمه":[51.1734,33.4467],"نایین":[53.08693,32.86004],"نجف آباد":[51.36525,32.63464],"نصرآباد":[52.0632,32.2795],"نطنز":[51.91808,33.51118],"نوش آباد":[51.4368,34.0797],"نیاسر":[51.14869,33.97258],"نیک آباد":[52.2032,32.3042],"ورزنه":[52.64778,32.41972],"ورنامخواست":[51.3787,32.3564],"وزوان":[51.1847,33.4184],"ونک":[51.32551,31.5274],"هرند":[52.4355,32.5626]},"البرز":{"کرج":[50.99155,35.83266],"آسارا":[51.19468,36.03705],"اشتهارد":[50.3662,35.7255],"تنکمان":[50.61509,35.8912],"چهارباغ":[50.8481,35.8389],"شهرجدیدهشتگرد":[50.72678,35.99534],"طالقان":[50.76908,36.17449],"فردیس":[50.98483,35.7292],"کمال شهر":[50.87424,35.86187],"کوهسار":[50.7921,35.9627],"گرمدره":[51.06865,35.74803],"گلسار":[50.77139,35.91417],"ماهدشت":[50.811,35.7298],"محمدشهر":[50.9171,35.763],"مشکین دشت":[50.9421,35.751],"نظرآباد":[50.60607,35.95411],"هشتگرد":[50.6799,35.962]},"ایلام":{"ایلام":[46.4227,33.6374],"آبدانان":[47.4198,32.9926],"آسمان آباد":[46.4613,33.8531],"ارکواز":[46.5983,33.3828],"ایوان":[46.3097,33.8272],"بدره":[47.03708,33.30573],"بلاوه":[46.80361,33.66722],"پهله":[46.88439,33.00966],"توحید":[47.0679,33.7281],"چشمه شیرین":[47.15944,33.27306],"چوار":[46.2979,33.6953],"دره شهر":[47.3799,33.14447],"دلگشا":[46.5948,33.4057],"دهلران":[47.2679,32.6941],"زرنه":[46.1826,33.9285],"سراب باغ":[47.57381,32.89813],"سرابله":[46.56578,33.76772],"شباب":[46.6376,33.748],"صالح آباد":[46.188,33.4697],"لومار":[46.814,33.56522],"ماژین":[47.78934,32.95549],"مورموری":[47.6784,32.7262],"موسیان":[47.3767,32.521],"مهر":[46.461,33.437],"مهران":[46.1646,33.1222],"میمه":[46.9196,33.228]},"بوشهر":{"بوشهر":[50.83657,28.96887],"آب پخش":[51.07423,29.35862],"آباد":[51.25263,29.0247],"آبدان":[51.76815,28.0799],"امام حسن":[50.26307,29.84263],"انارستان":[52.06186,28.0307],"اهرم":[51.2746,28.8826],"بادوله":[51.50092,28.39683],"برازجان":[51.2188,29.2699],"بردخون":[51.4772,28.0624],"بردستان":[51.96076,27.87327],"بندردیر":[51.9378,27.8399],"بندردیلم":[50.159,30.0542],"بندرریگ":[50.62698,29.4879],"بندرکنگان":[52.0624,27.8341],"بندرگناوه":[50.517,29.5791],"بنک":[52.0274,27.871],"بوشکان":[51.69962,28.83121],"بهارستان":[52.35359,27.83163],"بیدخون":[52.66722,27.47885],"تنگ ارم":[51.5294,29.1545],"جم":[52.32518,27.82977],"چاه مبارک":[52.7904,27.3658],"چغادک":[51.0364,28.986],"خارک":[50.33056,29.26139],"خورموج":[51.38,28.6543],"دالکی":[51.2931,29.4294],"دلوار":[51.0697,28.7626],"دوراهک":[51.96059,27.94693],"ریز":[52.0725,28.0525],"سعد آباد":[51.1148,29.3845],"سیراف":[52.348,27.6649],"شبانکاره":[50.99524,29.47235],"شنبه":[51.7645,28.3953],"عالی شهر":[51.06571,28.93125],"عسلویه":[52.60782,27.47383],"کاکی":[51.52361,28.33861],"کلمه":[51.45952,28.9434],"نخل تقی":[52.58653,27.49752],"وحدتیه":[51.2306,29.48431]},"تهران":{"تهران":[51.42151,35.69439],"آبسرد":[52.15323,35.62293],"آبعلی":[51.96514,35.76322],"احمد آباد مستوفی":[51.21361,35.63444],"ارجمند":[52.51177,35.81499],"اسلامشهر":[51.23504,35.55222],"اندیشه":[51.27739,35.74708],"باغستان":[51.1346,35.6356],"باقرشهر":[51.4048,35.53164],"بومهن":[51.86884,35.72972],"پاکدشت":[51.6834,35.47854],"پردیس":[51.81222,35.74687],"پرند":[50.94692,35.47788],"پیشوا":[51.7267,35.308],"تجریش":[51.4256,35.8044],"جوادآباد":[51.67023,35.2133],"چهاردانگه":[51.3101,35.6067],"حسن آباد":[51.23498,35.36732],"دماوند":[52.06958,35.71842],"ری":[51.43997,35.59354],"رباطکریم":[51.0829,35.4846],"رودهن":[51.90587,35.73338],"شاهدشهر":[51.085,35.5729],"شریف آباد":[51.78456,35.42698],"شمشک":[51.49094,36.01136],"شهریار":[51.05775,35.65884],"صالحیه":[51.19139,35.50361],"صباشهر":[51.11392,35.58026],"صفادشت":[50.84828,35.69244],"فردوسیه":[51.0645,35.6011],"فرون اباد":[51.6232,35.5156],"فشم":[51.5266,35.9306],"فیروزکوه":[52.77062,35.75674],"قدس":[51.109,35.7214],"قرچک":[51.57757,35.42873],"قلعه نو":[51.5154,35.5125],"قیام دشت":[51.6505,35.5237],"کهریزک":[51.36052,35.51718],"کیلان":[52.16813,35.5503],"گلستان":[51.1819,35.5183],"لواسان":[51.64444,35.82159],"ملارد":[50.9767,35.6659],"نسیم شهر":[51.16332,35.56504],"نصیرشهر":[51.13836,35.49209],"وحیدیه":[51.03457,35.60709],"ورامین":[51.6457,35.3242]},"چهارمحال و بختیاری":{"شهرکرد":[50.8572,32.32612],"آلونی":[51.0605,31.55303],"اردل":[50.66231,31.99969],"باباحیدر":[50.46805,32.32932],"بازفت":[50.04222,32.21],"بروجن":[51.2873,31.96523],"بلداجی":[51.05147,31.93759],"بن":[50.74515,32.54037],"پردنجان":[50.599,32.25283],"جونقان":[50.6875,32.15145],"چلگرد":[50.12229,32.4672],"چلیچه":[50.62878,32.23107],"دستنا":[50.77051,32.05834],"دشتک":[50.45324,32.16295],"سامان":[50.91092,32.45014],"سرخون":[50.55012,31.75014],"سردشت":[50.84306,31.38361],"سفیددشت":[51.18226,32.13244],"سودجان":[50.39903,32.52186],"سورشجان":[50.67707,32.3164],"شلمزار":[50.81639,32.0465],"صمصامی":[50.27478,32.16731],"طاقانک":[50.83904,32.22392],"فارسان":[50.56095,32.25694],"فرادبنه":[51.2121,32.0084],"فرخ شهر":[50.9837,32.2732],"فیل اباد":[50.49722,32.30253],"کاج":[50.58286,32.05819],"کیان":[50.89202,32.28418],"گندمان":[51.15435,31.86553],"گوجان":[50.54189,32.24563],"گهرو":[50.88537,32.00319],"لردگان":[50.82672,31.51338],"مال خلیفه":[51.26026,31.2908],"منج":[50.62722,31.5375],"ناغان":[50.73176,31.93561],"نافچ":[50.78661,32.42447],"نقنه":[51.32933,31.93242],"وردنجان":[50.76828,32.47395],"هارونی":[50.56996,32.39166],"هفشجان":[50.79314,32.22662],"هوره":[50.85347,32.56055],"یان چشمه":[50.72643,32.66865]},"خراسان جنوبی":{"بیرجند":[59.22114,32.86628],"آبیز":[59.9625,33.69306],"آرین شهر":[59.2334,33.3319],"آیسک":[58.38236,33.88744],"ارسک":[57.3733,33.7015],"اسدیه":[60.0212,32.9142],"اسفدن":[59.77717,33.64574],"اسلامیه":[58.2204,34.04565],"بشرویه":[57.42885,33.86845],"حاجی آباد":[59.9934,33.60496],"خضری دشت بیاض":[58.8141,34.0217],"خوسف":[58.89002,32.78108],"درح":[60.4955,32.2879],"دیهوک":[57.51859,33.29399],"زهان":[59.8126,33.4227],"سرایان":[58.52166,33.86017],"سربیشه":[59.79821,32.57566],"سه قلعه":[58.3974,33.6672],"شوسف":[60.0099,31.8035],"طبس":[56.92491,33.59623],"طبس مسینا":[60.2222,32.8064],"عشق آباد":[56.92917,34.3675],"فردوس":[58.17222,34.0185],"قاین":[59.18439,33.72654],"قهستان":[59.7166,33.1495],"گزیک":[60.2266,33.0008],"محمدشهر":[59.01833,32.87583],"مود":[59.52342,32.70811],"نهبندان":[60.03648,31.54185],"نیمبلوک":[58.93054,33.91397]},"خراسان رضوی":{"مشهد":[59.60567,36.29807],"احمدابادصولت":[60.68972,35.11636],"انابد":[57.8097,35.2519],"باجگیران":[58.4183,37.6219],"باخرز":[60.3148,34.9942],"بار":[58.7162,36.4897],"بایک":[59.03785,35.37571],"بجستان":[58.1845,34.51639],"بردسکن":[57.97075,35.26218],"بیدخت":[58.75722,34.3471],"تایباد":[60.7756,34.74],"تربت جام":[60.6225,35.244],"تربت حیدریه":[59.21949,35.27401],"جغتای":[57.07284,36.63619],"جنگل":[59.2228,34.7033],"چاپشلو":[59.0767,37.35174],"چکنه":[58.5035,36.818],"چناران":[59.12123,36.64546],"حکم اباد":[57.6007,36.6312],"خرو":[58.2596,35.5109],"خلیل آباد":[58.28566,35.25395],"خواف":[60.14404,34.57232],"داورزن":[56.87547,36.35088],"درگز":[59.10809,37.44447],"درود":[59.1162,36.1387],"دولت آباد":[59.51972,35.28219],"رباط سنگ":[59.1938,35.5461],"رشتخوار":[59.62482,34.97512],"رضویه":[59.7698,36.2065],"روداب":[57.3114,36.0214],"ریواده":[57.11133,36.79243],"ریوش":[58.4587,35.4752],"سبزوار":[57.68191,36.2126],"سرخس":[61.1577,36.5449],"سفیدسنگ":[60.09491,35.65795],"سلامی":[59.97553,34.74384],"سلطان آباد":[58.03894,36.40352],"سمیع آباد":[60.90302,35.14643],"سنگان":[60.25798,34.39851],"شادمهر":[59.0367,35.1716],"شاندیز":[59.2986,36.3959],"ششتمد":[57.76673,35.95969],"شهراباد":[57.9357,35.1491],"شهرزو":[59.93417,36.74944],"صالح آباد":[61.0943,35.6872],"طرقبه":[59.3735,36.3104],"عشق آباد":[58.683,36.0434],"فرهادگرد":[59.7345,35.7665],"فریمان":[59.85006,35.70685],"فیروزه":[58.58586,36.28639],"فیض آباد":[58.78343,35.01891],"قاسم آباد":[59.8613,34.3584],"قدمگاه":[59.0597,36.1063],"قلندرآباد":[59.9499,35.5994],"قوچان":[58.50955,37.106],"کاخک":[58.64622,34.14804],"کاریز":[60.8242,34.8128],"کاشمر":[58.46558,35.23831],"کدکن":[58.8787,35.5856],"کلات":[59.76472,36.99532],"کندر":[58.15159,35.21191],"گلبهار":[59.19663,36.57255],"گلمکان":[59.15871,36.48128],"گناباد":[58.68365,34.35287],"لطف آباد":[59.34073,37.51796],"مزدآوند":[60.5292,36.1557],"مشکان":[58.14661,36.53325],"مشهد ثامن":[59.6157,36.288],"مشهدریزه":[60.505,34.7922],"ملک آباد":[59.5918,35.9991],"نشتیفان":[60.1778,34.4337],"نصرآباد":[60.31619,35.41798],"نقاب":[57.42146,36.70792],"نوخندان":[58.9893,37.5201],"نیشابور":[58.79575,36.21329],"نیل شهر":[60.7736,35.1225],"همت آباد":[59.66702,36.35264],"یونسی":[58.4373,34.8055]},"خراسان شمالی":{"بجنورد":[57.32903,37.47473],"آشخانه":[56.92125,37.5615],"آوا":[56.73361,37.48139],"اسفراین":[57.51009,37.07645],"ایور":[56.2592,36.9697],"پیش قلعه":[57.0016,37.6512],"تیتکانلو":[58.2885,37.2811],"جاجرم":[56.38005,36.95012],"چناران شهر":[57.53944,37.39972],"حصارگرمخان":[57.5119,37.5381],"درق":[56.2159,36.9746],"راز":[57.1114,37.9338],"زیارت":[57.89017,37.44386],"سنخواست":[56.85183,37.09916],"شوقان":[56.8868,37.3419],"شیروان":[57.92952,37.39669],"صفی آباد":[57.9281,36.6946],"غلامان":[57.14272,38.05739],"فاروج":[58.219,37.23121],"قاضی":[57.3161,37.8472],"قوشخانه":[58.21793,36.99695],"گرمه":[56.28942,36.987],"لوجلی":[57.8574,37.6069],"یکه سعود":[56.67583,38.17944]},"خوزستان":{"اهواز":[48.6842,31.31901],"آبادان":[48.3043,30.3392],"آبژدان":[49.45444,32.06556],"آزادی":[48.25056,32.40361],"آغاجاری":[49.8315,30.7006],"ابوحمیظه":[48.2202,31.52902],"اروندکنار":[48.511,29.9843],"الوان":[48.34156,31.87431],"الهایی":[48.59518,31.65373],"امیدیه":[49.70226,30.76277],"اندیمشک":[48.35368,32.4615],"ایذه":[49.86756,31.83027],"باغ ملک":[49.88558,31.52398],"بستان":[47.99118,31.71945],"بندرامام خمینی":[49.10288,30.43698],"بندرماهشهر":[49.18852,30.55655],"بهبهان":[50.2417,30.5959],"بیدروبه":[48.23722,32.76028],"ترکالکی":[48.84688,32.24367],"تشان":[50.20139,30.82917],"جایزان":[49.85292,30.87506],"جنت مکان":[48.81514,32.1847],"جولکی":[49.88616,30.82065],"چغامیش":[48.54568,32.20917],"چم گلک":[48.44249,32.44485],"چمران":[49.1635,30.708],"چویبده":[48.5538,30.2035],"حر":[48.39109,32.1449],"حسینیه":[48.2475,32.6827],"حمزه":[48.5791,32.3919],"حمیدیه":[48.4332,31.48285],"خرمشهر":[48.18428,30.44079],"خنافره":[48.63361,30.63278],"دارخوین":[48.42282,30.7445],"دزفول":[48.40581,32.38114],"دهدز":[50.28827,31.7096],"رامشیر":[49.40787,30.89315],"رامهرمز":[49.60351,31.27997],"رفیع":[47.8919,31.5962],"رود زرد ماشین":[49.7206,31.36876],"زاووت":[49.68889,32.40306],"زهره":[49.6841,30.4696],"سالند":[48.8342,32.4968],"سرداران":[48.7906,32.02095],"سردشت":[50.21889,30.32694],"سلطان آباد":[49.69861,31.04833],"سماله":[48.8587,32.1988],"سوسنگرد":[48.18958,31.5635],"سیاه منصور":[48.49556,32.33139],"شادگان":[48.66497,30.64924],"شاوور":[48.3044,32.0564],"شرافت":[48.7684,32.0877],"شمس آباد":[48.42913,32.29844],"شوش":[48.2436,32.1942],"شوشتر":[48.84843,32.04972],"شهر امام":[48.42596,32.22767],"شهیون":[48.58528,32.615],"شیبان":[48.7946,31.40794],"صالح شهر":[48.6722,32.212],"صفی آباد":[48.41865,32.26299],"صیدون":[50.0844,31.3674],"عنبر":[49.01278,32.265],"فتح المبین":[48.1841,32.3189],"قلعه تل":[49.8908,31.6307],"قلعه خواجه":[49.44526,32.20622],"کوت سیدنعیم":[48.38148,31.45798],"کوت عبداله":[48.65639,31.23917],"گتوند":[48.81315,32.24585],"گلگیر":[49.49776,31.76472],"گوریه":[48.7564,31.856],"لالی":[49.09324,32.32981],"مسجدسلیمان":[49.3039,31.9364],"مشراگه":[49.43749,31.00939],"مقاومت":[48.6321,31.3712],"ملاثانی":[48.88587,31.5847],"منصوریه":[50.3045,30.62942],"میانرود":[48.4403,32.15373],"میداود":[49.8175,31.37417],"مینوشهر":[48.22217,30.35225],"ویس":[48.87515,31.48595],"هفتگل":[49.52951,31.44686],"هندیجان":[49.7119,30.2363],"هویزه":[48.074,31.4619]},"زنجان":{"زنجان":[48.49628,36.67642],"آب بر":[48.95832,36.92627],"ابهر":[49.218,36.1468],"ارمغانخانه":[48.3732,36.9773],"چورزق":[48.7776,36.9982],"حلب":[48.0595,36.2953],"خرمدره":[49.19527,36.20777],"دندی":[47.6208,36.5542],"زرین آباد":[48.28158,36.42622],"زرین رود":[48.47848,35.75925],"سجاس":[48.54899,36.23914],"سلطانیه":[48.7941,36.4345],"سهرورد":[48.4416,36.0706],"صایین قلعه":[49.07453,36.30371],"قیدار":[48.5911,36.1227],"کرسف":[48.5075,36.04556],"گرماب":[48.1962,35.8479],"ماه نشان":[47.6725,36.7444],"نوربهار":[48.79389,35.93694],"نیک پی":[48.17826,36.8505],"هیدج":[49.13261,36.2563]},"سمنان":{"سمنان":[53.39205,35.57691],"آرادان":[52.49422,35.24941],"امیریه":[54.13996,36.02784],"ایوانکی":[52.0699,35.3442],"بسطام":[54.99959,36.48534],"بیارجمند":[55.8099,36.079],"دامغان":[54.34292,36.1679],"درجزین":[53.338,35.6539],"دیباج":[54.2237,36.42695],"رودیان":[55.00278,36.35083],"سرخه":[53.214,35.4633],"شاهرود":[54.97628,36.41819],"شهمیرزاد":[53.328,35.7735],"کلاته":[54.14487,36.35654],"کلاته خیج":[55.2969,36.6737],"کهن آباد":[52.52139,35.2223],"گرمسار":[52.34085,35.21824],"مجن":[54.6484,36.4797],"مهدی شهر":[53.35394,35.71071],"میامی":[55.65018,36.41092]},"سیستان و بلوچستان":{"زاهدان":[60.8629,29.4963],"آشار":[61.6705,26.679],"ادیمی":[61.41189,31.11144],"اسپکه":[60.1731,26.84004],"ایرانشهر":[60.68476,27.20245],"بزمان":[60.18059,27.85637],"بمپور":[60.45594,27.19439],"بنت":[59.51825,26.29317],"بنجار":[61.5684,31.0429],"پارود":[61.2902,26.3698],"پلان":[61.10252,25.59425],"پیشین":[61.75403,26.07937],"جالق":[62.7034,27.6012],"چابهار":[60.643,25.2919],"چگرد":[59.11472,27.08806],"خاش":[61.21582,28.22107],"دوست محمد":[61.7925,31.1447],"ده رییس":[61.02833,27.67126],"راسک":[61.39901,26.23682],"ریگ ملک":[61.69667,28.75444],"زابل":[61.4949,31.0306],"زرآباد":[59.40417,25.59639],"زهک":[61.6804,30.894],"ساربوک":[60.5964,26.1933],"سراوان":[62.33096,27.37089],"سرباز":[61.25787,26.63228],"سوران":[61.9965,27.2855],"سیرکان":[62.6405,26.8288],"شهرک سرجنگل":[60.405,28.88306],"شهرک علی اکبر":[61.32836,30.93912],"فنوج":[59.64144,26.57527],"قرقری":[61.715,31.2675],"قصرقند":[60.73932,26.23244],"کتیج":[59.13503,26.72329],"کنارک":[60.3995,25.3604],"گشت":[61.95492,27.78749],"گلمورتی":[59.44656,27.48232],"محمدآباد":[61.5034,30.9912],"محمدان":[60.56361,27.20167],"محمدی":[62.4012,27.3312],"مهرستان":[61.67445,27.131],"میرجاوه":[61.44959,29.0148],"نصرت آباد":[59.98055,29.85895],"نگور":[61.13834,25.38882],"نوک آباد":[60.7595,28.5397],"نیک شهر":[60.2143,26.2258],"هیدوچ":[62.11779,27.00048]},"فارس":{"شیراز":[52.53113,29.61031],"آباده":[53.17276,28.83168],"آباده طشک":[53.7275,29.81083],"ارد":[53.62702,27.7278],"اردکان":[51.98491,30.25961],"ارسنجان":[53.3085,29.9124],"استهبان":[54.0421,29.1266],"اسیر":[52.6653,27.72355],"اشکنان":[53.6082,27.2293],"افزر":[52.96679,28.34682],"اقلید":[52.69701,30.89885],"امام شهر":[53.15325,28.44684],"اوز":[54.00417,27.7622],"اهل":[53.6588,27.2112],"ایج":[54.2459,29.0214],"ایزدخواست":[52.12799,31.51966],"باب انار":[53.21667,28.9752],"بابامنیر":[51.20614,30.07194],"بالاده":[53.5799,27.4023],"بنارویه":[54.0468,28.0833],"بوانات":[53.651,30.4551],"بهمن":[52.48373,31.19334],"بیرم":[53.51413,27.43203],"بیضا":[52.3584,30.0084],"جنت شهر":[54.68495,28.65449],"جویم":[53.98112,28.2548],"جهرم":[53.5605,28.5],"چاه ورز":[53.4363,27.4311],"حاجی آباد":[54.42335,28.35735],"حسامی":[53.8738,29.9694],"حسن اباد":[52.4553,30.5206],"خانه زنیان":[52.1484,29.6715],"خانیمن":[52.24327,30.349],"خاوران":[53.3148,28.9378],"خرامه":[53.31199,29.49896],"خشت":[53.4352,27.2346],"خنج":[53.4344,27.8913],"خور":[54.34392,27.6461],"خوزی":[52.9727,27.4476],"خومه زار":[51.57786,30.00909],"داراب":[54.54065,28.75171],"داریان":[52.9223,29.5601],"دبیران":[54.1884,28.4064],"دژکرد":[51.95906,30.72077],"دوبرجی":[55.1927,28.3068],"دوزه":[52.96136,28.7014],"دهرم":[52.30339,28.49105],"رامجرد":[52.5926,30.0751],"رستاق":[55.07778,28.44667],"رونیز":[53.7687,29.192],"زاهدشهر":[53.80216,28.75001],"زرقان":[52.71891,29.77237],"سده":[52.1742,30.7101],"سروستان":[53.2203,29.2735],"سعادت شهر":[53.13464,30.07921],"سلطان شهر":[53.23444,29.62833],"سورمق":[52.8398,31.0339],"سیدان":[53.00581,30.00399],"ششده":[53.99583,28.95],"شهرپیر":[54.33473,28.31043],"شهرصدرا":[52.50215,29.79972],"صغاد":[52.51802,31.19295],"صفاشهر":[53.1954,30.6131],"طسوج":[52.69946,29.26691],"علامرودشت":[52.99789,27.62469],"عماد شهر":[53.8612,27.4475],"فدامی":[55.1336,28.2155],"فراشبند":[52.09452,28.86012],"فسا":[53.6482,28.9383],"فیروزآباد":[52.57151,28.84459],"قادراباد":[53.26569,30.2778],"قایمیه":[51.5879,29.85176],"قره بلاغ":[54.13111,28.90306],"قطب آباد":[53.63835,28.64124],"قطرویه":[54.7027,29.1461],"قیر":[53.0346,28.4825],"کارزین (فتح آباد)":[53.10635,28.40977],"کازرون":[51.6535,29.61919],"کامفیروز":[52.1933,30.3223],"کره ای":[51.3789,29.5939],"کنارتخته":[51.3961,29.5328],"کوار":[52.69043,29.20505],"کوپن":[51.29111,30.33583],"کوهنجان":[52.95894,29.2303],"گراش":[54.13586,27.66966],"گله دار":[52.6575,27.6595],"لار":[54.34172,27.68336],"لامرد":[53.179,27.334],"لپویی":[52.65291,29.80046],"لطیفی":[54.3872,27.6901],"مادرسلیمان":[53.17451,30.19091],"مبارک آباددیز":[53.32861,28.35889],"محمله":[53.07092,27.78445],"مرودشت":[52.80258,29.87407],"مزایجان":[54.65352,28.0559],"مشکان":[54.3343,29.4765],"مصیری":[51.52158,30.24493],"مهر":[52.88157,27.5521],"میانشهر":[53.85763,28.7175],"میمند":[52.75023,28.86907],"نوبندگان":[53.8259,28.8546],"نوجین":[52.01314,29.12351],"نودان":[51.6936,29.8019],"نورآباد":[51.52174,30.11405],"نی ریز":[54.3278,29.1988],"وراوی":[53.0542,27.466],"هماشهر":[52.0865,30.1189]},"قزوین":{"قزوین":[50.0041,36.26877],"آبگرم":[49.2849,35.7573],"آبیک":[50.53101,36.03993],"آوج":[49.22313,35.57959],"ارداق":[49.82412,36.05273],"اسفرورین":[49.74908,35.93451],"اقبالیه":[49.92499,36.23081],"الوند":[50.0643,36.1893],"بویین زهرا":[50.0578,35.7669],"بیدستان":[50.12362,36.23097],"تاکستان":[49.69571,36.07057],"خاکعلی":[50.1759,36.1285],"خرمدشت":[49.51525,35.92653],"دانسفهان":[49.74315,35.81151],"رازمیان":[50.2117,36.5411],"سگزآباد":[49.93691,35.77326],"سیردان":[49.1917,36.6466],"شال":[49.76906,35.89814],"شریفیه":[50.14999,36.21167],"ضیاآباد":[49.44638,35.99325],"کوهین":[49.66259,36.37097],"محمدیه":[50.18247,36.22374],"محمودآبادنمونه":[49.9014,36.28967],"معلم کلایه":[50.4753,36.4517],"نرجه":[49.62519,35.99121]},"قم":{"قم":[50.8764,34.6401],"جعفریه":[50.5169,34.7747],"دستجرد":[50.2473,34.5504],"سلفچگان":[50.45922,34.47752],"قنوات":[51.02563,34.61331],"کهک":[50.8643,34.3938]},"کردستان":{"سنندج":[46.99883,35.31495],"آرمرده":[45.796,35.9324],"اورامان تخت":[46.2624,35.2526],"بابارشانی":[47.7985,35.6794],"بانه":[45.8853,35.9975],"برده رشه":[46.09472,35.59417],"بلبان آباد":[47.321,35.1406],"بویین سفلی":[45.9348,35.9383],"بیجار":[47.60506,35.8668],"پیرتاج":[48.11984,35.7717],"توپ آغاج":[47.82448,36.04949],"چناره":[46.572,36.1443],"حسین آباد":[47.12583,35.54889],"دزج":[47.9662,35.0641],"دلبران":[47.9859,35.2461],"دهگلان":[47.4184,35.278],"دیواندره":[47.0239,35.9139],"زرینه":[46.9193,36.0607],"سروآباد":[46.3669,35.3126],"سریش آباد":[47.7789,35.2478],"سقز":[46.2735,36.24992],"سنته":[46.55341,36.17077],"شویشه":[46.6765,35.3571],"صاحب":[46.4609,36.2025],"قروه":[47.80564,35.1664],"کامیاران":[46.93682,34.79535],"کانی دینار":[46.2081,35.4644],"کانی سور":[45.7481,36.0583],"مریوان":[46.18298,35.51829],"موچش":[47.15235,35.05726],"هزارکانیان":[46.81193,35.76801],"یاسوکند":[47.74635,36.2838]},"کرمان":{"کرمان":[57.07879,30.28321],"اختیارآباد":[56.92033,30.32683],"ارزوییه":[56.35994,28.45318],"امین شهر":[55.3413,30.842],"انار":[55.27025,30.87066],"اندوهجرد":[57.7514,30.2315],"باغین":[56.80311,30.18164],"بافت":[56.6022,29.2331],"بردسیر":[56.57433,29.92266],"بروات":[58.4046,29.0663],"بزنجان":[56.6969,29.25525],"بلورد":[56.0486,29.4198],"بلوک":[57.5129,28.2313],"بم":[58.357,29.106],"بهرمان":[55.7289,30.9035],"پاریز":[55.74964,29.87214],"جبالبارز":[57.8852,28.9071],"جوپار":[57.1108,30.0603],"جوزم":[55.0329,30.5168],"جیرفت":[57.74056,28.67806],"چاه دادخدا":[58.2625,27.28556],"چترود":[56.91038,30.60388],"خاتون اباد":[55.421,30.008],"خانوک":[56.7759,30.7174],"خواجو شهر":[55.83222,29.27194],"خورسند":[55.0863,30.1558],"درب بهشت":[57.33216,29.2359],"دشتکار":[56.663,29.9073],"دوساری":[57.9424,28.4292],"دهج":[54.8777,30.6908],"رابر":[56.9131,29.2912],"راور":[56.80545,31.26562],"راین":[57.4386,29.5977],"رفسنجان":[55.9939,30.4067],"رودبار":[57.9961,28.02899],"ریحان":[56.74389,31.09694],"زرند":[56.56399,30.81271],"زنگی آباد":[56.9172,30.4102],"زهکلوت":[58.5876,27.79245],"زیدآباد":[55.53697,29.59995],"سیرجان":[55.6809,29.45137],"شهداد":[57.7067,30.41739],"شهربابک":[55.1186,30.1165],"صفاییه":[55.8105,30.8265],"عنبرآباد":[57.848,28.4759],"فاریاب":[57.23181,28.0987],"فهرج":[58.885,28.9502],"قلعه گنج":[57.8811,27.5236],"کاظم آباد":[56.84509,30.56659],"کشکوییه":[55.6424,30.5263],"کوهبنان":[56.28255,31.41029],"کهنوج":[57.69983,27.94034],"کیانشهر":[56.3803,31.1555],"گلباف":[57.7305,29.885],"گلزار":[57.0373,29.7111],"گنبکی":[58.86583,28.71889],"لاله زار":[56.81831,29.52154],"ماهان":[57.29198,30.05943],"محمدآباد":[56.3368,28.4236],"محی آباد":[57.16918,30.08371],"مردهک":[58.1587,28.3517],"مس سرچشمه":[55.79611,29.99699],"منوجان":[57.49722,27.39893],"نجف شهر":[55.7203,29.3897],"نرماشیر":[58.69773,28.95216],"نظام شهر":[58.5497,28.9163],"نگار":[56.8004,29.8575],"نودژ":[57.4575,27.5267],"هجدک":[57.004,30.7594],"هماشهر":[55.8198,29.6491],"هنزا":[57.18961,29.30128],"یزدان شهر":[56.3616,30.8629]},"کرمانشاه":{"کرمانشاه":[47.065,34.31417],"ازگله":[45.8433,34.8324],"اسلام آبادغرب":[46.52988,34.1089],"بانوره":[46.36,34.97056],"باینگان":[46.2709,34.9813],"بیستون":[47.4448,34.3996],"پاوه":[46.3565,35.0434],"تازه آباد":[46.8181,33.8648],"جوانرود":[46.4913,34.8067],"حمیل":[46.7737,33.9376],"رباط":[46.80316,34.26923],"روانسر":[46.6533,34.7153],"ریجاب":[45.98817,34.46982],"سرپل ذهاب":[45.86264,34.46109],"سرمست":[46.329,34.0266],"سطر":[47.4613,34.8127],"سنقر":[47.59945,34.78187],"سومار":[45.6388,33.8862],"شاهو":[46.46167,34.93556],"شروینه":[46.35833,34.82778],"صحنه":[47.6908,34.4813],"قصرشیرین":[45.5791,34.5156],"قلعه":[46.89646,34.73507],"کرند":[46.2423,34.2842],"کنگاور":[47.9653,34.5043],"کوزران":[46.599,34.4965],"گودین":[48.07935,34.50717],"گهواره":[46.4172,34.3441],"گیلانغرب":[45.9203,34.1421],"میان راهان":[47.442,34.5843],"نودشه":[46.2544,35.1808],"نوسود":[46.20413,35.16212],"هرسین":[47.5861,34.2721],"هلشی":[47.0895,34.1105]},"کهگیلویه و بویراحمد":{"یاسوج":[51.58796,30.66824],"باشت":[51.15735,30.361],"بوستان":[51.20175,30.3252],"پاتاوه":[51.26867,30.95483],"چرام":[50.74522,30.75561],"چیتاب":[51.32658,30.79394],"دوگنبدان":[50.7912,30.3645],"دهدشت":[50.56508,30.79337],"دیشموک":[50.4011,31.29844],"سرفاریاب":[50.85243,30.80433],"سوق":[50.45651,30.86086],"سی سخت":[51.4559,30.86393],"قلعه رییسی":[50.4413,31.19053],"گراب سفلی":[50.89831,30.9426],"لنده":[50.4206,30.98215],"لیکک":[50.0931,30.8949],"مادوان":[51.54131,30.71525],"مارگون":[51.08253,30.99237]},"گلستان":{"گرگان":[54.44391,36.8427],"آزادشهر":[55.17222,37.08641],"آق قلا":[54.45504,37.0139],"انبارآلوم":[54.61968,37.1331],"اینچه برون":[54.7183,37.4553],"بندرترکمن":[54.07195,36.90124],"بندرگز":[53.94798,36.77409],"تاتارعلیا":[55.04804,37.11111],"جلین":[54.53792,36.85425],"خان ببین":[54.98772,37.01225],"دلند":[55.0492,37.0355],"دوزین":[55.57906,37.12614],"رامیان":[55.14123,37.01598],"سرخنکلاته":[54.56875,36.89149],"سنگدوین":[54.85658,36.99745],"سیمین شهر":[54.23004,37.01422],"صادق اباد":[55.67449,37.37584],"علی اباد":[54.86737,36.91011],"فاضل آباد":[54.74963,36.89802],"فراغی":[55.59417,37.52833],"قرق":[54.71254,36.88998],"کردکوی":[54.11214,36.79307],"کلاله":[55.493,37.37899],"گالیکش":[55.43394,37.27259],"گلیداغ":[55.9448,37.64115],"گمیش تپه":[54.07654,37.0718],"گنبدکاووس":[55.16721,37.25004],"مراوه":[55.95492,37.90428],"مزرعه":[54.85626,36.95426],"مینودشت":[55.37211,37.23015],"نگین شهر":[55.16441,37.13886],"نوده خاندوز":[55.2625,37.07628],"نوکنده":[53.90899,36.73743]},"گیلان":{"رشت":[49.58862,37.27611],"آستارا":[48.86994,38.43084],"آستانه اشرفیه":[49.94325,37.26318],"احمدسرگوراب":[49.36521,37.1306],"اسالم":[48.95333,37.73312],"اطاقور":[50.11378,37.10932],"املش":[50.18709,37.0966],"بازار جمعه":[49.11934,37.40524],"بره سر":[49.752,36.7791],"بندرانزلی":[49.45785,37.47318],"پره سر":[49.07127,37.60041],"توتکابن":[49.52739,36.89316],"جیرنده":[49.79176,36.70008],"چابکسر":[50.5701,36.97372],"چاف و چمخاله":[50.25444,37.22944],"چوبر":[49.41886,37.09045],"حویق":[48.89133,38.14834],"خشکبیجار":[49.75842,37.37389],"خمام":[49.65846,37.39016],"دیلمان":[49.90568,36.88887],"رانکوه":[50.237,37.049],"رحیم آباد":[50.32647,37.03247],"رستم آباد":[49.49748,36.90222],"رضوانشهر":[49.13736,37.54947],"رودبار":[49.41486,36.80905],"رودبنه":[50.00772,37.25626],"رودسر":[50.29174,37.13696],"سنگر":[49.69378,37.17938],"سیاهکل":[49.87136,37.15328],"شفت":[49.3998,37.1702],"شلمان":[50.21464,37.1551],"صومعه سرا":[49.31504,37.30134],"فومن":[49.3125,37.224],"کلاچای":[50.39642,37.07961],"کوچصفهان":[49.77169,37.27818],"کومله":[50.17357,37.15495],"کیاشهر":[49.94692,37.42047],"گوراب زرمیخ":[49.23756,37.29325],"لاهیجان":[50.00919,37.20416],"لشت نشاء":[49.86108,37.36124],"لنگرود":[50.15263,37.19548],"لوشان":[49.51282,36.62981],"لولمان":[49.81628,37.25564],"لوندویل":[48.87244,38.30954],"لیسار":[48.90811,37.95646],"ماسال":[49.1329,37.3631],"ماسوله":[48.98982,37.15497],"ماکلوان":[49.1887,37.1894],"مرجقل":[49.3764,37.2761],"منجیل":[49.40082,36.74445],"واجارگاه":[50.40571,37.03876],"هشتپر (تالش)":[48.90521,37.79658]},"لرستان":{"خرم‌آباد":[48.35583,33.48778],"ازنا":[49.45646,33.45643],"اشترینان":[48.64307,34.01674],"الشتر":[48.26258,33.86419],"الیگودرز":[49.69179,33.404],"بروجرد":[48.7516,33.8973],"بیران شهر":[48.55917,33.6475],"پلدختر":[47.71014,33.15249],"چالانچولان":[48.9071,33.6652],"چقابل":[47.50979,33.28175],"چمن سلطان":[49.89309,33.28813],"درب گنبد":[47.1514,33.6894],"دورود":[49.0616,33.49218],"زاغه":[48.706,33.4999],"سپیددشت":[48.88282,33.2184],"سراب دوره":[48.0221,33.5639],"شاهپوراباد":[49.70222,33.24833],"شول آباد":[49.1907,33.1854],"فیروزآباد":[48.0896,33.9065],"کوهدشت":[47.60999,33.53335],"کوهنانی":[47.3273,33.40259],"گراب":[47.23625,33.47381],"معمولان":[47.9596,33.3793],"مومن آباد":[48.2223,33.835],"نورآباد":[47.9725,34.0734],"ویسیان":[48.0304,33.4866],"هفت چشمه":[47.7687,33.8109]},"مازندران":{"ساری":[53.06009,36.56332],"آلاشت":[52.83713,36.06676],"آمل":[52.35072,36.46961],"ارطه":[52.95056,36.49093],"امامزاده عبدالله":[52.30892,36.4061],"امیرکلا":[52.6658,36.59673],"ایزدشهر":[52.1352,36.5988],"بابکان":[52.45438,36.45631],"بابل":[52.6786,36.55102],"بابلسر":[52.65011,36.69929],"بلده":[51.80817,36.2006],"بهشهر":[53.55262,36.69235],"بهنمیر":[52.76171,36.66822],"پایین هولار":[53.13489,36.42958],"پل سفید":[53.05531,36.11787],"پول":[51.59376,36.39511],"تنکابن":[50.87376,36.81626],"جویبار":[52.91206,36.64088],"چالوس":[51.4204,36.655],"چمستان":[52.11835,36.47822],"خرم آباد":[50.87224,36.78265],"خلیل شهر":[53.6402,36.7013],"خوش رودپی":[52.5636,36.3602],"دابودشت":[52.45056,36.47982],"رامسر":[50.64802,36.91796],"رستمکلا":[53.42859,36.67784],"رویان":[51.96305,36.56892],"رینه":[52.17003,35.8818],"زرگرمحله":[52.5902,36.5832],"زیرآب":[52.97348,36.1797],"سرخرود":[52.4492,36.6713],"سلمان شهر":[51.1957,36.70338],"سورک":[53.20762,36.59488],"شیرگاه":[52.89021,36.2987],"شیرود":[50.80322,36.85035],"طبقده":[53.20371,36.76125],"عباس اباد":[51.10574,36.72769],"فرح آباد":[53.11076,36.79064],"فریدونکنار":[52.51917,36.68489],"فریم":[53.2654,36.1758],"قایم شهر":[52.88694,36.48216],"کتالم وسادات شهر":[50.7112,36.8812],"کجور":[51.7286,36.384],"کلارآباد":[51.25597,36.6998],"کلاردشت":[51.17343,36.51094],"کوهی خیل":[52.91333,36.68916],"کیاسر":[53.54101,36.2381],"کیاکلا":[52.81253,36.58028],"گتاب":[52.6579,36.4317],"گزنک":[52.22517,35.90364],"گلوگاه":[53.80888,36.72734],"محمودآباد":[52.26286,36.63191],"مرزن آباد":[51.30023,36.45249],"مرزیکلا":[52.73439,36.36512],"نشتارود":[51.02362,36.7509],"نکا":[53.29905,36.65079],"نور":[52.0153,36.57168],"نوشهر":[51.49621,36.64852],"هادی شهر":[52.63,36.64056],"هچیرود":[51.34433,36.68483],"گلوگاه (بابل)":[52.62583,36.30778]},"مرکزی":{"اراک":[49.69809,34.09493],"آستانه":[49.35229,33.88346],"آشتیان":[50.00608,34.52298],"آوه":[50.42317,34.79231],"پرندک":[50.68209,35.36183],"تفرش":[50.01601,34.69307],"تلخاب":[49.64989,34.71265],"توره":[49.28836,34.04468],"جاورسیان":[49.3234,34.2571],"خشکرود":[50.3341,35.3986],"خمین":[50.08003,33.63889],"خنجین":[49.53208,34.75638],"خنداب":[49.1841,34.3928],"داودآباد":[49.8556,34.29394],"دلیجان":[50.6838,33.9905],"رازقان":[49.95336,35.3296],"زاویه":[50.56764,35.38133],"ساروق":[49.50417,34.41167],"ساوه":[50.3566,35.0213],"شازند":[49.40629,33.93132],"شهباز":[49.53193,33.87938],"غرق آباد":[49.83181,35.10862],"فرمهین":[49.68437,34.50383],"قورچی باشی":[49.87753,33.67544],"کارچان":[49.93321,34.09961],"کمیجان":[49.32653,34.72142],"مامونیه":[50.49934,35.30454],"محلات":[50.45317,33.91108],"مهاجران":[49.43498,34.05042],"میلاجرد":[49.20798,34.62206],"نراق":[50.8379,34.0111],"نوبران":[49.70908,35.12929],"نیمور":[50.5728,33.8871],"هندودر":[49.23115,33.77952]},"هرمزگان":{"بندرعباس":[56.2808,27.1865],"ابوموسی":[55.0306,25.8778],"بالاشهر":[57.34917,27.21194],"بستک":[54.36676,27.19908],"بندرجاسک":[57.78167,25.65306],"بندرلنگه":[54.88382,26.56207],"بندزرک":[56.9762,27.0666],"بیکاء":[57.17818,27.35463],"پارسیان":[53.0351,27.2082],"پل":[55.73833,27.00833],"تازیان پایین":[56.1532,27.2918],"تخت":[56.63979,27.49885],"تیرور":[56.9558,27.3401],"جناح":[54.28398,27.02016],"چارک":[54.27483,26.73049],"حاجی اباد":[55.9017,28.3091],"خمیر":[55.5855,26.9519],"درگهان":[56.06278,26.96316],"دشتی":[53.0047,27.178],"دهبارز":[57.19198,27.44194],"رویدر":[55.4191,27.4646],"زیارتعلی":[57.22613,27.74295],"سردشت":[57.90271,26.45574],"سرگز":[56.6628,27.9399],"سندرک":[57.4254,26.8371],"سوزا":[56.063,26.7807],"سیریک":[57.10331,26.51424],"فارغان":[56.2532,28.0095],"فین":[55.8953,27.631],"قشم":[56.2691,26.9492],"قلعه قاضی":[56.545,27.4456],"کنگ":[54.93694,26.59775],"کوشکنار":[52.8668,27.2512],"کوهستک":[57.0267,26.8021],"کیش":[54.01944,26.55778],"گروک":[57.09361,26.58824],"گوهران":[57.8966,26.595],"لمزان":[54.89056,27.04303],"لیردف":[58.86532,25.63795],"میناب":[57.08716,27.13104],"هرمز":[56.4529,27.095],"هشتبندی":[57.4498,27.1581]},"همدان":{"همدان":[48.51456,34.79922],"آجین":[47.92487,34.73641],"ازندریان":[48.6909,34.5044],"اسدآباد":[48.12012,34.78241],"اسلام شهر آق گل":[48.98944,34.55722],"برزول":[48.2601,34.2128],"بهار":[48.4414,34.9072],"تویسرکان":[48.44353,34.551],"جورقان":[48.55444,34.8849],"جوکار":[48.68542,34.43259],"دمق":[48.8235,35.4431],"رزن":[49.0334,35.38625],"زنگنه":[49.0103,34.1553],"سامن":[48.70513,34.20885],"سرکان":[48.4509,34.6022],"شیرین سو":[48.4515,35.4926],"صالح آباد":[48.3427,34.9237],"فامنین":[48.97336,35.11593],"فرسفج":[48.286,34.4866],"فیروزان":[48.11538,34.36078],"قروه درجزین":[49.0992,35.3071],"قهاوند":[49.0033,34.8595],"کبودرآهنگ":[48.72341,35.20924],"کرفس":[49.29875,35.36319],"گل تپه":[48.20595,35.21904],"گیان":[48.2446,34.1772],"لالجین":[48.4758,34.9746],"مریانج":[48.4593,34.831],"ملایر":[48.82166,34.30158],"مهاجران":[48.61632,35.07624],"نهاوند":[48.37446,34.19088]},"یزد":{"یزد":[54.3675,31.89722],"ابرکوه":[53.2824,31.1289],"احمدآباد":[53.9922,32.3577],"اردکان":[54.01747,32.31001],"اشکذر":[54.20852,31.99679],"بافق":[55.40249,31.6035],"بفروییه":[53.9939,32.2779],"بهاباد":[56.02348,31.87268],"تفت":[54.20278,31.74384],"حمیدیا":[54.3937,31.8254],"خضرآباد":[53.9524,31.866],"زارچ":[54.23194,31.99111],"شاهدیه":[54.2828,31.9422],"عقدا":[53.6297,32.4409],"مروست":[54.21167,30.47833],"مهردشت":[53.3488,31.0245],"مهریز":[54.4428,31.58428],"میبد":[54.01658,32.25014],"ندوشن":[53.5494,32.0282],"نیر":[54.126,31.4846],"هرات":[54.37294,30.05407]}}
        badge.innerHTML='<b></b>'
        const townSelect=$('#atlas .town'),chooser=$('#kgPicker'),filter=$('#kgFind'),list=$('#kgTowns')
        const cityPoints={},bounds={}
        let town=regions[select.value][0],mode='world',visibleCities=[],labels=[],markerTravel,previousCity=null
        const hasCity=n=>!/^تبریز[1-4]-$/.test(n)
        for(const [region,rows] of Object.entries(centres)){
            const towns=Object.entries(rows).filter(([n])=>hasCity(n)).map(([n,[x,y]])=>({n,x,y,v:vec(x,y)}))
            cityPoints[region]=towns
            const xy=iran[region][2]
            let west=180,east=-180,south=90,north=-90
            function include(x,y){west=Math.min(west,x);east=Math.max(east,x);south=Math.min(south,y);north=Math.max(north,y)}
            for(const path of xy)for(let k=0;k<path.length;k+=2)include(path[k]/1000,path[k+1]/1000)
            towns.forEach(t=>include(t.x,t.y))
            const x=(west+east)/2,y=(south+north)/2
            bounds[region]={x,y,dx:(east-west)*rad*cos(y*rad),dy:(north-south)*rad}
        }
        function provinceFrame(){
            const b=bounds[selected]
            return [b.x,b.y,Math.min(140,w*.79/(baseRadius()*b.dx),h*.74/(baseRadius()*b.dy))]
        }
        function currentCity(){return centres[selected][town]}
        function visitRegion(){
            mode='region'
            stage.classList.remove('kg-city-mode')
            $('#kgCityMapUI').hidden=true
            chooser.hidden=false
            filter.value=''
            fillCities()
            fly(...provinceFrame(),780)
        }
        function fillCities(){
            const q=normalize(filter.value).replaceAll('آ','ا')
            const matches=cityPoints[selected].filter(t=>normalize(t.n).replaceAll('آ','ا').includes(q))
            list.innerHTML=matches.map(t=>`<button type="button" data-locality="${esc(t.n)}" aria-pressed="${t.n===town}">${esc(t.n)}</button>`).join('')||'<small>شهری با این نام پیدا نشد.</small>'
            $('#kgCount').textContent=selected+' · '+fa(matches.length)+' شهر'
            list.scrollTop=0
            const item=list.querySelector('[aria-pressed=true]')
            if(item)list.scrollTop=Math.max(0,item.offsetTop-list.clientHeight/2)
        }
        function selectTown(name){
            townSelect.value=name
            townSelect.dispatchEvent(new Event('change',{bubbles:true}))
        }
        filter.oninput=fillCities
        filter.onkeydown=e=>{
            if(e.key==='Enter'){e.preventDefault();list.querySelector('button')?.click()}
        }
        list.onclick=e=>{const b=e.target.closest('button');if(b)selectTown(b.dataset.locality)}
        $('#kgRegion').onclick=visitRegion
        function ensureLeaflet(){
            if(window.L)return Promise.resolve(window.L)
            if(leafletPromise)return leafletPromise
            leafletPromise=new Promise((resolve,reject)=>{
                if(!document.querySelector('link[data-kaavina-leaflet]')){
                    const link=document.createElement('link');link.rel='stylesheet';link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';link.dataset.kaavinaLeaflet='1';document.head.appendChild(link)
                }
                const script=document.createElement('script')
                script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
                script.async=true
                script.onload=()=>window.L?resolve(window.L):reject(new Error('Leaflet did not initialize'))
                script.onerror=()=>reject(new Error('Leaflet CDN unavailable'))
                document.head.appendChild(script)
            })
            return leafletPromise
        }
        function cityBusinesses(pos){
            const region=places[pos]?.[0],name=places[pos]?.[1],center=centres[region]?.[name]
            if(!center)return []
            const groupIds=[...new Set(services.map(s=>s.g))]
            return groupIds.map((group,index)=>{
                const cat=services.findIndex(s=>s.g===group)
                if(cat<0)return null
                const service=services[cat]
                return listFor(cat,pos).slice(0,2).map((item,slot)=>{
                    const point=mapPointForBusiness(item,center,index*2+slot)
                    return {...item,mapLat:point.lat,mapLng:point.lng,mapAccuracy:point.accuracy,mapGroup:group,mapCategory:service.name,mapCategoryGroup:service.group,mapIcon:service.icon}
                })
            }).flat().filter(Boolean)
        }
        function mapBusinessPopup(item){
            const glyph=mapCategoryGlyph(item.mapIcon),approx=item.mapAccuracy!=='exact'||item.demo
            return `<article class="kg-map-business-card">
                <div class="kg-map-business-top"><span class="kg-map-business-icon">${glyph}</span><div><small>${esc(item.mapCategoryGroup||'کسب‌وکار محلی')}</small><b>${esc(item.n)}</b></div></div>
                <div class="kg-map-business-meta"><strong>★ ${fa(item.r||0)}</strong><span>${fa(item.v||0)} نظر</span><span>${esc(hours(item)[0])}</span></div>
                <p>${ico('map-pin')}${esc(item.city+'، '+item.z)}</p>
                ${approx?'<small class="kg-map-approx">نمونه نمایشی · نشانگر نزدیک مرکز شهر</small>':'<small class="kg-map-exact">موقعیت ثبت‌شده کسب‌وکار</small>'}
                <div class="kg-map-business-actions"><a href="${url('business',item.i)}">مشاهده پروفایل</a><a href="${url('booking',item.i)}">درخواست نوبت</a></div>
            </article>`
        }
        function renderCityMapMarkers(){
            if(!cityMap||!cityMarkerLayer)return
            cityMarkerLayer.clearLayers()
            const selectedGroup=$('#kgBizCategory')?.value||''
            const items=cityMapItems.filter(item=>!selectedGroup||String(item.mapCategoryGroup)===selectedGroup)
            const colors=['#0f766e','#b45309','#6d4acb','#2563a6','#be496f','#537d35','#a14d29','#475569']
            items.forEach(item=>{
                const glyph=mapCategoryGlyph(item.mapIcon),color=colors[Math.abs(item.mapGroup)%colors.length]
                const icon=window.L.divIcon({className:'kg-business-map-marker',html:`<span class="kg-map-marker-pin" style="--kg-marker-color:${color}"><b>${glyph}</b></span>`,iconSize:[42,48],iconAnchor:[21,44],popupAnchor:[0,-39]})
                const marker=window.L.marker([item.mapLat,item.mapLng],{icon,keyboard:true,title:item.n,alt:item.n})
                marker.bindPopup(mapBusinessPopup(item),{className:'kg-map-business-popup',maxWidth:290,minWidth:238,closeButton:true,autoPan:true})
                marker.on('popupopen',()=>icons())
                marker.addTo(cityMarkerLayer)
            })
            $('#kgBizCount').textContent=fa(items.length)+' کسب‌وکار روی نقشه'
            const approximate=items.some(item=>item.mapAccuracy!=='exact'||item.demo)
            $('#kgMapNotice').hidden=!approximate
            $('#kgMapNotice').textContent=approximate?'موقعیت کسب‌وکارهای نمونه برای پیش‌نمایش، نزدیک مرکز شهر نمایش داده شده است؛ با ثبت مختصات واقعی هر کسب‌وکار، نشانگر دقیق همان نقطه را نمایش می‌دهد.':''
        }
        function visitCity(){
            mode='city';chooser.hidden=true;tip.hidden=true;hover='';badge.hidden=true
            stage.classList.add('kg-city-mode')
            const ui=$('#kgCityMapUI');ui.hidden=false
            $('#kgCityMapTitle').textContent=town+'، '+selected
            $('#kgMapNotice').hidden=true
            $('#kgMapNotice').textContent='در حال بارگذاری نقشه خیابانی…'
            $('#kgMapNotice').hidden=false
            selectedPos=places.findIndex(x=>x[0]===selected&&x[1]===town)
            cityMapItems=cityBusinesses(selectedPos)
            ensureLeaflet().then(L=>{
                const center=currentCity(),latlng=[center[1],center[0]]
                if(!cityMap){
                    cityMap=L.map('kgStreetMap',{zoomControl:false,scrollWheelZoom:true,wheelDebounceTime:45,wheelPxPerZoomLevel:80,minZoom:4,maxZoom:19,preferCanvas:true,attributionControl:true}).setView(latlng,15)
                    cityMap.scrollWheelZoom.enable()
                    cityMap.on('zoomend',()=>{
                        if(mode==='city'&&cityMap&&cityMap.getZoom()<=5){
                            visitRegion()
                        }
                    })
                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(cityMap)
                    L.control.zoom({position:'bottomright'}).addTo(cityMap)
                    cityMarkerLayer=L.layerGroup().addTo(cityMap)
                }else{
                    cityMap.invalidateSize({pan:false})
                    cityMap.flyTo(latlng,15,{animate:!quiet.matches,duration:1.15})
                }
                setTimeout(()=>cityMap?.invalidateSize({pan:false}),120)
                renderCityMapMarkers()
            }).catch(()=>{
                $('#kgMapNotice').hidden=false
                $('#kgMapNotice').textContent='نقشه خیابانی بارگذاری نشد. اتصال اینترنت را بررسی کنید یا به نمای استان برگردید.'
                $('#kgBizCount').textContent=fa(cityMapItems.length)+' کسب‌وکار نمونه آماده نمایش'
            })
            $('#kgBackProvince').onclick=visitRegion
            $('#kgBizCategory').onchange=renderCityMapMarkers
            schedule()
        }
        function marker(){
            const p=currentCity()
            if(!markerTravel)return vec(...p)
            const a=clamp((performance.now()-markerTravel.start)/480,0,1)
            const t=a*a*(3-2*a),[x,y]=markerTravel.from
            if(a>=1)markerTravel=null
            else schedule()
            return vec(x+(p[0]-x)*t,y+(p[1]-y)*t)
        }
        function drawCities(px,py){
            visibleCities=[];labels=[]
            if(mode!=='region'||zoom<iranZoom()*1.35)return
            const points=cityPoints[selected]
            const used=[[px-8,py-43,px+8,py+12]]
            const bounds=badge.getBoundingClientRect(),origin=canvas.getBoundingClientRect()
            if(!badge.hidden)used.push([bounds.left-origin.left,bounds.top-origin.top,bounds.right-origin.left,bounds.bottom-origin.top])
            for(const point of points){
                const [x,y,z]=locatePoint(point.v)
                if(z<=0||x<4||x>w-4||y<4||y>h-4)continue
                const item={x,y,n:point.n}
                visibleCities.push(item)
                if(point.n===town)continue
                ring(x,y,point.n===hover?5:3.35)
                ctx.fillStyle=point.n===hover?'#ffcd68':'#eaffff';ctx.fill()
                ctx.lineWidth=1.6;ctx.strokeStyle='#073750';ctx.stroke()
                used.push([x-5,y-5,x+5,y+5])
            }
            if(target||drag)return
            ctx.save()
            ctx.font='bold '+(w<420?10:12)+'px vaz,sans-serif'
            ctx.textBaseline='middle';ctx.textAlign='center'
            for(const {x,y,n} of visibleCities){
                if(n===town)continue
                const half=ctx.measureText(n).width/2+3
                for(const [u,v] of [[x,y-15],[x,y+15],[x+half+7,y],[x-half-7,y]]){
                    const rect=[u-half,v-9,u+half,v+9]
                    if(rect[0]<10||rect[2]>w-10||v<14||v>h-14||used.some(([l,t,r,b])=>rect[0]<r&&rect[2]>l&&rect[1]<b&&rect[3]>t))continue
                    ctx.strokeStyle='#082a41ec';ctx.lineWidth=3.5;ctx.lineJoin='round';ctx.strokeText(n,u,v)
                    ctx.fillStyle='white';ctx.fillText(n,u,v)
                    used.push(rect);labels.push({rect,n});break
                }
            }
            ctx.restore()
        }
        function cityHit(x,y){
            if(mode!=='region')return
            let best,near=w<450?13:9
            for(const point of visibleCities){
                const d=Math.hypot(x-point.x,y-point.y)
                if(d<near){best=point.n;near=d}
            }
            return best||labels.find(({rect:[l,t,r,b]})=>x>=l&&x<=r&&y>=t&&y<=b)?.n
        }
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
                ctx.fillStyle=s.name===hover?'#ffcf65dc':s===active?(mode==='region'?'#028d8da8':'#13fad5ed'):zoom<2?'#4ef4cc80':['#085e6b88','#0953728c','#03665b8a','#1c538080'][i%4]

                ctx.fill(s.path)
                ctx.lineWidth=zoom>2?1.12:.45;ctx.strokeStyle=zoom>2?'#ddfffed9':'#bbfffdab';ctx.stroke(s.path)
            })
            const [px,py,depth]=locatePoint(marker())
            badge.hidden=depth<.18||px<5||px>w-5||py<6||py>h-6
            if(!badge.hidden){
                badge.style.left=px+'px';badge.style.top=py+'px'
                badge.classList.toggle('kg-low',py<52)
                const half=Math.min(w/2,badge.firstChild.offsetWidth/2+12)
                badge.style.setProperty('--offset',(clamp(px,half,w-half)-px)+'px')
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
            drawCities(px,py)
            ctx.restore()
            stage.classList.toggle('kg-detail',mode==='region')
            stage.classList.toggle('kg-near',zoom>1.3)
            stage.classList.toggle('kg-city-mode',mode==='city')
            stage.style.setProperty('--fade',clamp((zoom-1.05)/.55,0,1))
            
            $('#kgPlus').disabled=zoom>=190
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
            if(mode==='region'&&!target)[lon,lat,zoom]=provinceFrame()
            dpr=Math.min(devicePixelRatio||1,2)
            canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
            draw()
        }
        fit()
        new ResizeObserver(fit).observe(canvas)
        function update(pos,changed){
            const [region]=places[pos]
            const same=selected===region
            previousCity=same?currentCity():null
            selected=region
            town=townSelect.value||town
            selectedPos=pos
            if(!hasCity(town))town='تبریز'
            badge.innerHTML='<b>'+esc(region+' · '+town)+'</b>'
            badge.dataset.city=town
            badge.dataset.coordinates=currentCity().join(',')
            for(const opt of townSelect.options)if(!hasCity(opt.value))opt.hidden=true
            if(changed){
                if(innerWidth<=760&&canvas.getBoundingClientRect().top<45){
                    canvas.scrollIntoView({block:'center',behavior:quiet.matches?'instant':'smooth'})
                }
                markerTravel=previousCity&&!quiet.matches?{from:previousCity,start:performance.now()}:null
                if(same)visitCity()
                else visitRegion()
            }else draw()
        }
        function baseRadius(){return Math.min(w*.465,h*.462)}
        function iranZoom(){return Math.min(w*.427/.161,h*.435/.138)/baseRadius()}
        function focusIran(){mode="country";stage.classList.remove('kg-city-mode');$('#kgCityMapUI').hidden=true;chooser.hidden=true;markerTravel=null;fly(53.6,32.4,iranZoom())}
        function home(){mode="world";stage.classList.remove('kg-city-mode');$('#kgCityMapUI').hidden=true;chooser.hidden=true;markerTravel=null;fly(54,32,1)}
        $('#kgIran').onclick=focusIran
        $('#kgReset').onclick=home
        const scale=k=>{
            const z=clamp(zoom*k,1,190)
            if(mode==='region'&&z<iranZoom()*1.35){focusIran();return}
            fly(lon,lat,z,330)
        }
        $('#kgPlus').onclick=()=>scale(1.65)
        $('#kgMinus').onclick=()=>scale(1/1.65)
        function hit(x,y){
            if(Math.hypot(x-cx,y-cy)>r)return
            return states.find(s=>s.visible&&ctx.isPointInPath(s.path,x*dpr,y*dpr))
        }
        const local=e=>{const b=canvas.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
        canvas.addEventListener('wheel',e=>{
            if(mode==='city')return
            e.preventDefault()
            const delta=e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*canvas.clientHeight:e.deltaY
            const decision=globeWheelDecision(mode,zoom,delta,iranZoom())
            if(decision.action==='world'){
                home()
                return
            }
            if(decision.action==='zoom'){
                target=null
                fly(lon,lat,decision.zoom,210)
            }
        },{passive:false})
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
            const [x,y]=local(e),name=cityHit(x,y)||(mode==='region'?'':hit(x,y)?.name||'')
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
            const [x,y]=local(e),place=cityHit(x,y)
            if(place){selectTown(place);return}
            const s=hit(x,y)
            if(s){
                if(select.value!==s.name){select.value=s.name;select.dispatchEvent(new Event('change',{bubbles:true}))}
                else visitRegion()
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
          <h1><span id="khName"></span> را کشف کنید</h1>
          <p>شهر خود را روی نقشه یا از فهرست انتخاب کنید.</p>
          ${pair}
          <div id="kgPicker" hidden><div><b id="kgCount"></b><input type="search" id="kgFind" placeholder="جست‌وجوی شهر" aria-label="جست‌وجوی شهر" autocomplete="off"></div><div id="kgTowns"></div></div>
          <button id="discover"></button></div>
          <div class="kg-cosmos">
            <div class="kh-orbits" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="kg-stage">
              <div class="kg-orbit"></div><div class="kg-orbit second"></div>
              <canvas tabindex="0" id="kgEarth" aria-label="کره زمین، چرخش با کلیدهای جهت، نمای ایران با اینتر و بازگشت با هوم"></canvas>
              <div id="kgStreetMap" aria-label="نقشه خیابانی کسب‌وکارهای شهر"></div>
              <div id="kgCityMapUI" class="kg-city-map-ui" hidden>
                <div class="kg-city-map-toolbar">
                  <div class="kg-city-map-heading"><small>PINSU CITY MAP</small><b id="kgCityMapTitle"></b><span id="kgBizCount"></span></div>
                  <div class="kg-city-map-actions">
                    <select id="kgBizCategory" aria-label="فیلتر دسته‌بندی کسب‌وکار"><option value="">همه دسته‌بندی‌ها</option>${groups.map(g=>`<option value="${g.name}">${esc(g.name)}</option>`).join('')}</select>
                    <button type="button" id="kgBackProvince">${ico('arrow-right')} بازگشت به استان</button>
                  </div>
                </div>
                <div class="kg-city-map-notice" id="kgMapNotice" hidden></div>
              </div>
              <span class="kg-tag" hidden></span><span class="kg-tip" hidden></span>
            </div>
            <div class="kg-tools">
              <button id="kgIran">${ico('map-pin')}نمای ایران</button><button id="kgRegion">نمای استان</button>
              <button id="kgPlus" title="بزرگ‌نمایی" aria-label="بزرگ‌نمایی">${ico('plus')}</button>
              <button id="kgMinus" title="کوچک‌نمایی" aria-label="کوچک‌نمایی">${ico('minus')}</button>
              <button id="kgReset" title="بازگشت به نمای زمین" aria-label="بازگشت به نمای زمین">${ico('globe')}</button>
              <button id="kgInfo" title="راهنمای نقشه" aria-label="راهنمای نقشه">${ico('info')}</button>
            </div>
          </div>`
        $('#kgInfo').onclick=()=>show('choose','راهنمای کره زمین','<p>با کشیدن کره، زمین را بچرخانید. برای انتخاب راحت‌تر، نمای نزدیک ایران را بزنید و روی استان موردنظر بزنید. شهر را از فهرست انتخاب کنید. نقطه ضربان‌دار، مرکز تقریبی شهر انتخابی است. برای دیدن شهرها روی «نمای استان» بزنید و شهر را از روی نقاط یا فهرست انتخاب کنید.</p><p>برای چرخاندن با صفحه‌کلید از کلیدهای جهت و برای بزرگ‌نمایی از + و − استفاده کنید. همچنین وقتی نشانگر روی نقشه است، با اسکرول موس زوم کنید؛ با کوچک‌نمایی بیشتر از نمای استان، نقشه به کره زمین برمی‌گردد. در نقشه شهر نیز اسکرول برای زوم خیابانی فعال است. کلید Home نمای اول را برمی‌گرداند.</p><small>مرزها برای نمایش ساده شده‌اند. منابع نقشه</small><p dir="ltr">City centres · <a href="https://www.geonames.org/">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), Wikipedia contributors, Tafakori &amp; arnpacc (MIT). Coordinates matched by province, normalized and rounded.</p><p dir="ltr"><a href="https://www.naturalearthdata.com/">Natural Earth</a> · <a href="https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/">NASA Blue Marble / Reto Stöckli, NASA Earth Observatory / Blue Marble Next Generation, August 2004</a> · <a href="https://www.geoboundaries.org/">geoBoundaries gbOpen IRN ADM1 (2017)</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> / Wambacher · <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a></p>')
        const updateEarth=mountEarth()
        locate($('#atlas'), cityIndex, (pos, changed) => {
            $('#khName').textContent=places[pos][1]
            updateEarth(pos,changed)
            $('#discover').innerHTML =
                'مشاهده کسب‌وکارها' + ico('arrow-left')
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
                        '<a class="dAll" href="'+d16Browse(i)+'">همهٔ زیردسته‌ها '+ico('arrow-left')+'</a><div class="pills">' +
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
        // Render after the filter controls are mounted.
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
        // Pinsu Home 4
        const home=$('.landing')
        home.classList.add('kh4')
        const picker=$('#atlas .intro'),destination=$('#atlas .town')
        const panel=document.createElement('div')
        panel.className='kh-panel'
        picker.append(panel)
        panel.append(picker.querySelector('.loc'),$('#kgPicker'),$('#discover'))
        const shortcut=document.createElement('button')
        shortcut.type='button'
        shortcut.className='kh-search'
        shortcut.innerHTML=ico('search')+'جست‌وجو'
        panel.append(shortcut)
        shortcut.onclick=()=>{
            live()
            const region=$('#kn-area .province'),town=$('#kn-area .town')
            region.value=$('#atlas .province').value
            region.onchange()
            town.value=destination.value
            town.onchange()
        }
        const deck=$('#picks')
        const bar=deck.previousElementSibling
        bar.querySelector('h2').textContent='پیشنهادهای پینسو'
        const toolbar=document.createElement('div')
        toolbar.className='kh-tabs'
        toolbar.setAttribute('role','group')
        toolbar.setAttribute('aria-label','فیلتر پیشنهادها')
        toolbar.innerHTML=[['sparkles','منتخب'],['clock','اکنون باز'],['star','بالاترین امتیاز'],['message-circle','بیشترین نظر']].map(([icon,name])=>'<button aria-pressed="false">'+ico(icon)+name+'</button>').join('')
        bar.after(toolbar)
        const more=document.createElement('button')
        more.className='kh-more'
        more.setAttribute('aria-controls','picks')
        deck.after(more)
        let tab=0,expanded=false
        const suggestions=featured.flatMap(cat=>listFor(cat))
        function refreshPicks(){
            const rows=tab===0?chosen:tab===1?suggestions.filter(x=>hours(x)[1]):suggestions.slice().sort((a,b)=>tab===2?b.r-a.r:b.v-a.v)
            const limit=expanded?8:4
            Array.from(toolbar.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===tab))
            const batch=rows.slice(0,limit)
            deck.innerHTML=(expanded && tab===0 ? chosen.map(card) : batch.map(card)).join('')||
                '<div class="kh-empty">'+ico('moon')+'<b>در این ساعت، پیشنهادی با وضعیت باز نداریم.</b><button>دیدن منتخب‌ها</button></div>'
            if(!rows.length)deck.querySelector('button').onclick=()=>toolbar.firstElementChild.click()
            more.hidden=rows.length<=4
            more.setAttribute('aria-expanded',expanded)
            more.innerHTML=expanded?'نمایش کمتر '+ico('chevron-up'):'پیشنهادهای بیشتر '+ico('chevron-down')
            icons();save()
        }
        Array.from(toolbar.children).forEach((btn,i)=>btn.onclick=()=>{tab=i;expanded=false;refreshPicks()})
        more.onclick=()=>{
            expanded=!expanded
            refreshPicks()
            if(!expanded)bar.scrollIntoView({block:'start'})
            else deck.children[4]?.querySelector('h3 a')?.focus({preventScroll:true})
        }
        refreshPicks()
        const categoryBar=home.querySelector('.k6bar').previousElementSibling
        categoryBar.classList.add('kh-heading')
        const groupWrap=document.createElement('section')
        groupWrap.className='kh-groups'
        categoryBar.before(groupWrap)
        groupWrap.append(categoryBar,home.querySelector('.k6bar'),results,sectors,expand)
        const areas=$('.homeTrust')
        $('#editorial').after(areas)
        groupWrap.after($('#sponsor'))
        $('.homeOwner .eyebrow').textContent='پینسو برای صاحبان کسب‌وکار'
        $('.homeOwner h2').innerHTML='کسب‌وکارتان را به <em>شهرتان</em> معرفی کنید'
        $('.homeOwner p').textContent='خدمات، ساعت کاری و تصاویرتان را در یک صفحه قرار دهید و با تور ۳۶۰ درجه، فضای کسب‌وکارتان را نشان دهید.'
        $('.ownerCard').innerHTML='<img src="'+asset('p1')+'" alt=""><div><span>'+ico('store')+'</span><b>صفحهٔ اختصاصی شما</b><small>'+ico('scan-eye')+' تور مجازی ۳۶۰ درجه</small></div>'
        $('#editorial').querySelectorAll('.swiper-slide').forEach((el,i)=>{
            el.querySelector('img').loading='lazy'
            el.insertAdjacentHTML('beforeend','<span>'+ico('book-open')+' خواندن مطلب '+ico('arrow-up-left')+'</span>')
        })
    }

    if (page === 'home') landing()
    // Directory mounted by Districts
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
        // Pinsu Studio 11
        root.className='ow o11'
        document.body.classList.add('studio11')
        const navItems=[
            ['home','نمای کلی','layout-dashboard'],['profile','پروفایل کسب‌وکار','store'],
            ['media','گالری تصاویر','images'],['tour','تور مجازی ۳۶۰','globe-2'],['hours','ساعت کاری','clock'],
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
                <path d="${path}" class="oLine" pathLength="1" fill="none" stroke="${color}" stroke-width="${mini?2:3}" vector-effect="non-scaling-stroke" stroke-linecap="round"/>
                ${!mini&&range===7?points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" stroke="${color}" fill="white" stroke-width="3"/>`).join(''):''}</svg>`
        }
        function analytics(){
            const v=values(metric), [name,icon,color]=metricInfo[metric]
            const at=i=>date(Date.now()-(range-1-i)*86400000,true)
            return `<div class="ow-kpis">${metricInfo.map(([t,s,c],i)=>{
                const nums=values(i),prev=total(values(i,range,range)),growth=prev?Math.round((total(nums)/prev-1)*100):0
                return `<button class="ow-panel" data-ow="metric:${i}" style="--ink:${c};--num:${i}" aria-pressed="${i===metric}">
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
            return `<section class="ow-panel">${head(short?'آخرین نوبت‌ها':'درخواست‌های نوبت',short?'bookings':'')}${short?'':`<label class="oLookup">${ico('search')}<input type="search" id="oLookup" aria-label="جست‌وجوی نوبت" value="${esc(term)}" placeholder="نام مشتری یا نوع خدمت"></label><p hidden id="oNone">نوبتی با این مشخصات پیدا نشد.</p><div class="ow-tabs">${labels.map(t=>button('filter:'+t,t,'',t===filter?'solid':'')).join('')}</div>`}${rows||empty('درخواستی در این بخش ندارید.','calendar-days')}</section>`
        }
        function reviews(short=false){
            return `<section class="ow-panel">${head('دیدگاه مشتریان',short?'reviews':'')}${!demo?empty('هنوز دیدگاهی دریافت نکرده‌اید.','messages-square'):(short?'':`<div class="ow-tabs">${button('answered:0','همه','',''+(!unanswered?'solid':''))}${button('answered:1','بی‌پاسخ ('+nf(remaining())+')','',unanswered?'solid':'')}</div>`)+(short?notes.slice(0,1):notes).map(([user,stars,text],i)=>!short&&unanswered&&model.replies?.[i]?'': `<div class="ow-review"><b>${user}</b><span>${'★'.repeat(stars)}</span><p>${text}</p>${model.replies?.[i]?`<blockquote>${esc(model.replies[i])}</blockquote>`:''}
            ${button('reply:'+i,model.replies?.[i]?'ویرایش پاسخ':'پاسخ به دیدگاه','reply','link')}</div>`).join('')}${!short&&unanswered&&!remaining()?empty('دیدگاه بی‌پاسخی ندارید.','check-check'):''}</section>`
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
            anchor.download='Pinsu-demo-'+range+'.csv'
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
            return `<form id="owHours" class="ow-panel ow-form">${head('برنامه هفتگی')}<p>روزهای فعال و ساعت شروع و پایان را به وقت ایران مشخص کنید.</p><button class="ow-btn" type="button" id="oCopy">${ico('copy')} کپی ساعت اولین روز برای روزهای فعال</button>${days.map((d,i)=>`<div class="ow-time"><label><input type="checkbox" name="openDays" value="${d}" ${workDays().includes(d)?'checked':''}>${d}</label>${['from','to'].map((suffix,j)=>`<input type="time" aria-label="${j?'پایان':'شروع'} ${d}" name="hours_${i}_${suffix}" required value="${esc(c['hours_'+i+'_'+suffix]||(j?'21:00':'09:00'))}">`).join('<span>تا</span>')}</div>`).join('')}${saveBtn}</form>`
        }
        const images=()=>model.gallery??(demo?[asset('p1')]:[])
        function media(){
            return `<section class="ow-panel">${head('تصاویر مجموعه')}
            <label class="ow-upload">${ico('image-plus')}<b>افزودن تصویر</b>تا ۶ عکس، هر کدام حداکثر ۳۰۰ کیلوبایت
            <input id="owPhoto" type="file" accept="image/png,image/jpeg,image/webp" multiple></label>
            <div class="ow-photos">${images().map((src,i)=>`<div><img src="${esc(src)}" alt="عکس ${nf(i+1)}"><div>${i===0?status('تصویر اصلی','ok'):button('cover:'+i,'انتخاب کاور','','link')}${button('delete:'+i,'حذف','','danger')}</div></div>`).join('')}</div>
            <p>تصاویر فقط در مرورگر شما ذخیره می‌شوند. فایل‌های انتخاب‌شده در مرحله ثبت قبلی ذخیره نشده‌اند.</p></section>`
        }
        // Virtual tour: panorama binaries live in IndexedDB; only lightweight scene metadata is kept in localStorage.
        const tourScenes=()=>model.tourScenes??(demo?[{id:'demo-tour',title:'نمای اصلی کافه عمارت',description:'تور نمونه برای آشنایی با فضای مجموعه',sample:true,hotspots:[]}]:[])
        const tourActive=()=>model.tourActive||tourScenes()[0]?.id||''
        const tourDbName='kaavina-virtual-tours-v1'
        function openTourDB(){
            return new Promise((resolve,reject)=>{
                if(!window.indexedDB)return reject(new Error('مرورگر از ذخیره‌سازی محلی فایل پشتیبانی نمی‌کند.'))
                const req=indexedDB.open(tourDbName,1)
                req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains('panoramas'))db.createObjectStore('panoramas',{keyPath:'id'})}
                req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
            })
        }
        async function putTourBlob(id,blob){
            const db=await openTourDB()
            return new Promise((resolve,reject)=>{const tx=db.transaction('panoramas','readwrite');tx.objectStore('panoramas').put({id,blob,updatedAt:Date.now()});tx.oncomplete=()=>{db.close();resolve(true)};tx.onerror=()=>{db.close();reject(tx.error)}})
        }
        async function getTourBlob(id){
            const db=await openTourDB()
            return new Promise((resolve,reject)=>{const tx=db.transaction('panoramas','readonly');const req=tx.objectStore('panoramas').get(id);req.onsuccess=()=>{const value=req.result?.blob||null;db.close();resolve(value)};req.onerror=()=>{db.close();reject(req.error)}})
        }
        async function removeTourBlob(id){
            const db=await openTourDB()
            return new Promise((resolve,reject)=>{const tx=db.transaction('panoramas','readwrite');tx.objectStore('panoramas').delete(id);tx.oncomplete=()=>{db.close();resolve(true)};tx.onerror=()=>{db.close();reject(tx.error)}})
        }
        const tourBlobId=id=>String(key)+'::'+String(id)
        function tour(){
            const scenes=tourScenes(),active=scenes.find(s=>s.id===tourActive())||scenes[0],count=scenes.length,hotspots=scenes.reduce((n,s)=>n+(s.hotspots||[]).length,0)
            return `<div class="ow-tour-page">
              <section class="ow-tour-hero"><div class="ow-tour-orbit"><span></span><i></i><b></b></div><div class="ow-tour-hero-copy"><span class="ow-tour-kicker">PINSU · IMMERSIVE SPACE</span><h2>فضای کسب‌وکارت را<br><strong>از نزدیک به نمایش بگذار.</strong></h2><p>با بارگذاری تصاویر پانورامای ۳۶۰ درجه، یک تور مجازی تعاملی بساز تا مخاطب قبل از مراجعه، فضای واقعی مجموعه‌ات را کشف کند.</p><div class="ow-tour-points"><span>${ico('move-3d')} چرخش آزاد با موس و لمس</span><span>${ico('map-pin')} نقاط راهنمای تعاملی</span><span>${ico('smartphone')} سازگار با موبایل</span></div></div></section>
              <div class="ow-tour-kpis"><div><span>${ico('scan')}</span><b>${nf(count)}</b><small>فضای ثبت‌شده</small></div><div><span>${ico('map-pinned')}</span><b>${nf(hotspots)}</b><small>نقطه راهنما</small></div><div><span>${ico('hard-drive')}</span><b>محلی</b><small>ذخیره در همین مرورگر</small></div></div>
              <section class="ow-panel ow-tour-upload-panel"><div class="ow-head"><div><h2>فضاهای تور مجازی</h2><small>حداکثر ۵ فضای پانوراما برای هر کسب‌وکار</small></div>${status(count+'/۵ فضا',count?'ok':'')}</div>
                <label class="ow-tour-drop" for="owTourUpload"><input id="owTourUpload" type="file" accept="image/jpeg,image/png,image/webp" multiple><span class="ow-tour-drop-icon">${ico('cloud-upload')}</span><b>تصاویر پانورامای خودت را اینجا بارگذاری کن</b><small>فرمت JPG، PNG یا WebP · نسبت تصویر پیشنهادی ۲:۱ · حداکثر ۲۵ مگابایت برای هر فایل</small><span class="ow-tour-drop-cta">${ico('plus')} افزودن فضای جدید</span></label><div class="ow-tour-progress" id="owTourProgress" hidden><i></i><span>در حال آماده‌سازی تصاویر…</span></div>
                <div class="ow-tour-scenes">${scenes.map((s,i)=>`<article class="ow-tour-scene ${s.id===active?.id?'is-active':''}"><button type="button" class="ow-tour-scene-main" data-tour-action="select-scene" data-scene-id="${esc(s.id)}"><span class="ow-tour-scene-thumb">${ico('panorama')}<small>${nf(i+1)}</small></span><span><b>${esc(s.title)}</b><small>${s.sample?'تور نمونه · قابل جایگزینی با تصویر واقعی':(s.hotspots||[]).length+' نقطه راهنما'}</small></span></button><button type="button" class="ow-tour-scene-delete" data-tour-action="delete-scene" data-scene-id="${esc(s.id)}" aria-label="حذف فضا">${ico('trash-2')}</button></article>`).join('')||empty('هنوز فضای پانورامایی اضافه نکرده‌ای. اولین فضای تور را بارگذاری کن.','panorama')}</div>
              </section>
              <div class="ow-tour-workspace">
                <section class="ow-panel ow-tour-view-panel"><div class="ow-head"><div><h2>پیش‌نمایش تور ۳۶۰ درجه</h2><small>${active?esc(active.title):'پس از بارگذاری، تور اینجا نمایش داده می‌شود'}</small></div>${active?status(active.sample?'نمونه تعاملی':'پیش‌نمایش خصوصی',active.sample?'':'ok'):''}</div>
                  ${active?`<div class="ow-tour-viewer" id="owTourViewer"><canvas id="owTourCanvas" aria-label="نمای ۳۶۰ درجه فضای کسب‌وکار"></canvas><div class="ow-tour-markers" id="owTourMarkers"></div><div class="ow-tour-view-hint">${ico('mouse')} برای چرخش بکش · اسکرول برای زوم</div><div class="ow-tour-view-controls"><button type="button" data-tour-action="zoom-out" aria-label="کوچک‌نمایی">−</button><button type="button" data-tour-action="reset-view" aria-label="بازنشانی نما">${ico('compass')}</button><button type="button" data-tour-action="zoom-in" aria-label="بزرگ‌نمایی">+</button><button type="button" data-tour-action="fullscreen" aria-label="تمام صفحه">${ico('maximize')}</button></div></div>
                  <div class="ow-tour-view-actions"><button class="ow-btn solid" type="button" data-tour-action="add-hotspot">${ico('map-pin-plus')} افزودن نقطه راهنما</button><span>نقاط راهنما را روی بخش‌های مهم فضا قرار بده.</span></div>`:empty('برای مشاهده تور، ابتدا یک تصویر پانوراما بارگذاری کن.','image-plus')}
                </section>
                <aside class="ow-panel ow-tour-side">${active?`<form id="owTourMeta" class="ow-form"><div class="ow-head"><h2>مشخصات این فضا</h2>${status('ذخیره محلی','ok')}</div><input type="hidden" name="sceneId" value="${esc(active.id)}"><label>نام فضا<input name="title" maxlength="60" required value="${esc(active.title)}"></label><label>توضیحات کوتاه<textarea name="description" rows="3" maxlength="220">${esc(active.description||'')}</textarea></label><button class="ow-btn solid" type="submit">${ico('save')} ذخیره تغییرات</button></form><div class="ow-tour-hotspot-list"><div class="ow-head"><h2>نقاط راهنما</h2><span>${nf((active.hotspots||[]).length)}</span></div>${(active.hotspots||[]).map((h,i)=>`<div class="ow-tour-hotspot-row"><span>${ico('map-pin')}<b>${esc(h.label)}</b><small>${h.targetId?'پیوند به فضای دیگر':'توضیح مستقل'}</small></span><button type="button" data-tour-action="delete-hotspot" data-hotspot-id="${esc(h.id)}" aria-label="حذف نقطه">${ico('x')}</button></div>`).join('')||empty('هنوز نقطه راهنمایی اضافه نشده.','map-pin')}<p>برای افزودن نقطه، دکمه زیر پیش‌نمایش را بزن و روی محل موردنظر کلیک کن.</p></div>`:`<div class="ow-tour-side-empty">${ico('scan-eye')}<h3>تور مجازی اختصاصی</h3><p>بعد از افزودن تصویر، می‌توانی نام فضا و نقاط راهنمای آن را مدیریت کنی.</p></div>`}</aside>
              </div><div class="ow-tour-note">${ico('shield-check')} <span>نسخه فرانت‌اند: تصاویر و اطلاعات تور فقط در همین مرورگر ذخیره می‌شوند. برای انتشار عمومی و همگام‌سازی بین دستگاه‌ها، اتصال بک‌اند و فضای ذخیره‌سازی لازم است.</span></div>
            </div>`
        }
        let tourAddingHotspot=false, tourViewerState=null
        function initTourEditor(){
            const upload=$('#owTourUpload')
            if(upload)upload.onchange=async e=>{
                const files=[...e.target.files||[]];if(!files.length)return
                const existing=tourScenes();if(existing.filter(s=>!s.sample).length+files.length>5){report('حداکثر ۵ فضای پانوراما می‌توانی ثبت کنی.');upload.value='';return}
                if(files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>25*1024*1024)){report('فرمت یا حجم یکی از تصاویر مجاز نیست.');upload.value='';return}
                const progress=$('#owTourProgress');if(progress)progress.hidden=false
                const added=[]
                try{
                    for(let i=0;i<files.length;i++){
                        const file=files[i],url=URL.createObjectURL(file),img=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=url})
                        const ratio=img.naturalWidth/img.naturalHeight
                        if(img.naturalWidth<1200||ratio<1.65||ratio>2.35){URL.revokeObjectURL(url);throw new Error('تصویر «'+file.name+'» پانورامای ۲:۱ نیست. تصویر ۳۶۰ درجه کامل انتخاب کن.')}
                        let sx=0,sy=0,sw=img.naturalWidth,sh=img.naturalHeight
                        if(ratio>2){sw=sh*2;sx=(img.naturalWidth-sw)/2}else if(ratio<2){sh=sw/2;sy=(img.naturalHeight-sh)/2}
                        const w=sw>=3072?4096:sw>=1536?2048:1024,h=w/2,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
                        canvas.getContext('2d').drawImage(img,sx,sy,sw,sh,0,0,w,h);URL.revokeObjectURL(url)
                        const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.84));if(!blob)throw new Error('آماده‌سازی تصویر ناموفق بود.')
                        const id='tour-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7)
                        await putTourBlob(tourBlobId(id),blob)
                        added.push({id,title:file.name.replace(/\.[^.]+$/,'').slice(0,60)||'فضای جدید',description:'',hotspots:[],sample:false,size:blob.size})
                    }
                    const next=existing.filter(s=>!s.sample).concat(added)
                    if(persist({tourScenes:next,tourActive:added[0]?.id||tourActive()})){report('فضای پانوراما با موفقیت اضافه شد.');render()}
                }catch(err){report(err?.message||'بارگذاری تصویر انجام نشد.')}
                finally{if(progress)progress.hidden=true;upload.value=''}
            }
            const canvas=$('#owTourCanvas');if(canvas)initTourViewer(canvas)
        }
        async function initTourViewer(canvas){
            const scene=tourScenes().find(s=>s.id===tourActive())||tourScenes()[0];if(!scene)return
            let source=scene.sample?asset('kp75-tour'):''
            if(!scene.sample){try{const blob=await getTourBlob(tourBlobId(scene.id));if(blob)source=URL.createObjectURL(blob)}catch{}}
            if(!source){report('فایل این فضا در حافظه مرورگر پیدا نشد؛ تصویر را دوباره بارگذاری کن.');return}
            const gl=canvas.getContext('webgl',{antialias:true,alpha:false})||canvas.getContext('experimental-webgl')
            if(!gl){canvas.parentElement.classList.add('is-fallback');canvas.parentElement.style.backgroundImage='url("'+source+'")';canvas.hidden=true;return}
            const vertex='attribute vec2 aPos;varying vec2 vUv;void main(){vUv=aPos*.5+.5;gl_Position=vec4(aPos,0.,1.);}'
            const fragment='precision highp float;varying vec2 vUv;uniform sampler2D uTex;uniform float uYaw;uniform float uPitch;uniform float uFov;uniform float uAspect;void main(){vec2 p=(vUv-.5)*vec2(uAspect,1.);float s=tan(uFov*.5);vec3 d=normalize(vec3(p.x*s,p.y*s,1.));float cp=cos(uPitch),sp=sin(uPitch);d=vec3(d.x,d.y*cp-d.z*sp,d.y*sp+d.z*cp);float cy=cos(uYaw),sy=sin(uYaw);d=vec3(d.x*cy+d.z*sy,d.y,-d.x*sy+d.z*cy);float lon=atan(d.x,d.z),lat=asin(clamp(d.y,-1.,1.));vec2 uv=vec2(lon/6.2831853+.5,.5+lat/3.14159265);gl_FragColor=texture2D(uTex,uv);}'
            const shader=(type,code)=>{const sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));return sh}
            try{
                const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));gl.useProgram(program)
                const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
                const loc=gl.getAttribLocation(program,'aPos');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
                const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
                const image=await new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=source})
                gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);gl.generateMipmap(gl.TEXTURE_2D)
                const state={yaw:0,pitch:0,fov:1.18,aspect:1,drag:false,moved:false,x:0,y:0,changed:false};tourViewerState=state
                const u={yaw:gl.getUniformLocation(program,'uYaw'),pitch:gl.getUniformLocation(program,'uPitch'),fov:gl.getUniformLocation(program,'uFov'),aspect:gl.getUniformLocation(program,'uAspect')}
                const markers=$('#owTourMarkers')
                const draw=()=>{const r=canvas.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);state.aspect=w/h;gl.uniform1f(u.yaw,state.yaw);gl.uniform1f(u.pitch,state.pitch);gl.uniform1f(u.fov,state.fov);gl.uniform1f(u.aspect,state.aspect);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);updateMarkers()};state.draw=draw
                const updateMarkers=()=>{if(!markers)return;const hs=scene.hotspots||[];markers.innerHTML=hs.map(h=>{let dyaw=((h.yaw-state.yaw+Math.PI*3)%(Math.PI*2))-Math.PI,dp=h.pitch-state.pitch,x=.5+Math.tan(dyaw)/(2*Math.tan(state.fov/2)*state.aspect),y=.5-Math.tan(dp)/(2*Math.tan(state.fov/2));const visible=Math.abs(dyaw)<state.fov*.85&&Math.abs(dp)<state.fov*.7&&x>.02&&x<.98&&y>.02&&y<.98;return visible?`<button class="ow-tour-hotspot-pin" style="left:${x*100}%;top:${y*100}%" data-tour-action="open-hotspot" data-hotspot-id="${esc(h.id)}" title="${esc(h.label)}">${ico('map-pin')}</button>`:''}).join('')}
                const resize=()=>draw();if(window.ResizeObserver){new ResizeObserver(resize).observe(canvas.parentElement)}else window.addEventListener('resize',resize)
                canvas.onpointerdown=e=>{state.drag=true;state.moved=false;state.x=e.clientX;state.y=e.clientY;canvas.setPointerCapture?.(e.pointerId);canvas.classList.add('is-dragging')}
                canvas.onpointermove=e=>{if(!state.drag)return;const dx=e.clientX-state.x,dy=e.clientY-state.y;if(Math.abs(dx)+Math.abs(dy)>4)state.moved=true;state.x=e.clientX;state.y=e.clientY;state.yaw-=dx*.006;state.pitch=Math.max(-1.25,Math.min(1.25,state.pitch+dy*.004));draw()}
                canvas.onpointerup=canvas.onpointercancel=()=>{state.drag=false;canvas.classList.remove('is-dragging')}
                canvas.onwheel=e=>{e.preventDefault();state.fov=Math.max(.48,Math.min(1.55,state.fov+Math.sign(e.deltaY)*.08));draw()}
                canvas.onclick=e=>{if(!tourAddingHotspot||state.drag||state.moved)return;const r=canvas.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width,ny=(e.clientY-r.top)/r.height,yaw=state.yaw+Math.atan((nx-.5)*2*Math.tan(state.fov/2)*state.aspect),pitch=Math.max(-1.2,Math.min(1.2,state.pitch+Math.atan((.5-ny)*2*Math.tan(state.fov/2))));tourAddingHotspot=false;const options=tourScenes().filter(s=>s.id!==scene.id);showForm('افزودن نقطه راهنما',input('label','عنوان نقطه','مثلاً میزهای کنار پنجره','required maxlength="45"')+`<label>مقصد نقطه<select name="targetId"><option value="">فقط نمایش توضیح</option>${options.map(s=>`<option value="${esc(s.id)}">${esc(s.title)}</option>`).join('')}</select></label>`,d=>{const next=tourScenes().map(s=>s.id===scene.id?{...s,hotspots:[...(s.hotspots||[]),{id:'spot-'+Date.now().toString(36),label:d.label.trim(),targetId:d.targetId||'',yaw,pitch}]}:s);return persist({tourScenes:next})});report('عنوان نقطه را وارد و ذخیره کن.')}
                draw()
            }catch(err){canvas.parentElement.classList.add('is-fallback');canvas.parentElement.style.backgroundImage='url("'+source+'")';canvas.hidden=true;report('نمایشگر سه‌بعدی در این مرورگر در دسترس نیست.')}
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
            const form=$('#owModal')
            form.insertAdjacentHTML('afterbegin',`<div class="ow-flyer oAd">${images().length?'<img alt="" src="'+esc(images()[0])+'">':''}<div><small></small><h3></h3><span></span></div></div>`)
            form.oninput=()=>{
                const d=new FormData(form)
                $('.oAd small').textContent=company().name+' · '+slots[+d.get('slot')]
                $('.oAd h3').textContent=d.get('title')||'عنوان تبلیغ'
                $('.oAd span').textContent=d.get('text')||'پیش‌نمایش متن تبلیغ'
            }
            form.oninput()
        }
                let unanswered=false,term=''
        const remaining=()=>demo?notes.filter((_,i)=>!model.replies?.[i]).length:0
        function checks(){
          const c=company()
          return [['نام و زمینهٔ فعالیت',c.name&&c.category,'profile'],['نشانی مجموعه',c.address,'profile'],['معرفی مجموعه',c.summary,'profile'],['خدمات و محصولات',c.services,'profile'],['تلفن عمومی',c.publicPhone,'profile'],['برنامهٔ کاری',workDays().length,'hours'],['تصویر اصلی',images().length,'media'],['تور مجازی',tourScenes().length,'tour']]
        }
        function studioTitle(c,label){
          const photo=images()[0],review=checks(),n=review.filter(r=>r[1]).length,percent=Math.round(n/review.length*100)
          if(tab!=='home')return `<div class="oHeading"><i>${ico(navItems.find(r=>r[0]===tab)[2])}</i><div><h1>${label}</h1><p>${esc(c.name)} · ${esc(places[c.pos][1])}</p></div>${button('home','داشبورد','arrow-left','link')}</div>`
          return `<section class="oHero">${photo?`<img alt="" src="${esc(photo)}">`:'<div class="oPattern"></div>'}
          <div class="oIntro"><div>${stateLabel()}<span>${ico('map-pin')}${esc(places[c.pos][1])}${c.district?'، '+esc(c.district):''}</span></div>
          <h1>${esc(c.name)}</h1><p>${esc(c.category)} <span>·</span> طرح ${esc(planName)}</p>
          <div>${button('profile','ویرایش پروفایل','pencil')}${button('new','تبلیغ جدید','plus')}</div></div>
          <button class="oRing" data-ow="checklist"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22"/><circle cx="26" cy="26" r="22" pathLength="100" stroke-dasharray="${percent} 100"/></svg><b>${nf(percent)}٪</b><span>تکمیل پروفایل</span>${ico('chevron-left')}</button></section>`
        }
        function shortcuts(){
          const cards=[['queue','calendar-clock','نوبت در انتظار',demo?pending():0],['unread','messages-square','دیدگاه بی‌پاسخ',remaining()],['ads','megaphone',demo?'تبلیغ فعال':'تبلیغ ثبت‌شده',campaigns().filter(a=>!demo||a.active).length],['tour','scan','فضای تور مجازی',tourScenes().length]]
          return `<div class="oLinks">${cards.map(([k,ic,t,n])=>`<button data-ow="${k}"><i>${ico(ic)}</i><b>${nf(n)}</b>${t}${ico('chevron-left')}</button>`).join('')}</div>
          <div class="ow-head oSummary"><h2>عملکرد مجموعه</h2>${button('stats','گزارش کامل','chart-no-axes-combined','link')}</div>`
        }
        function wireStudio(){
          const search=$('#oLookup')
          if(search){
            const refresh=()=>{
              term=search.value
              const rows=all('#owPage .ow-record')
              rows.forEach(el=>el.hidden=!normalize(el.textContent).includes(normalize(term)))
              $('#oNone').hidden=!rows.length||rows.some(el=>!el.hidden)
            }
            search.oninput=refresh;refresh()
          }
          if($('#owHours')){
            const form=$('#owHours')
            form.oninput=()=>all('#owHours input[type=time]').forEach(x=>x.setCustomValidity(''))
            $('#oCopy').onclick=()=>{
              const active=all('.ow-time').filter(row=>row.querySelector('input').checked)
              if(!active.length)return report('ابتدا یک روز کاری انتخاب کنید.')
              const times=[...active[0].querySelectorAll('[type=time]')].map(e=>e.value)
              active.slice(1).forEach(row=>row.querySelectorAll('[type=time]').forEach((el,i)=>el.value=times[i]))
              form.oninput();report('ساعت‌ها کپی شدند. برای اعمال، تغییرات را ذخیره کنید.')
            }
          }
        }
        function render(){
            root.dataset.studio=tab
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
            $('#owTitle').innerHTML=studioTitle(c,label)
            $('#owPage').innerHTML=({home:()=>shortcuts()+analytics()+'<div class="ow-pair">'+bookings(true)+reviews(true)+'</div>',stats,profile:edit,hours:schedule,media,tour,bookings:()=>bookings(),reviews:()=>reviews(),ads,billing})[tab]()
            wireStudio();icons()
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
            if(tab==='tour')initTourEditor()
        }
        root.addEventListener('submit',e=>{
            const form=e.target
            if(form.id==='owTourMeta'){
                e.preventDefault();const d=Object.fromEntries(new FormData(form)),next=tourScenes().map(s=>s.id===d.sceneId?{...s,title:d.title.trim(),description:d.description.trim()}:s)
                if(persist({tourScenes:next})){render();report('مشخصات فضا ذخیره شد.')}
                return
            }
            e.preventDefault()
            const fields=new FormData(form),profile={...model.profile,...Object.fromEntries(fields)}
            if(form.id==='owEdit')profile.pos=+form.dataset.pos
            if(form.id==='owHours')profile.openDays=fields.getAll('openDays')
            if(persist({profile})){render();report('تغییرات در این مرورگر ذخیره شد.')}
        })
        function action(e){
            const el=e.target.closest('[data-ow]')
            if(!el)return
            const [k,v]=el.dataset.ow.split(':'),i=Number(v)
            if(k==='checklist')return show('ow-dialog','تکمیل پروفایل مجموعه',`<div class="oList">${checks().map(([t,v,dest])=>button(dest,t,v?'circle-check':'circle',v?'done':'')).join('')}</div><p>این فهرست برای کامل‌تر شدن معرفی مجموعه است و وضعیت تأیید را تغییر نمی‌دهد.</p>`)
            if(k==='answered'){unanswered=!!i;render();return}
            if(k==='queue'||k==='unread'||navItems.some(n=>n[0]===k)){
                if(!layer.hidden)close()
                tab=k==='queue'?'bookings':k==='unread'?'reviews':k;filter=k==='queue'?'در انتظار':'همه';unanswered=k==='unread';term=''
                if(location.protocol!=='file:')history.replaceState(null,'',ownerLink(key)+'&tab='+tab)
                render();window.scrollTo(0,0);return
            }
            if(k==='more')return show('ow-dialog','مدیریت کسب‌وکار',selector()+'<div class="ow-options oMenu">'+menu()+`<a href="${url('submit')}">ثبت مجموعه جدید</a><a href="${url('account')}">حساب شخصی</a><a href="${url('home')}">بازگشت به سایت</a></div>`)
            if(k==='notifications')return show('ow-dialog','اعلان‌ها',demo?`<div class="ow-options">${button('bookings',nf(pending())+' نوبت در انتظار بررسی','calendar-days')}${button('reviews',nf(inbox()-pending())+' دیدگاه بی‌پاسخ','messages-square')}</div>`:'درخواست شما در انتظار تأیید است.')
            if(k==='preview')return preview()
            if(k==='csv'&&demo)return downloadReport()
            if(k==='metric')metric=i
            if(k==='filter'){filter=v;term=''}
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
            if(k==='reply')return showForm('پاسخ به '+notes[i][0],owText('answer',notes[i][2],model.replies?.[i]).replace('<textarea','<textarea required'),d=>d.answer.trim()?persist({replies:{...model.replies,[i]:d.answer.trim()}}):report('متن پاسخ را وارد کنید.'))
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
        body.addEventListener('click',async e=>{
            const el=e.target.closest('[data-tour-action]');if(!el)return
            const a=el.dataset.tourAction,id=el.dataset.sceneId||'',scene=tourScenes().find(s=>s.id===id)
            if(a==='select-scene'){if(persist({tourActive:id})){render()}return}
            if(a==='add-hotspot'){if(!$('#owTourCanvas'))return report('ابتدا یک فضای پانوراما انتخاب کن.');tourAddingHotspot=true;report('حالا روی محل موردنظر در تصویر ۳۶۰ درجه کلیک کن.');return}
            if(a==='zoom-in'||a==='zoom-out'||a==='reset-view'){
                if(!tourViewerState)return
                if(a==='zoom-in')tourViewerState.fov=Math.max(.48,tourViewerState.fov-.12)
                if(a==='zoom-out')tourViewerState.fov=Math.min(1.55,tourViewerState.fov+.12)
                if(a==='reset-view'){tourViewerState.yaw=0;tourViewerState.pitch=0;tourViewerState.fov=1.18}
                tourViewerState.draw?.();return
            }
            if(a==='fullscreen'){const v=$('#owTourViewer');if(v?.requestFullscreen)await v.requestFullscreen();return}
            if(a==='delete-scene'){
                show('ow-dialog','حذف فضای تور',`<p>فضای «${esc(scene?.title||'')}» و نقاط راهنمای آن حذف شود؟</p><button class="ow-btn danger" type="button" data-tour-action="confirm-delete-scene" data-scene-id="${esc(id)}">حذف فضای تور</button>`);return
            }
            if(a==='confirm-delete-scene'){
                const s=tourScenes().find(x=>x.id===id);if(!s)return
                if(!s.sample){try{await removeTourBlob(tourBlobId(id))}catch{}}
                const next=tourScenes().filter(x=>x.id!==id).map(x=>({...x,hotspots:(x.hotspots||[]).map(h=>h.targetId===id?{...h,targetId:''}:h)}));persist({tourScenes:next,tourActive:next[0]?.id||''});close();render();report('فضای تور حذف شد.');return
            }
            if(a==='delete-hotspot'){
                const active=tourActive(),next=tourScenes().map(s=>s.id===active?{...s,hotspots:(s.hotspots||[]).filter(h=>h.id!==el.dataset.hotspotId)}:s)
                persist({tourScenes:next});render();return
            }
            if(a==='open-hotspot'){
                const active=tourScenes().find(s=>s.id===tourActive()),h=active?.hotspots?.find(x=>x.id===el.dataset.hotspotId)
                if(h?.targetId&&tourScenes().some(s=>s.id===h.targetId)){persist({tourActive:h.targetId});render()}
                else if(h)show('ow-dialog',h.label,'این نقطه راهنمای فضای '+esc(active?.title||'مجموعه')+' است.')
            }
        })
        render()
    }



    const money = (n) => n.toLocaleString('fa-IR') + ' تومان'
    if (page === 'submit') {
        // Pinsu Launch 12
        $('#view').classList.add('l12')
        const urls12=[]
        const clear12=()=>urls12.splice(0).forEach(u=>URL.revokeObjectURL(u))
        window.addEventListener('pagehide',e=>{if(!e.persisted)clear12()})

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
              <span class="builder-kicker">${ico('store')} ثبت کسب‌وکار در پینسو</span>
              <h2>ویترین کسب‌وکارتان را <strong>بسازید</strong></h2>
              <p>مجموعه‌تان را معرفی کنید، تصاویرش را ببینید و طرح تبلیغاتی مناسب را انتخاب کنید.</p>
            </div>
            <div class="lArt"><svg class="lShop" viewBox="0 0 510 262" aria-hidden="true">
<defs>
<linearGradient id="lRoof" x2="0" y2="1"><stop stop-color="#ffbf78"/><stop offset="1" stop-color="#f4764c"/></linearGradient>
<linearGradient id="lGlass" x2="1" y2="1"><stop stop-color="#0d3654"/><stop offset="1" stop-color="#20767b"/></linearGradient>
<linearGradient id="lWall"><stop stop-color="#8bdad1"/><stop offset="1" stop-color="#ecfff1"/></linearGradient>
<g id="lLeaf"><path fill="#18a293" d="M0 0q-50-19-36-54Q-7-51 0 0"/><path fill="#68e8bb" d="M0 0q-23-76 9-91Q32-42 0 0"/><path fill="#3ec49e" d="M0 0q5-47 35-49Q46-22 0 0"/><path fill="url(#lRoof)" d="M-19-5H19L14 30H-13Z"/></g>
<path id="lStar" fill="#ffda87" d="M0-15Q1 0 14 0Q0 1 0 15Q-2 0-14 0Q0-1 0-15"/>
</defs>
<ellipse cx="249" cy="237" rx="202" ry="15" fill="#051c30" opacity=".34"/>
<path d="M35 228Q105 80 245 110T490 40" fill="none" stroke="#81e8d1" stroke-dasharray="4 7" opacity=".6" class="lRoute"/>
<g class="lHouse">
<path d="M110 57H365V227H110Z" fill="url(#lWall)"/><path d="M365 57l36 19v151h-36" fill="#36878b"/>
<path d="M102 57h268V33H102z" fill="#bffbee"/><path d="M370 33l39 20v23l-39-19z" fill="#58b9ae"/>
<path d="M123 119h145v95H123zM282 116h68v111h-68z" fill="url(#lGlass)"/>
<path d="M169 119l-46 61v21l63-82m15 0-67 95h12l68-95" fill="#c6fffa" opacity=".16"/>
<path d="M193 119v95m-70-34h144m14-25h68" stroke="#072b42" stroke-width="5"/>
<path d="M150 123v25m79-25v25" stroke="#13293e" stroke-width="3"/><path d="M137 153q12-26 26 0m53 0q13-26 26 0" fill="#ffc26e"/>
<circle cx="296" cy="186" r="4" fill="#ffc774"/>
<path d="M365 70l33 43v13l-33-10z" fill="#c14c34"/>
${Array.from({length:10},(_,i)=>'<path d="M'+(111+i*25.4)+' 67h25.5l'+(i-4)*4+' 43q-2 24-29.5 0Z" fill="'+(i%2?'#fff5d9':'url(#lRoof)')+'"/>').join('')}
<path d="M82 226h334v10H82z" fill="#6bbbb6"/><path d="M93 225h307" stroke="#cefff1" stroke-width="4"/>
<use href="#lLeaf" transform="translate(104 203) scale(.91)"/><use href="#lLeaf" transform="translate(384 210) scale(.68)"/>
<g transform="translate(210 196) scale(.28)"><use href="#lLeaf"/></g></g>
<g class="lPin"><path fill="#57f1cf" d="M407 95Q369 58 369 37a38 38 0 0 1 76 0Q445 59 407 95"/><circle cx="407" cy="37" r="20" fill="#0b4054"/><path d="M397 37l7 7 14-15" fill="none" stroke="#82fce0" stroke-width="5" stroke-linecap="round"/></g>
<use class="lStar" href="#lStar" x="50" y="71"/><use href="#lStar" x="460" y="145"/><use href="#lStar" x="87" y="26" transform="scale(.68)"/>
</svg>
</div>
          </section>
          <div class="lProgress"><b id="lStep"></b><span id="lSave" role="status">ذخیرهٔ خودکار متن در مرورگر</span><div><i></i></div></div>
          <div class="builder-stepper" role="tablist" aria-label="مراحل ثبت کسب‌وکار">
            ${stepLabels.map((s,i)=>`<button type="button" class="builder-step ${i===0?'is-active':''}" data-builder-step="${i}" id="builder-tab-${i}" role="tab" aria-selected="${i===0?'true':'false'}" aria-controls="builder-panel-${i}"><span class="builder-step__number">${ico(s[0])}</span><span class="builder-step__text"><em>${['مشخصات','خدمات','موقعیت','رسانه','بازبینی'][i]}</em><b>${s[1]}</b><small>${s[2]}</small></span></button>`).join('')}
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
                      <label class="builder-upload"><span>${ico('scan')}</span><b>تصویر کاور</b><small>تصویر افقی از محیط یا برند</small><input type="file" name="cover" accept="image/*"><em data-file-label="cover">انتخاب فایل</em></label>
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
                      ${['صفحه معرفی پایه','نمایش ویژه در شهر و دسته‌بندی','کمپین تخفیف و پیشنهاد ویژه','تبلیغات بنری و جایگاه ویژه','دریافت مشاوره برای انتخاب طرح'].map((x,i)=>`<label><input type="checkbox" name="promotionOptions" value="${x}" ${i===0?'checked':''}><span><b>${x}</b><small>${['ایجاد پروفایل و معرفی اطلاعات مجموعه','دیده‌شدن بیشتر در نتایج و فهرست‌ها','معرفی پیشنهادها و جذب مشتری جدید','نمایش در جایگاه‌های تبلیغاتی پینسو','کمک برای انتخاب امکانات متناسب با کسب‌وکار'][i]}</small></span></label>`).join('')}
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
            console.error('Pinsu registration form: province/town selectors are missing from the generated form markup.')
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
            const data = {openDays:[],promotionOptions:[]}
            new FormData(form).forEach((value,key) => {
                if (typeof value === 'string' && key !== 'agree') {
                    if (key === 'openDays' || key === 'promotionOptions') {
                        data[key] = data[key] || []
                        data[key].push(value)
                    } else data[key] = value
                }
            })
            data.pos = locationId
            const ok=write('businessDraft',data)
            $('#lSave').textContent=ok?'پیش‌نویس متنی ذخیره شد':'ذخیره نشد؛ فضای مرورگر را بررسی کنید.'
            if(activeStep===4&&$('#builderReview').children.length)updateRows(data)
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
        const renderReview=()=>updateRows(collect())
        const updateRows=d=>{
            const rows = [
                ['نام کسب‌وکار',d.name],['دسته‌بندی',d.category],['مسئول ثبت',d.manager],['شماره مسئول',d.mobile],
                ['معرفی کوتاه',d.summary],['خدمات',d.services],['استان و شهر',province.value+'، '+town.value],
                ['نشانی',d.address],['تلفن عمومی',d.publicPhone],['وب‌سایت',d.website],['اینستاگرام',d.instagram],
                ['ساعات کاری',d.openDays?.join('، ')],['امکانات تبلیغاتی',d.promotionOptions?.join('، ')],
            ]
            $('#builderReview').innerHTML = rows.map(([label,value],i) => `<div class="builder-review-row"><small>${esc(label)}</small><b>${esc(value || 'تکمیل نشده')}</b>${i===12?'':'<button type="button" data-edit12="'+[0,0,0,0,1,1,2,2,2,3,3,2][i]+'" aria-label="ویرایش '+esc(label)+'">ویرایش</button>'}</div>`).join('')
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
            $('#lStep').textContent='گام '+fa(activeStep+1)+' از ۵ · '+stepLabels[activeStep][1]
            $('.lProgress i').style.width=percent+'%'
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
            if(!write('draft',{...data,name:data.name.trim(),pos:locationId,reviewed:true})){
                message('ذخیره انجام نشد','برای ادامه، فضای ذخیره‌سازی مرورگر را بررسی کنید.')
                return
            }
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
                clear12()
                $('#builderImagePreview').innerHTML=imageInputs.map(({file,name})=>{
                    const url=URL.createObjectURL(file)
                    urls12.push(url)
                    return `<figure><img src="${url}" alt="${esc(file.name)}"><figcaption>${({logo:'لوگو',cover:'کاور',gallery:'گالری'})[name]} · ${esc(file.name)}</figcaption></figure>`
                }).join('')
            }
        }))
        $('#builderReview').onclick=e=>{
            const b=e.target.closest('[data-edit12]')
            if(b)switchStep(+b.dataset.edit12)
        }
        // K12 Preview hook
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
        $('#view').classList.add('l12')
        const renew = params.has('id')
        const draft = renew ? requests[id] : read('draft', null)
        const ready = !!draft && !!places[draft.pos] && !!draft.name &&
            (renew ? !!plans[draft.level] && String(id) === params.get('id') : draft.reviewed === true)
        const business = ready ? esc(draft.name) + ' · ' + places[draft.pos][1] : ''
        const pre=renew?null:read('launchChoice',null)
        let period=pre?.period===12?12:1
        const benefits = ['صفحه اختصاصی و گالری تصاویر','حضور در پیشنهادهای شهر','تبلیغ میان فهرست کسب‌وکارها','تبلیغ پایین صفحه اصلی','جایگاه بالای صفحه اصلی','کارت تبلیغاتی شناور']
        const labels = ['Silver','Gold','Diamond']
        const intros = ['برای معرفی کسب‌وکار در محله','برای دیده‌شدن در جایگاه‌های بیشتر','برای حضور در برجسته‌ترین جایگاه‌ها']
        const price = i => plans[i][1] * (period === 12 ? 10 : 1)
        const duration = () => period === 12 ? 'یک سال' : 'یک ماه'
        const row = (key,value) => `<div class="kb-line"><span>${key}</span><b>${value}</b></div>`
        const badge = i => `<span class="kb-badge kb-tone${i}">${ico(plans[i][3])}</span>`
        const heading = $('main h1')
        const stage = (step, t, desc) => {
            $('#view').dataset.phase=step
            heading.textContent = t
            document.title = t + ' | ' + brand
            heading.tabIndex = -1
            out.innerHTML = `<p class="kb-sub">${desc}</p>
                ${ready&&!renew&&step===0?'<a class="lEdit" href="'+url('submit')+'">'+ico('pencil')+' ویرایش مشخصات</a>':''}
                <div class="kb-track">${['انتخاب طرح','پرداخت','رسید'].map((name,i) =>
                    `<span class="${i<=step?'reached':''}" ${i===step?'aria-current="step"':''}><b>${i<step?ico('check'):fa(i+1)}</b>${name}</span>`).join('')}</div>
                <div id="kb-stage"></div>`
            heading.focus({preventScroll:true})
            window.scrollTo({top:0,behavior:'instant'})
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
                    return `<article class="kb-plan kb-tone${i}" style="--delay:${i*65}ms">
                        <div class="kb-head">${badge(i)}<div><small lang="en">${labels[i]}</small><h2>${name}</h2></div>
                        ${i===1&&!renew?'<b class="kb-pick">'+ico('sparkles')+' پیشنهاد ما</b>':''}</div>
                        <p>${intros[i]}</p>
                        <div class="lSlots">${Array.from({length:5},(_,k)=>'<i class="'+(k<=2*i?'lit':'')+'"></i>').join('')}<b>${fa(1+i*2)} جایگاه تبلیغاتی</b></div>
                        <div class="kb-price"><strong>${price(i).toLocaleString('fa-IR')}</strong> تومان <small>/ ${duration()}</small></div>
                        <div class="kb-saved">${period===12?money(2*monthly)+' صرفه‌جویی':'پرداخت ماهانه'}</div>
                        <ul>${features.map(f=>'<li>'+ico('check')+f+'</li>').join('')}</ul>
                        <button class="kb-action" data-plan="${i}">${ready?(renew?'تمدید ':'انتخاب ')+name:'شروع ثبت کسب‌وکار'} ${ico('arrow-left')}</button>
                    </article>`
                }).join('')
                all('[data-plan]').forEach(el=>el.onclick=()=>{
                    const level=Number(el.dataset.plan)
                    if(!renew)write('launchChoice',{level,period})
                    if(ready)pay(level)
                    else goto('submit')
                })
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
            $('#revise').onclick=choosePlan
            $('#kb-stage .kb-pass').insertAdjacentHTML('beforeend','<div class="lStripe"></div>')
            $('#mockPay').onclick = e => {
                const latest = read('subscriptions', [])
                const active = renew ? latest[id] : read('draft', null)
                if (JSON.stringify(active)!==JSON.stringify(draft)) {
                    $('.kb-error').textContent = 'وضعیت درخواست تغییر کرده است. صفحه را دوباره باز کنید.'
                    return
                }
                e.currentTarget.disabled = true
                const now12=Date.now(),code12='KV-'+now12.toString(36).toUpperCase()
                const updated = {...draft,level,months:(renew?draft.months:0)+period,receipts:[...(draft.receipts||[]),{when:now12,code:code12,sum:total,duration:period}]}
                if (renew) latest[id] = updated
                else latest.push(updated)
                if (!write('subscriptions',latest)) {
                    $('.kb-error').textContent = 'برای ذخیره رسید، فضای ذخیره‌سازی مرورگر را فعال کنید.'
                    e.currentTarget.disabled = false
                    return
                }
                const paidKey=String(renew?id:latest.length-1)
                write('ownerActive',paidKey)
                if(!renew){
                    write('draft',null)
                    write('launchChoice',null)
                    const prior=read('businessDraft',null)
                    if(prior&&prior.name?.trim()===draft.name&&Object.keys(prior).every(k=>k==='name'||JSON.stringify(prior[k])===JSON.stringify(draft[k])))write('businessDraft',null)
                }
                stage(2,'پرداخت نمایشی موفق بود','هیچ مبلغی از حساب شما کسر نشده است.')
                $('#kb-stage').innerHTML = `<section class="kb-receipt">
                    <div class="kb-done">${ico('check')}</div>
                    <h2>${renew?'اعتبار اشتراک اضافه شد':'مشخصات کسب‌وکار شما ثبت شد'}</h2>
                    <p>منتظر تأیید باشید. کسب‌وکار شما پس از تأیید مدیر منتشر می‌شود.</p>
                    <div class="lCode">${row('شناسهٔ رسید نمایشی',code12)}${row('تاریخ',new Date(now12).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran'}))}</div>
                    ${row('کسب‌وکار',business)}${row('طرح '+name,duration())}${row('اعتبار کل',fa(updated.months)+' ماه')}${row('مبلغ نمایشی',money(total))}
                    <a class="kb-action" href="${ownerLink(paidKey)}">ورود به پنل کسب‌وکار ${ico('arrow-left')}</a>
                    <div class="lActions"><button id="lPrint">${ico('printer')} چاپ رسید</button><a href="${url('account')}">حساب شخصی</a></div><small>رسید فقط در این مرورگر ذخیره شد.</small></section>`
                $('#lPrint').onclick=()=>window.print()
                icons()
            }
        }
        choosePlan()
        if(ready&&!renew&&Number.isInteger(pre?.level)&&plans[pre.level]){
            const selected=$('[data-plan="'+pre.level+'"]')
            selected?.closest('article').classList.add('lChosen')
            if(selected)selected.firstChild.textContent='ادامه با طرح '+plans[pre.level][0]+' '
        }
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
    // Pinsu Skyline 13
    {
        const footer=$('#popular').closest('footer')
        const logo=footer.querySelector('.brand img')?.outerHTML||''
        const popular=$('#popular').outerHTML
        const local=esc(city),site=esc(brand)
        const mobile=matchMedia('(max-width:760px)')
        const parts=[
            ['گشت‌وگذار','compass',[['همهٔ خدمات','categories'],['مجله شهرها','journal'],['علاقه‌مندی‌ها','favorites'],['نوبت‌های من','account?tab=times']]],
            ['صاحبان کسب‌وکار','store',[['ثبت کسب‌وکار','submit'],['طرح‌ها و تعرفه‌ها','plans'],['پنل کسب‌وکار','account?panel=owner'],['راهنمای ثبت','help']]],
            ['همراه شما','life-buoy',[['درباره ما','about'],['تماس با ما','contact'],['مرکز راهنما','help'],['شرایط استفاده','terms']]]
        ]
        const panel=(name,icon,markup,i)=>`<section class="fGroup"><h3><span>${ico(icon)}${name}</span><button aria-controls="fPart${i}" aria-expanded="false">${ico(icon)}${name}${ico('chevron-down')}</button></h3><div class="fPart" id="fPart${i}">${markup}</div></section>`
        footer.classList.add('f13')
        footer.innerHTML=`<div class="fHero"><div class="wrap">
          <div class="fCopy"><span>${ico('sparkles')} برای صاحبان کسب‌وکار</span>
            <h2>در شهر خودتان <em>دیده شوید</em></h2>
            <p>خدمات، تصاویر و راه‌های ارتباطی‌تان را در یک صفحه به مشتری‌های محلی معرفی کنید.</p>
            <div><a href="${url('submit')}">ثبت کسب‌وکار ${ico('arrow-left')}</a><a href="${url('plans')}">مقایسهٔ طرح‌ها ${ico('chevron-left')}</a></div>
          </div>
          <div class="fView"><svg class="fTown" viewBox="0 0 760 280" aria-hidden="true">
<defs>
<linearGradient id="fSky13" x2="0" y2="1"><stop stop-color="#132f50" stop-opacity="0"/><stop offset=".76" stop-color="#227781"/><stop offset="1" stop-color="#52ceb2"/></linearGradient>
<linearGradient id="fGlass13" x2="0" y2="1"><stop stop-color="#ffd791"/><stop offset="1" stop-color="#e97951"/></linearGradient>
<radialGradient id="fGlow13"><stop stop-color="#ffe4a0" stop-opacity=".46"/><stop offset="1" stop-color="#ffe4a0" stop-opacity="0"/></radialGradient>
<path id="fTwinkle13" fill="#ffdb9a" d="M0-6Q.5-.5 6 0Q.5.5 0 6Q-.5.5-6 0Q-.5-.5 0-6"/>
<g id="fTree13"><path d="M0 0q-35-5 0-105Q35-5 0 0" fill="#0b4855"/><path d="M0 0q35-5 0-105" fill="#15696c"/><path d="M0 8V-54M-8-43l8 13 9-16" stroke="#0a2b3c" stroke-width="3" fill="none"/></g>
<g id="fLamp13"><path d="M0 0v-52" stroke="#071d35" stroke-width="4"/><circle cy="-56" r="36" fill="url(#fGlow13)"/><circle cy="-56" r="6" fill="#ffe999"/><path d="M-9-60l9-7 9 7" fill="#11253c"/></g>
<g id="fShop13">
<path fill="#528c94" d="M0 0h110v98H0z"/><path fill="#23536b" d="M110 0l19 11v87h-19z"/>
<path fill="#18384b" d="M-5-5h120v11H-5zM7 39h96v59H7z"/>
<path fill="url(#fGlass13)" d="M12 44h53v46H12zM73 44h25v54H73z"/>
<path stroke="#273d4c" stroke-width="3" d="M38 44v46M12 67h53M73 63h25"/>
<path d="M-5 38L4 14h102l9 24Z" fill="#ffd7a0"/>
<path d="M-5 38L4 14h14l-6 24zm34 0 4-24h14l-1 24zm34 0-1-24h14l4 24zm34 0-6-24h15l9 24Z" fill="#ed7355"/>
<path d="M-5 38h120v6H-5z" fill="#743e39"/><path d="M4 98h105" stroke="#89a9a0" stroke-width="4"/>
</g>
<g id="fHome13"><path fill="#49838b" d="M0 0h88v81H0z"/><path fill="#24536c" d="M88 0h16v81H88z"/><path fill="#14374c" d="M-9 3l19-30h76l24 30Z"/><path fill="#397477" d="M21 1l24-28L69 1Z"/><path fill="#ffbc74" d="M40-11h10V0H40zM10 15h13v20H10zM65 15h13v20H65zM10 49h13v20H10z"/><path class="fLit" d="M65 49h13v20H65zM38 15h13v20H38z" fill="#ffd381"/><path fill="#0d364a" d="M34 81V55a10 10 0 0 1 20 0v26Z"/></g>
</defs>
<path fill="url(#fSky13)" d="M0 0h760v253H0z"/>
<circle cx="183" cy="74" r="69" fill="url(#fGlow13)"/><path fill="#ffe6aa" d="M193 48a29 29 0 1 0 19 41 30 30 0 0 1-19-41"/>
${Array.from({length:44},(_,i)=>'<circle cx="'+(23+i*239%707)+'" cy="'+(12+i*97%111)+'" r="'+(i%4*.35+.6)+'" fill="#cefbfa" opacity=".66"/>').join('')}
<g class="fStars"><use href="#fTwinkle13" x="85" y="46"/><use href="#fTwinkle13" x="352" y="64"/><use href="#fTwinkle13" x="602" y="42"/><use href="#fTwinkle13" x="256" y="38"/></g>
<path class="fCloud" fill="#b3eef0" opacity=".21" d="M15 111q42-23 119 0zm180-19q56-24 110 0zm283 4q44-15 100 0z"/>
<path d="M0 111l92 41 62-29 122 42 100-52 90 40 77-46 97 50 120-55v138H0" fill="#1e5266"/>
<path d="M0 165l180-28 146 46 145-50 183 32 106-39v108H0" fill="#103f58"/>
${Array.from({length:25},(_,i)=>{
 const h=35+(i*43)%96
 return '<g transform="translate('+i*31+' '+(239-h)+')"><rect width="29" height="'+h+'" fill="'+(i%2?'#153b55':'#1c4963')+'"/>'+Array.from({length:Math.floor(h/13)*2},(_,j)=>'<rect x="'+(j%2*11+6)+'" y="'+(7+Math.floor(j/2)*12)+'" width="6" height="6" rx="1" fill="'+((i+j*3)%7===0?'#ffcd83':'#3e7180')+'"/>').join('')+'</g>'
}).join('')}
<path d="M308 237l5-133h43l6 133Z" fill="#bc7956"/><path d="M313 104h43l-21-66Z" fill="#ed9863"/><path d="M335 38l4 66h17Z" fill="#9a4f49"/><path d="M318 112l-2 119m11-119-1 111m11-111v119m10-119 3 127" stroke="#794a45" stroke-width="5"/><path d="M310 106h49" stroke="#ffcc84" stroke-width="5"/>
<use href="#fHome13" x="76" y="155"/><use href="#fHome13" transform="translate(405 174) scale(.8)"/>
<use href="#fHome13" x="587" y="156"/><use href="#fTree13" transform="translate(174 235) scale(1.37)"/><use href="#fTree13" x="445" y="236"/>
<use href="#fShop13" x="208" y="140"/><use href="#fShop13" transform="translate(487 149) scale(.91)"/>
<use href="#fTree13" x="47" y="238"/><use href="#fTree13" x="370" y="236"/><use href="#fTree13" x="679" y="237"/>
<use href="#fLamp13" x="144" y="238"/><use href="#fLamp13" x="389" y="238"/><use href="#fLamp13" x="615" y="238"/>
<g class="fPin"><path fill="#63f2d5" d="M537 126q-29-28-29-45a29 29 0 0 1 58 0q0 17-29 45Z"/><circle cx="537" cy="81" r="12" fill="#103752"/><circle cx="537" cy="81" r="5" fill="#fff"/></g>
<path fill="#0b2138" d="M0 238h760v42H0z"/><path d="M0 240h760" stroke="#407477" stroke-width="3"/><path d="M0 265h760" stroke="#597588" stroke-width="2" stroke-dasharray="27 16"/>
<g class="fDrive"><g transform="translate(210 235)"><path fill="#ffba59" d="M0 18l3-12 15-3 10-13h34L75 4l8 3v11Z"/><path fill="#113b52" d="M25 3l6-10h11V3zm21 0V-7h14L70 3Z"/><path fill="#ffecbd" opacity=".28" d="M3 9l-57 8H3Z"/><path stroke="#fff1ba" stroke-width="4" d="M2 9h6"/><path stroke="#ec5040" stroke-width="5" d="M78 9h5"/>
<circle cx="18" cy="18" r="7" stroke="#061627" stroke-width="5" fill="#a5cbce"/><circle cx="66" cy="18" r="7" stroke="#061627" stroke-width="5" fill="#a5cbce"/></g></g>
</svg>
<button id="fMotion" aria-label="توقف حرکت شهر" title="توقف حرکت شهر">${ico("pause")}${ico("play")}</button></div></div></div>
          <div class="wrap fBody"><div class="fCols"><div class="fIntro">
             <a href="${url('home')}" class="fLogo">${logo}<b>${site}</b></a>
             <p>از کافه‌های محله تا خدمات روزمره، کسب‌وکارهای شهرتان را پیدا کنید و با هم مقایسه کنید.</p>
             <div class="fTools"><button data-open="place" aria-label="تغییر شهر، ${local}">${ico('map-pin')}${local}${ico('chevron-down')}</button>
             <button data-open="search">${ico('search')} جست‌وجو</button></div>
          </div>
          ${parts.map(([name,icon,links],i)=>panel(name,icon,links.map(([text,key])=>`<a href="${url(key)}">${text}</a>`).join(''),i)).join('')}</div>
          ${panel('جست‌وجوهای محبوب در '+local,'trending-up',popular+'<button id="more" aria-controls="popular" aria-expanded="false">مشاهده بیشتر</button>',3)}
          <div class="fEnd"><p>${ico('info')}<span>نسخهٔ نمایشی ${site} · رزرو، پرداخت و ارسال اطلاعات واقعی انجام نمی‌شود.</span></p>
          <button id="backtop">بازگشت به بالا ${ico('arrow-up')}</button></div></div>`
        const toggles=[...footer.querySelectorAll('h3 button')]
        function toggle(b,open){
            const el=document.getElementById(b.getAttribute('aria-controls'))
            b.setAttribute('aria-expanded',String(open))
            el.hidden=!open
            if(open&&mobile.matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&el.animate)
                el.animate([{opacity:0,transform:'translateY(-7px)'},{opacity:1,transform:'translateY(0)'}],{duration:285,easing:'ease-out'})
        }
        function sync(){toggles.forEach(b=>toggle(b,!mobile.matches))}
        toggles.forEach(b=>b.onclick=()=>toggle(b,b.getAttribute('aria-expanded')!=='true'))
        sync()
        if(mobile.addEventListener)mobile.addEventListener('change',sync)
        else mobile.addListener(sync)
        const more=footer.querySelector('#more')
        more.onclick=()=>{
            if(more.getAttribute('aria-expanded')==='true'){
                requestAnimationFrame(()=>more.scrollIntoView({block:'nearest',behavior:'instant'}))
            }
        }
        const pause=$('#fMotion')
        pause.onclick=()=>{
            const label=footer.classList.toggle('fPaused')?'ادامهٔ حرکت شهر':'توقف حرکت شهر'
            pause.setAttribute('aria-label',label)
            pause.title=label
        }
        if('IntersectionObserver' in window){
            const observer=new IntersectionObserver(entries=>{
                const entry=entries[entries.length-1]
                footer.classList.toggle('fRunning',entry.isIntersecting)
                if(entry.isIntersecting)footer.classList.add('fArrived')
            })
            observer.observe(footer)
        }else footer.classList.add('fRunning')
    }

    const controls = null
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
    // Pinsu Districts 16
    function d16Browse(g){
      return url('category')+'?browse=1'+(g==null?'':'&family='+g)
    }
    function d16Heading(t,subtitle,search){
      return `<div class="sTop dHero">
      <svg class="dArt" viewBox="0 0 400 190" aria-hidden="true">
        <defs>
        <linearGradient id="dGlow" x2="0" y2="1"><stop stop-color="#ffe2a2"/><stop offset="1" stop-color="#ff995e"/></linearGradient>
        <linearGradient id="dGlass" x2="1" y2="1"><stop stop-color="#5abac3"/><stop offset="1" stop-color="#246283"/></linearGradient>
        <pattern id="dw16" width="13" height="16" patternUnits="userSpaceOnUse"><rect width="6" height="8" fill="#a2ece3" opacity=".34"/></pattern>
        </defs>
        <circle cx="186" cy="145" r="127" fill="none" stroke="#90d5d9" stroke-opacity=".16"/>
        <circle cx="186" cy="145" r="110" fill="#4590b6" opacity=".14"/>
        <circle cx="112" cy="74" r="31" fill="url(#dGlow)"/>
        <path d="M25 168V91H64V61H93V115H135V83H169V133H221V88H267V40H305V96H349V168" fill="#28607c"/>
        <path d="M25 168V91H64V61H93V115H135V83H169V133H221V88H267V40H305V96H349V168" fill="url(#dw16)"/>
        <path d="M8 169H388" stroke="#99ebdd" stroke-width="2" stroke-linecap="round"/>
        <rect x="104" y="81" width="176" height="87" rx="4" fill="#ffda9d"/>
        <path d="M280 83l19 13v72h-19" fill="#e69f63"/>
        <rect x="119" y="108" width="89" height="48" rx="2" fill="url(#dGlass)" stroke="#123b56" stroke-width="5"/>
        <path d="M135 145l18-21m-8 22l18-21m16 14l12-14" stroke="#91e7de" stroke-width="4" opacity=".7"/>
        <path d="M220 168v-59h43v59" fill="#22506a" stroke="#123b56" stroke-width="5"/>
        <rect x="229" y="118" width="25" height="26" fill="#92d1d5"/>
        <circle cx="253" cy="153" r="3" fill="#ffde8a"/>
        <g transform="translate(95 75)">
          ${Array.from({length:9},(_,i)=>`<path d="M${10+i*20} 0h20L${(i+1)*22} 29a11 11 0 0 1-22 0Z" fill="${i%2?'#fff5dc':'#32cfba'}"/>`).join('')}
        </g>
        <g fill="#36b798"><path d="M78 164Q36 143 66 103Q85 79 92 126T78 164"/><ellipse cx="325" cy="136" rx="18" ry="27"/></g>
        <path d="M76 168v-43m249 43v-35" stroke="#14546a" stroke-width="5"/>
        <g class="dBob"><path d="M194 67Q171 43 171 30a23 23 0 1 1 46 0Q217 43 194 67" fill="#ff796e"/><circle cx="194" cy="30" r="10" fill="#fff9ee"/></g>
        <g class="dShine" fill="#fff3ac"><path d="m49 39 3-9 3 9 9 3-9 3-3 9-3-9-9-3zm284 28 2-7 2 7 7 2-7 2-2 7-2-7-7-2z"/><circle cx="242" cy="33" r="3"/><circle cx="136" cy="24" r="2"/></g>
      </svg>
      <div class="dKicker">${subtitle}</div>
      <h1>${esc(t)} <button data-open="place">${ico('map-pin')}${esc(city)}${ico('chevron-down')}</button></h1>
      <form><label>${ico('search')}<input type="search" id="searchText" aria-label="${search}" maxlength="90" placeholder="${search}" autocomplete="off"></label><button aria-label="جست‌وجو">${ico('arrow-left')}</button></form></div>`
    }
    function d16Hub(root){
      const choice=params.get('family'),g=choice!==null&&/^\d+$/.test(choice)&&groups[+choice]?+choice:-1
      const family=groups[g],text=family?family.name:'دسته‌بندی خدمات'
      document.title=text+' | '+brand
      const crumb=`<a href="${url('home')}">خانه</a> ${ico('chevron-left')} ${family?`<a href="${d16Browse()}">دسته‌بندی‌ها</a>`:'راهنمای خدمات'}`
      root.innerHTML=d16Heading(text,crumb,family?'جست‌وجو در زیردسته‌های این گروه':'جست‌وجوی دسته یا خدمت')+`<div class="dBar"><h2 aria-live="polite"></h2><a href="${url('categories')}">همه خدمات ${ico('arrow-left')}</a></div><div id="dGrid"></div>`
      const q=$('#searchText'),grid=$('#dGrid')
      const norm=s=>normalize(s).replaceAll('آ','ا')
      q.value=(params.get('find')||'').slice(0,90)
      function draw(){
        const words=q.value.trim().split(/\s+/).map(norm).filter(Boolean)
        const matches=services.map((s,i)=>({...s,i})).filter(s=>(g<0||s.g===g)&&words.every(w=>norm(s.group+s.name).includes(w)))
        const families=g<0&&!words.length
        $('.dBar h2').textContent=families?fa(groups.length)+' گروه اصلی · '+fa(services.length)+' زیردسته':fa(matches.length)+(words.length?' نتیجه':' زیردسته')
        grid.className=families?'dFamilies':'dSubs'
        grid.innerHTML=(families?groups:matches).map((s,i)=>{
          const c=families?i:s.g
          return `<a style="--d:${Math.min(i,10)*32}ms;--h:${[174,341,216,265,30,151,195,356][c%8]}" href="${families?d16Browse(i):url('category',s.i)}">
          <span>${ico(s.icon||'store')}</span><div><b>${esc(s.name)}</b><small>${families?fa(s.children.length)+' زیردسته':esc(s.group)}</small></div>${ico('chevron-left')}</a>`
        }).join('')||`<div class="qBlank">${ico('search-x')}<h2>خدمتی با این نام پیدا نشد</h2><button id="dClear">پاک کردن جست‌وجو</button></div>`
        if($('#dClear'))$('#dClear').onclick=()=>{q.value='';draw();q.focus()}
        try{history.replaceState(null,'',d16Browse(g<0?null:g)+(q.value?'&find='+encodeURIComponent(q.value):''))}catch{}
        lucide.createIcons({root:grid})
      }
      let wait
      q.oninput=()=>{clearTimeout(wait);wait=setTimeout(draw,140)}
      $('.dHero form').onsubmit=e=>{e.preventDefault();clearTimeout(wait);draw();grid.querySelector('a')?.focus()}
      icons();draw()
    }
    function d16Sub(){
      const peers=services.map((s,i)=>({...s,i})).filter(s=>s.g===topic.g&&s.i!==category)
      return `<div class="dPeers"><a href="${d16Browse(topic.g)}">${ico('grid-2x2')}همهٔ زیردسته‌ها</a>${peers.slice(0,4).map(s=>`<a href="${url('category',s.i)}">${esc(s.name)}</a>`).join('')}</div>`
    }
    if (['search','categories','category'].includes(page)) {
      // Pinsu Discovery 15
      queueMicrotask(()=>{
      const sub=page==='category',directory16=page==='categories',root=sub?$('#cafesPage'):$('#view')
      if(sub)root.id='view'
      if(sub||directory16){
        root.classList.add('q14','s15','d16')
        if(sub&&(params.has('browse')||!params.has('id')||!services[Number(params.get('id'))])){d16Hub(root);return}
        document.title=(sub?topic.name:'همه خدمات')+' در '+city+' | '+brand
      }
      const stock=sub?cafeData:catalog(cityIndex),geo={"آذربایجان شرقی":{"تبریز":[46.2919,38.08],"آبش احمد":[47.317,39.0432],"آذرشهر":[45.9783,37.759],"آقکند":[48.06547,37.25777],"اچاچی":[47.7961,37.3959],"اربطان":[45.7172,38.4838],"اسکو":[46.12258,37.91504],"اهر":[47.0699,38.4774],"ایلخچی":[45.979,37.9373],"باسمنج":[46.4748,37.9958],"بخشایش":[46.946,38.1325],"بستان آباد":[46.83542,37.84633],"بناب":[46.0561,37.3404],"بناب مرند":[45.90722,38.42806],"تبریز1-":[46.2919,38.08],"تبریز2-":[46.2919,38.08],"تبریز3-":[46.2919,38.08],"تبریز4-":[46.2919,38.08],"ترک":[47.771,37.6163],"ترکمانچای":[47.3911,37.5817],"تسوج":[45.35953,38.31625],"تیکمه داش":[46.9376,37.7257],"تیمورلو":[45.4773,37.9233],"جلفا":[45.63329,38.93788],"جوان قلعه":[45.9733,37.4968],"خاروانا":[46.1698,38.6851],"خامنه":[45.6298,38.1935],"خداجو(خراجو)":[46.53028,37.31083],"خسروشاه":[46.05305,37.9568],"خمارلو":[47.03288,39.15889],"خواجه":[46.5828,38.1529],"خوشه مهر":[46.14028,37.30944],"دوزدوزان":[47.1199,37.9497],"زرنق":[47.0828,38.0911],"زنوز":[45.8302,38.588],"سراب":[47.5367,37.9408],"سردرود":[46.14763,38.02613],"سهند":[46.1103,37.95104],"سیس":[45.8126,38.1998],"سیه رود":[46.0023,38.8694],"شبستر":[45.7028,38.1804],"شربیان":[47.1012,37.8817],"شرفخانه":[45.48815,38.17706],"شندآباد":[45.62973,38.14373],"صوفیان":[45.9806,38.2775],"عجب شیر":[45.8943,37.4776],"قره آغاج":[46.9768,37.1303],"کشکسرای":[45.56708,38.45838],"کلوانق":[46.9894,38.1002],"کلیبر":[47.03909,38.86509],"کوزه کنان":[45.5795,38.1911],"گوگان":[45.904,37.7831],"لیلان":[46.2065,37.01099],"مبارک شهر":[46.05814,37.18161],"مراغه":[46.23909,37.39206],"مرند":[45.7749,38.4329],"ملکان":[46.10345,37.14258],"ممقان":[45.9757,37.843],"مهربان":[47.13169,38.0813],"میانه":[47.715,37.421],"نظرکهریزی":[46.763,37.347],"وایقان":[45.713,38.1294],"ورزقان":[46.6488,38.5088],"هادیشهر":[45.6623,38.8479],"هریس":[47.11678,38.24816],"هشترود":[47.0508,37.4779],"هوراند":[47.3683,38.8605],"یامچی":[45.6377,38.5234]},"آذربایجان غربی":{"ارومیه":[45.07605,37.55274],"آواجیق":[44.1539,39.3302],"اشنویه":[45.0983,37.0397],"ایواوغلی":[45.20648,38.7146],"باروق":[46.3249,36.9583],"بازرگان":[44.3875,39.3915],"بوکان":[46.2089,36.521],"پلدشت":[45.071,39.348],"پیرانشهر":[45.1413,36.701],"تازه شهر":[44.6921,38.1757],"تازه کندنصرت آباد":[47.2187,36.6111],"تکاب":[47.1133,36.4009],"چهاربرج":[45.9772,37.125],"حاجیلار":[45.0938,38.8659],"خلیفان":[45.7967,36.5076],"خوی":[44.9521,38.5503],"دیزج دیز":[45.02447,38.4619],"ربط":[45.5542,36.2092],"زرآباد":[44.58444,38.805],"سردشت":[45.4788,36.1552],"سرو":[44.6424,37.727],"سلماس":[44.7653,38.1973],"سیلوانه":[44.7987,37.3879],"سیمینه":[46.1534,36.7303],"سیه چشمه":[44.38416,39.06508],"شاهین دژ":[46.5669,36.6793],"شوط":[44.77,39.2192],"فیرورق":[44.8359,38.58],"قره ضیاءالدین":[45.0255,38.8915],"قطور":[46.5436,36.8579],"قوشچی":[45.0371,37.993],"کشاورز":[46.3574,36.8355],"گوگ تپه":[45.80472,36.86972],"لاجان":[45.265,36.80889],"ماکو":[44.46035,39.28992],"محمدیار":[45.5169,36.9861],"محمودآباد":[46.5244,36.7178],"مرگنلر":[44.95306,39.14611],"مهاباد":[45.7222,36.7631],"میاندوآب":[46.10961,36.96667],"میرآباد":[45.372,36.4053],"نازک علیا":[45.05861,39.01111],"نالوس":[45.1439,36.9834],"نقده":[45.388,36.9553],"نلاس":[45.4934,36.2644],"نوشین":[45.0513,37.7349],"یولاگلدی":[44.818,39.2848]},"اردبیل":{"اردبیل":[48.2933,38.2498],"آبی بیگلو":[48.55092,38.28126],"اردیموسی":[48.13222,38.20056],"اسلام اباد":[47.71484,39.58335],"اصلاندوز":[47.4056,39.4439],"بیله سوار":[48.35463,39.37961],"پارس آباد":[47.9174,39.6482],"تازه کندانگوت":[47.74417,39.04583],"ثمرین":[48.135,38.3558],"جعفرآباد":[48.6409,37.17833],"خلخال":[48.52928,37.61837],"رضی":[48.09461,38.62935],"زهرا":[48.292,39.0472],"سرعین":[48.0746,38.1494],"عنبران":[48.43194,38.4875],"فخراباد":[47.8628,38.5241],"قصابه":[47.54541,38.38879],"کلور":[48.72238,37.38846],"کوراییم":[48.23586,37.95509],"گرمی":[48.0801,39.0215],"گیوی":[48.34204,37.68585],"لاهرود":[47.83215,38.50886],"مرادلو":[47.7478,38.7471],"مشگین شهر":[47.682,38.399],"مغان سر":[48.01583,39.57556],"نمین":[48.4839,38.4269],"نیر":[47.9986,38.0346],"هشتجین":[48.32155,37.36885],"هیر":[48.5065,38.0802]},"اصفهان":{"اصفهان":[51.67462,32.65246],"آران وبیدگل":[51.48291,34.05751],"ابریشم":[51.57325,32.55613],"ابوزیدآباد":[51.76737,33.9023],"اردستان":[52.36981,33.37939],"اژیه":[52.3789,32.4401],"اصغرآباد":[51.48042,32.65236],"افوس":[50.093,33.0241],"انارک":[53.69947,33.31077],"ایمانشهر":[51.47704,32.47352],"بادرود":[52.0085,33.6908],"باغ بهادران":[51.1883,32.3773],"باغشاد":[51.23194,32.37889],"بافران":[53.14232,32.83728],"برزک":[51.2253,33.7828],"برف انبار":[50.19366,33.00315],"بویین ومیاندشت":[50.16432,33.07612],"بهاران شهر":[51.54243,32.51216],"بهارستان":[51.77312,32.48814],"بیده":[51.65215,30.9472],"پیربکران":[51.55969,32.46786],"تودشک":[52.6835,32.7339],"تیران":[51.15381,32.70328],"جندق":[54.415,34.0423],"جوزدان":[51.37297,32.55605],"جوشقان قالی":[51.212,33.5888],"چادگان":[50.62873,32.76825],"چرمهین":[51.19474,32.33892],"چمگردان":[51.33943,32.39333],"حبیب آباد":[51.77633,32.83057],"حسن اباد":[50.0589,33.3782],"حنا":[51.7245,31.1972],"خالدآباد":[51.98833,33.70087],"خمینی شهر":[51.53609,32.6856],"خوانسار":[50.31497,33.22052],"خور":[55.08329,33.77512],"خورزوق":[51.64685,32.778],"داران":[50.4108,32.98741],"دامنه":[50.48862,33.01616],"درچه":[51.55743,32.61228],"دستگرد":[51.66361,32.80208],"دولت آباد":[51.69553,32.79978],"ده سرخ":[51.66466,32.40984],"دهاقان":[51.64731,31.93986],"دهق":[50.95855,33.10391],"دیزیچه":[51.51022,32.38753],"رزوه":[50.56967,32.83602],"رضوانشهر":[51.104,32.7055],"زازران":[51.49825,32.60368],"زاینده رود":[51.2699,32.3881],"زرین شهر":[51.3737,32.3887],"زواره":[52.4949,33.4469],"زیار":[51.93766,32.5095],"زیباشهر":[51.56779,32.38244],"سجزی":[52.1243,32.6907],"سده لنجان":[51.31601,32.37872],"سفیدشهر":[51.3518,34.1265],"سمیرم":[51.56667,31.41667],"سین":[51.65636,32.85339],"شاپورآباد":[51.7432,32.8435],"شاهین شهر":[51.5529,32.85788],"شهرضا":[51.86407,32.00877],"طالخونچه":[51.5639,32.2662],"طرق رود":[51.79908,33.35353],"عسگران":[50.85293,32.86513],"علویجه":[51.08331,33.0548],"فتح آباد":[51.5425,31.60028],"فرخی":[54.9471,33.8449],"فریدونشهر":[50.11991,32.94195],"فلاورجان":[51.50973,32.5553],"فولادشهر":[51.39673,32.48664],"قمصر":[51.43202,33.75],"قهجاورستان":[51.83882,32.70247],"قهدریجان":[51.45367,32.5773],"کاشان":[51.42769,33.98237],"کامو و چوگان":[51.26872,33.62537],"کرکوند":[51.44584,32.34244],"کلیشادوسودرجان":[51.52758,32.55118],"کمشچه":[51.8098,32.9054],"کمه":[51.59382,31.06711],"کوشک":[51.49955,32.64219],"کوهپایه":[52.43892,32.71511],"کهریزسنگ":[51.48164,32.62716],"گرگاب":[51.59732,32.86591],"گزبرخوار":[51.6212,32.8126],"گلپایگان":[50.28836,33.4537],"گلدشت":[51.43926,32.62837],"گلشن":[51.7523,31.9355],"گلشهر":[50.4755,33.513],"گوگد":[50.35249,33.47558],"لای بید":[50.69433,33.4597],"مبارکه":[51.50205,32.34612],"مجلسی":[51.5,32.19891],"محمدآباد":[51.3824,34.1025],"مشکات":[51.2651,34.1769],"منظریه":[51.86722,31.94528],"مهاباد":[52.2133,33.5252],"میمه":[51.1734,33.4467],"نایین":[53.08693,32.86004],"نجف آباد":[51.36525,32.63464],"نصرآباد":[52.0632,32.2795],"نطنز":[51.91808,33.51118],"نوش آباد":[51.4368,34.0797],"نیاسر":[51.14869,33.97258],"نیک آباد":[52.2032,32.3042],"ورزنه":[52.64778,32.41972],"ورنامخواست":[51.3787,32.3564],"وزوان":[51.1847,33.4184],"ونک":[51.32551,31.5274],"هرند":[52.4355,32.5626]},"البرز":{"کرج":[50.99155,35.83266],"آسارا":[51.19468,36.03705],"اشتهارد":[50.3662,35.7255],"تنکمان":[50.61509,35.8912],"چهارباغ":[50.8481,35.8389],"شهرجدیدهشتگرد":[50.72678,35.99534],"طالقان":[50.76908,36.17449],"فردیس":[50.98483,35.7292],"کمال شهر":[50.87424,35.86187],"کوهسار":[50.7921,35.9627],"گرمدره":[51.06865,35.74803],"گلسار":[50.77139,35.91417],"ماهدشت":[50.811,35.7298],"محمدشهر":[50.9171,35.763],"مشکین دشت":[50.9421,35.751],"نظرآباد":[50.60607,35.95411],"هشتگرد":[50.6799,35.962]},"ایلام":{"ایلام":[46.4227,33.6374],"آبدانان":[47.4198,32.9926],"آسمان آباد":[46.4613,33.8531],"ارکواز":[46.5983,33.3828],"ایوان":[46.3097,33.8272],"بدره":[47.03708,33.30573],"بلاوه":[46.80361,33.66722],"پهله":[46.88439,33.00966],"توحید":[47.0679,33.7281],"چشمه شیرین":[47.15944,33.27306],"چوار":[46.2979,33.6953],"دره شهر":[47.3799,33.14447],"دلگشا":[46.5948,33.4057],"دهلران":[47.2679,32.6941],"زرنه":[46.1826,33.9285],"سراب باغ":[47.57381,32.89813],"سرابله":[46.56578,33.76772],"شباب":[46.6376,33.748],"صالح آباد":[46.188,33.4697],"لومار":[46.814,33.56522],"ماژین":[47.78934,32.95549],"مورموری":[47.6784,32.7262],"موسیان":[47.3767,32.521],"مهر":[46.461,33.437],"مهران":[46.1646,33.1222],"میمه":[46.9196,33.228]},"بوشهر":{"بوشهر":[50.83657,28.96887],"آب پخش":[51.07423,29.35862],"آباد":[51.25263,29.0247],"آبدان":[51.76815,28.0799],"امام حسن":[50.26307,29.84263],"انارستان":[52.06186,28.0307],"اهرم":[51.2746,28.8826],"بادوله":[51.50092,28.39683],"برازجان":[51.2188,29.2699],"بردخون":[51.4772,28.0624],"بردستان":[51.96076,27.87327],"بندردیر":[51.9378,27.8399],"بندردیلم":[50.159,30.0542],"بندرریگ":[50.62698,29.4879],"بندرکنگان":[52.0624,27.8341],"بندرگناوه":[50.517,29.5791],"بنک":[52.0274,27.871],"بوشکان":[51.69962,28.83121],"بهارستان":[52.35359,27.83163],"بیدخون":[52.66722,27.47885],"تنگ ارم":[51.5294,29.1545],"جم":[52.32518,27.82977],"چاه مبارک":[52.7904,27.3658],"چغادک":[51.0364,28.986],"خارک":[50.33056,29.26139],"خورموج":[51.38,28.6543],"دالکی":[51.2931,29.4294],"دلوار":[51.0697,28.7626],"دوراهک":[51.96059,27.94693],"ریز":[52.0725,28.0525],"سعد آباد":[51.1148,29.3845],"سیراف":[52.348,27.6649],"شبانکاره":[50.99524,29.47235],"شنبه":[51.7645,28.3953],"عالی شهر":[51.06571,28.93125],"عسلویه":[52.60782,27.47383],"کاکی":[51.52361,28.33861],"کلمه":[51.45952,28.9434],"نخل تقی":[52.58653,27.49752],"وحدتیه":[51.2306,29.48431]},"تهران":{"تهران":[51.42151,35.69439],"آبسرد":[52.15323,35.62293],"آبعلی":[51.96514,35.76322],"احمد آباد مستوفی":[51.21361,35.63444],"ارجمند":[52.51177,35.81499],"اسلامشهر":[51.23504,35.55222],"اندیشه":[51.27739,35.74708],"باغستان":[51.1346,35.6356],"باقرشهر":[51.4048,35.53164],"بومهن":[51.86884,35.72972],"پاکدشت":[51.6834,35.47854],"پردیس":[51.81222,35.74687],"پرند":[50.94692,35.47788],"پیشوا":[51.7267,35.308],"تجریش":[51.4256,35.8044],"جوادآباد":[51.67023,35.2133],"چهاردانگه":[51.3101,35.6067],"حسن آباد":[51.23498,35.36732],"دماوند":[52.06958,35.71842],"ری":[51.43997,35.59354],"رباطکریم":[51.0829,35.4846],"رودهن":[51.90587,35.73338],"شاهدشهر":[51.085,35.5729],"شریف آباد":[51.78456,35.42698],"شمشک":[51.49094,36.01136],"شهریار":[51.05775,35.65884],"صالحیه":[51.19139,35.50361],"صباشهر":[51.11392,35.58026],"صفادشت":[50.84828,35.69244],"فردوسیه":[51.0645,35.6011],"فرون اباد":[51.6232,35.5156],"فشم":[51.5266,35.9306],"فیروزکوه":[52.77062,35.75674],"قدس":[51.109,35.7214],"قرچک":[51.57757,35.42873],"قلعه نو":[51.5154,35.5125],"قیام دشت":[51.6505,35.5237],"کهریزک":[51.36052,35.51718],"کیلان":[52.16813,35.5503],"گلستان":[51.1819,35.5183],"لواسان":[51.64444,35.82159],"ملارد":[50.9767,35.6659],"نسیم شهر":[51.16332,35.56504],"نصیرشهر":[51.13836,35.49209],"وحیدیه":[51.03457,35.60709],"ورامین":[51.6457,35.3242]},"چهارمحال و بختیاری":{"شهرکرد":[50.8572,32.32612],"آلونی":[51.0605,31.55303],"اردل":[50.66231,31.99969],"باباحیدر":[50.46805,32.32932],"بازفت":[50.04222,32.21],"بروجن":[51.2873,31.96523],"بلداجی":[51.05147,31.93759],"بن":[50.74515,32.54037],"پردنجان":[50.599,32.25283],"جونقان":[50.6875,32.15145],"چلگرد":[50.12229,32.4672],"چلیچه":[50.62878,32.23107],"دستنا":[50.77051,32.05834],"دشتک":[50.45324,32.16295],"سامان":[50.91092,32.45014],"سرخون":[50.55012,31.75014],"سردشت":[50.84306,31.38361],"سفیددشت":[51.18226,32.13244],"سودجان":[50.39903,32.52186],"سورشجان":[50.67707,32.3164],"شلمزار":[50.81639,32.0465],"صمصامی":[50.27478,32.16731],"طاقانک":[50.83904,32.22392],"فارسان":[50.56095,32.25694],"فرادبنه":[51.2121,32.0084],"فرخ شهر":[50.9837,32.2732],"فیل اباد":[50.49722,32.30253],"کاج":[50.58286,32.05819],"کیان":[50.89202,32.28418],"گندمان":[51.15435,31.86553],"گوجان":[50.54189,32.24563],"گهرو":[50.88537,32.00319],"لردگان":[50.82672,31.51338],"مال خلیفه":[51.26026,31.2908],"منج":[50.62722,31.5375],"ناغان":[50.73176,31.93561],"نافچ":[50.78661,32.42447],"نقنه":[51.32933,31.93242],"وردنجان":[50.76828,32.47395],"هارونی":[50.56996,32.39166],"هفشجان":[50.79314,32.22662],"هوره":[50.85347,32.56055],"یان چشمه":[50.72643,32.66865]},"خراسان جنوبی":{"بیرجند":[59.22114,32.86628],"آبیز":[59.9625,33.69306],"آرین شهر":[59.2334,33.3319],"آیسک":[58.38236,33.88744],"ارسک":[57.3733,33.7015],"اسدیه":[60.0212,32.9142],"اسفدن":[59.77717,33.64574],"اسلامیه":[58.2204,34.04565],"بشرویه":[57.42885,33.86845],"حاجی آباد":[59.9934,33.60496],"خضری دشت بیاض":[58.8141,34.0217],"خوسف":[58.89002,32.78108],"درح":[60.4955,32.2879],"دیهوک":[57.51859,33.29399],"زهان":[59.8126,33.4227],"سرایان":[58.52166,33.86017],"سربیشه":[59.79821,32.57566],"سه قلعه":[58.3974,33.6672],"شوسف":[60.0099,31.8035],"طبس":[56.92491,33.59623],"طبس مسینا":[60.2222,32.8064],"عشق آباد":[56.92917,34.3675],"فردوس":[58.17222,34.0185],"قاین":[59.18439,33.72654],"قهستان":[59.7166,33.1495],"گزیک":[60.2266,33.0008],"محمدشهر":[59.01833,32.87583],"مود":[59.52342,32.70811],"نهبندان":[60.03648,31.54185],"نیمبلوک":[58.93054,33.91397]},"خراسان رضوی":{"مشهد":[59.60567,36.29807],"احمدابادصولت":[60.68972,35.11636],"انابد":[57.8097,35.2519],"باجگیران":[58.4183,37.6219],"باخرز":[60.3148,34.9942],"بار":[58.7162,36.4897],"بایک":[59.03785,35.37571],"بجستان":[58.1845,34.51639],"بردسکن":[57.97075,35.26218],"بیدخت":[58.75722,34.3471],"تایباد":[60.7756,34.74],"تربت جام":[60.6225,35.244],"تربت حیدریه":[59.21949,35.27401],"جغتای":[57.07284,36.63619],"جنگل":[59.2228,34.7033],"چاپشلو":[59.0767,37.35174],"چکنه":[58.5035,36.818],"چناران":[59.12123,36.64546],"حکم اباد":[57.6007,36.6312],"خرو":[58.2596,35.5109],"خلیل آباد":[58.28566,35.25395],"خواف":[60.14404,34.57232],"داورزن":[56.87547,36.35088],"درگز":[59.10809,37.44447],"درود":[59.1162,36.1387],"دولت آباد":[59.51972,35.28219],"رباط سنگ":[59.1938,35.5461],"رشتخوار":[59.62482,34.97512],"رضویه":[59.7698,36.2065],"روداب":[57.3114,36.0214],"ریواده":[57.11133,36.79243],"ریوش":[58.4587,35.4752],"سبزوار":[57.68191,36.2126],"سرخس":[61.1577,36.5449],"سفیدسنگ":[60.09491,35.65795],"سلامی":[59.97553,34.74384],"سلطان آباد":[58.03894,36.40352],"سمیع آباد":[60.90302,35.14643],"سنگان":[60.25798,34.39851],"شادمهر":[59.0367,35.1716],"شاندیز":[59.2986,36.3959],"ششتمد":[57.76673,35.95969],"شهراباد":[57.9357,35.1491],"شهرزو":[59.93417,36.74944],"صالح آباد":[61.0943,35.6872],"طرقبه":[59.3735,36.3104],"عشق آباد":[58.683,36.0434],"فرهادگرد":[59.7345,35.7665],"فریمان":[59.85006,35.70685],"فیروزه":[58.58586,36.28639],"فیض آباد":[58.78343,35.01891],"قاسم آباد":[59.8613,34.3584],"قدمگاه":[59.0597,36.1063],"قلندرآباد":[59.9499,35.5994],"قوچان":[58.50955,37.106],"کاخک":[58.64622,34.14804],"کاریز":[60.8242,34.8128],"کاشمر":[58.46558,35.23831],"کدکن":[58.8787,35.5856],"کلات":[59.76472,36.99532],"کندر":[58.15159,35.21191],"گلبهار":[59.19663,36.57255],"گلمکان":[59.15871,36.48128],"گناباد":[58.68365,34.35287],"لطف آباد":[59.34073,37.51796],"مزدآوند":[60.5292,36.1557],"مشکان":[58.14661,36.53325],"مشهد ثامن":[59.6157,36.288],"مشهدریزه":[60.505,34.7922],"ملک آباد":[59.5918,35.9991],"نشتیفان":[60.1778,34.4337],"نصرآباد":[60.31619,35.41798],"نقاب":[57.42146,36.70792],"نوخندان":[58.9893,37.5201],"نیشابور":[58.79575,36.21329],"نیل شهر":[60.7736,35.1225],"همت آباد":[59.66702,36.35264],"یونسی":[58.4373,34.8055]},"خراسان شمالی":{"بجنورد":[57.32903,37.47473],"آشخانه":[56.92125,37.5615],"آوا":[56.73361,37.48139],"اسفراین":[57.51009,37.07645],"ایور":[56.2592,36.9697],"پیش قلعه":[57.0016,37.6512],"تیتکانلو":[58.2885,37.2811],"جاجرم":[56.38005,36.95012],"چناران شهر":[57.53944,37.39972],"حصارگرمخان":[57.5119,37.5381],"درق":[56.2159,36.9746],"راز":[57.1114,37.9338],"زیارت":[57.89017,37.44386],"سنخواست":[56.85183,37.09916],"شوقان":[56.8868,37.3419],"شیروان":[57.92952,37.39669],"صفی آباد":[57.9281,36.6946],"غلامان":[57.14272,38.05739],"فاروج":[58.219,37.23121],"قاضی":[57.3161,37.8472],"قوشخانه":[58.21793,36.99695],"گرمه":[56.28942,36.987],"لوجلی":[57.8574,37.6069],"یکه سعود":[56.67583,38.17944]},"خوزستان":{"اهواز":[48.6842,31.31901],"آبادان":[48.3043,30.3392],"آبژدان":[49.45444,32.06556],"آزادی":[48.25056,32.40361],"آغاجاری":[49.8315,30.7006],"ابوحمیظه":[48.2202,31.52902],"اروندکنار":[48.511,29.9843],"الوان":[48.34156,31.87431],"الهایی":[48.59518,31.65373],"امیدیه":[49.70226,30.76277],"اندیمشک":[48.35368,32.4615],"ایذه":[49.86756,31.83027],"باغ ملک":[49.88558,31.52398],"بستان":[47.99118,31.71945],"بندرامام خمینی":[49.10288,30.43698],"بندرماهشهر":[49.18852,30.55655],"بهبهان":[50.2417,30.5959],"بیدروبه":[48.23722,32.76028],"ترکالکی":[48.84688,32.24367],"تشان":[50.20139,30.82917],"جایزان":[49.85292,30.87506],"جنت مکان":[48.81514,32.1847],"جولکی":[49.88616,30.82065],"چغامیش":[48.54568,32.20917],"چم گلک":[48.44249,32.44485],"چمران":[49.1635,30.708],"چویبده":[48.5538,30.2035],"حر":[48.39109,32.1449],"حسینیه":[48.2475,32.6827],"حمزه":[48.5791,32.3919],"حمیدیه":[48.4332,31.48285],"خرمشهر":[48.18428,30.44079],"خنافره":[48.63361,30.63278],"دارخوین":[48.42282,30.7445],"دزفول":[48.40581,32.38114],"دهدز":[50.28827,31.7096],"رامشیر":[49.40787,30.89315],"رامهرمز":[49.60351,31.27997],"رفیع":[47.8919,31.5962],"رود زرد ماشین":[49.7206,31.36876],"زاووت":[49.68889,32.40306],"زهره":[49.6841,30.4696],"سالند":[48.8342,32.4968],"سرداران":[48.7906,32.02095],"سردشت":[50.21889,30.32694],"سلطان آباد":[49.69861,31.04833],"سماله":[48.8587,32.1988],"سوسنگرد":[48.18958,31.5635],"سیاه منصور":[48.49556,32.33139],"شادگان":[48.66497,30.64924],"شاوور":[48.3044,32.0564],"شرافت":[48.7684,32.0877],"شمس آباد":[48.42913,32.29844],"شوش":[48.2436,32.1942],"شوشتر":[48.84843,32.04972],"شهر امام":[48.42596,32.22767],"شهیون":[48.58528,32.615],"شیبان":[48.7946,31.40794],"صالح شهر":[48.6722,32.212],"صفی آباد":[48.41865,32.26299],"صیدون":[50.0844,31.3674],"عنبر":[49.01278,32.265],"فتح المبین":[48.1841,32.3189],"قلعه تل":[49.8908,31.6307],"قلعه خواجه":[49.44526,32.20622],"کوت سیدنعیم":[48.38148,31.45798],"کوت عبداله":[48.65639,31.23917],"گتوند":[48.81315,32.24585],"گلگیر":[49.49776,31.76472],"گوریه":[48.7564,31.856],"لالی":[49.09324,32.32981],"مسجدسلیمان":[49.3039,31.9364],"مشراگه":[49.43749,31.00939],"مقاومت":[48.6321,31.3712],"ملاثانی":[48.88587,31.5847],"منصوریه":[50.3045,30.62942],"میانرود":[48.4403,32.15373],"میداود":[49.8175,31.37417],"مینوشهر":[48.22217,30.35225],"ویس":[48.87515,31.48595],"هفتگل":[49.52951,31.44686],"هندیجان":[49.7119,30.2363],"هویزه":[48.074,31.4619]},"زنجان":{"زنجان":[48.49628,36.67642],"آب بر":[48.95832,36.92627],"ابهر":[49.218,36.1468],"ارمغانخانه":[48.3732,36.9773],"چورزق":[48.7776,36.9982],"حلب":[48.0595,36.2953],"خرمدره":[49.19527,36.20777],"دندی":[47.6208,36.5542],"زرین آباد":[48.28158,36.42622],"زرین رود":[48.47848,35.75925],"سجاس":[48.54899,36.23914],"سلطانیه":[48.7941,36.4345],"سهرورد":[48.4416,36.0706],"صایین قلعه":[49.07453,36.30371],"قیدار":[48.5911,36.1227],"کرسف":[48.5075,36.04556],"گرماب":[48.1962,35.8479],"ماه نشان":[47.6725,36.7444],"نوربهار":[48.79389,35.93694],"نیک پی":[48.17826,36.8505],"هیدج":[49.13261,36.2563]},"سمنان":{"سمنان":[53.39205,35.57691],"آرادان":[52.49422,35.24941],"امیریه":[54.13996,36.02784],"ایوانکی":[52.0699,35.3442],"بسطام":[54.99959,36.48534],"بیارجمند":[55.8099,36.079],"دامغان":[54.34292,36.1679],"درجزین":[53.338,35.6539],"دیباج":[54.2237,36.42695],"رودیان":[55.00278,36.35083],"سرخه":[53.214,35.4633],"شاهرود":[54.97628,36.41819],"شهمیرزاد":[53.328,35.7735],"کلاته":[54.14487,36.35654],"کلاته خیج":[55.2969,36.6737],"کهن آباد":[52.52139,35.2223],"گرمسار":[52.34085,35.21824],"مجن":[54.6484,36.4797],"مهدی شهر":[53.35394,35.71071],"میامی":[55.65018,36.41092]},"سیستان و بلوچستان":{"زاهدان":[60.8629,29.4963],"آشار":[61.6705,26.679],"ادیمی":[61.41189,31.11144],"اسپکه":[60.1731,26.84004],"ایرانشهر":[60.68476,27.20245],"بزمان":[60.18059,27.85637],"بمپور":[60.45594,27.19439],"بنت":[59.51825,26.29317],"بنجار":[61.5684,31.0429],"پارود":[61.2902,26.3698],"پلان":[61.10252,25.59425],"پیشین":[61.75403,26.07937],"جالق":[62.7034,27.6012],"چابهار":[60.643,25.2919],"چگرد":[59.11472,27.08806],"خاش":[61.21582,28.22107],"دوست محمد":[61.7925,31.1447],"ده رییس":[61.02833,27.67126],"راسک":[61.39901,26.23682],"ریگ ملک":[61.69667,28.75444],"زابل":[61.4949,31.0306],"زرآباد":[59.40417,25.59639],"زهک":[61.6804,30.894],"ساربوک":[60.5964,26.1933],"سراوان":[62.33096,27.37089],"سرباز":[61.25787,26.63228],"سوران":[61.9965,27.2855],"سیرکان":[62.6405,26.8288],"شهرک سرجنگل":[60.405,28.88306],"شهرک علی اکبر":[61.32836,30.93912],"فنوج":[59.64144,26.57527],"قرقری":[61.715,31.2675],"قصرقند":[60.73932,26.23244],"کتیج":[59.13503,26.72329],"کنارک":[60.3995,25.3604],"گشت":[61.95492,27.78749],"گلمورتی":[59.44656,27.48232],"محمدآباد":[61.5034,30.9912],"محمدان":[60.56361,27.20167],"محمدی":[62.4012,27.3312],"مهرستان":[61.67445,27.131],"میرجاوه":[61.44959,29.0148],"نصرت آباد":[59.98055,29.85895],"نگور":[61.13834,25.38882],"نوک آباد":[60.7595,28.5397],"نیک شهر":[60.2143,26.2258],"هیدوچ":[62.11779,27.00048]},"فارس":{"شیراز":[52.53113,29.61031],"آباده":[53.17276,28.83168],"آباده طشک":[53.7275,29.81083],"ارد":[53.62702,27.7278],"اردکان":[51.98491,30.25961],"ارسنجان":[53.3085,29.9124],"استهبان":[54.0421,29.1266],"اسیر":[52.6653,27.72355],"اشکنان":[53.6082,27.2293],"افزر":[52.96679,28.34682],"اقلید":[52.69701,30.89885],"امام شهر":[53.15325,28.44684],"اوز":[54.00417,27.7622],"اهل":[53.6588,27.2112],"ایج":[54.2459,29.0214],"ایزدخواست":[52.12799,31.51966],"باب انار":[53.21667,28.9752],"بابامنیر":[51.20614,30.07194],"بالاده":[53.5799,27.4023],"بنارویه":[54.0468,28.0833],"بوانات":[53.651,30.4551],"بهمن":[52.48373,31.19334],"بیرم":[53.51413,27.43203],"بیضا":[52.3584,30.0084],"جنت شهر":[54.68495,28.65449],"جویم":[53.98112,28.2548],"جهرم":[53.5605,28.5],"چاه ورز":[53.4363,27.4311],"حاجی آباد":[54.42335,28.35735],"حسامی":[53.8738,29.9694],"حسن اباد":[52.4553,30.5206],"خانه زنیان":[52.1484,29.6715],"خانیمن":[52.24327,30.349],"خاوران":[53.3148,28.9378],"خرامه":[53.31199,29.49896],"خشت":[53.4352,27.2346],"خنج":[53.4344,27.8913],"خور":[54.34392,27.6461],"خوزی":[52.9727,27.4476],"خومه زار":[51.57786,30.00909],"داراب":[54.54065,28.75171],"داریان":[52.9223,29.5601],"دبیران":[54.1884,28.4064],"دژکرد":[51.95906,30.72077],"دوبرجی":[55.1927,28.3068],"دوزه":[52.96136,28.7014],"دهرم":[52.30339,28.49105],"رامجرد":[52.5926,30.0751],"رستاق":[55.07778,28.44667],"رونیز":[53.7687,29.192],"زاهدشهر":[53.80216,28.75001],"زرقان":[52.71891,29.77237],"سده":[52.1742,30.7101],"سروستان":[53.2203,29.2735],"سعادت شهر":[53.13464,30.07921],"سلطان شهر":[53.23444,29.62833],"سورمق":[52.8398,31.0339],"سیدان":[53.00581,30.00399],"ششده":[53.99583,28.95],"شهرپیر":[54.33473,28.31043],"شهرصدرا":[52.50215,29.79972],"صغاد":[52.51802,31.19295],"صفاشهر":[53.1954,30.6131],"طسوج":[52.69946,29.26691],"علامرودشت":[52.99789,27.62469],"عماد شهر":[53.8612,27.4475],"فدامی":[55.1336,28.2155],"فراشبند":[52.09452,28.86012],"فسا":[53.6482,28.9383],"فیروزآباد":[52.57151,28.84459],"قادراباد":[53.26569,30.2778],"قایمیه":[51.5879,29.85176],"قره بلاغ":[54.13111,28.90306],"قطب آباد":[53.63835,28.64124],"قطرویه":[54.7027,29.1461],"قیر":[53.0346,28.4825],"کارزین (فتح آباد)":[53.10635,28.40977],"کازرون":[51.6535,29.61919],"کامفیروز":[52.1933,30.3223],"کره ای":[51.3789,29.5939],"کنارتخته":[51.3961,29.5328],"کوار":[52.69043,29.20505],"کوپن":[51.29111,30.33583],"کوهنجان":[52.95894,29.2303],"گراش":[54.13586,27.66966],"گله دار":[52.6575,27.6595],"لار":[54.34172,27.68336],"لامرد":[53.179,27.334],"لپویی":[52.65291,29.80046],"لطیفی":[54.3872,27.6901],"مادرسلیمان":[53.17451,30.19091],"مبارک آباددیز":[53.32861,28.35889],"محمله":[53.07092,27.78445],"مرودشت":[52.80258,29.87407],"مزایجان":[54.65352,28.0559],"مشکان":[54.3343,29.4765],"مصیری":[51.52158,30.24493],"مهر":[52.88157,27.5521],"میانشهر":[53.85763,28.7175],"میمند":[52.75023,28.86907],"نوبندگان":[53.8259,28.8546],"نوجین":[52.01314,29.12351],"نودان":[51.6936,29.8019],"نورآباد":[51.52174,30.11405],"نی ریز":[54.3278,29.1988],"وراوی":[53.0542,27.466],"هماشهر":[52.0865,30.1189]},"قزوین":{"قزوین":[50.0041,36.26877],"آبگرم":[49.2849,35.7573],"آبیک":[50.53101,36.03993],"آوج":[49.22313,35.57959],"ارداق":[49.82412,36.05273],"اسفرورین":[49.74908,35.93451],"اقبالیه":[49.92499,36.23081],"الوند":[50.0643,36.1893],"بویین زهرا":[50.0578,35.7669],"بیدستان":[50.12362,36.23097],"تاکستان":[49.69571,36.07057],"خاکعلی":[50.1759,36.1285],"خرمدشت":[49.51525,35.92653],"دانسفهان":[49.74315,35.81151],"رازمیان":[50.2117,36.5411],"سگزآباد":[49.93691,35.77326],"سیردان":[49.1917,36.6466],"شال":[49.76906,35.89814],"شریفیه":[50.14999,36.21167],"ضیاآباد":[49.44638,35.99325],"کوهین":[49.66259,36.37097],"محمدیه":[50.18247,36.22374],"محمودآبادنمونه":[49.9014,36.28967],"معلم کلایه":[50.4753,36.4517],"نرجه":[49.62519,35.99121]},"قم":{"قم":[50.8764,34.6401],"جعفریه":[50.5169,34.7747],"دستجرد":[50.2473,34.5504],"سلفچگان":[50.45922,34.47752],"قنوات":[51.02563,34.61331],"کهک":[50.8643,34.3938]},"کردستان":{"سنندج":[46.99883,35.31495],"آرمرده":[45.796,35.9324],"اورامان تخت":[46.2624,35.2526],"بابارشانی":[47.7985,35.6794],"بانه":[45.8853,35.9975],"برده رشه":[46.09472,35.59417],"بلبان آباد":[47.321,35.1406],"بویین سفلی":[45.9348,35.9383],"بیجار":[47.60506,35.8668],"پیرتاج":[48.11984,35.7717],"توپ آغاج":[47.82448,36.04949],"چناره":[46.572,36.1443],"حسین آباد":[47.12583,35.54889],"دزج":[47.9662,35.0641],"دلبران":[47.9859,35.2461],"دهگلان":[47.4184,35.278],"دیواندره":[47.0239,35.9139],"زرینه":[46.9193,36.0607],"سروآباد":[46.3669,35.3126],"سریش آباد":[47.7789,35.2478],"سقز":[46.2735,36.24992],"سنته":[46.55341,36.17077],"شویشه":[46.6765,35.3571],"صاحب":[46.4609,36.2025],"قروه":[47.80564,35.1664],"کامیاران":[46.93682,34.79535],"کانی دینار":[46.2081,35.4644],"کانی سور":[45.7481,36.0583],"مریوان":[46.18298,35.51829],"موچش":[47.15235,35.05726],"هزارکانیان":[46.81193,35.76801],"یاسوکند":[47.74635,36.2838]},"کرمان":{"کرمان":[57.07879,30.28321],"اختیارآباد":[56.92033,30.32683],"ارزوییه":[56.35994,28.45318],"امین شهر":[55.3413,30.842],"انار":[55.27025,30.87066],"اندوهجرد":[57.7514,30.2315],"باغین":[56.80311,30.18164],"بافت":[56.6022,29.2331],"بردسیر":[56.57433,29.92266],"بروات":[58.4046,29.0663],"بزنجان":[56.6969,29.25525],"بلورد":[56.0486,29.4198],"بلوک":[57.5129,28.2313],"بم":[58.357,29.106],"بهرمان":[55.7289,30.9035],"پاریز":[55.74964,29.87214],"جبالبارز":[57.8852,28.9071],"جوپار":[57.1108,30.0603],"جوزم":[55.0329,30.5168],"جیرفت":[57.74056,28.67806],"چاه دادخدا":[58.2625,27.28556],"چترود":[56.91038,30.60388],"خاتون اباد":[55.421,30.008],"خانوک":[56.7759,30.7174],"خواجو شهر":[55.83222,29.27194],"خورسند":[55.0863,30.1558],"درب بهشت":[57.33216,29.2359],"دشتکار":[56.663,29.9073],"دوساری":[57.9424,28.4292],"دهج":[54.8777,30.6908],"رابر":[56.9131,29.2912],"راور":[56.80545,31.26562],"راین":[57.4386,29.5977],"رفسنجان":[55.9939,30.4067],"رودبار":[57.9961,28.02899],"ریحان":[56.74389,31.09694],"زرند":[56.56399,30.81271],"زنگی آباد":[56.9172,30.4102],"زهکلوت":[58.5876,27.79245],"زیدآباد":[55.53697,29.59995],"سیرجان":[55.6809,29.45137],"شهداد":[57.7067,30.41739],"شهربابک":[55.1186,30.1165],"صفاییه":[55.8105,30.8265],"عنبرآباد":[57.848,28.4759],"فاریاب":[57.23181,28.0987],"فهرج":[58.885,28.9502],"قلعه گنج":[57.8811,27.5236],"کاظم آباد":[56.84509,30.56659],"کشکوییه":[55.6424,30.5263],"کوهبنان":[56.28255,31.41029],"کهنوج":[57.69983,27.94034],"کیانشهر":[56.3803,31.1555],"گلباف":[57.7305,29.885],"گلزار":[57.0373,29.7111],"گنبکی":[58.86583,28.71889],"لاله زار":[56.81831,29.52154],"ماهان":[57.29198,30.05943],"محمدآباد":[56.3368,28.4236],"محی آباد":[57.16918,30.08371],"مردهک":[58.1587,28.3517],"مس سرچشمه":[55.79611,29.99699],"منوجان":[57.49722,27.39893],"نجف شهر":[55.7203,29.3897],"نرماشیر":[58.69773,28.95216],"نظام شهر":[58.5497,28.9163],"نگار":[56.8004,29.8575],"نودژ":[57.4575,27.5267],"هجدک":[57.004,30.7594],"هماشهر":[55.8198,29.6491],"هنزا":[57.18961,29.30128],"یزدان شهر":[56.3616,30.8629]},"کرمانشاه":{"کرمانشاه":[47.065,34.31417],"ازگله":[45.8433,34.8324],"اسلام آبادغرب":[46.52988,34.1089],"بانوره":[46.36,34.97056],"باینگان":[46.2709,34.9813],"بیستون":[47.4448,34.3996],"پاوه":[46.3565,35.0434],"تازه آباد":[46.8181,33.8648],"جوانرود":[46.4913,34.8067],"حمیل":[46.7737,33.9376],"رباط":[46.80316,34.26923],"روانسر":[46.6533,34.7153],"ریجاب":[45.98817,34.46982],"سرپل ذهاب":[45.86264,34.46109],"سرمست":[46.329,34.0266],"سطر":[47.4613,34.8127],"سنقر":[47.59945,34.78187],"سومار":[45.6388,33.8862],"شاهو":[46.46167,34.93556],"شروینه":[46.35833,34.82778],"صحنه":[47.6908,34.4813],"قصرشیرین":[45.5791,34.5156],"قلعه":[46.89646,34.73507],"کرند":[46.2423,34.2842],"کنگاور":[47.9653,34.5043],"کوزران":[46.599,34.4965],"گودین":[48.07935,34.50717],"گهواره":[46.4172,34.3441],"گیلانغرب":[45.9203,34.1421],"میان راهان":[47.442,34.5843],"نودشه":[46.2544,35.1808],"نوسود":[46.20413,35.16212],"هرسین":[47.5861,34.2721],"هلشی":[47.0895,34.1105]},"کهگیلویه و بویراحمد":{"یاسوج":[51.58796,30.66824],"باشت":[51.15735,30.361],"بوستان":[51.20175,30.3252],"پاتاوه":[51.26867,30.95483],"چرام":[50.74522,30.75561],"چیتاب":[51.32658,30.79394],"دوگنبدان":[50.7912,30.3645],"دهدشت":[50.56508,30.79337],"دیشموک":[50.4011,31.29844],"سرفاریاب":[50.85243,30.80433],"سوق":[50.45651,30.86086],"سی سخت":[51.4559,30.86393],"قلعه رییسی":[50.4413,31.19053],"گراب سفلی":[50.89831,30.9426],"لنده":[50.4206,30.98215],"لیکک":[50.0931,30.8949],"مادوان":[51.54131,30.71525],"مارگون":[51.08253,30.99237]},"گلستان":{"گرگان":[54.44391,36.8427],"آزادشهر":[55.17222,37.08641],"آق قلا":[54.45504,37.0139],"انبارآلوم":[54.61968,37.1331],"اینچه برون":[54.7183,37.4553],"بندرترکمن":[54.07195,36.90124],"بندرگز":[53.94798,36.77409],"تاتارعلیا":[55.04804,37.11111],"جلین":[54.53792,36.85425],"خان ببین":[54.98772,37.01225],"دلند":[55.0492,37.0355],"دوزین":[55.57906,37.12614],"رامیان":[55.14123,37.01598],"سرخنکلاته":[54.56875,36.89149],"سنگدوین":[54.85658,36.99745],"سیمین شهر":[54.23004,37.01422],"صادق اباد":[55.67449,37.37584],"علی اباد":[54.86737,36.91011],"فاضل آباد":[54.74963,36.89802],"فراغی":[55.59417,37.52833],"قرق":[54.71254,36.88998],"کردکوی":[54.11214,36.79307],"کلاله":[55.493,37.37899],"گالیکش":[55.43394,37.27259],"گلیداغ":[55.9448,37.64115],"گمیش تپه":[54.07654,37.0718],"گنبدکاووس":[55.16721,37.25004],"مراوه":[55.95492,37.90428],"مزرعه":[54.85626,36.95426],"مینودشت":[55.37211,37.23015],"نگین شهر":[55.16441,37.13886],"نوده خاندوز":[55.2625,37.07628],"نوکنده":[53.90899,36.73743]},"گیلان":{"رشت":[49.58862,37.27611],"آستارا":[48.86994,38.43084],"آستانه اشرفیه":[49.94325,37.26318],"احمدسرگوراب":[49.36521,37.1306],"اسالم":[48.95333,37.73312],"اطاقور":[50.11378,37.10932],"املش":[50.18709,37.0966],"بازار جمعه":[49.11934,37.40524],"بره سر":[49.752,36.7791],"بندرانزلی":[49.45785,37.47318],"پره سر":[49.07127,37.60041],"توتکابن":[49.52739,36.89316],"جیرنده":[49.79176,36.70008],"چابکسر":[50.5701,36.97372],"چاف و چمخاله":[50.25444,37.22944],"چوبر":[49.41886,37.09045],"حویق":[48.89133,38.14834],"خشکبیجار":[49.75842,37.37389],"خمام":[49.65846,37.39016],"دیلمان":[49.90568,36.88887],"رانکوه":[50.237,37.049],"رحیم آباد":[50.32647,37.03247],"رستم آباد":[49.49748,36.90222],"رضوانشهر":[49.13736,37.54947],"رودبار":[49.41486,36.80905],"رودبنه":[50.00772,37.25626],"رودسر":[50.29174,37.13696],"سنگر":[49.69378,37.17938],"سیاهکل":[49.87136,37.15328],"شفت":[49.3998,37.1702],"شلمان":[50.21464,37.1551],"صومعه سرا":[49.31504,37.30134],"فومن":[49.3125,37.224],"کلاچای":[50.39642,37.07961],"کوچصفهان":[49.77169,37.27818],"کومله":[50.17357,37.15495],"کیاشهر":[49.94692,37.42047],"گوراب زرمیخ":[49.23756,37.29325],"لاهیجان":[50.00919,37.20416],"لشت نشاء":[49.86108,37.36124],"لنگرود":[50.15263,37.19548],"لوشان":[49.51282,36.62981],"لولمان":[49.81628,37.25564],"لوندویل":[48.87244,38.30954],"لیسار":[48.90811,37.95646],"ماسال":[49.1329,37.3631],"ماسوله":[48.98982,37.15497],"ماکلوان":[49.1887,37.1894],"مرجقل":[49.3764,37.2761],"منجیل":[49.40082,36.74445],"واجارگاه":[50.40571,37.03876],"هشتپر (تالش)":[48.90521,37.79658]},"لرستان":{"خرم‌آباد":[48.35583,33.48778],"ازنا":[49.45646,33.45643],"اشترینان":[48.64307,34.01674],"الشتر":[48.26258,33.86419],"الیگودرز":[49.69179,33.404],"بروجرد":[48.7516,33.8973],"بیران شهر":[48.55917,33.6475],"پلدختر":[47.71014,33.15249],"چالانچولان":[48.9071,33.6652],"چقابل":[47.50979,33.28175],"چمن سلطان":[49.89309,33.28813],"درب گنبد":[47.1514,33.6894],"دورود":[49.0616,33.49218],"زاغه":[48.706,33.4999],"سپیددشت":[48.88282,33.2184],"سراب دوره":[48.0221,33.5639],"شاهپوراباد":[49.70222,33.24833],"شول آباد":[49.1907,33.1854],"فیروزآباد":[48.0896,33.9065],"کوهدشت":[47.60999,33.53335],"کوهنانی":[47.3273,33.40259],"گراب":[47.23625,33.47381],"معمولان":[47.9596,33.3793],"مومن آباد":[48.2223,33.835],"نورآباد":[47.9725,34.0734],"ویسیان":[48.0304,33.4866],"هفت چشمه":[47.7687,33.8109]},"مازندران":{"ساری":[53.06009,36.56332],"آلاشت":[52.83713,36.06676],"آمل":[52.35072,36.46961],"ارطه":[52.95056,36.49093],"امامزاده عبدالله":[52.30892,36.4061],"امیرکلا":[52.6658,36.59673],"ایزدشهر":[52.1352,36.5988],"بابکان":[52.45438,36.45631],"بابل":[52.6786,36.55102],"بابلسر":[52.65011,36.69929],"بلده":[51.80817,36.2006],"بهشهر":[53.55262,36.69235],"بهنمیر":[52.76171,36.66822],"پایین هولار":[53.13489,36.42958],"پل سفید":[53.05531,36.11787],"پول":[51.59376,36.39511],"تنکابن":[50.87376,36.81626],"جویبار":[52.91206,36.64088],"چالوس":[51.4204,36.655],"چمستان":[52.11835,36.47822],"خرم آباد":[50.87224,36.78265],"خلیل شهر":[53.6402,36.7013],"خوش رودپی":[52.5636,36.3602],"دابودشت":[52.45056,36.47982],"رامسر":[50.64802,36.91796],"رستمکلا":[53.42859,36.67784],"رویان":[51.96305,36.56892],"رینه":[52.17003,35.8818],"زرگرمحله":[52.5902,36.5832],"زیرآب":[52.97348,36.1797],"سرخرود":[52.4492,36.6713],"سلمان شهر":[51.1957,36.70338],"سورک":[53.20762,36.59488],"شیرگاه":[52.89021,36.2987],"شیرود":[50.80322,36.85035],"طبقده":[53.20371,36.76125],"عباس اباد":[51.10574,36.72769],"فرح آباد":[53.11076,36.79064],"فریدونکنار":[52.51917,36.68489],"فریم":[53.2654,36.1758],"قایم شهر":[52.88694,36.48216],"کتالم وسادات شهر":[50.7112,36.8812],"کجور":[51.7286,36.384],"کلارآباد":[51.25597,36.6998],"کلاردشت":[51.17343,36.51094],"کوهی خیل":[52.91333,36.68916],"کیاسر":[53.54101,36.2381],"کیاکلا":[52.81253,36.58028],"گتاب":[52.6579,36.4317],"گزنک":[52.22517,35.90364],"گلوگاه":[53.80888,36.72734],"محمودآباد":[52.26286,36.63191],"مرزن آباد":[51.30023,36.45249],"مرزیکلا":[52.73439,36.36512],"نشتارود":[51.02362,36.7509],"نکا":[53.29905,36.65079],"نور":[52.0153,36.57168],"نوشهر":[51.49621,36.64852],"هادی شهر":[52.63,36.64056],"هچیرود":[51.34433,36.68483],"گلوگاه (بابل)":[52.62583,36.30778]},"مرکزی":{"اراک":[49.69809,34.09493],"آستانه":[49.35229,33.88346],"آشتیان":[50.00608,34.52298],"آوه":[50.42317,34.79231],"پرندک":[50.68209,35.36183],"تفرش":[50.01601,34.69307],"تلخاب":[49.64989,34.71265],"توره":[49.28836,34.04468],"جاورسیان":[49.3234,34.2571],"خشکرود":[50.3341,35.3986],"خمین":[50.08003,33.63889],"خنجین":[49.53208,34.75638],"خنداب":[49.1841,34.3928],"داودآباد":[49.8556,34.29394],"دلیجان":[50.6838,33.9905],"رازقان":[49.95336,35.3296],"زاویه":[50.56764,35.38133],"ساروق":[49.50417,34.41167],"ساوه":[50.3566,35.0213],"شازند":[49.40629,33.93132],"شهباز":[49.53193,33.87938],"غرق آباد":[49.83181,35.10862],"فرمهین":[49.68437,34.50383],"قورچی باشی":[49.87753,33.67544],"کارچان":[49.93321,34.09961],"کمیجان":[49.32653,34.72142],"مامونیه":[50.49934,35.30454],"محلات":[50.45317,33.91108],"مهاجران":[49.43498,34.05042],"میلاجرد":[49.20798,34.62206],"نراق":[50.8379,34.0111],"نوبران":[49.70908,35.12929],"نیمور":[50.5728,33.8871],"هندودر":[49.23115,33.77952]},"هرمزگان":{"بندرعباس":[56.2808,27.1865],"ابوموسی":[55.0306,25.8778],"بالاشهر":[57.34917,27.21194],"بستک":[54.36676,27.19908],"بندرجاسک":[57.78167,25.65306],"بندرلنگه":[54.88382,26.56207],"بندزرک":[56.9762,27.0666],"بیکاء":[57.17818,27.35463],"پارسیان":[53.0351,27.2082],"پل":[55.73833,27.00833],"تازیان پایین":[56.1532,27.2918],"تخت":[56.63979,27.49885],"تیرور":[56.9558,27.3401],"جناح":[54.28398,27.02016],"چارک":[54.27483,26.73049],"حاجی اباد":[55.9017,28.3091],"خمیر":[55.5855,26.9519],"درگهان":[56.06278,26.96316],"دشتی":[53.0047,27.178],"دهبارز":[57.19198,27.44194],"رویدر":[55.4191,27.4646],"زیارتعلی":[57.22613,27.74295],"سردشت":[57.90271,26.45574],"سرگز":[56.6628,27.9399],"سندرک":[57.4254,26.8371],"سوزا":[56.063,26.7807],"سیریک":[57.10331,26.51424],"فارغان":[56.2532,28.0095],"فین":[55.8953,27.631],"قشم":[56.2691,26.9492],"قلعه قاضی":[56.545,27.4456],"کنگ":[54.93694,26.59775],"کوشکنار":[52.8668,27.2512],"کوهستک":[57.0267,26.8021],"کیش":[54.01944,26.55778],"گروک":[57.09361,26.58824],"گوهران":[57.8966,26.595],"لمزان":[54.89056,27.04303],"لیردف":[58.86532,25.63795],"میناب":[57.08716,27.13104],"هرمز":[56.4529,27.095],"هشتبندی":[57.4498,27.1581]},"همدان":{"همدان":[48.51456,34.79922],"آجین":[47.92487,34.73641],"ازندریان":[48.6909,34.5044],"اسدآباد":[48.12012,34.78241],"اسلام شهر آق گل":[48.98944,34.55722],"برزول":[48.2601,34.2128],"بهار":[48.4414,34.9072],"تویسرکان":[48.44353,34.551],"جورقان":[48.55444,34.8849],"جوکار":[48.68542,34.43259],"دمق":[48.8235,35.4431],"رزن":[49.0334,35.38625],"زنگنه":[49.0103,34.1553],"سامن":[48.70513,34.20885],"سرکان":[48.4509,34.6022],"شیرین سو":[48.4515,35.4926],"صالح آباد":[48.3427,34.9237],"فامنین":[48.97336,35.11593],"فرسفج":[48.286,34.4866],"فیروزان":[48.11538,34.36078],"قروه درجزین":[49.0992,35.3071],"قهاوند":[49.0033,34.8595],"کبودرآهنگ":[48.72341,35.20924],"کرفس":[49.29875,35.36319],"گل تپه":[48.20595,35.21904],"گیان":[48.2446,34.1772],"لالجین":[48.4758,34.9746],"مریانج":[48.4593,34.831],"ملایر":[48.82166,34.30158],"مهاجران":[48.61632,35.07624],"نهاوند":[48.37446,34.19088]},"یزد":{"یزد":[54.3675,31.89722],"ابرکوه":[53.2824,31.1289],"احمدآباد":[53.9922,32.3577],"اردکان":[54.01747,32.31001],"اشکذر":[54.20852,31.99679],"بافق":[55.40249,31.6035],"بفروییه":[53.9939,32.2779],"بهاباد":[56.02348,31.87268],"تفت":[54.20278,31.74384],"حمیدیا":[54.3937,31.8254],"خضرآباد":[53.9524,31.866],"زارچ":[54.23194,31.99111],"شاهدیه":[54.2828,31.9422],"عقدا":[53.6297,32.4409],"مروست":[54.21167,30.47833],"مهردشت":[53.3488,31.0245],"مهریز":[54.4428,31.58428],"میبد":[54.01658,32.25014],"ندوشن":[53.5494,32.0282],"نیر":[54.126,31.4846],"هرات":[54.37294,30.05407]}}
      const center=geo[places[cityIndex][0]]?.[city], groups15=[...new Set(services.map(s=>s.group))],zones=[...new Set(stock.map(x=>x.z).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'fa'))
      const norm=v=>normalize(v).replaceAll('آ','ا'),index=stock.map(x=>norm([x.n,x.z,x.a,services[x.cat].name,services[x.cat].group,...tagsFor(x)].join(' ')))
      const desktop=matchMedia('(min-width:961px)'),motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
      const fields={group:['دسته‌بندی',groups15],zone:['محله',zones],rate:['حداقل امتیاز',['3','4','4.5','4.8','5']],reviews:['حداقل تعداد نظر',['20','50','100','200']]}
      if(sub||directory16)delete fields.group
      const defaults={group:'',zone:'',rate:'',reviews:'',open:false,liked:false},f={...defaults}
      for(const k in fields)if(fields[k][1].includes(params.get(k)))f[k]=params.get(k)
      for(const k of ['open','liked'])f[k]=params.get(k)==='1'
      let mode=['list','map','both'].includes(params.get('mode'))?params.get('mode'):directory16?'list':desktop.matches?'both':'list'
      let batch=Math.max(1,parseInt(params.get('pg'))||1),rows=[],items=[],timer,focusId=null
      const parts=(str)=>str.trim().split(/\s+/).map(norm).filter(Boolean)
      root.classList.add('q14','s15')
      const heading=sub||directory16?d16Heading(sub?topic.name:'همه خدمات',sub?`<a href="${d16Browse()}">دسته‌بندی‌ها</a> ${ico('chevron-left')} <a href="${d16Browse(topic.g)}">${esc(topic.group)}</a>`:'راهنمای کسب‌وکارهای شهر',sub?'نام کسب‌وکار یا محله':'نام کسب‌وکار، خدمت یا محله')+(sub?d16Sub():''):`<div class="sTop">
      <svg viewBox="0 0 310 150" aria-hidden="true"><g fill="none" stroke="#88ede2" opacity=".19"><circle cx="140" cy="74" r="52"/><circle cx="140" cy="74" r="82"/><circle cx="140" cy="74" r="112"/><path d="M0 74h310M140 0v150"/></g>
      <path d="M26 112C54 61 74 157 137 92S208 85 270 26" stroke="#7cfbea" stroke-width="2" stroke-dasharray="5 6" fill="none" class="sPath"/>
      <g fill="#ffc47e"><circle cx="26" cy="112" r="5"/><circle cx="270" cy="26" r="5"/></g>
      <g class="sPin"><path fill="#51e5d1" d="M140 94Q110 65 110 49a30 30 0 1 1 60 0Q170 65 140 94"/><circle cx="140" cy="49" r="17" fill="#0c3750"/><path fill="white" d="m151 38-7 15-15 7 7-15z"/></g></svg>
      <h1>جست‌وجو در <button data-open="place">${esc(city)} ${ico('chevron-down')}</button></h1>
      <form><label>${ico('search')}<input type="search" id="searchText" aria-label="جست‌وجو" maxlength="90" placeholder="نام کسب‌وکار، خدمت یا محله" autocomplete="off"></label><button aria-label="جست‌وجو">${ico('arrow-left')}</button></form></div>`
      root.innerHTML=heading+`<div class="sBar"><button id="sFilter">${ico('sliders-horizontal')}فیلترها <span></span></button>
      <button data-skey="open">${ico('clock')}الان باز</button><button data-skey="rate">${ico('star')}۴٫۵ به بالا</button><button data-skey="liked">${ico('heart')}ذخیره‌ها</button>
      <div class="sTabs">${[['list','list','لیست'],['both','columns-2','ترکیبی'],['map','map','نقشه']].map(([m,i,t])=>`<button data-smode="${m}">${ico(i)}${t}</button>`).join('')}</div></div>
      <div id="sChips"></div><div class="sCount"><strong role="status"></strong>
      <select aria-label="مرتب‌سازی"><option value="">مرتبط‌ترین</option><option value="rating">بالاترین امتیاز</option><option value="reviews">بیشترین نظر</option></select></div>
      <div class="sBoard"><div id="hits"></div><div role="region" class="sMap" aria-label="نقشهٔ نتایج">
      <div class="sPlane"><div class="sTiles"></div><div class="sPoints"></div></div>
      <div class="sZoom">${[['plus','بزرگ‌نمایی'],['minus','کوچک‌نمایی'],['locate-fixed','نمایش همهٔ نقاط صفحه']].map(([i,t])=>`<button aria-label="${t}" title="${t}" data-szoom="${i}">${ico(i)}</button>`).join('')}</div>
      <small id="sNote"></small><div class="sPop"></div><a class="sAttr" target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a></div></div><div class="sPager"></div>`
      const q=$('#searchText'),sort=$('.sCount select'),hits=$('#hits'),map=$('.sMap'),plane=$('.sPlane'),pop=$('.sPop')
      q.value=(params.get('kn')||params.get('q')||'').slice(0,90)
      sort.value=['rating','reviews'].includes(params.get('sort'))?params.get('sort'):''
      const opened=new Map(),isOpen=x=>{const key=x.h.map(h=>h.join(':')).join();if(!opened.has(key))opened.set(key,hours(x)[1]);return opened.get(key)}
      function filter(state){
        const terms=parts(q.value)
        return stock.filter((x,i)=>(!state.group||services[x.cat].group===state.group)&&(!state.zone||x.z===state.zone)&&x.r>=+state.rate&&x.v>=+state.reviews&&(!state.liked||fav.includes(x.i))&&terms.every(t=>index[i].includes(t))&&(!state.open||isOpen(x)))
      }
      function sheet(){
        const draft={...f}
        function form(){
          show('sDialog','فیلترهای پیشرفته',`<div class="sFields">${Object.entries(fields).map(([k,[t,arr]])=>`<label>${t}<select name="${k}"><option value="">همه</option>${arr.map(v=>`<option value="${esc(v)}" ${v===draft[k]?'selected':''}>${esc(fa(v))}</option>`).join('')}</select></label>`).join('')}
          <label><input type="checkbox" name="open" ${draft.open?'checked':''}>اکنون باز است</label><label><input type="checkbox" name="liked" ${draft.liked?'checked':''}>فقط علاقه‌مندی‌ها</label>
          <button id="sClear">پاک کردن</button><button id="sApply"></button></div>`)
          const count=()=>$('#sApply').textContent='نمایش '+fa(filter(draft).length)+' نتیجه'
          $('.sFields').onchange=({target:t})=>{draft[t.name]=t.type==='checkbox'?t.checked:t.value;count()}
          $('#sClear').onclick=()=>{Object.assign(draft,defaults);form()}
          $('#sApply').onclick=()=>{Object.assign(f,draft);close();render()}
          count()
        }
        form()
      }
      function address(){
        const p=new URLSearchParams()
        for(const [k,v] of Object.entries({kn:q.value.trim(),...f,sort:sort.value,pg:batch>1?batch:'',mode}))if(v)p.set(k,v===true?'1':v)
        if(sub)p.set('id',category)
        try{history.replaceState(history.state,'',url(page)+'?'+p)}catch{}
      }
      function layout(){
        if(!desktop.matches&&mode==='both')mode='list'
        root.dataset.display=mode
        root.querySelectorAll('[data-smode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.smode===mode))
        address()
      }
      function render(reset=true){
        if(reset)batch=1
        opened.clear()
        rows=filter(f)
        if(sort.value)rows.sort(sort.value==='reviews'?(a,b)=>b.v-a.v:(a,b)=>b.r-a.r||b.v-a.v)
        if(!desktop.matches&&mode==='both')mode='list'
        const total=Math.ceil(rows.length/8)
        batch=Math.min(batch,total||1)
        items=rows.slice((batch-1)*8,batch*8)
        const active=Object.keys(f).filter(k=>f[k])
        $('#sFilter span').textContent=active.length?fa(active.length):''
        root.querySelectorAll('[data-skey]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.skey==='rate'?f.rate==='4.5':!!f[b.dataset.skey]))
        $('#sChips').innerHTML=active.map(k=>`<button data-sdrop="${k}">${fields[k]?fields[k][0]+' '+esc(fa(f[k])):k==='liked'?'ذخیره‌ها':'اکنون باز'}${ico('x')}</button>`).join('')+(active.length?'<button data-sdrop="all">حذف فیلترها</button>':'')
        $('.sCount strong').textContent=fa(rows.length.toLocaleString('fa-IR'))+' نتیجه'+(q.value.trim()?' برای «'+q.value.trim()+'»':'')+(items.length&&mode!=='list'?' · '+fa(items.length)+' نشان روی نقشه':'')
        if((directory16||sub)&&items.some(x=>x.demo))$('.sCount strong').insertAdjacentHTML('beforeend','<small>شامل اطلاعات نمونه</small>')
        root.classList.toggle('sEmpty',!items.length)
        hits.innerHTML=items.map((x,i)=>savedCard14(x,i).replace(/<button data-qremove=.*?<\/button>/,`<button data-like="${x.i}">${ico('heart')}</button>`).replace('<article ',`<article data-sid="${x.i}" `).replace('<div class="qActions">',`<div class="qActions"><button data-sfind="${i}" aria-label="روی نقشه" title="روی نقشه">${ico('map-pin')}</button>`)).join('')||`<div class="qBlank">${ico('search-x')}<h2>نتیجه‌ای در ${esc(city)} پیدا نشد</h2><p>عبارت دیگری بنویسید یا فیلترها را بردارید.</p><button id="sReset">نمایش همهٔ کسب‌وکارها</button></div>`
        const go=n=>`<button data-sgo="${n-batch}" ${n===batch?'aria-current="page" disabled':''}>${fa(n)}</button>`
        const pages=[...new Set([1,Math.max(1,batch-1),batch,Math.min(batch+1,total),total])]
        $('.sPager').innerHTML=directory16&&total>1?`<button data-sgo="-1" aria-label="صفحهٔ قبل" ${batch===1?'disabled':''}>${ico('chevron-right')}</button>${pages.map((n,i)=>(n-pages[i-1]>1?'…':'')+go(n)).join('')}<button data-sgo="1" aria-label="صفحهٔ بعد" ${batch===total?'disabled':''}>${ico('chevron-left')}</button>`:total>1?`<button data-sgo="-1" ${batch===1?'disabled':''}>قبلی</button> صفحهٔ ${fa(batch)} از ${fa(total)} <button data-sgo="1" ${batch===total?'disabled':''}>بعدی</button>`:''
        layout();icons();save();fit();if(compared.length)updateTray()
      }
      let z=16,cx=0,cy=0,points=[],drag,tiles=$('.sTiles'),pins=$('.sPoints'),stamp=0
      const project=({lng,lat})=>[(lng+180)/360,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2]
      const extent=()=>256*2**z
      function fit(){
        pop.replaceChildren();focusId=null;drag=null
        if(!center||!items.length){$('#sNote').textContent='مختصات شهر در دسترس نیست';pins.replaceChildren();tiles.replaceChildren();return}
        points=items.map((x,i)=>mapPointForBusiness(x,center,i))
        const xx=points.map(p=>project(p)[0]),yy=points.map(p=>project(p)[1])
        cx=(Math.min(...xx)+Math.max(...xx))/2;cy=(Math.min(...yy)+Math.max(...yy))/2
        z=18
        while(z>4&&((Math.max(...xx)-Math.min(...xx))*extent()>map.clientWidth-90||(Math.max(...yy)-Math.min(...yy))*extent()>map.clientHeight-165))z--
        draw()
      }
      function draw(){
        const w=map.clientWidth,h=map.clientHeight
        if(!w||!points.length||!items.length)return
        const world=extent(),left=cx*world-w/2,top=cy*world-h/2,rev=++stamp
        const note=()=>{if(stamp!==rev)return
          const ok=Array.from(tiles.children).every(el=>el.naturalWidth)
          $('#sNote').textContent=(ok?'':'نمای شماتیک · ')+(points.some(p=>p.accuracy!=='exact')?'موقعیت‌های تقریبی':city)
        }
        let keep=new Set()
        for(let i=Math.floor(left/256);i*256<left+w;i++)for(let j=Math.floor(top/256);j*256<top+h;j++){
          const key=z+'/'+i+'/'+j
          let el=tiles.querySelector('[data-tile="'+key+'"]')
          if(!el){
            el=new Image();el.alt='';el.draggable=false;el.dataset.tile=key
            el.onload=()=>{el.style.opacity=1;note()};el.onerror=note
            el.src='https://tile.openstreetmap.org/'+key+'.png';tiles.append(el)
          }else el.onload=()=>{el.style.opacity=1;note()}
          el.style.transform='translate('+Math.round(i*256-left)+'px,'+Math.round(j*256-top)+'px)'
          keep.add(el)
        }
        Array.from(tiles.children).forEach(el=>{if(!keep.has(el))el.remove()});note()
        const used=[]
        pins.innerHTML=points.map((p,i)=>{
          const [a,b]=project(p),x=items[i],u=a*world-left,v=b*world-top
          let l=u,t=v
          for(let m=1;m<=48&&used.some(([r,s])=>Math.hypot(l-r,t-s)<42);m++){
            l=u+Math.cos(m*2.4)*Math.sqrt(m)*17;t=v+Math.sin(m*2.4)*Math.sqrt(m)*17
          }
          used.push([l,t])
          return `<button title="${esc(x.n)}" aria-label="${esc(x.n)}" data-smark="${i}" aria-pressed="${focusId===i}" style="left:${l}px;top:${t}px;--i:${i}">${ico(services[x.cat].icon||'store')}<b>${fa(i+1)}</b></button>`
        }).join('')
        lucide.createIcons({root:pins})
      }
      function select(i){
        const x=items[i]
        if(!x||!points[i])return
        focusId=i
        ;[cx,cy]=project(points[i]);cy+=55/extent()
        draw()
        pop.innerHTML=`<button id="sClose" aria-label="بستن">${ico('x')}</button><a href="${detail14(x)}">${visual(x)}<div><b>${esc(x.n)}</b><p>${esc(x.z)} · ★ ${fa(x.r)}</p><strong>مشاهدهٔ پروفایل ←</strong></div></a>`
        lucide.createIcons({root:pop})
        root.querySelectorAll('[data-sid]').forEach(el=>el.classList.toggle('sCurrent',+el.dataset.sid===x.i))
      }
      function zoom(n){
        z=Math.max(4,Math.min(19,z+n));draw()
      }
      plane.onpointerdown=e=>{
        if(e.target.closest('button'))return
        plane.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,cx,cy]
      }
      plane.onpointermove=e=>{
        if(!drag)return
        const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
        plane.style.transform='translate('+dx+'px,'+dy+'px)'
        cx=Math.max(.05,Math.min(.95,drag[2]-dx/extent()));cy=Math.max(.05,Math.min(.95,drag[3]-dy/extent()))
      }
      plane.onpointerup=plane.onpointercancel=()=>{if(drag){drag=null;plane.style.transform='';draw()}}
      plane.addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();if(!plane.lock){zoom(e.deltaY<0?1:-1);plane.lock=setTimeout(()=>plane.lock=null,180)}},{passive:false})
      root.onclick=e=>{
        const b=e.target.closest('button');if(!b)return
        const d=b.dataset
        if(b.id==='sFilter')sheet()
        if(b.id==='sReset'){q.value='';Object.assign(f,defaults);render()}
        if(d.skey){const k=d.skey;f[k]=k==='rate'?(f.rate==='4.5'?'':'4.5'):!f[k];render()}
        if(d.sdrop){if(d.sdrop==='all')Object.assign(f,defaults);else f[d.sdrop]=defaults[d.sdrop];render()}
        if(d.smode){mode=d.smode;render(false)}
        if(d.sgo){batch+=+d.sgo;render(false);$('.sBar').scrollIntoView({behavior:motion()?'smooth':'instant'})}
        if(d.szoom){if(d.szoom==='locate-fixed'){fit();root.querySelector('.sCurrent')?.classList.remove('sCurrent')}else zoom(d.szoom==='plus'?1:-1)}
        if(d.smark!=null){select(+d.smark);if(!desktop.matches)map.scrollTop=0;map.scrollIntoView({block:'center',behavior:motion()?'smooth':'instant'})}
        if(b.id==='sClose'){pop.replaceChildren();focusId=null;root.querySelector('.sCurrent')?.classList.remove('sCurrent');draw()}
        if(d.sfind!=null&&center){
          if(mode==='list'){mode=desktop.matches?'both':'map';render(false)}
          select(+d.sfind);map.scrollTop=0;map.scrollIntoView({block:'center',behavior:motion()?'smooth':'instant'})
        }
        if(d.like!=null&&f.liked)queueMicrotask(()=>render(false))
      }
      q.oninput=()=>{clearTimeout(timer);timer=setTimeout(render,180)}
      $('.sTop form').onsubmit=e=>{e.preventDefault();clearTimeout(timer);render();q.blur()}
      sort.onchange=()=>render()
      desktop.onchange=()=>render(false)
      new ResizeObserver(()=>{if(center)draw()}).observe(map)
      render(false)
      })
    }

    if (page === 'favorites')
        out.innerHTML = fav.length
            ? "<div class='showcase'>"+fav.map((i) => card(record(i))).join('')+"</div>"
            : empty('هنوز جایی ذخیره نکرده‌اید.')
    if (page === 'business') {
        const x = current, s = services[x.cat]
        title(x.n)
        $('.ctCrumb').insertAdjacentHTML('beforeend', ico('chevron-left') + link(s))
        const cafe=x.cat===cafeIndex, example=cafe&&x.demo&&x.city==='گرگان'&&x.i%10===0
        const media=window.kaavinaMedia?.[x.i]||{}
        const heroImages=media.photos?.length?media.photos:example?[0,1,2,3,4].map(i=>asset('kp75-'+i)):x.demo?(x.img==null?[]:[asset('p'+x.img)]):[0,1,2].map(j=>pic(x.i,j))
        const pano=media.panorama||(cafe?asset('kp75-tour'):'')
        const tourText=media.panorama?'نمای ۳۶۰ درجه مجموعه':'تور ۳۶۰ درجه نمونه'
        const coverTour=!!pano&&(!!media.panorama||example&&!media.photos?.length||!heroImages.length)
        const cover=coverTour?pano:heroImages[0]
        const days = ['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه']
        const todayIndex=['Sat','Sun','Mon','Tue','Wed','Thu','Fri'].indexOf(new Date().toLocaleDateString('en-US',{weekday:'short',timeZone:'Asia/Tehran'}))
        const times=['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'].map((day,i)=>{
            const shift=x.h.filter(row=>row[0]===day).map(r=>fa(r[1]+' تا '+r[2]))
            return `<div class="hour ${todayIndex===i?'today':''}"><span>${days[i]}</span><b>${shift.join(' و ')||'اعلام نشده'}</b></div>`
        }).join('')
        const heading=(en,t)=>`<div class="panel-heading"><div><span class="panel-kicker">${en}</span><h2>${t}</h2></div></div>`
        const name=esc(x.n), place=esc(x.city+'، '+x.z), kind=esc(s.name), tags=tagsFor(x)
        const book=`<a class="btn btn-primary" href="${url('booking',x.i)}">${ico('calendar-check')} ${cafe?'رزرو میز':'درخواست رزرو'}</a>`
        const contact=`<button class="btn btn-soft" data-ways="${x.i}">${ico('phone')} راه‌های ارتباط</button>`
        const nav=[['profileAbout','معرفی مجموعه'],['profileServices',cafe&&x.demo?'منو و خدمات':'خدمات'],...(pano?[['kpTour','تور مجازی']]:[]),...(heroImages.length?[['profileGallerySection','گالری']]:[]),['profileReviews','دیدگاه‌ها'],['profileContact','آدرس و ساعات کاری']]
        const photoButtons=heroImages.map((src,i)=>`<button class="gallery-item" data-gallery-index="${i}" aria-label="نمایش عکس ${fa(i+1)}"><img src="${esc(src)}" alt="${name} · ${fa(i+1)}"></button>`)
        const profileGalleryWall=photoButtons.join('')
        const profileFacts=[['map-pin','محدوده',place],['clock','وضعیت فعالیت',hours(x)[0]],['layers','حوزه فعالیت',kind]].map(([icon,t,v])=>`<div class="fact"><span class="fact-icon">${ico(icon)}</span><span><b>${t}</b><small>${v}</small></span></div>`).join('')
        const menu=`<div class="panel-heading"><h2>منوی نمونه · تومان</h2></div><div class="service-tabs"><button class="active" aria-pressed="true" data-filter="all">همه</button><button data-filter="coffee">قهوه و نوشیدنی</button><button data-filter="food">صبحانه و غذا</button><button data-filter="dessert">دسر</button></div><div class="service-list" id="serviceList">   <article class="service" data-type="coffee"><span class="service-icon">☕</span><div class="service-info"><b>اسپرسو دبل</b><small>قهوه ۱۰۰٪ عربیکا · ۵ دقیقه</small></div><span class="service-price">۹۵٬۰۰۰</span><button class="add" aria-label="انتخاب یا حذف از فهرست">+</button></article>   <article class="service" data-type="coffee"><span class="service-icon">🥛</span><div class="service-info"><b>لاته آرت</b><small>شیر تازه · ۸ دقیقه</small></div><span class="service-price">۱۴۵٬۰۰۰</span><button class="add" aria-label="انتخاب یا حذف از فهرست">+</button></article>   <article class="service" data-type="coffee"><span class="service-icon">🧊</span><div class="service-info"><b>آیس آمریکانو</b><small>قهوه سرد · ۵ دقیقه</small></div><span class="service-price">۱۲۵٬۰۰۰</span><button class="add" aria-label="انتخاب یا حذف از فهرست">+</button></article>   <article class="service" data-type="food"><span class="service-icon">🍳</span><div class="service-info"><b>صبحانه عمارت</b><small>املت، نان تازه و مخلفات · ۲۰ دقیقه</small></div><span class="service-price">۲۹۰٬۰۰۰</span><button class="add" aria-label="انتخاب یا حذف از فهرست">+</button></article>   <article class="service" data-type="dessert"><span class="service-icon">🍰</span><div class="service-info"><b>چیزکیک روز</b><small>تهیه روزانه · ۱۰ دقیقه</small></div><span class="service-price">۱۶۵٬۰۰۰</span><button class="add" aria-label="انتخاب یا حذف از فهرست">+</button></article>   <article class="service" data-type="food"><span class="service-icon">🥪</span><div class="service-info"><b>ساندویچ گریل</b><small>نان دست‌ساز · ۱۵ دقیقه</small></div><span class="service-price">۲۴۰٬۰۰۰</span><button class="add" aria-label="انتخاب یا حذف از فهرست">+</button></article></div><p id="kpOrder" aria-live="polite">برای ساخت فهرست شخصی روی + بزنید.</p>`
        const note=read('myNotes',{})[x.i]
        out.classList.add('kp75','k5')
        out.innerHTML=`
        <section class="business-hero">
          <div class="business-headline">
            <div class="k5-meta"><span>${ico(s.icon)} ${kind}</span>${x.demo?'<small>پروفایل نمونه</small>':''}
              <button data-like="${x.i}" aria-label="ذخیره">${ico('heart')}</button>
              <button id="k5Share" aria-label="اشتراک‌گذاری" title="اشتراک‌گذاری">${ico('share-2')}</button>
            </div>
            <h1>${name}</h1>
            <button class="k5-location" data-kpgo="profileContact">${ico('map-pin')}${place}${ico('chevron-left')}</button>
            <div class="k5-score"><button data-kpgo="profileReviews">${ico('star')}<b>${fa(x.r)}</b> ${fa(x.v)} دیدگاه${x.demo?' نمونه':''}</button><button data-kpgo="profileContact" class="${hours(x)[1]?'isopen':''}">${ico('clock-3')}${hours(x)[0]}</button></div>
            <div class="hero-actions">${book}${contact}</div>
          </div>
          <div class="k5-stage">
            ${cover?'<button class="k5-cover" '+(coverTour?'data-kptour':'data-gallery-index="0"')+' aria-label="'+(coverTour?tourText:'نمایش تصویر')+'"><img src="'+esc(cover)+'" alt="'+name+'" fetchpriority="high"></button>':'<div class="kpEmpty">'+ico(s.icon)+'<b>'+kind+'</b></div>'}
            ${pano?'<button class="k5-tour" data-kptour>'+ico('rotate-3d')+tourText+'</button>':''}
            ${heroImages.length?`<div class="k5-film">${photoButtons.slice(0,4).join('')}<button class="k5-count" data-gallery-index="0">${ico('images')}${fa(heroImages.length)} عکس</button></div>`:''}
          </div>
        </section>
        <div class="profile-nav"><div class="profile-nav-inner">${nav.map(([key,label])=>'<button data-kpgo="'+key+'">'+label+'</button>').join('')}</div></div>
        <div class="profile-layout"><div class="profile-main">
        <section id="profileAbout" class="kpPanel kpReveal">${heading('ABOUT THE PLACE','با '+name+' بیشتر آشنا شوید')}<p class="lead">${name} در ${place} در زمینه ${kind} فعالیت می‌کند. ${esc(visitTips[s.g]||'پیش از مراجعه، زمان و شرایط دریافت خدمات را با مجموعه هماهنگ کنید.')}</p><div class="fact-grid">${profileFacts}</div></section>
        <section id="profileServices" class="kpPanel kpReveal">${cafe&&x.demo?menu:heading('SERVICES','خدمات و تخصص‌ها')+'<div class="service-list">'+tags.map(t=>'<article class="service"><span class="service-icon">'+ico(s.icon)+'</span><b>'+esc(t)+'</b></article>').join('')+'</div><p>برای استعلام قیمت و زمان ارائه خدمات با مجموعه هماهنگ کنید.</p>'+contact}</section>
        ${pano?`<section class="kpPanel kpReveal" id="kpTour">${heading('IMMERSIVE EXPERIENCE',media.panorama?'پیش از مراجعه، داخل مجموعه را ببینید':'یک گشت مجازی در کافه نمونه')}<div class="kpCover"><img loading="lazy" src="${esc(pano)}" alt=""><button class="btn btn-teal" data-kptour>${ico('rotate-3d')} ${tourText}</button></div>${media.panorama?'':'<p>این پانوراما برای نمایش قابلیت تور مجازی است و تصویر واقعی این کافه نیست.</p>'}</section>`:''}
        <section class="kpPanel kpReveal" id="profileGallerySection" ${heroImages.length?'':'hidden'}>${heading('GALLERY','گالری تصاویر')}<div class="gallery-wall">${profileGalleryWall}</div></section>
                      <section class="kpPanel kpReveal" id="profileReviews"><div class="sectionEyebrow">CUSTOMER FEEDBACK</div><h2>امتیاز و دیدگاه‌ها</h2><div class="reviewSummary"><strong>${fa(x.r)}</strong><div><b>امتیاز کاربران</b><span>بر اساس ${fa(x.v)} دیدگاه نمایشی</span></div><span class="reviewStars">${"★".repeat(Math.round(x.r))+"☆".repeat(5-Math.round(x.r))}</span></div><div class="reviewSample"><div class="reviewAvatar">ک</div><div><b>کاربر پینسو</b><small>دیدگاه نمونه · ثبت نشده در سامانه</small><p>دیدگاه‌های عمومی این مجموعه هنوز در دسترس نیستند.</p></div></div><form id="review" class="reviewForm"><h3>تجربه شما چیست؟</h3><p>دیدگاه در پنل شخصی همین مرورگر ذخیره می‌شود.</p><div class="formGrid"><label>امتیاز شما<select aria-label="امتیاز">${[5,4,3,2,1].map(n=>`<option value="${n}">${fa(n)} ستاره</option>`).join('')}</select></label><label class="wide">متن دیدگاه<textarea required maxlength="500" placeholder="تجربه خود را بنویسید..."></textarea></label></div><button class="primary">ذخیره دیدگاه خصوصی</button><p id="myReview" aria-live="polite"></p></form></section>
        <section class="kpPanel kpReveal" id="profileContact">${heading('FIND US','نشانی و ساعات فعالیت')}<p>${ico('map-pin')} ${esc(x.a)}</p>
        <div class="hours-list" id="profileHours">${times}</div><p>پیش از مراجعه ساعت‌ها را با مجموعه بررسی کنید.</p>
        <a class="btn btn-primary" href="${x.demo?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x.city+'، '+x.z):mapLink(x)}" target="_blank" rel="noopener noreferrer">${ico('map')} ${x.demo?'نقشه محدوده':'مسیریابی'}</a> ${contact}</section>
        </div><aside class="profile-side"><div class="side-card profileSideCard"><span class="eyebrow">برنامهٔ بازدید</span><h3>زمان مراجعه</h3><div class="booking-highlight k5-highlight"><b>${name}</b><span>${place}</span><span>${hours(x)[0]}</span></div><a class="btn btn-teal full" href="${url('booking',x.i)}">${ico('calendar-days')} انتخاب تاریخ و ساعت</a><p>رزرو در این نسخه آزمایشی است.</p><button class="sideAction" data-like="${x.i}">${ico('heart')} افزودن به علاقه‌مندی‌ها</button></div>
        <div class="side-card"><span class="eyebrow">دسترسی سریع</span><h3>ارتباط با مجموعه</h3><p>${esc(x.a)}</p>${contact}</div></aside></div>
        <div class="kpMobile">${book}${contact}</div>
                  <section class="similarSection"><div class="bar"><div><span class="sectionEyebrow">YOU MAY ALSO LIKE</span><h2>کسب‌وکارهای مشابه</h2></div>${link(s)}</div><div class="showcase similar">${listFor(x.cat,x.demo?Math.floor(((x.i-100)%100000)/10):cities.indexOf('تهران')).filter(y=>y.i!==x.i).slice(0,4).map(card).join('')}</div></section>`
        const form=$('#review')
        if(note){form.querySelector('select').value=note.stars;form.querySelector('textarea').value=note.text;$('#myReview').textContent=note.text}
        form.onsubmit=e=>{
            e.preventDefault()
            const text=form.querySelector('textarea').value.trim(),stars=+form.querySelector('select').value
            if(!text)return form.querySelector('textarea').focus()
            $('#myReview').textContent=write('myNotes',{...read('myNotes',{}),[x.i]:{stars,text,when:Date.now()}})?fa(stars)+' ستاره · '+text+' (ذخیره خصوصی در این مرورگر)':'ذخیره نشد'
        }
        // Pinsu Profile 5
        const shareLink=new URL(url('business',x.i),location.href).href
        $('#k5Share').onclick=()=>{
            show('k5share','اشتراک‌گذاری',`<p>${name} · ${place}</p><input dir="ltr" aria-label="پیوند صفحه" readonly value="${esc(shareLink)}"><button class="primary">${ico('copy')} کپی پیوند</button><p role="status">${location.protocol==='file:'?'این پیوند فقط به فایل پیش‌نمایش روی همین دستگاه اشاره می‌کند.':''}</p>`)
            const field=body.querySelector('input'),status=body.querySelector('[role=status]')
            field.select()
            body.querySelector('button').onclick=async()=>{
                try {await navigator.clipboard.writeText(shareLink);status.textContent='پیوند کپی شد.'}
                catch{field.focus();field.select();status.textContent='از گزینهٔ کپی دستگاه استفاده کنید.'}
            }
        }
        const navIcons={profileAbout:'info',profileServices:'layers',kpTour:'rotate-3d',profileGallerySection:'images',profileReviews:'message-square',profileContact:'map-pin'}
        for(const el of out.querySelectorAll('.profile-nav-inner button')){
            el.insertAdjacentHTML('afterbegin',ico(navIcons[el.dataset.kpgo]))
        }
        const addButtons=all('#serviceList .add')
        const costs=addButtons.map(b=>Number(b.parentElement.querySelector('.service-price').textContent.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[^0-9]/g,'')))
        const symbols=['coffee','cup-soda','snowflake','egg-fried','cake-slice','sandwich']
        addButtons.forEach((b,i)=>{
            b.setAttribute('aria-pressed','false')
            b.setAttribute('aria-label',b.parentElement.querySelector('b').textContent)
            b.parentElement.querySelector('.service-icon').innerHTML=ico(symbols[i])
        })
        function updateList(){
            let sum=0,labels=[]
            addButtons.forEach((b,i)=>{
                const on=b.classList.contains('chosen')
                b.setAttribute('aria-pressed',on)
                if(on){sum+=costs[i];labels.push(b.parentElement.querySelector('b').textContent)}
            })
            $('#kpOrder').innerHTML=sum?`<span>${labels.map(esc).join('، ')}</span><b>جمع انتخاب‌ها · ${sum.toLocaleString('fa-IR')} تومان</b><button type="button" id="k5Clear">پاک کردن</button>`:'برای ساخت فهرست شخصی روی + بزنید.'
            if(sum)$('#k5Clear').onclick=()=>{addButtons.forEach(b=>{b.classList.remove('chosen');b.textContent='+'});updateList()}
        }
        const reviewStars=document.createElement('div')
        reviewStars.className='k5-stars'
        const ratingSelect=$('#review select')
        ratingSelect.after(reviewStars)
        reviewStars.innerHTML=[1,2,3,4,5].map(n=>`<button type="button" aria-label="${fa(n)} ستاره" data-stars="${n}">${ico('star')}</button>`).join('')
        function paintStars(){
            for(const b of reviewStars.children){
                b.classList.toggle('filled',+b.dataset.stars<=+ratingSelect.value)
                b.setAttribute('aria-pressed',b.dataset.stars===ratingSelect.value)
            }
        }
        reviewStars.onclick=e=>{
            const b=e.target.closest('button')
            if(b){ratingSelect.value=b.dataset.stars;paintStars()}
        }
        ratingSelect.onchange=paintStars
        paintStars()
        let swipeStart
        body.addEventListener('touchstart',e=>{
            swipeStart=e.target.closest('.profileLightbox img')&&e.touches.length===1?e.touches[0]:null
        },{passive:true})
        body.addEventListener('touchend',e=>{
            if(!swipeStart)return
            const dx=e.changedTouches[0].clientX-swipeStart.clientX,dy=e.changedTouches[0].clientY-swipeStart.clientY
            swipeStart=null
            if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy))body.querySelector(dx>0?'[data-light-next]':'[data-light-prev]')?.click()
        })
        document.addEventListener('keydown',e=>{
            if(layer.hidden||!layer.classList.contains('profilePhoto')||!['ArrowLeft','ArrowRight'].includes(e.key))return
            e.preventDefault()
            body.querySelector(e.key==='ArrowLeft'?'[data-light-next]':'[data-light-prev]')?.click()
        })
        const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
        const sections=nav.map(([key])=>document.getElementById(key))
        const strip=$('.profile-nav-inner')
        function highlight(){
            out.classList.toggle('kpScrolled',out.querySelector('.hero-actions').getBoundingClientRect().bottom<64)
            const active=sections.filter(el=>el.getBoundingClientRect().top<180).pop()||sections[0]
            if(strip.dataset.active===active.id)return
            strip.dataset.active=active.id
            for(const b of strip.children){
                const on=b.dataset.kpgo===active.id
                b.classList.toggle('active',on)
                if(on)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current')
                if(on)strip.scrollBy({left:b.getBoundingClientRect().left-strip.getBoundingClientRect().left+(b.offsetWidth-strip.clientWidth)/2,behavior:reduced?'instant':'smooth'})
            }
        }
        addEventListener('scroll',highlight,{passive:true});highlight()
        if(!reduced&&'IntersectionObserver' in window){
            const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'});io.unobserve(e.target)}}))
            all('.kpReveal').forEach(el=>io.observe(el))
        }
        out.addEventListener('click',e=>{
            const b=e.target.closest('button')
            if(!b)return
            if(b.dataset.kpgo)document.getElementById(b.dataset.kpgo).scrollIntoView({behavior:reduced?'instant':'smooth'})
            if(b.dataset.filter){
                all('#profileServices [data-filter]').forEach(el=>{el.classList.toggle('active',el===b);el.setAttribute('aria-pressed',el===b)})
                all('#serviceList article').forEach(el=>el.hidden=b.dataset.filter!=='all'&&el.dataset.type!==b.dataset.filter)
            }
            if(b.matches('.add')){
                b.classList.toggle('chosen');b.textContent=b.classList.contains('chosen')?'✓':'+'
                updateList()
            }
            if(b.hasAttribute('data-kptour'))openPanorama()
        })
        function openPanorama(){
            show('kpViewer',tourText,`<div class="kpStage"><canvas tabindex="0" aria-label="برای چرخاندن بکشید یا از کلیدهای جهت استفاده کنید"></canvas><span role="status">در حال بارگذاری…</span></div><div class="kpControls"><button aria-label="بزرگ‌نمایی">+</button><button>نمای اولیه</button><button aria-label="کوچک‌نمایی">−</button></div><center>برای چرخش بکشید و برای زوم از دکمه‌ها یا چرخ موس استفاده کنید.</center>`)
            const c=$('.kpStage canvas'),ctx=c.getContext('2d'),img=new Image(),msg=$('.kpStage span')
            let yaw=0,pitch=0,fov=78,pending=false,pixels,drag
            const clamp=(v,l,h)=>Math.max(l,Math.min(v,h))
            function draw(){
                pending=false
                if(!pixels||!c.isConnected||!c.clientWidth||!c.clientHeight)return
                const w=c.width=Math.min(900,c.clientWidth),h=c.height=Math.round(w*c.clientHeight/c.clientWidth)
                const frame=ctx.createImageData(w,h),dst=new Uint32Array(frame.data.buffer)
                const d=2*Math.tan(fov*Math.PI/360)/Math.min(w,h),co=Math.cos(pitch),si=Math.sin(pitch),sw=img.width,sh=img.height
                for(let j=0,k=0;j<h;j++){
                    const y=(h/2-j)*d,up=y*co+si,z=co-y*si
                    for(let i=0;i<w;i++,k++){
                        const u=(i-w/2)*d,lon=Math.atan2(u,z)+yaw,lat=Math.atan2(up,Math.sqrt(u*u+z*z))
                        const a=Math.floor((.5+lon/(2*Math.PI))*sw+sw*2)%sw,b=clamp(Math.floor((.5-lat/Math.PI)*sh),0,sh-1)
                        dst[k]=pixels[b*sw+a]
                    }
                }
                ctx.putImageData(frame,0,0)
            }
            function refresh(){
                pitch=clamp(pitch,-1.34,1.34);yaw%=Math.PI*2;fov=clamp(fov,36,95)
                if(!pending){pending=true;requestAnimationFrame(draw)}
            }
            img.onerror=()=>msg.textContent='بارگذاری پانوراما ممکن نشد.'
            img.onload=()=>{
                const tmp=document.createElement('canvas'),g=tmp.getContext('2d')
                tmp.width=img.width;tmp.height=img.height;g.drawImage(img,0,0)
                try{pixels=new Uint32Array(g.getImageData(0,0,img.width,img.height).data.buffer)}catch{return img.onerror()}
                msg.remove();refresh()
            }
            img.src=pano
            c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=e}
            c.onpointermove=e=>{
                if(!drag||drag.pointerId!==e.pointerId)return
                yaw-=(e.clientX-drag.clientX)*fov/24000;pitch+=(e.clientY-drag.clientY)*fov/24000;drag=e;refresh()
            }
            c.onlostpointercapture=()=>drag=null
            c.onwheel=e=>{e.preventDefault();fov+=Math.sign(e.deltaY)*5;refresh()}
            c.onkeydown=e=>{
                if(!e.key.startsWith('Arrow'))return
                e.preventDefault();yaw+=({ArrowRight:.12,ArrowLeft:-.12}[e.key]||0);pitch+=({ArrowUp:.1,ArrowDown:-.1}[e.key]||0);refresh()
            }
            all('.kpControls button').forEach((b,i)=>b.onclick=()=>{if(i===1){yaw=pitch=0;fov=78}else fov+=i?9:-9;refresh()})
            const observer=new ResizeObserver(()=>{if(c.isConnected&&c.clientWidth)refresh();else observer.disconnect()})
            observer.observe(c)
        }
        const openImage=(i)=>show('profilePhoto',esc(x.n),`<div class="profileLightbox"><img src="${esc(heroImages[i])}" alt="${esc(x.n)}"><div><button aria-label="عکس قبلی" data-light-prev="${(i+heroImages.length-1)%heroImages.length}">${ico('chevron-right')}</button><span>${fa(i+1)} از ${fa(heroImages.length)}</span><button aria-label="عکس بعدی" data-light-next="${(i+1)%heroImages.length}">${ico('chevron-left')}</button></div></div>`)
        out.addEventListener('click',e=>{const b=e.target.closest('[data-gallery-index]');if(b)openImage(+b.dataset.galleryIndex)})
        body.addEventListener('click',e=>{const b=e.target.closest('[data-light-prev],[data-light-next]');if(b)openImage(+(b.dataset.lightPrev??b.dataset.lightNext))})
        icons(); save()
    }

    // Pinsu Reservations 6
    if (['booking','cart','checkout'].includes(page)) {
        const root=$('#view')
        root.classList.add('r6')
        const step=['booking','cart','checkout'].indexOf(page)
        const num=v=>v.toLocaleString('fa-IR')
        const money=v=>num(v)+' تومان'
        const fee=r=>r.fee??0
        const sum=()=>cart.reduce((a,r)=>a+fee(r),0)
        const stamp=(at,fmt,lang='fa-IR')=>new Date(at).toLocaleDateString(lang,{timeZone:'Asia/Tehran',...fmt})
        const atTime=at=>new Date(at).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran',hourCycle:'h23',hour:'2-digit',minute:'2-digit'})
        const label=at=>stamp(at,{weekday:'long',day:'numeric',month:'long'})+'، ساعت '+atTime(at)
        const same=(a,b)=>a.i===b.i&&a.at===b.at
        const past=r=>!r.at||r.at<=Date.now()
        const inHistory=r=>read('bookings',[]).some(b=>!b.cancelled&&same(r,b))
        const conflict=r=>past(r)||inHistory(r)
        const stale=()=>JSON.stringify(read('cart',[]))!==JSON.stringify(cart)
        const fail=msg=>{const el=$('#r6error');el.textContent=msg;el.focus()}
        const unchanged=()=>{if(!stale())return true;fail('سبد در برگهٔ دیگری تغییر کرده است. صفحه را تازه کنید.');return false}
        const put=rows=>{
            if(!unchanged())return false
            if(!write('cart',rows)){fail('ذخیره در مرورگر انجام نشد. دسترسی به حافظهٔ محلی را بررسی کنید.');return false}
            cart=rows;save();return true
        }
        const shell=(title,body,n=step)=>{
            document.title=title+' | '+brand
            out.innerHTML=`<div class="r6-head"><div><small>${ico('calendar-check')} رزرو پینسو</small><h2>${title}</h2></div>
            <ol>${['انتخاب نوبت','سبد رزرو','پرداخت','رسید'].map((t,i)=>`<li class="${i<n?'done':''}" ${i===n?'aria-current="step"':''}><b>${i<n?ico('check'):fa(i+1)}</b>${t}</li>`).join('')}</ol></div>
            <div id="r6error" tabindex="-1" role="alert"></div>${body}`
            icons()
        }
        const head=(symbol,text,extra='')=>`<div class="r6-heading"><span>${ico(symbol)}</span><h3>${text}</h3>${extra}</div>`
        const cover=x=>{
            const img=window.kaavinaMedia?.[x.i]?.photos?.[0]||(x.cat===cafeIndex&&x.demo?asset('kp75-tour'):null)
            return img?'<img alt="" src="'+esc(img)+'">':visual(x)
        }
        const card=x=>`<a class="r6-place" href="${url('business',x.i)}"><div class="r6-photo">${cover(x)}<em>${ico('star')}${fa(x.r)}</em></div><div><b>${esc(x.n)}</b><small>${ico('map-pin')}${esc(x.city+'، '+x.z)}</small></div>${ico('chevron-left')}</a>`
        const line=(t,v)=>`<div class="r6-line"><span>${t}</span><b>${v}</b></div>`
        const hint=`<p class="r6-hint">${ico('info')}<span>زمان‌ها و هزینه‌ها نمونه‌اند. رزرو و پرداخت واقعی انجام نمی‌شود.</span></p>`
        const btn=(id,t,attrs='')=>`<button id="${id}" class="r6-main" ${attrs}>${t}${ico('arrow-left')}</button>`
        const addLink=`<a class="r6-link" href="${url('categories')}">${ico('plus')} انتخاب کسب‌وکار دیگر</a>`
        const editLink=r=>url('booking',r.i)+'&edit='+encodeURIComponent(r.at||0)
        const items=editable=>cart.map((r,j)=>{
            const x=record(r.i)
            return `<article class="r6-item">
                <a class="r6-thumb" href="${url('business',r.i)}" aria-label="${esc(x.n)}">${cover(x)}</a>
                <div class="r6-details"><a href="${url('business',r.i)}">${esc(x.n)}</a>
                <small>${ico('map-pin')}${esc(x.city+'، '+x.z)}</small>
                <span>${ico('calendar-days')}${esc(r.at?label(r.at):r.label)}</span>
                ${r.guests?'<small>'+ico('users')+fa(r.guests)+' نفر</small>':''}
                ${conflict(r)?'<strong>'+(past(r)?'زمان گذشته یا نامشخص است.':'این نوبت قبلاً ثبت شده است.')+'</strong>':''}</div>
                <div class="r6-cost">${fee(r)?money(fee(r)):'بدون هزینه'}</div>
                ${editable?`<div class="r6-edit"><a href="${editLink(r)}">${ico('pencil-line')} ویرایش نوبت</a><button data-r6del="${j}" aria-label="حذف نوبت ${esc(x.n)}">${ico('trash-2')} حذف</button></div>`:''}</article>`
        }).join('')
        const totals=()=>line('تعداد نوبت',fa(cart.length))+line('کارمزد','رایگان')+'<div class="r6-total">'+line('جمع نمونه',money(sum()))+'</div>'
        const emptyCart=()=>`<div class="r6-box r6-empty">${ico('shopping-bag')}<h3>سبد رزرو شما خالی است</h3><p>برای شروع، کسب‌وکار و زمان مراجعه را انتخاب کنید.</p><a class="r6-main" href="${url('categories')}">مشاهدهٔ کسب‌وکارها ${ico('arrow-left')}</a></div>`
        if(page==='booking'){
            const x=current,cafe=x.cat===cafeIndex
            const edit=params.has('edit')?cart.findIndex(r=>r.i===x.i&&(r.at||0)===+params.get('edit')):-1
            const prev=cart[edit]
            const price=prev?fee(prev):(cafe?75000:120000)
            let guests=prev?.guests||2
            const today=stamp(Date.now(),{year:'numeric',month:'2-digit',day:'2-digit'},'sv-SE')
            const start=Date.parse(today+'T00:00:00+03:30')
            const days=Array.from({length:14},(_,i)=>{
                const at=start+i*86400000
                const day=stamp(at,{weekday:'long'},'en-US'),before=stamp(at-86400000,{weekday:'long'},'en-US')
                const slots=[]
                for(let h=0;h<24;h++){
                    const clock=String(h).padStart(2,'0')+':00'
                    const value=at+h*3600000
                    const open=x.h.some(([d,a,b])=>(d===day&&clock>=a&&(a>b||clock<b))||(d===before&&a>b&&clock<b))
                    const taken=cart.some((r,k)=>k!==edit&&r.i===x.i&&r.at===value)||bookingHistory.some(r=>!r.cancelled&&r.i===x.i&&r.at===value)
                    if(open&&value>Date.now()&&!taken)slots.push(value)
                }
                return {at,slots}
            })
            let selected=days.findIndex(d=>d.slots.includes(prev?.at))
            let value=selected>=0?prev.at:0
            if(selected<0)selected=Math.max(0,days.findIndex(d=>d.slots.length))
            let week=Math.floor(selected/7)
            const business=card(x)
            shell(edit>=0?'ویرایش نوبت':cafe?'رزرو میز':'رزرو نوبت',`
            <div class="r6-grid"><div class="r6-box r6-calendar">
              ${head('calendar-days','روز مراجعه',`<div class="r6-week"><button id="r6prev" aria-label="هفته قبل">${ico('chevron-right')}</button><b id="r6month"></b><button id="r6next" aria-label="هفته بعد">${ico('chevron-left')}</button></div>`)}
              <div id="r6days"></div>
              ${head('clock-3','ساعت مراجعه','<small>به وقت تهران</small>')}
              <div id="r6times"></div>
              ${cafe?`<div class="r6-guests">${head('users','تعداد نفرات')}<div><button id="r6minus" aria-label="کاهش تعداد">${ico('minus')}</button><b id="r6people"></b><button id="r6plus" aria-label="افزایش تعداد">${ico('plus')}</button></div></div>`:''}
            </div><div class="r6-ticket">${business}
              <div class="r6-pad"><div class="r6-preview" aria-live="polite"></div>
              <div class="r6-total">${line('هزینهٔ نمونه',money(price))}</div>
              ${btn('reserve',edit>=0?'ذخیرهٔ تغییرات':'افزودن به سبد رزرو','disabled')}${hint}
              ${cart.length?'<a class="r6-back" href="'+url('cart')+'">بازگشت به سبد رزرو</a>':''}</div>
            </div></div>`)
            function update(){
                const d=days[selected]
                $('.r6-preview').innerHTML=line('روز مراجعه',stamp(d.at,{weekday:'long',day:'numeric',month:'long'}))+line('ساعت',value?atTime(value):'انتخاب نشده')+(cafe?line('تعداد نفرات',fa(guests)+' نفر'):'')
                $('#reserve').disabled=!value
                if(cafe){
                    $('#r6people').textContent=fa(guests)+' نفر'
                    $('#r6plus').disabled=guests>=8
                    $('#r6minus').disabled=guests<=1
                }
            }
            function calendar(){
                const slice=days.slice(week*7,week*7+7)
                const month=a=>stamp(a,{month:'long'})
                $('#r6month').textContent=[...new Set(slice.map(d=>month(d.at)))].join(' و ')+' '+stamp(slice[6].at,{year:'numeric'}).split(' ')[0]
                $('#r6prev').disabled=!week
                $('#r6next').disabled=!!week
                $('#r6days').innerHTML=slice.map(({at,slots},j)=>{
                    const i=week*7+j
                    return `<button data-r6day="${i}" aria-pressed="${selected===i}" ${slots.length?'':'disabled'} aria-label="${stamp(at,{weekday:'long',day:'numeric',month:'long'})}"><span>${i===0?'امروز':i===1?'فردا':stamp(at,{weekday:'short'})}</span><b>${stamp(at,{day:'numeric'})}</b><small>${month(at)}</small></button>`
                }).join('')
                const d=days[selected]
                $('#r6times').innerHTML=d.slots.length?['صبح','بعدازظهر','شب'].map((title,i)=>{
                    const slots=d.slots.filter(t=>{const h=(t-d.at)/3600000;return i===0?h<12:i===1?h>=12&&h<18:h>=18})
                    return slots.length?`<div class="r6-period"><span>${ico(['sunrise','sun','moon'][i])}${title}</span><div>${slots.map(t=>`<button data-r6time="${t}" aria-pressed="${value===t}">${atTime(t)}</button>`).join('')}</div></div>`:''
                }).join(''):'<p>در این هفته نوبت آزادی نیست. هفتهٔ دیگر را بررسی کنید.</p>'
                update();icons()
            }
            calendar()
            out.onclick=e=>{
                const b=e.target.closest('button')
                if(!b||b.disabled)return
                if(b.id==='r6next'||b.id==='r6prev'){
                    week=1-week
                    selected=week*7+Math.max(0,days.slice(week*7,week*7+7).findIndex(d=>d.slots.length))
                    value=0;calendar()
                }else if(b.dataset.r6day){
                    selected=+b.dataset.r6day;value=0;calendar()
                    $('#r6days [aria-pressed=true]').focus({preventScroll:true})
                }else if(b.dataset.r6time){
                    value=+b.dataset.r6time
                    all('[data-r6time]').forEach(t=>t.setAttribute('aria-pressed',t===b))
                    update()
                }else if(b.id==='r6minus'||b.id==='r6plus'){
                    guests+=b.id==='r6plus'?1:-1;update()
                }else if(b.id==='reserve'&&value){
                    const r={i:x.i,label:label(value),at:value,fee:price,...(cafe?{guests}:{})}
                    if(conflict(r)||cart.some((c,j)=>j!==edit&&same(c,r)))return fail('این زمان دیگر در دسترس نیست. ساعت دیگری انتخاب کنید.')
                    const rows=cart.slice()
                    if(edit>=0)rows[edit]=r;else rows.push(r)
                    if(put(rows))goto('cart')
                }
            }
        }
        if(page==='cart'){
            let removed=null
            function basket(){
                const invalid=cart.some(conflict)
                shell('سبد رزرو',`${removed?'<div class="r6-undo" role="status">نوبت حذف شد.<button id="r6undo">بازگرداندن '+ico('undo-2')+'</button></div>':''}${cart.length?`<div class="r6-grid"><div class="r6-box">${head('shopping-bag','نوبت‌های انتخابی','<small>'+fa(cart.length)+' نوبت</small>')}${items(true)}${addLink}</div>
                <div class="r6-ticket"><div class="r6-pad">${head('receipt-text','خلاصهٔ رزرو')}${totals()}${invalid?'<p>زمان‌های نامعتبر را ویرایش یا حذف کنید.</p>':'<a class="r6-main" href="'+url('checkout')+'">ادامه و پرداخت '+ico('arrow-left')+'</a>'}${hint}</div></div></div>`:emptyCart()}`)
            }
            basket()
            out.onclick=e=>{
                const b=e.target.closest('button')
                if(!b)return
                if(b.hasAttribute('data-r6del')){
                    const j=+b.dataset.r6del,row=cart[j]
                    if(put(cart.filter((_,k)=>k!==j))){removed={row,j};basket();$('#r6undo').focus()}
                }else if(b.id==='r6undo'&&removed){
                    const rows=cart.slice();rows.splice(removed.j,0,removed.row)
                    if(put(rows)){removed=null;basket()}
                }
            }
        }
        if(page==='checkout'){
            const back='<a class="r6-back" href="'+url('cart')+'">بازگشت به سبد رزرو</a>'
            const last=read('r6last',null)
            function receipt(info){
                const rows=bookingHistory.filter(r=>r.receipt===info.code)
                shell('رسید رزرو',`<div class="r6-box r6-receipt">
                <div class="r6-ok">${ico('check')}</div><h3>رزرو نمایشی ثبت شد</h3>
                <p>نوبت‌ها در همین مرورگر ذخیره شدند. هیچ مبلغی برداشت نشده و اطلاعاتی به کسب‌وکار ارسال نشده است.</p>
                ${line('کد پیگیری نمونه',esc(info.code))}
                ${line('زمان ثبت',label(info.created))}
                ${line('روش پرداخت',info.method==='online'?'آنلاین نمایشی':'در محل')}
                ${line('جمع نمونه',money(info.total))}
                ${rows.map(r=>line(esc(record(r.i).n),esc(r.label)+(r.guests?' · '+fa(r.guests)+' نفر':''))).join('')}
                <div class="r6-actions"><a class="r6-main" href="${url('account')}?tab=times">نوبت‌های من ${ico('arrow-left')}</a><button type="button" class="r6-link" id="r6print">${ico('printer')} چاپ رسید</button></div>
                </div>`,3)
                $('#r6print').onclick=()=>window.print()
                scrollTo(0,0)
            }
            if(params.has('receipt')&&last&&params.get('receipt')===last.code)receipt(last)
            else if(!cart.length)shell('پرداخت',emptyCart())
            else if(cart.some(conflict))shell('بررسی زمان‌ها','<div class="r6-box">زمان یکی از نوبت‌ها معتبر نیست.'+back+'</div>')
            else{
                shell('تکمیل رزرو و پرداخت',`<form id="r6form" class="r6-grid" autocomplete="off">
                <div class="r6-box">
                ${head('user-round','مشخصات رزروکننده')}
                <p class="r6-tip">برای تست از اطلاعات فرضی استفاده کنید. نام و موبایل ذخیره نمی‌شوند.</p>
                <div class="r6-fields"><label>نام و نام خانوادگی<input id="r6name" required minlength="2" maxlength="70" placeholder="نام رزروکننده"></label>
                <label>شمارهٔ موبایل<input id="r6tel" type="tel" dir="ltr" inputmode="tel" maxlength="11" required pattern="[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}" placeholder="09xxxxxxxxx" title="شماره موبایل ۱۱ رقمی با شروع ۰۹"></label></div>
                <button type="button" class="r6-example">${ico('wand-sparkles')} استفاده از اطلاعات نمونه</button>
                ${head('wallet','روش پرداخت')}
                <div class="r6-pay">
                <label><input type="radio" name="pay" value="online" checked>${ico('credit-card')}<span><b>پرداخت آنلاین نمایشی</b><small>شبیه‌سازی پرداخت بدون ورود اطلاعات کارت</small></span></label>
                <label><input type="radio" name="pay" value="onsite">${ico('store')}<span><b>پرداخت در محل</b><small>ثبت نمایشی نوبت بدون پیش‌پرداخت</small></span></label></div>
                ${head('calendar-check','مرور نوبت‌ها')}${items(false)}${back}</div>
                <div class="r6-ticket"><div class="r6-pad">${head('receipt-text','صورت‌حساب')}${totals()}
                <div id="r6now"></div>
                ${btn('finish','پرداخت نمایشی و ثبت','type="submit"')}${hint}</div></div></form>`)
                const form=$('#r6form'),submit=$('#finish')
                $('.r6-example').onclick=()=>{$('#r6name').value='کاربر نمونه';$('#r6name').setCustomValidity('');$('#r6tel').value='۰۹۰۰۰۰۰۰۰۰۰'}
                $('#r6name').oninput=e=>e.target.setCustomValidity(e.target.value.trim().length<2?'نام رزروکننده را وارد کنید.':'')
                function method(){
                    const online=form.elements.pay.value==='online'
                    $('#r6now').innerHTML=line('پرداخت فعلی (نمونه)',money(online?sum():0))
                    submit.innerHTML=(online?'پرداخت نمایشی و ثبت':'ثبت رزرو نمایشی')+ico('arrow-left');icons()
                }
                form.onchange=method;method()
                form.onsubmit=e=>{
                    e.preventDefault()
                    if(submit.disabled||!unchanged())return
                    if(cart.some(conflict))return fail('زمان یک نوبت معتبر نیست. به سبد بازگردید.')
                    submit.disabled=true
                    const info={code:'KV-'+Date.now().toString(36).toUpperCase(),created:Date.now(),method:form.elements.pay.value,total:sum()}
                    const prior=read('bookings',[])
                    const records=cart.map(r=>({...r,receipt:info.code,method:info.method})).concat(prior)
                    if(!write('bookings',records)){submit.disabled=false;return fail('ذخیرهٔ رزرو در مرورگر انجام نشد.')}
                    if(!write('cart',[])){
                        write('bookings',prior);submit.disabled=false
                        return fail('ثبت کامل نشد. حافظهٔ مرورگر را بررسی کنید.')
                    }
                    bookingHistory.splice(0,bookingHistory.length,...records)
                    cart=[];save()
                    if(write('r6last',info))history.replaceState(null,'',url('checkout')+'?receipt='+info.code)
                    receipt(info)
                }
            }
        }
        let cached=false
        addEventListener('pagehide',e=>cached=e.persisted)
        addEventListener('pageshow',e=>{if(cached&&e.persisted)location.reload()})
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
            insert('#adRow','<div class="bar"><h2>ویترین '+city+'</h2><a href="'+url('plans')+'">تبلیغ در پینسو '+ico('arrow-left')+'</a></div>','beforebegin')
            insert('#atlas .intro','<button class="kv-quick" data-open="search">'+ico('search')+' جست‌وجوی مستقیم کسب‌وکار</button>')
            insert('#picks',`<div class="kv-local"><span>${ico('map-pin')}${city} · معرفی‌های نمونه</span><button data-open="place">تغییر شهر</button></div>`,'beforebegin')
            insert('.homeOwner a','<a class="kv-plans-link" href="'+url('plans')+'">مقایسه طرح‌های تبلیغاتی '+ico('arrow-left')+'</a>','afterend')
            $('.landing>aside')?.remove()
        }
        if(page==='category') insert('#ctList','<p class="kv-caption">برای مقایسه ساعت کاری، امتیاز و خدمات، تا سه کارت را انتخاب کنید.</p>','beforebegin')
        if(page==='login'){
            // Pinsu Identity 7
            const host=$('#view')
            host.classList.add('a7')
            host.innerHTML=`<div class="a7-wrap">
              <section id="a7form"></section>
              <div class="a7-art"><div class="a7-copy"><span>${ico('compass')} راهنمای محلی پینسو</span>
                <h2>شهر شما، <em>انتخاب شما</em></h2>
                <p>نوبت‌ها، علاقه‌مندی‌ها و یادداشت‌هایتان را یک‌جا ببینید.</p></div>
                <svg viewBox="0 0 490 410" class="a7-scene" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="a7mist" x2="0" y2="1"><stop stop-color="#65ffe3" stop-opacity="0"/><stop offset="1" stop-color="#65ffe3" stop-opacity=".42"/></linearGradient>
 <linearGradient id="a7lamp" x2="0" y2="1"><stop stop-color="#fff3bc"/><stop offset="1" stop-color="#eb945a"/></linearGradient>
 <linearGradient id="a7road" x2="1" y2="1"><stop stop-color="#216577"/><stop offset="1" stop-color="#0b2947"/></linearGradient>
 <linearGradient id="a7pin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b6ffec"/><stop offset="1" stop-color="#16cbb4"/></linearGradient>
 <pattern id="a7win" width="17" height="19" patternUnits="userSpaceOnUse"><rect width="7" height="10" x="5" y="5" rx="1" fill="#91d2ce" opacity=".46"/></pattern>
 <g id="a7tree"><path d="M0 0V-100" stroke="#09273a" stroke-width="6"/><path d="M-25-24L-7-60H-19L-5-86H-14L0-127L15-86H7L21-60H9L27-24Z" fill="#1c7978"/><path d="M0-127L15-86H7L21-60H9L27-24H0Z" fill="#12505b"/></g>
 <g id="a7spark"><path d="M0-7L1-1L6 0L1 1L0 7L-1 1L-6 0L-1-1Z" fill="#fff1bc"/></g>
</defs>
<circle cx="238" cy="213" r="205" fill="url(#a7mist)"/>
<circle cx="242" cy="222" r="186" fill="none" stroke="#8fdde3" stroke-opacity=".23" stroke-dasharray="3 9"/>
<circle cx="382" cy="103" r="60" fill="#ffd691" opacity=".055"/><circle cx="382" cy="103" r="41" fill="#ffd691" opacity=".1"/><circle cx="382" cy="103" r="29" fill="url(#a7lamp)"/>
<use href="#a7spark" x="100" y="85"/><use href="#a7spark" x="308" y="45"/><use href="#a7spark" x="435" y="160"/><use href="#a7spark" x="32" y="165"/>
<path d="M0 206L56 163L88 177L153 125L219 194L285 161L302 169L368 113L395 142L416 135L490 188V360H0Z" fill="#27707d"/>
<path d="M333 143L368 113L395 142L370 131L360 140L356 133Z" fill="#8bc7bf"/>
<path d="M0 182L85 215L176 168L275 235L396 159L490 199V360H0Z" fill="#155167"/>
<g fill="#123d56"><path d="M0 232H18V202H63V264H87V192H131V171H146V261H326V189H359V209H401V189H465V221H490V363H0Z"/><path d="M0 232H18V202H63V264H87V192H131V171H146V261H326V189H359V209H401V189H465V221H490V363H0Z" fill="url(#a7win)"/></g>
<path d="M0 322Q205 273 490 320V410H0Z" fill="#081f39"/>
<path d="M0 364L232 305L490 343V410H0Z" fill="url(#a7road)"/>
<path d="M0 397Q75 357 171 375T350 384Q425 368 490 390" fill="none" stroke="#66c4be" stroke-width="2" stroke-dasharray="9 10" opacity=".54"/>
<use href="#a7tree" transform="translate(59 337) scale(1.05)"/><use href="#a7tree" transform="translate(430 337) scale(1.22)"/>
<path d="M80 343L180 317L412 328L364 361L119 361Z" fill="#031e32" opacity=".63"/>
<rect x="114" y="184" width="238" height="157" rx="4" fill="#ffdba4"/>
<path d="M352 184L390 218V330L352 341Z" fill="#bd7858"/>
<path d="M107 177H356L397 213V224L353 192H107Z" fill="#0b283e"/>
<rect x="107" y="175" width="249" height="10" rx="3" fill="#45cbb4"/>
<rect x="127" y="196" width="212" height="27" rx="5" fill="#155966"/>
<g stroke="#ffe0a6" stroke-width="2" fill="none" stroke-linecap="round"><path d="M220 206H241Q241 219 231 219T220 206M241 207Q251 206 244 212H241M226 203V200M232 203V199M238 203V200M155 210H201M261 210H307"/></g>
<g fill="url(#a7lamp)" stroke="#16384b" stroke-width="6"><rect x="130" y="249" width="68" height="77"/><rect x="212" y="249" width="46" height="90"/><rect x="272" y="249" width="65" height="77"/></g>
<path d="M164 251V326M304 250V326M128 271H198M272 271H337M213 318H258" stroke="#704a3b" stroke-width="4"/>
<path d="M107 226H352L365 253H97Z" fill="#ffefc4"/>
<path d="M107 226H130L122 253H97ZM151 226H174L170 253H144ZM196 226H219L218 253H192ZM241 226H264L267 253H241ZM286 226H309L316 253H290ZM331 226H352L365 253H339Z" fill="#179886"/>
<path d="M97 253Q110 272 122 253M144 253Q157 272 170 253M192 253Q205 272 218 253M241 253Q254 272 267 253M290 253Q303 272 316 253M339 253Q352 272 365 253" fill="#087868"/>
<path d="M122 253Q133 272 144 253M170 253Q181 272 192 253M218 253Q230 272 241 253M267 253Q279 272 290 253M316 253Q328 272 339 253" fill="#ffefc4"/>
<path d="M102 346H355M200 351H269" stroke="#afc7bd" stroke-width="8" stroke-linecap="round"/>
<g fill="#13475b"><rect x="138" y="300" width="53" height="5"/><rect x="162" y="304" width="4" height="20"/><rect x="280" y="300" width="49" height="5"/><rect x="302" y="304" width="4" height="20"/></g>
<use href="#a7tree" transform="translate(104 350) scale(.64)"/><use href="#a7tree" transform="translate(365 350) scale(.73)"/>
<ellipse cx="231" cy="171" rx="34" ry="5" fill="#4aefd1" opacity=".26"/>
<g class="a7-float"><path d="M231 165C210 142 184 118 184 92A47 47 0 0 1 278 92C278 118 252 144 231 165" fill="url(#a7pin)" stroke="#b3ffed" stroke-width="2"/><circle cx="231" cy="92" r="30" fill="#0a3450"/><path d="M217 92L227 102L247 82" stroke="#7cf9d9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
</svg>
              </div></div>
              <div class="a7-foot"><a href="${url('home')}">${ico('arrow-right')} بازگشت به خانه</a><a href="${url('help')}">${ico('circle-help')} راهنمای حساب کاربری</a></div>`
            const box=$('#a7form'),member=read('member',{})||{}
            const digits=s=>String(s||'').replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c))
            const phoneOf=s=>digits(s).replace(/[\s()-]/g,'').replace(/^(\+98|0098)/,'0')
            const registered=phoneOf(member.phone)
            const example=registered||'09000000000'
            const paths=['login','register','recover']
            let mode=paths.includes(params.get('mode'))?params.get('mode'):'login'
            let mobile='',person='',accepted=false,code='',interval,expires=0,resend=0
            const titles={login:'ورود به پینسو',register:'ساخت حساب کاربری',recover:'بازیابی حساب'}
            const notice='<p class="a7-note">'+ico('info')+'<span>نسخهٔ نمایشی است. پیامکی ارسال نمی‌شود. از اطلاعات نمونه استفاده کنید.</span></p>'
            const go=t=>'<button type="submit" class="a7-main">'+t+ico('arrow-left')+'</button>'
            const act=(id,t,icon='')=>`<button type="button" data-a7="${id}">${icon?ico(icon):''}${t}</button>`
            function render(markup,title,focus){
                clearInterval(interval)
                document.title=title+' | '+brand
                box.innerHTML='<div class="a7-pane">'+markup+'</div>'
                icons()
                if(focus){const el=box.querySelector(focus);el?.focus({preventScroll:true});if(el&&(el.getBoundingClientRect().top<66||el.getBoundingClientRect().bottom>innerHeight-70))el.scrollIntoView({block:'center'})}
            }
            function error(msg,input){
                $('#a7error').textContent=msg
                if(input){input.setAttribute('aria-invalid','true');input.focus()}
            }
            function entryScreen(focus=false){
                const fresh=mode==='register',recover=mode==='recover'
                render(`${recover?act('login','بازگشت به ورود','arrow-right'):`
                <div class="a7-tabs">${paths.slice(0,2).map((v,i)=>`<button type="button" data-a7="${v}" aria-pressed="${v===mode}">${ico(i?'user-plus':'log-in')}${i?'ثبت‌نام':'ورود'}</button>`).join('')}</div>`}
                <h1>${titles[mode]}</h1>
                <p>${fresh?'نام و شمارهٔ نمونه در همین مرورگر ذخیره می‌شوند.':recover?'شمارهٔ حساب ذخیره‌شده در این مرورگر را وارد کنید.':'برای دریافت کد تأیید، شمارهٔ موبایل خود را وارد کنید.'}</p>
                <form id="a7entry" novalidate autocomplete="off">
                ${fresh?`<label for="a7name">نام و نام خانوادگی</label><div class="a7-field">${ico('user-round')}<input id="a7name" maxlength="60" required value="${esc(person)}" placeholder="مثلاً سارا احمدی"></div>`:''}
                <div class="a7-label"><label for="a7phone">شماره موبایل</label>${!registered?act('sample','اطلاعات نمونه','wand-sparkles'):''}</div>
                <div class="a7-field a7-phone">${ico('smartphone')}<input id="a7phone" type="tel" inputmode="tel" dir="ltr" maxlength="22" required aria-describedby="a7error" placeholder="09xx xxx xxxx" value="${esc(mobile)}"></div>
                ${fresh?`<div class="a7-consent"><input type="checkbox" id="a7agree" ${accepted?'checked':''}><label for="a7agree">با <a href="${url('terms')}" target="_blank" rel="noopener">شرایط استفاده</a> موافقم.</label></div>`:''}
                <div role="alert" id="a7error"></div>
                ${go(recover?'دریافت کد بازیابی':'دریافت کد تأیید')}</form>
                ${mode==='login'?act('recover','بازیابی حساب کاربری','key-round'):recover&&!registered?'<p class="a7-tip">برای تست بازیابی، از شمارهٔ نمونه استفاده کنید.</p>':''}
                ${notice}`,titles[mode],focus?'#a7phone':null)
                const tel=$('#a7phone'),name=$('#a7name'),agree=$('#a7agree')
                $('#a7entry').oninput=e=>{
                    mobile=tel.value
                    if(fresh){person=name.value;accepted=agree.checked}
                    $('#a7error').textContent=''
                    e.target.removeAttribute('aria-invalid')
                }
                $('#a7entry').onsubmit=e=>{
                    e.preventDefault()
                    mobile=phoneOf(tel.value)
                    if(fresh){
                        person=name.value.trim();accepted=agree.checked
                        if(person.length<2||!/[آ-یa-zA-Z]/.test(person))return error('نام را کامل وارد کنید.',name)
                    }
                    if(!/^09\d{9}$/.test(mobile))return error('شماره باید ۱۱ رقم باشد و با ۰۹ شروع شود.',tel)
                    if(fresh&&!accepted)return error('برای ثبت‌نام، شرایط استفاده را تأیید کنید.',agree)
                    if(registered&&fresh)return error('در این مرورگر یک حساب وجود دارد. از ورود یا بازیابی استفاده کنید.')
                    if((registered&&mobile!==registered)||(recover&&mobile!==example))return error('این شماره با حساب محلی مطابقت ندارد.',tel)
                    verify(false)
                }
            }
            function verify(again){
                if(!again)code='1234'
                else {const old=code;do{code=String(Math.floor(1000+Math.random()*9000))}while(code===old)}
                expires=Date.now()+120000;resend=Date.now()+30000
                const title=mode==='recover'?'تأیید بازیابی':'تأیید شماره موبایل'
                render(`${act('edit','ویرایش شماره','arrow-right')}
                <div class="a7-badge">${ico('message-square-text')}</div>
                <h1>${title}</h1><p>کد چهاررقمی برای <bdi dir="ltr">${fa(mobile)}</bdi> را وارد کنید.</p>
                <form id="a7verify" novalidate>
                <div class="a7-otp" dir="ltr"><input id="a7code" type="text" inputmode="numeric" autocomplete="one-time-code" aria-label="کد تأیید چهاررقمی" aria-describedby="a7error" dir="ltr">
                ${'<span aria-hidden="true"></span>'.repeat(4)}</div>
                <div class="a7-time"><span id="a7expiry"></span>${act('resend','ارسال مجدد')}</div>
                <div role="alert" id="a7error"></div>
                ${go(mode==='recover'?'بازیابی حساب':mode==='register'?'تأیید و ساخت حساب':'تأیید و ورود')}</form>
                <div class="a7-demo"><span>کد نمایشی <b dir="ltr">${fa(code)}</b></span>${act('fill','درج کد','copy')}</div>
                <small class="a7-tip">این کد فقط برای تست است. پیامکی ارسال نشده است.</small>`,title,'#a7code')
                const input=$('#a7code'),cells=all('.a7-otp span'),retry=$('[data-a7=resend]')
                const paint=()=>{
                    const n=input.selectionStart
                    cells.forEach((c,i)=>{
                        c.textContent=fa(input.value[i]||'')
                        c.classList.toggle('on',i===Math.min(n,3))
                    })
                }
                input.oninput=()=>{
                    const v=digits(input.value).replace(/\D/g,'').slice(0,4)
                    if(v!==input.value)input.value=v
                    input.removeAttribute('aria-invalid');$('#a7error').textContent='';paint()
                }
                input.onclick=()=>{input.setSelectionRange(input.value.length,input.value.length);paint()}
                input.onkeyup=paint
                paint()
                const tick=()=>{
                    const left=Math.max(0,Math.ceil((expires-Date.now())/1000))
                    const wait=Math.max(0,Math.ceil((resend-Date.now())/1000))
                    retry.disabled=wait>0
                    retry.textContent='ارسال مجدد'+(wait?' ('+fa(wait)+')':'')
                    $('#a7expiry').textContent=left?'اعتبار کد '+fa(Math.floor(left/60)+':'+String(left%60).padStart(2,'0')):'اعتبار کد تمام شد'
                    if(!left)clearInterval(interval)
                }
                tick();interval=setInterval(tick,1000)
                $('#a7verify').onsubmit=e=>{
                    e.preventDefault()
                    if(Date.now()>=expires)return error('کد منقضی شده است. ارسال مجدد را بزنید.',input)
                    if(input.value.length!==4)return error('هر چهار رقم را وارد کنید.',input)
                    if(input.value!==code){input.select();return error('کد درست نیست. دوباره امتحان کنید.',input)}
                    if(phoneOf(read('member',{})?.phone)!==registered)return error('حساب در برگهٔ دیگری تغییر کرده است. صفحه را تازه کنید.')
                    if(mode==='register'&&!write('member',{...member,name:person,phone:mobile}))return error('ذخیرهٔ حساب در این مرورگر ممکن نشد.')
                    if(!write('login',true))return error('مرورگر اجازهٔ ذخیره نمی‌دهد. دسترسی به حافظهٔ محلی را بررسی کنید.')
                    const done=mode==='recover'?'دسترسی بازیابی شد':mode==='register'?'حساب شما ساخته شد':'خوش آمدید'
                    render(`<div class="a7-finish"><div class="a7-badge">${ico('check')}</div><h1>${done}</h1>
                    <p>ورود نمایشی در این مرورگر انجام شد. نوبت‌ها و علاقه‌مندی‌هایتان در پنل شخصی در دسترس‌اند.</p>
                    <a class="a7-main" href="${url('account')}">ورود به پنل کاربری ${ico('arrow-left')}</a>
                    <a class="a7-second" href="${url('account')}?tab=times">مشاهدهٔ نوبت‌ها</a></div>`,done,'.a7-main')
                }
            }
            box.onclick=e=>{
                const b=e.target.closest('[data-a7]')
                if(!b||b.disabled)return
                const k=b.dataset.a7
                if(paths.includes(k)){mode=k;entryScreen();return}
                if(k==='sample'){
                    $('#a7phone').value=example
                    if($('#a7name'))$('#a7name').value='کاربر نمونه'
                    $('#a7phone').dispatchEvent(new Event('input',{bubbles:true}))
                    $('#a7name')?.removeAttribute('aria-invalid')
                }
                if(k==='edit')entryScreen(true)
                if(k==='resend'&&Date.now()>=resend)verify(true)
                if(k==='fill'){const c=$('#a7code');c.value=code;c.focus();c.oninput()}
            }
            entryScreen()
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
        if(page==='journal'||page==='article'){
            // Pinsu Magazine 8
            const host=$('#view')
            host.classList.add('j8')
            const reduced=matchMedia('(prefers-reduced-motion:reduce)')
            const archive=url('journal')+'?view=archive',savedPage=url('journal')+'?view=saved'
            const reading=page==='article',savedOnly=params.get('view')==='saved',listing=savedOnly||params.get('view')==='archive'
            const order=[3,0,1,4,2,6,9,8,5,10,7,11]
            const stored=read('j8saved',[])
            const marks=new Set(Array.isArray(stored)?stored:[])
                        const notes=[
              ['کافه‌گردی','گاهی صدای آسیاب قهوه کافی است تا رشتهٔ یک گفت‌وگوی مهم گم شود. برای قرار کاری، کافه را با توجه به نوع جلسه انتخاب کنید.','اول به صدا گوش بدهید','میزتان را از قبل انتخاب کنید','برای یک جلسهٔ کوتاه دونفره، میز نزدیک پنجره می‌تواند مناسب باشد. اگر قرار است سندی را با هم بخوانید، میزی با نور یکنواخت و فضای کافی برای دو لپ‌تاپ بخواهید.','ساعت خلوت را بپرسید|وجود پریز را بررسی کنید|نشانی شعبه را بفرستید'],
              ['سفر','کلبه‌ای که در عکس دنج به نظر می‌رسد، شاید از جاده فاصله زیادی داشته باشد. چند پرسش ساده تصویر روشن‌تری از مقصد می‌دهد.','مسیر تا درِ کلبه','هزینه‌ها و امکانات','از میزبان بخواهید یک عکس تازه از مسیر ورودی و راه‌پله بفرستد. اگر با چند خودرو می‌روید، تعداد جای پارک را مشخص کنید و محل تحویل کلید را روی نقشه ذخیره کنید.','مسیر ورود را ببینید|تعداد تخت‌ها را بپرسید|ساعت تحویل را ثبت کنید'],
              ['زندگی شهری','نزدیکی باشگاه را با زمان واقعی رفت‌وآمد بسنجید. مسیری که سه بار در هفته طی می‌کنید، بخشی از برنامهٔ تمرین است.','یک رفت‌وبرگشت آزمایشی','سالن را در ساعت تمرین ببینید','زمان خروج از خانه تا شروع تمرین را یادداشت کنید. زمان تعویض لباس و انتظار برای دستگاه را هم حساب کنید و همین اندازه‌گیری را برای گزینهٔ دوم تکرار کنید.','مسیر را امتحان کنید|زمان انتظار را بسنجید|شرایط اشتراک را بخوانید'],
              ['شهرگردی','از کوچه‌های بافت قدیم تا سایهٔ درختان ناهارخوران، برای یک روز گرگان‌گردی می‌شود به دو مقصد و یک توقف برای چای بسنده کرد.','صبح در کوچه‌های قدیمی','عصر در مسیر ناهارخوران','ساعت میانی روز را آزاد بگذارید. اگر در مسیر صبح حیاط یا گذری پیدا کردید که دوست داشتید بیشتر ببینید، وقتش را دارید. برای ناهار جایی در امتداد مسیر عصر انتخاب کنید تا مجبور نشوید دوباره به مرکز شهر برگردید.','نقطهٔ شروع را ذخیره کنید|یک کافهٔ نزدیک پیدا کنید|برای باران برنامهٔ دوم داشته باشید'],
              ['شهرگردی','یک صبحانهٔ دونفره در رشت را می‌شود به شروع یک پیاده‌روی کوتاه تبدیل کرد. اول مسیر بعد از صبحانه را انتخاب کنید.','قبل از رسیدن به کافه','از میز صبحانه تا بازار','اگر می‌خواهید چند طعم را با هم امتحان کنید، دربارهٔ اندازهٔ بشقاب‌ها بپرسید. یک صبحانهٔ مشترک و دو نوشیدنی گاهی انتخاب بهتری از دو سینی کامل است.','ساعت سرو را بررسی کنید|ظرفیت داخل را بپرسید|مسیر پیاده را ذخیره کنید'],
              ['زندگی شهری','وقت گرفتن از سالن با یک عکس شروع می‌شود. گفت‌وگو دربارهٔ جزئیات همان عکس کمک می‌کند نتیجه به خواسته‌تان نزدیک‌تر باشد.','نمونه‌کار و نور','برای زمان اضافه جا بگذارید','روی عکس مشخص کنید دقیقاً کدام بخش را دوست دارید. نام فردی که خدمت را انجام می‌دهد و مبلغ تقریبی با مواد را در پیام تأیید نوبت نگه دارید.','نمونه‌کار انتخاب کنید|هزینهٔ مواد را بپرسید|زمان پایان را هماهنگ کنید'],
              ['شهرگردی','وقتی چند نسل با هم به شیراز می‌روند، بهترین برنامه معمولاً برنامه‌ای است که در آن فرصتی برای استراحت هم باشد.','اقامت نزدیک مقصد اول','ورود و استراحت','برای هر نیم‌روز یک مقصد اصلی بگذارید. نشانی محل اقامت را برای همه بفرستید و نقطهٔ مشخصی را برای دیدار دوباره انتخاب کنید تا اعضای خانواده بتوانند با سرعت خودشان گردش کنند.','مسیر روز اول را ببینید|تخت اضافه را هماهنگ کنید|نقطهٔ دیدار تعیین کنید'],
              ['زندگی شهری','باشگاه نزدیک محل کار برای روزهای حضوری جذاب است. اما در روزهای تعطیل یا دورکاری هم به آن سر می‌زنید؟','هفتهٔ واقعی خودتان را بنویسید','دو گزینه را یکسان بسنجید','روی یک تقویم ساده، روزهای تمرین ماه گذشته را مشخص کنید. برای هر روز ببینید از خانه راه افتادید یا از محل کار. تعداد دفعاتی که هر مسیر به کارتان می‌آید معیار خوبی برای انتخاب است.','روزهای تمرین را بنویسید|برنامهٔ تعطیلات را بپرسید|یک جلسه امتحان کنید'],
              ['کافه‌گردی','یک قرار نزدیک مترو می‌تواند رسیدن به کافه را برای چند نفر از محله‌های مختلف تهران آسان‌تر کند.','خروجی درست را پیدا کنید','پیش از حرکت گروه','در پیام قرار، نام ایستگاه، نشانهٔ خروجی و عکس سردر کافه را کنار هم بفرستید. اگر چند شعبه نام مشابهی دارند، لینک همان شعبه را هم اضافه کنید.','خروجی را مشخص کنید|ظرفیت میز را بپرسید|موقعیت شعبه را بفرستید'],
              ['زندگی شهری','اگر زمان حرکت مشخص است، نوع خدمات کارواش را با فرصت باقی‌مانده تا سفر هماهنگ کنید.','چه چیزهایی در قیمت هست؟','زمان تحویل خودرو','فهرست کوتاهی از کارهای ضروری بنویسید و برای هر مورد زمان و مبلغ بپرسید. پیش از تحویل، وسایل لازم سفر را از صندوق بردارید تا برای پیدا کردنشان معطل نشوید.','خدمات را تفکیک کنید|زمان تحویل را بپرسید|صندوق را خالی کنید'],
              ['سفر','برای انتخاب اقامتگاه در ساحل گلستان، به مسیر بین خانه و مقصد روزانه بیشتر از فاصلهٔ مستقیم روی نقشه توجه کنید.','راه دسترسی به ساحل','فضاهای مشترک و خصوصی','از میزبان بپرسید کدام بخش خانه در اختیار شماست. اگر پخت‌وپز جزو برنامه است، دربارهٔ ظرف‌ها و فضای یخچال سؤال کنید. نزدیک‌ترین محل خرید را هم پیش از رسیدن مشخص کنید.','ورودی ساحل را پیدا کنید|امکانات آشپزخانه را بپرسید|راه تماس را ذخیره کنید'],
              ['کافه‌گردی','برای دورهمی، انتخاب یک میز مناسب از پیدا کردن فهرست بلندی از کافه‌ها مهم‌تر است.','دو انتخاب برای رأی‌گیری','رزرو را قطعی کنید','اگر تعداد مهمان‌ها هنوز دقیق نیست، بازه‌ای مثل شش تا هشت نفر اعلام کنید. مشخص کنید تا چه زمانی می‌توانید تعداد را تغییر دهید و هزینهٔ سفارش‌ها چطور حساب می‌شود.','تعداد مهمان‌ها را مشخص کنید|حداقل سفارش را بپرسید|رزرو را دوباره بررسی کنید']
            ]

                        let serial=0
            function landscape(){
                const u='j8sky'+(++serial)
                function trees(count,y,h,color,offset){
                    return Array.from({length:count},(_,i)=>{
                        const x=i*800/(count-1),z=h*(.42+.58*Math.abs(Math.sin(i*84+offset))),top=y+32*Math.sin(x/107+offset)-z
                        return '<path fill="'+color+'" transform="translate('+x+' '+top+') scale('+z/100+')" d="M0 0L-14 40H-9L-22 65H-14L-31 99H-5V130H5V99H31L14 65H22L9 40H14Z"/>'
                    }).join('')
                }
                return `<svg class="j8-art" aria-hidden="true" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
                <defs><linearGradient id="${u}" x2="0" y2="1"><stop stop-color="#f8a379"/><stop offset=".45" stop-color="#ffdfaa"/><stop offset="1" stop-color="#7fc5bb"/></linearGradient>
                <g id="${u}home"><path fill="#f3c58a" d="M0 0H82V48H0Z"/><path fill="#a16e51" d="M54 0H82V48H54Z"/><path d="M-9 5L12-19H68L91 5Z" fill="#983f30"/><path d="M-9 5L12-19H68L51 5Z" fill="#d55c37"/><path d="M8 16h10v16H8zm18 0h10v16H26zm39 0h9v16H65Z" fill="#184654"/></g></defs>
                <path fill="url(#${u})" d="M0 0h800v500H0Z"/>
                <circle cx="288" cy="158" r="152" fill="#ffe9ad" opacity=".22"/><circle cx="288" cy="158" r="113" fill="#ffffcd" opacity=".25"/><circle cx="288" cy="158" r="81" fill="#fff5c9"/>
                <g class="j8-cloud" fill="#fff4cc" opacity=".68"><path d="M0 112q56-4 93-15t81 8l61 7Z"/><path d="M450 82q45-4 86-17t99 7l71 10Z"/><path d="M113 172l115-9 89 9Z"/></g>
                <path fill="#c48b74" d="M0 175L89 120L165 175L215 159L325 218L460 117L500 143L575 91L800 210V500H0Z"/>
                <path fill="#798d86" d="M0 125L77 173L142 165L220 225L339 200L384 228L508 162L543 169L666 110L800 180V500H0Z"/>
                <path fill="#49827f" d="M0 180Q120 129 310 282Q500 173 641 209L800 141V500H0Z"/>
                <path fill="#276e70" d="M0 210Q122 251 277 290T635 222L800 260V500H0Z"/>
                ${trees(57,320,84,'#246768',0)}
                <path fill="#245e5e" d="M0 301Q152 353 302 295T652 290L800 310V500H0Z"/>
                <g transform="translate(427 152)"><path fill="#e1a266" d="M-24 154L-17 57H17L24 154Z"/><path fill="#ac5840" d="M0 57H17L24 154H0ZM0 0L22 57H-22Z"/><path fill="#f8be77" d="M0 0V57H-22Z"/><path stroke="#783e35" stroke-width="4" d="M-19 60H20M-11 65L-16 150M-4 65L-6 150M6 65L8 150M13 65L17 150"/></g>
                <use href="#${u}home" transform="translate(318 283) scale(.8)"/><use href="#${u}home" transform="translate(455 269) scale(.88)"/><use href="#${u}home" transform="translate(382 308) scale(.93)"/><use href="#${u}home" transform="translate(518 300) scale(.69)"/>
                <path fill="#6ba68a" d="M0 298Q178 387 412 336T800 327V500H0Z"/>
                <path fill="#ffe5a7" d="M425 333Q252 361 417 380T340 500H505Q625 386 445 373T434 333"/>
                <path fill="#104e51" d="M0 250Q223 338 387 439L240 500H0ZM800 236Q577 313 514 436L681 500H800Z"/>
                ${trees(33,417,166,'#104e51',1).split('/>').filter((_,i)=>i<13||i>21).join('/>')}
                <path fill="#0b3941" d="M0 365L340 500H0ZM800 342L484 500H800Z"/>
                ${trees(23,488,261,'#0a343e',3).split('/>').filter((_,i)=>i<6||i>16).join('/>')}
                <g stroke="#484439" fill="none" stroke-width="3" stroke-linecap="round"><path d="M323 101q10 1 13 9q2-9 14-13M366 82q8 0 12 6q3-8 12-10M383 125q6 0 9 5q2-6 10-7"/></g></svg>`
            }

            const shots={0:'kp75-tour',4:'p1',6:'17-0',8:'10-0',11:'12-0'}
            function image8(i){
                if(i===3)return landscape()
                const k=shots[i]||'p'+articles[i][1]
                const src=k.includes('-')&&!k.startsWith('kp')?(window.images?.[k]||base+'assets/cafes/'+k+'.jpg'):asset(k)
                return '<img src="'+esc(src)+'" alt="">'
            }
            const href=i=>url('article',i)
            const mark=i=>`<button class="j8-mark" data-j8mark="${i}" aria-label="${marks.has(i)?'حذف از ذخیره‌شده‌ها':'ذخیرهٔ مقاله'}" aria-pressed="${marks.has(i)}">${ico('bookmark')}</button>`
            const meta=i=>`<span class="j8-meta"><b>${notes[i][0]}</b><span>${ico('clock')} یک دقیقه مطالعه</span></span>`
            const tile=i=>`<article class="j8-tile"><a href="${href(i)}"><div class="j8-picture">${image8(i)}</div><div class="j8-info">${meta(i)}<h3>${articles[i][0]}</h3><p>${notes[i][1]}</p><strong>خواندن مقاله ${ico('arrow-left')}</strong></div></a>${mark(i)}</article>`
            const rail=(heading,linkValue,label)=>`<div class="j8-rail"><h2>${heading}</h2><a href="${linkValue}">${label}${ico('arrow-left')}</a></div>`
            const nav=`<div class="j8-top"><a href="${url('journal')}" class="j8-brand">${ico('book-open')}مجله شهرها</a><div><a href="${archive}" ${listing&&!savedOnly?'aria-current="page"':''}>${ico('library')}همه مقالات</a><a href="${savedPage}" ${savedOnly?'aria-current="page"':''}>${ico('bookmark')}ذخیره‌شده‌ها <b id="j8n">${fa(marks.size)}</b></a></div></div>`
            host.innerHTML=nav+'<div id="j8main"></div><div id="j8toast" role="status"></div>'
            const main=$('#j8main')
            let timeout,refresh=()=>{}
            function notify8(t){
                clearTimeout(timeout)
                $('#j8toast').textContent=t
                timeout=setTimeout(()=>$('#j8toast').textContent='',2300)
            }
            function draw(){
                icons()
                const cards=all('.j8-tile,.j8-text section')
                if(!reduced.matches&&'IntersectionObserver' in window){
                    const observer=new IntersectionObserver(events=>events.forEach((v,j)=>{
                        if(!v.isIntersecting)return
                        v.target.animate([{opacity:.12,transform:'translateY(17px)'},{opacity:1,transform:'none'}],{duration:420,delay:55*(j%3),easing:'ease-out'})
                        observer.unobserve(v.target)
                    }))
                    cards.forEach(c=>observer.observe(c))
                }
            }
            host.addEventListener('click',e=>{
                const b=e.target.closest('[data-j8mark]')
                if(!b)return
                const i=+b.dataset.j8mark,was=marks.has(i)
                if(was)marks.delete(i);else marks.add(i)
                if(!write('j8saved',[...marks])){
                    if(was)marks.add(i);else marks.delete(i)
                    return notify8('ذخیره در مرورگر انجام نشد.')
                }
                $('#j8n').textContent=fa(marks.size)
                all('[data-j8mark="'+i+'"]').forEach(el=>{
                    el.setAttribute('aria-pressed',!was)
                    el.setAttribute('aria-label',was?'ذخیرهٔ مقاله':'حذف از ذخیره‌شده‌ها')
                })
                if(savedOnly)refresh()
                notify8(was?'از ذخیره‌شده‌ها حذف شد.':'در همین مرورگر ذخیره شد.')
            })
            if(!reading&&!listing){
                main.innerHTML=`<section class="j8-lead" aria-label="انتخاب سردبیر"><div id="j8cover"></div>
                    <div class="j8-controls"><button id="j8prev" aria-label="مقاله قبلی">${ico('arrow-right')}</button><div class="j8-dots">${[0,1,2].map(n=>'<button data-j8dot="'+n+'" aria-label="اسلاید '+fa(n+1)+'"></button>').join('')}</div><button id="j8next" aria-label="مقاله بعدی">${ico('arrow-left')}</button></div></section>
                    ${rail('برای شروع بخوانید',archive,'همهٔ '+fa(order.length)+' مقاله')}
                    <div class="j8-grid">${[4,1,2].map(tile).join('')}</div>
                    <section class="j8-guide"><div>${ico('compass')}<h2>از کجا شروع کنیم؟</h2><p>برای گردش بعدی، موضوعی را که دوست دارید انتخاب کنید.</p></div><div>${[...new Set(notes.map(r=>r[0]))].map((t,j)=>`<a href="${archive}&topic=${encodeURIComponent(t)}">${ico(['coffee','tent','building-2','map'][j])}${t}${ico('arrow-up-left')}</a>`).join('')}</div></section>
                    ${rail('راهنماهای کاربردی',archive,'آرشیو مجله')}
                    <div class="j8-grid j8-rows">${[9,11,5,6].map(tile).join('')}</div>`
                let slide=0,start
                function move(n){
                    slide=(n+3)%3
                    const i=[3,0,10][slide]
                    $('#j8cover').innerHTML=`<a class="j8-visual" href="${href(i)}" aria-label="${articles[i][0]}">${image8(i)}</a><div class="j8-copy" aria-live="polite"><small>${ico('sparkles')} انتخاب سردبیر <i></i> ${notes[i][0]}</small><h1><a href="${href(i)}">${articles[i][0]}</a></h1><p>${notes[i][1]}</p><div><a class="j8-action" href="${href(i)}">مطالعهٔ مقاله ${ico('arrow-left')}</a>${mark(i)}</div></div>`
                    all('[data-j8dot]').forEach((el,j)=>el.setAttribute('aria-pressed',j===slide))
                    icons()
                }
                $('#j8next').onclick=()=>move(slide+1)
                $('#j8prev').onclick=()=>move(slide-1)
                all('[data-j8dot]').forEach((el,j)=>el.onclick=()=>move(j))
                $('#j8cover').ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
                $('#j8cover').ontouchend=e=>{
                    if(!start)return
                    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
                    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy))move(slide+(dx>0?1:-1))
                    start=null
                }
                move(0);draw()
            }else if(!reading){
                const topics=['همه',...new Set(notes.map(n=>n[0]))]
                let topic=topics.includes(params.get('topic'))?params.get('topic'):'همه'
                document.title=(savedOnly?'ذخیره‌شده‌ها':'همه مقالات')+' | '+brand
                main.innerHTML=`<section class="j8-index"><h1>${savedOnly?'مقاله‌های ذخیره‌شده':'همهٔ مقالات'}</h1><label>${ico('search')}<input type="search" maxlength="80" aria-label="جست‌وجو در مجله" placeholder="نام شهر، موضوع یا عبارت دلخواه"></label></section>
                <div class="j8-bar"><div>${topics.map((t,j)=>'<button data-j8topic="'+j+'">'+t+'</button>').join('')}</div><select aria-label="مرتب‌سازی"><option>ترتیب مجله</option><option>الفبایی</option></select></div>
                <div id="j8count" role="status"></div><div class="j8-grid" id="j8grid"></div>`
                const q=$('.j8-index input'),sort=$('.j8-bar select')
                q.value=params.get('q')||''
                sort.selectedIndex=params.get('sort')==='az'?1:0
                refresh=()=>{
                    const terms=q.value.trim().split(/\s+/).map(normalize)
                    const matches=order.filter(i=>(!savedOnly||marks.has(i))&&(topic==='همه'||notes[i][0]===topic)&&terms.every(t=>normalize([...articles[i],...notes[i]].join(' ')).includes(t)))
                    if(sort.selectedIndex)matches.sort((a,b)=>articles[a][0].localeCompare(articles[b][0],'fa'))
                    all('[data-j8topic]').forEach((el,j)=>el.setAttribute('aria-pressed',topics[j]===topic))
                    $('#j8count').textContent=fa(matches.length)+' مقاله'
                    $('#j8grid').innerHTML=matches.map(tile).join('')||`<div class="j8-empty">${ico('bookmark')}<h2>${savedOnly&&!marks.size?'هنوز مقاله‌ای ذخیره نکرده‌اید':'نتیجه‌ای پیدا نشد'}</h2>${savedOnly&&!marks.size?'<a href="'+archive+'">رفتن به آرشیو</a>':'<button id="j8reset">پاک کردن فیلترها</button>'}</div>`
                    if($('#j8reset'))$('#j8reset').onclick=()=>{q.value='';topic='همه';refresh();q.focus()}
                    const path=(savedOnly?savedPage:archive)+(topic==='همه'?'':'&topic='+encodeURIComponent(topic))+(q.value?'&q='+encodeURIComponent(q.value):'')+(sort.selectedIndex?'&sort=az':'')
                    try{history.replaceState(null,'',path)}catch{}
                    draw()
                }
                all('[data-j8topic]').forEach((el,j)=>el.onclick=()=>{topic=topics[j];refresh()})
                sort.onchange=refresh
                let debounce
                q.oninput=()=>{clearTimeout(debounce);debounce=setTimeout(refresh,130)}
                refresh()
            }else{
                const i=Number.isInteger(id)&&articles[id]?id:0
                const [t,,a,b,c]=articles[i],[topic,lead,first,second,detail,tips]=notes[i]
                const related=order.filter(n=>n!==i).sort((a,b)=>Number(notes[b][0]===topic)-Number(notes[a][0]===topic)).slice(0,3)
                const sections=[first,second,'پیش از حرکت']
                main.innerHTML=`<div class="j8-progress"></div>
                <article class="j8-story"><div class="j8-title">${meta(i)}<h1>${t}</h1><p>${lead}</p>
                <div class="j8-tools"><span>${ico('pen-line')} تحریریهٔ پینسو</span>${mark(i)}<button id="j8share" aria-label="اشتراک‌گذاری">${ico('share-2')}</button><button id="j8less" aria-label="کوچک کردن متن">آ−</button><button id="j8more" aria-label="بزرگ کردن متن">آ+</button></div></div>
                <div class="j8-banner">${image8(i)}</div>
                <div class="j8-layout"><div class="j8-toc"><b>${ico('list')} در این مقاله</b>${sections.map((s,k)=>'<button data-j8go="'+k+'">'+s+'</button>').join('')}</div>
                <div class="j8-text"><section><h2>${first}</h2><p>${a}</p></section><section><h2>${second}</h2><p>${b}</p><p>${detail}</p></section>
                <section class="j8-tips"><h2>${sections[2]}</h2>${tips.split('|').map(v=>'<div>'+ico('circle-check')+v+'</div>').join('')}</section>
                <a class="j8-local" href="${url('category',featured[c])}">${ico('map-pin')} مشاهدهٔ ${cats[c]} در ${esc(city)} ${ico('arrow-left')}</a></div></div></article>
                ${rail('مطالب مرتبط',archive,'همه مقالات')}<div class="j8-grid">${related.map(tile).join('')}</div>`
                const text=$('.j8-text'),parts=all('.j8-text section'),toc=all('[data-j8go]')
                let size=Number(read('j8font',17))||17
                function resize(d){
                    size=Math.max(15,Math.min(23,size+d))
                    text.style.fontSize=size+'px'
                    $('#j8more').disabled=size===23
                    $('#j8less').disabled=size===15
                    if(d)write('j8font',size)
                }
                resize(0)
                $('#j8more').onclick=()=>resize(2)
                $('#j8less').onclick=()=>resize(-2)
                $('#j8share').onclick=()=>{
                    const path=new URL(href(i),location.href).href
                    show('j8dialog','اشتراک‌گذاری مقاله',`<p>${t}</p><input aria-label="پیوند مقاله" dir="ltr" readonly value="${esc(path)}"><button class="primary">کپی پیوند</button><p role="status">${location.protocol==='file:'?'این پیوند مربوط به پیش‌نمایش روی همین دستگاه است.':''}</p>`)
                    const field=body.querySelector('input'),status=body.querySelector('[role=status]')
                    field.select()
                    body.querySelector('button').onclick=async()=>{try{await navigator.clipboard.writeText(path);status.textContent='پیوند کپی شد.'}catch{field.focus();field.select();status.textContent='پیوند را با گزینهٔ کپی دستگاه بردارید.'}}
                }
                toc.forEach((el,k)=>el.onclick=()=>parts[k].scrollIntoView({behavior:reduced.matches?'instant':'smooth'}))
                let pending=false
                function track(){
                    pending=false
                    const r=$('.j8-story').getBoundingClientRect()
                    const ratio=Math.max(0,Math.min(1,(120-r.top)/Math.max(1,r.height-innerHeight+180)))
                    $('.j8-progress').style.transform='scaleX('+ratio+')'
                    const active=Math.max(0,parts.filter(el=>el.getBoundingClientRect().top<=155).length-1)
                    toc.forEach((el,k)=>el.classList.toggle('on',active===k))
                }
                function schedule(){if(!pending){pending=true;requestAnimationFrame(track)}}
                addEventListener('scroll',schedule,{passive:true})
                addEventListener('resize',schedule)
                new ResizeObserver(schedule).observe(text)
                draw();track()
            }
        }

        // Pinsu Support 9
        if(['about','help','contact'].includes(page)){
          const root=$('#view'), about=page==='about', help=page==='help'
          const tabs=[['about','درباره ما','compass'],['contact','تماس با ما','messages-square'],['help','راهنما','life-buoy']]
          const topics=all('.guide>.paper').map(box=>[box.querySelector('h2').textContent.trim(),[...box.querySelectorAll('details')].map(d=>[d.querySelector('summary').textContent,d.querySelector('p').textContent])])
          root.classList.add('s9')
          const link9=(key,label)=>`<a class="s9go" href="${url(key)}">${label}${ico('arrow-left')}</a>`
          root.innerHTML=`<nav class="s9tabs" aria-label="آشنایی با پینسو">${tabs.map(([k,t,i])=>`<a href="${url(k)}" ${page===k?'aria-current="page"':''}>${ico(i)}${t}</a>`).join('')}</nav><div id="s9main"></div>`
          const mount=$('#s9main')
          const map9=`<div class="s9map"><h2>${ico('map-pin')}${about?'پینسو روی نقشه':'شهر شما'}</h2><p>${about?'از گرگان در استان گلستان شروع کردیم. برای دیدن شهرهای هر استان روی نقشه بزنید.':'استان را از روی نقشه یا فهرست فرم انتخاب کنید.'}</p>${mapArt}${about?pair+`<a href="https://www.google.com/maps/search/?api=1&query=36.8427,54.4439" ${outside}>مرکز گرگان روی نقشه ${ico('arrow-up-left')}</a>`:''}</div>`
          const band=`<section class="s9band"><div><h2>پاسختان را پیدا نکردید؟</h2><p>موضوع و جزئیات پرسش را در فرم تماس بنویسید.</p></div>${link9('contact','تماس با ما')}</section>`
          if(about){
            mount.innerHTML=`<section class="s9hero"><div><b>${ico('map-pin')} گلستان، گرگان</b><h1>شهر را از نزدیک<br>با <em>پینسو</em> ببینید</h1><p>از کافه‌ای دنج برای یک قرار دوستانه تا تعمیرگاهی نزدیک خانه، پینسو کمک می‌کند قبل از رفتن، فضای مجموعه، خدمات و تجربهٔ دیگران را ببینید.</p>${link9('categories','کشف کسب‌وکارها')}</div><svg class="s9scene" aria-hidden="true" viewBox="0 0 600 390">
<defs>
<linearGradient id="s9sky" x2="0" y2="1"><stop stop-color="#489bb0"/><stop offset=".58" stop-color="#ffcf99"/><stop offset="1" stop-color="#f38a63"/></linearGradient>
<clipPath id="s9clip"><path d="M56 360V253a244 235 0 1 1 488 0v107Z"/></clipPath>
<g id="s9tree"><path fill="#126663" d="M0 0Q-47 0 0-130Q47 0 0 0"/><path stroke="#06353f" stroke-width="4" d="M0 15V-72l-1 35 10-18"/></g>
<g id="s9window"><path fill="#12364a" d="M0 0v-48a17 17 0 0 1 34 0V0Z"/><path fill="#ffc47f" d="M4-4v-44a13 13 0 0 1 26 0v44"/><path stroke="#143649" stroke-width="3" d="M17 0v-65M0-38h34"/></g>
<g id="s9pin"><path fill="#5cf6d2" d="M0 0Q-32-31-32-49a32 32 0 0 1 64 0Q32-31 0 0"/><circle cy="-49" r="13" fill="#10334b"/></g>
</defs>
<g clip-path="url(#s9clip)"><path fill="url(#s9sky)" d="M0 0h600v380H0z"/>
<circle cx="356" cy="135" r="79" fill="#fff1ba" opacity=".22"/><circle cx="356" cy="135" r="57" fill="#fff3c9"/>
<g fill="#fff5d5" class="s9cloud"><path d="M74 115q74-29 105-13l53 13M381 90q45-14 74-7l57 7"/></g>
<path fill="#77918d" d="M0 174l150-58 119 73 42-19 41 16 109-62 139 40v202H0"/>
<path fill="#36777a" d="M0 175l119-18 140 70 206-68 135 50v165H0"/>
<path fill="#185361" d="M0 180Q270 310 600 177V360H0"/>
<path d="M216 80q9-2 14 6 2-9 13-11m7 24q9-2 14 6 2-9 13-11" fill="none" stroke="#154457" stroke-width="3"/>
</g>
<g class="s9rise">
<use href="#s9tree" transform="translate(104 323) scale(1.48)"/><use href="#s9tree" x="508" y="313"/>
<path fill="#d68759" d="M127 226h122v120H127z"/><path fill="#fff0c9" d="M130 228l60-65 57 65v120H130z"/>
<path d="M106 231l83-84 88 84h-24l-64-62-61 62" fill="#b74d3e"/>
<use href="#s9window" x="145" y="301"/><use href="#s9window" x="191" y="301"/>
<path fill="#ed9764" d="M383 216h103v129H383z"/><path fill="#883e39" d="M368 216l32-41h60l41 41"/>
<use href="#s9window" x="433" y="299"/>
<path d="M230 191h184v154H230z" fill="#f8c283"/><path d="M220 192l25-42h154l25 42" fill="#14535b"/>
<path d="M244 253h156v92H244z" fill="#10384b"/><path fill="#f6af65" d="M253 254h76v69h-76zM346 254h45v82h-45z"/>
<path d="M291 252v73m-40-45h80m35-28v47" stroke="#18455a" stroke-width="5"/>
${Array.from({length:10},(_,i)=>'<path fill="'+(i%2?'#fff2ce':'#eb6545')+'" d="M'+(232+i*18)+' 208h18l'+(i-4)+' 34q-11 20-23 0z"/>').join('')}
<use href="#s9tree" x="72" y="334"/><use href="#s9tree" transform="translate(476 336) scale(.7)"/>
<path d="M26 348h538" stroke-linecap="round" stroke="#83e9ce" stroke-width="6"/>
<path d="M109 365h94m24 0h33m43 0h156" stroke-linecap="round" stroke="#408889" stroke-width="4"/>
</g><g class="s9float"><use href="#s9pin" x="318" y="141"/></g></svg>
</section>
            <div class="s9features">${[['map','از محله شروع کنید','شهر و محله را انتخاب کنید و ببینید کدام خدمات به شما نزدیک‌ترند.','home','انتخاب شهر'],['scan','قبل از رفتن، ببینید','در مجموعه‌هایی که تور ۳۶۰ درجه دارند، با کشیدن تصویر فضای داخل را تماشا کنید.','categories','همهٔ خدمات'],['book-open','شهر را دوباره بشناسید','برای یک روز متفاوت، از پیشنهادهای گردش و راهنمای محله‌های مجله ایده بگیرید.','journal','مجله شهرها']].map(([i,t,p,k,l])=>`<article><i>${ico(i)}</i><h2>${t}</h2><p>${p}</p>${link9(k,l)}</article>`).join('')}</div>
            <section class="s9split"><div class="s9story"><b>داستان پینسو</b><h2>از گرگان تا شهر شما</h2><p>برای انتخاب یک کافه، اسمش به‌تنهایی کافی نیست. آیا جایی برای کار دارد؟ عصرها باز است؟ چقدر با ما فاصله دارد؟ پینسو از همین پرسش‌های روزمره شکل گرفت.</p><p>عکس‌ها، ساعت کار، نشانی و راه‌های ارتباطی را کنار هم گذاشتیم تا بتوانید گزینه‌ها را مقایسه کنید و با خیال راحت‌تری تصمیم بگیرید.</p><h2>جایی برای کسب‌وکارهای محلی</h2><p>اگر صاحب یک کارگاه کوچک یا مجموعه‌ای بزرگ هستید، از خدماتتان بگویید و با تصویر و تور مجازی فضای کارتان را نشان بدهید. تبلیغات برچسب دارند و خرید اشتراک به‌تنهایی به معنای تأیید نیست.</p>${link9('submit','ثبت کسب‌وکار')}${link9('plans','مقایسهٔ طرح‌ها')}</div>${map9}</section>`
          }else if(help){
            topics.push(['ورود و امنیت حساب',[['کد تأیید را دریافت نکردم، چه کنم؟','در نسخهٔ نمایشی پیامک ارسال نمی‌شود. از کد نمونهٔ صفحهٔ تأیید استفاده کنید. اگر شماره اشتباه است، گزینهٔ ویرایش شماره را بزنید.'],['چطور حسابم را بازیابی کنم؟','در صفحهٔ ورود، بازیابی حساب را انتخاب کنید. شمارهٔ همراه را وارد کنید و مرحلهٔ تأیید را با کد نمایشی انجام دهید.']]],['تصاویر و تور مجازی',[['چطور تور ۳۶۰ درجه ببینم؟','در صفحهٔ کسب‌وکار، بخش تور مجازی را باز کنید و تصویر را با انگشت یا ماوس بچرخانید. اگر این بخش وجود ندارد، تصاویر گالری را ببینید.'],['برای ساخت تور چه تصویری نیاز دارم؟','در پنل کسب‌وکار بخش تور مجازی را باز کنید. برای هر فضا یک تصویر پانورامای کامل با نسبت ۲ به ۱ انتخاب کنید، نام آن را بنویسید و پیش‌نمایش را بررسی کنید.']]])
            const glyph=['search','calendar-days','store','gem','shield-check','scan']
            mount.innerHTML=`<section class="s9hero s9help"><div><b>${ico('life-buoy')} مرکز راهنمای پینسو</b><h1>چطور کمکتان کنیم؟</h1><label>${ico('search')}<input id="s9find" type="search" aria-label="جست‌وجو در راهنما" placeholder="مثلاً رزرو نوبت یا ثبت کسب‌وکار"></label></div><div class="s9bubbles" aria-hidden="true"><i>؟</i><i>•••</i></div></section>
            <div class="s9helpbody"><div class="s9topics" role="group" aria-label="موضوع پرسش‌ها">${['همهٔ موضوعات',...topics.map(t=>t[0])].map((t,i)=>`<button data-nine="${i}">${ico(i?glyph[i-1]:'layout-grid')}${t}</button>`).join('')}</div><section><div class="s9count"><h2 aria-live="polite"></h2><button>حذف فیلترها</button></div><div id="s9faq"></div></section></div>${band}`
            const input=$('#s9find'),faq=$('#s9faq')
            let active=0
            function show9(){
              const terms=input.value.trim().split(/\s+/).map(normalize)
              let count=0
              faq.innerHTML=topics.map(([title,rows],i)=>{
                if(active&&active!==i+1)return ''
                const matches=rows.filter(([q,a])=>terms.every(t=>normalize(title+q+a).includes(t)))
                count+=matches.length
                return matches.length?`<article><h3>${ico(glyph[i])}${esc(title)}</h3>${matches.map(([q,a])=>`<details><summary>${esc(q)}${ico('plus')}</summary><p>${esc(a)}</p></details>`).join('')}</article>`:''
              }).join('')||'<p>نتیجه‌ای پیدا نشد. یک عبارت کوتاه‌تر را امتحان کنید یا فیلترها را بردارید.</p>'
              $('.s9count h2').textContent=fa(count)+' پرسش'
              $('.s9count button').hidden=!active&&!input.value
              all('[data-nine]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.nine===active)))
              icons()
            }
            all('[data-nine]').forEach(b=>b.onclick=()=>{active=+b.dataset.nine;show9()})
            $('.s9count button').onclick=()=>{active=0;input.value='';show9();input.focus()}
            input.oninput=show9
            show9()
          }else{
            mount.innerHTML=`<section class="s9hero s9contact"><div><b>تماس با پینسو</b><h1>شنوندهٔ شما هستیم</h1><p>سؤال، پیشنهاد یا اصلاح اطلاعات یک کسب‌وکار را اینجا بنویسید.</p></div><div class="s9mail">${ico('send')}</div></section>
            <section class="s9split"><form id="contactUs" autocomplete="off"><h2>${ico('message-square')} پیام شما</h2><p>فرم آزمایشی است. اطلاعات نمونه وارد کنید. پیامی ارسال نمی‌شود.</p><div class="duo">${person}</div>${pair}<div class="duo"><label>موضوع<select>${options(['راهنمای استفاده','ثبت کسب‌وکار','تبلیغات','اشتراک و پرداخت','اصلاح اطلاعات','سایر'])}</select></label><label>زمان مناسب تماس<select>${options(['صبح','ظهر','عصر'])}</select></label></div><label>نام کسب‌وکار یا کد پیگیری (اختیاری)<input maxlength="90"></label><label>متن پیام *<textarea maxlength="1200" required placeholder="موضوع را با جزئیات توضیح دهید."></textarea></label><small dir="ltr">۰ / ۱۲۰۰</small><button class="s9go">مرور پیام ${ico('arrow-left')}</button></form>
            <div id="s9review" hidden tabindex="-1"></div><div class="s9side">${map9}<a class="s9ask" href="${url('help')}">${ico('life-buoy')}پرسش‌های متداول${ico('arrow-left')}</a></div></section>`
            const form=$('#contactUs'),review=$('#s9review'),msg=form.querySelector('textarea')
            msg.oninput=()=>{form.querySelector('small').textContent=fa(msg.value.length)+' / ۱۲۰۰'}
            for(const field of [form.elements[0],msg])field.addEventListener('input',()=>field.setCustomValidity(field.value.trim()?'':'این بخش را کامل کنید.'))
            function edit9(){
              form.hidden=false;review.hidden=true;review.innerHTML='';$('.s9split .s9side').hidden=false;form.elements[0].focus()
            }
            form.onsubmit=e=>{
              e.preventDefault()
              form.hidden=true;review.hidden=false;$('.s9split .s9side').hidden=true
              review.innerHTML=`<h2>مرور پیام</h2><dl>${[...form.querySelectorAll('label')].map(l=>`<dt>${esc(l.firstChild.textContent)}</dt><dd>${esc(l.querySelector('input,textarea,select').value)||'—'}</dd>`).join('')}</dl><button class="s9go">تأیید نمایشی</button><button>ویرایش پیام</button>`
              review.focus()
              review.lastElementChild.onclick=edit9
              review.querySelector('.s9go').onclick=()=>{
                review.innerHTML=`<h2>${ico('circle-check')} بررسی فرم کامل شد</h2><p>این مرحله نمایشی است. پیامی به پشتیبانی ارسال نشد.</p><button class="s9go">پیام جدید</button>`
                icons();review.focus()
                review.querySelector('button').onclick=()=>{form.reset();edit9();locate(mount,cityIndex,()=>{});msg.oninput()}
              }
            }
          }
          if(!help)locate(mount,about?places.findIndex(x=>x[1]==='گرگان'):cityIndex,()=>{})
        }
        if(page==='terms')$('.paper p:nth-of-type(2)').textContent='اطلاعات متنی فرم، نوبت‌ها، پیش‌نویس، وضعیت ورود، اشتراک، مقایسه و علاقه‌مندی‌ها در همین مرورگر می‌مانند. برای آزمایش از داده‌های ساختگی استفاده کنید و برای حذف آن‌ها داده‌های سایت را پاک کنید.'
        if(page==='terms') insert('.paper',`<h3>جایگاه‌های تبلیغاتی</h3><p>برچسب تبلیغ، جایگاه‌های ویژه را مشخص می‌کند. خرید طرح به معنی تأیید کیفیت خدمت یا انتشار فوری نیست.</p>${cta('help','پرسش‌های متداول')}`)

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
        // Pinsu Member 10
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
        const menu=nav.map(x=>link(...x)).join('')+`<a href="${url('journal')}?view=saved">${ico('bookmark')}مقاله‌های ذخیره‌شده</a><a href="${url('cart')}">${ico('shopping-bag')}سبد رزرو <b>${fa(cart.length)}</b></a>
            <a href="${url('help')}">${ico('circle-help')}راهنما و پشتیبانی</a>
            <a class="ow-entry" href="${ownerLink()}">${ico('store')}پنل کسب‌وکار</a><a href="${url('home')}">${ico('arrow-right')}بازگشت به سایت</a>${exitLink}`
        const timestamp=Date.now(),state=r=>r.cancelled?'لغوشده':!r.at?'سوابق قبلی':r.at>timestamp?'پیش رو':'گذشته'
        const upcoming=bookingHistory.filter(r=>state(r)==='پیش رو').sort((a,b)=>a.at-b.at)
        const next=upcoming[0]||cart[0]
        const h=(title,t,txt='مشاهده همه')=>`<div class="me-heading"><h2>${title}</h2>${t?go(route(t),txt,'chevron-left'):''}</div>`
        const blank=(icon,title,sub,action=go(url('categories'),'کشف کسب‌وکارها'))=>`<div class="me-blank">${ico(icon)}<div><b>${title}</b><small>${sub}</small></div>${action}</div>`
        const card=i=>{
            const x=record(i),liked=fav.includes(i)
            return `<article class="me-card"><a href="${url('business',i)}"><div class="me-img">${visual(x)}<i>${ico(services[x.cat].icon)}</i><span>★ ${fa(x.r)}</span></div>
            <strong>${esc(x.n)}</strong><small>${ico('map-pin')}${esc(x.city+'، '+x.z)}</small></a>
            <button data-me="heart:${i}" aria-label="${liked?'حذف از علاقه‌مندی‌ها':'ذخیره در علاقه‌مندی‌ها'}" aria-pressed="${liked}">${ico('heart')}</button>
            <div class="me-actions">${go(url('booking',i),'رزرو','calendar-plus')}${btn('note:'+i,reviews[i]?'ویرایش نظر':'ثبت نظر','star')}</div></article>`
        }
        const grid=ids=>`<div class="me-grid">${ids.map(card).join('')}</div>`
        const row=r=>{
            const x=record(r.i), inCart=cart.includes(r), st=inCart?'در سبد رزرو':state(r)
            return `<div class="me-ticket" data-status="${st}"><a href="${url('business',r.i)}"><div class="me-thumb">${visual(x)}</div><div><em>${st}</em><strong>${esc(x.n)}</strong><small>${ico('clock')}${esc(r.label)}</small></div></a>
            <div class="me-actions">${inCart?go(url('cart'),'تکمیل رزرو'):btn('detail:'+bookingHistory.indexOf(r),'جزئیات','eye')}${!inCart&&(r.cancelled||st==='گذشته')?go(url('booking',r.i),'رزرو مجدد'):''}</div></div>`
        }
        const suggest=[0,4,3,2,7,1,6,5].map((n,i)=>listFor(featured[n])[i%3].i).filter(i=>!fav.includes(i))
        const format=(at,options)=>new Date(at).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran',...options})
        const today=()=>format(Date.now(),{weekday:'long',day:'numeric',month:'long'})
        const dayKey=at=>format(at,{day:'numeric',month:'numeric',year:'numeric'})
        const journal=url('journal')+'?view=saved'
        let filter='همه',day='',offset=0,query='',order='new'
        function overview(){
          const nextItem=upcoming[0]||cart[0]
          const savedArticles=read('j8saved',[]).filter(n=>articles[n])
          const first=savedArticles[0]
          const hero=`<section class="mCover"><svg viewBox="0 0 640 290" class="mSky" aria-hidden="true" preserveAspectRatio="xMinYMid slice">
<defs>
<linearGradient id="msky" x2="0" y2="1"><stop stop-color="#113657"/><stop offset=".59" stop-color="#388aa1"/><stop offset="1" stop-color="#ffc294"/></linearGradient>
<linearGradient id="msun" x2="0" y2="1"><stop stop-color="#ffedb9"/><stop offset="1" stop-color="#ff976b"/></linearGradient>
<g id="mTree"><path fill="#09283c" d="M0 0l-18 0 10-19h-7l9-21h-5l11-35 11 35h-5l9 21H8L18 0Z"/></g>
<g id="mBall"><path fill="#ffc36d" d="M-9 0C-85-89 85-89 9 0Z"/><path fill="#ff775b" d="M-6 0C-59-89 59-89 6 0Z"/><path fill="#fff1ba" d="M-2 0C-20-89 20-89 2 0Z"/><path fill="#163149" d="M-9 0H9L5 13H-5Z"/></g>
<g id="mHouse"><path fill="#ffc184" d="M0 0v-27l17-17 17 17V0Z"/><path fill="#db6849" d="M-6-25l22-24h26l18 24H34L17-40 1-25Z"/><path fill="#a15141" d="M34-25h20V0H34Z"/><path fill="#163848" d="M9 0v-16h10V0"/><path fill="#ffdf91" d="M38-17h6v9h-6Z"/></g>
</defs>
<path fill="url(#msky)" d="M0 0h640v290H0z"/>
<circle cx="200" cy="158" r="115" fill="#ffda91" opacity=".09"/><circle cx="200" cy="158" r="87" fill="#ffda91" opacity=".14"/><circle cx="200" cy="158" r="67" fill="url(#msun)"/>
<path class="mCloud" fill="#f3f6e1" opacity=".52" d="M-18 86Q40 52 99 86ZM202 125q49-20 99 0ZM339 67q39-15 80 0Z"/>
<path fill="#407586" d="M0 111l75 54 68-30 98 57 107-73 63 42 91-50 150 87v92H0"/>
<path fill="#1e5968" d="M0 134l117 54 60-13 104 42 74-56 136 37 150-82v174H0"/>
<path fill="#36877f" d="M0 167Q236 275 640 185V290H0"/>
<path fill="#96d7ba" d="M157 290Q169 264 260 250T242 232T312 205Q221 227 276 229T302 260T245 290"/>
<g class="mFloat"><use href="#mBall" transform="translate(312 120) scale(.91)"/></g><g class="mFloat mLate"><use href="#mBall" transform="translate(97 133) scale(.5)"/></g>
<path fill="#104352" d="M0 201q133-15 230 42L86 290H0M640 174Q380 196 275 290H640"/>
<use href="#mHouse" transform="translate(108 222) scale(1.23)"/><use href="#mHouse" transform="translate(178 230) scale(.7)"/><use href="#mHouse" x="380" y="239"/>
<g class="mGrove"><use href="#mTree" transform="translate(23 258) scale(2.4)"/><use href="#mTree" x="90" y="235"/><use href="#mTree" transform="translate(66 257) scale(1.7)"/><use href="#mTree" x="350" y="276"/><use href="#mTree" transform="translate(453 274) scale(2)"/><path fill="#09283c" d="M0 227q122 0 161 63H0M294 290Q446 184 640 248V290"/></g></svg>
<div><span>${ico('map-pin')}${esc(city)}<i></i>${today()}</span>
          <h1>سلام، <em>${name}</em></h1><p>${upcoming.length?'برای روزهای آینده '+fa(upcoming.length)+' نوبت دارید.':'امروز دوست دارید کجا بروید؟'}</p>
          <button data-open="search">${ico('search')} جست‌وجو در شهر ${ico('arrow-left')}</button></div></section>`
          return hero+`<div class="me-numbers">${[['times','نوبت پیش رو','calendar-check',upcoming.length],['saved','علاقه‌مندی','heart',fav.length],['recent','بازدید اخیر','history',visits.length],['notes','دیدگاه','messages-square',Object.keys(reviews).length]].map(([t,n,ic,count],idx)=>`<a href="${route(t)}" style="--n:${idx}"><i>${ico(ic)}</i><div><b>${fa(count)}</b>${n}</div>${ico('chevron-left')}</a>`).join('')}</div>
          <div class="mDuo"><section class="me-box">${h('برنامهٔ من','times','همهٔ نوبت‌ها')}${nextItem?row(nextItem):blank('calendar-plus','نوبتی در پیش ندارید','از صفحهٔ یک مجموعه، روز و ساعت را انتخاب کنید.')}</section>
          <section class="me-box mRead"><div class="me-heading"><h2>${ico('book-open')} مجلهٔ من</h2>${go(journal,fa(savedArticles.length)+' ذخیره‌شده','chevron-left')}</div>
          <a href="${first!=null?url('article',first):url('journal')}"><span>${first!=null?esc(articles[first][0]):'راهنمای شهرها را ورق بزنید'}<small>${first!=null?'مطالعهٔ مقاله':'رفتن به مجله'}${ico('arrow-left')}</small></span><i>${ico('bookmark')}</i></a></section></div>
          ${fav.length?h('محبوب‌های من','saved')+grid(fav.slice(0,4)):''}
          ${suggest.length?h('پیشنهادهای '+esc(city))+grid(suggest.slice(0,4)):''}
          ${visits.length?h('اخیراً دیدید','recent')+grid(visits.slice(0,4)):''}`
        }
        function times(){
          const rows=bookingHistory.filter(r=>(filter==='همه'||state(r)===filter)&&(!day||r.at&&day===dayKey(r.at)))
          const days=Array.from({length:7},(_,i)=>Date.now()+(i+offset)*86400000)
          return `<section class="me-box mPlan"><div class="me-heading"><button data-me="week:-7" aria-label="هفتهٔ قبل">${ico('chevron-right')}</button><b>${format(days[0],{day:'numeric',month:'long'})} تا ${format(days[6],{day:'numeric',month:'long',year:'numeric'})}</b><button data-me="week:7" aria-label="هفتهٔ بعد">${ico('chevron-left')}</button></div>
          <div class="mWeek">${days.map((d,i)=>{
            const key=dayKey(d),count=bookingHistory.filter(r=>!r.cancelled&&r.at&&dayKey(r.at)===key).length
            return `<button data-me="day:${i}" aria-pressed="${day===key}" aria-label="${key}، ${fa(count)} نوبت"><span><span class="mFullDay">${format(d,{weekday:'long'})}</span><span class="mShortDay">${format(d,{weekday:'long'}).slice(0,1)}</span></span><b>${format(d,{day:'numeric'})}</b><i class="${count?'busy':''}"></i></button>`
          }).join('')}</div><div class="me-heading"><small>${day?'نوبت‌های '+day:'همهٔ تاریخ‌ها'}</small>${btn('reset','امروز و همهٔ نوبت‌ها','rotate-ccw')}</div></section>
          <section class="me-box"><div class="me-tabs">${['همه','پیش رو','گذشته','لغوشده','سوابق قبلی'].map(f=>btn('filter:'+f,f,'',filter===f?'on':'')).join('')}</div>
          ${rows.length?rows.sort((a,b)=>state(a)==='پیش رو'?state(b)==='پیش رو'?a.at-b.at:-1:state(b)==='پیش رو'?1:(b.at||0)-(a.at||0)).map(row).join(''):blank('calendar','نوبتی در این بخش ندارید','روز یا فیلتر دیگری را امتحان کنید.')}
          <small>رزروها آزمایشی‌اند. نوبت‌های بدون تاریخ دقیق در «سوابق قبلی» هستند.</small></section>
          <section class="me-box">${h('سبد رزرو',null)}${cart.length?cart.map(row).join(''):go(url('categories'),'انتخاب مجموعه و رزرو نوبت')}</section>`
        }
        function results(){
          const ids=(tab==='saved'?[...fav].reverse():[...visits]).filter(i=>{
             const x=record(i)
             return normalize(x.n+x.city+x.z+services[x.cat].name).includes(normalize(query))
          })
          if(order==='rating')ids.sort((a,b)=>record(b).r-record(a).r)
          return ids.length?grid(ids):blank('search','نتیجه‌ای پیدا نشد','نام یا محلهٔ دیگری را امتحان کنید.',btn('clearQuery','پاک کردن جست‌وجو'))
        }
        function collection(){
          if(tab==='saved'&&!fav.length)return blank('heart','هنوز موردی ذخیره نکرده‌اید.','روی قلب کنار نام کسب‌وکار بزنید.')
          if(tab==='recent'&&!visits.length)return blank('history','بازدیدی ثبت نشده',read('rememberVisits',true)?'مجموعه‌هایی که باز می‌کنید اینجا می‌مانند.':'ذخیره سابقه را از تنظیمات فعال کنید.',go(route(read('rememberVisits',true)?'home':'settings'),'ادامه'))
          return `<div class="mTools"><label>${ico('search')}<input type="search" aria-label="جست‌وجو در فهرست" value="${esc(query)}" placeholder="نام، شهر یا محله"></label>
          <select aria-label="مرتب‌سازی"><option value="new">تازه‌ترین</option><option value="rating" ${order==='rating'?'selected':''}>بالاترین امتیاز</option></select>${tab==='recent'?btn('clear','پاک کردن سابقه','trash-2'):''}</div><div id="mResults" aria-live="polite">${results()}</div>`
        }
        function notes(){
            const ids=Object.keys(reviews).sort((a,b)=>reviews[b].when-reviews[a].when)
            return `<section class="me-box"><p>دیدگاه‌ها فقط در این مرورگر ذخیره می‌شوند و عمومی نیستند.</p>${ids.map(i=>`<div class="me-review"><a href="${url('business',i)}"><b>${esc(record(+i).n)}</b> · <span>${'★'.repeat(reviews[i].stars)}</span></a><p>${esc(reviews[i].text)}</p><div class="me-actions">${btn('note:'+i,'ویرایش','pencil')}${btn('remove:'+i,'حذف','trash-2')}</div></div>`).join('')||blank('message-circle','هنوز دیدگاهی ننوشته‌اید.','روی «ثبت نظر» در کارت هر مجموعه بزنید.',go(route('home'),'دیدن پیشنهادها'))}</section>`
        }
        function settings(){
            return `<form class="me-box me-form" id="meEdit"><div class="mPersonal">${avatar}<div><b>${name}</b><small>اطلاعات شخصی و شهر پیش‌فرض</small></div></div><div class="duo"><label>نام نمایشی<input name="name" maxlength="32" value="${esc(user.name||'')}" placeholder="نام شما"></label>
            <label>شماره موبایل (اختیاری)<input name="phone" inputmode="tel" dir="ltr" maxlength="11" pattern="[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}" placeholder="09xxxxxxxxx" value="${esc(user.phone||'')}"></label>
            </div>${pair}<label class="me-check"><input type="checkbox" name="remember" ${read('rememberVisits',true)?'checked':''}>ذخیره بازدیدهای اخیر در این مرورگر</label>
            <small>انتخاب شهر روی پیشنهادها و جست‌وجوی سایت هم اعمال می‌شود. در نسخه نمایشی از شماره آزمایشی استفاده کنید.</small>
            <button class="me-btn on">${ico('check')}ذخیره تغییرات</button></form>`
        }


        document.body.classList.add('ow-active','me-active')
        root.className='ow me m10'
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
            const previous=document.activeElement?.dataset.me
            const contents={
                home:overview,settings,times,notes,
                saved:collection,recent:collection
            }
            const captions={times:'تقویم و سوابق رزرو',saved:'مجموعه‌هایی که پسندیده‌اید',notes:'تجربه‌های شخصی شما',recent:'آخرین صفحه‌هایی که دیده‌اید',settings:'مدیریت مشخصات و حریم خصوصی'}
            $('#mePage').innerHTML=(tab==='home'?'':`<div class="mTitle"><i>${ico(nav.find(n=>n[0]===tab)[2])}</i><div><h1>${title}</h1><small>${captions[tab]}</small></div>${go(route('home'),'خانه من','arrow-left')}</div>`)+contents[tab]()
            if($('#mResults')){
              const refresh=()=>{$('#mResults').innerHTML=results();icons()}
              $('.mTools input').oninput=e=>{query=e.target.value;refresh()}
              $('.mTools select').onchange=e=>{order=e.target.value;refresh()}
            }
            icons()
            if(previous)all('#mePage [data-me]').find(e=>e.dataset.me===previous)?.focus({preventScroll:true})
            if(tab==='settings'){
                const form=$('#meEdit')
                let pos=cityIndex
                locate(form,cityIndex,n=>pos=n)
                form.onsubmit=e=>{
                    e.preventDefault()
                    if(!write('member',{...user,name:form.elements.namedItem('name').value.trim(),phone:form.elements.phone.value})||!write('rememberVisits',form.elements.remember.checked)||!write('location',pos))return toast('ذخیره انجام نشد.')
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
            if(k==='week'){offset+=i;day='';return render()}
            if(k==='reset'){offset=0;day='';filter='همه';return render()}
            if(k==='day'){const value=dayKey(Date.now()+(i+offset)*86400000);day=day===value?'':value;return render()}
            if(k==='clearQuery'){query='';return render()}
            if(k==='filter'){filter=v;return render()}
            if(k==='heart'){
                const added=!fav.includes(i),list=added?[...fav,i]:fav.filter(n=>n!==i)
                if(!write('fav',list))return toast('ذخیره انجام نشد.')
                fav=list;save();render();toast(added?'به علاقه‌مندی‌ها اضافه شد.':'از علاقه‌مندی‌ها حذف شد.');return
            }
            if(k==='detail'){
                const r=bookingHistory[i],x=record(r.i)
                return dialog(x.n,`<div class="mDetail"><div class="me-thumb">${visual(x)}</div><b>${state(r)}</b><p>${esc(r.label)}</p><p>${esc(x.a)}</p>${r.guests?'<p>تعداد نفرات '+fa(r.guests)+'</p>':''}${r.receipt?'<p>کد پیگیری '+esc(r.receipt)+'</p>':''}</div><div class="me-actions">${go(url('business',r.i),'مشاهده مجموعه')}${btn('note:'+r.i,'ثبت نظر','star')}${!r.cancelled&&state(r)!=='گذشته'?btn('cancel:'+i,'لغو نوبت','x'):''}</div>`)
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
