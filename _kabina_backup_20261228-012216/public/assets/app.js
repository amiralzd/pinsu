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
        } catch {}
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
    const imagesByGroup = [1, 2, 4, 5, 6, null, null, null, 7, 3]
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
            : imagesByGroup[s.g]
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
            ? '<span class="symbol tone' +
                  services[x.cat].g +
                  '">' +
                  ico(services[x.cat].icon) +
                  '</span>'
            : '<img src="' + pic(x.i) + '" alt="">'
    }
    function save() {
        write('fav', fav)
        write('cart', cart)
        all('[data-like]').forEach((b) => {
            let v = fav.includes(+b.dataset.like)
            b.classList.toggle('liked', v)
            b.setAttribute('aria-pressed', v)
        })
        all('[data-open=cart]').forEach(
            (b) => (b.dataset.count = cart.length || ''),
        )
    }
    $('.city').textContent = city
    const groups = directory.map(([name, icon, items]) => ({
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
        function card(x) {
            const [status, on] = hours(x)
            return `<article class="ctCard" data-cafe="${x.i}">
  <div class="ctName"><h2><button data-info="${x.i}">${esc(x.n)}</button></h2><button class="ctHeart" data-like="${x.i}" aria-label="علاقه‌مندی">${ico('heart')}</button></div>
  <div class="ctMeta"><b>${ico('star')}${num(x.r)}</b><span>(${num(x.v)} نظر)</span><em class="${on ? 'isOpen' : ''}">${status}</em></div>
  <a class="ctAddr" href="${mapLink(x)}"${x.demo ? '' : outside}>${ico('map-pin')}<span>${esc(fa(x.a))}</span></a>
  <div class="ctPhotos">${photos(x)}</div>
  <div class="ctButtons"><a href="${url('booking', x.i)}" class="primary">${ico('calendar-days')} رزرو نوبت</a><button data-info="${x.i}">${ico('ellipsis')} جزئیات بیشتر</button></div></article>`
        }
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
    function accordion() {
        return (
            '<div class="btAcc">' +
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
        '<div class="btSide">' +
        groups.map((g) => '<button>' + label(g) + '</button>').join('') +
        '</div><div class="btPane"></div>'
    const buttons = all('.btSide button'),
        pane = $('.btPane')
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
                '.shade button,.shade a,.shade input,.shade select,.shade summary',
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
        watch('.biz,.guide>.paper,.stories>a,.tiers>.paper', (el, i) => {
            enter(el, 'translateY(24px) scale(.975)', 610, (i % 4) * 65)
            enter(
                el.querySelector('.cover img'),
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
        `<div class="entry"><a href="${url('business', x.i)}">${visual(x)}<div><b>${esc(x.n)}</b><small>${esc(x.city + '، ' + x.z)}</small>${extra}</div></a>${action}</div>`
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
    const card = (x) =>
        `<article class="biz"><a href="${url('business', x.i)}"><div class="cover">${visual(x)}<em>★ ${fa(x.r)} · ${fa(x.v)} نظر</em></div><div class="inf"><small>${ico('map-pin')}${x.city}، ${x.z}</small><h3>${esc(x.n)}</h3><div><span>${hours(x)[0]}</span><b>مشاهده ${ico('arrow-left')}</b></div></div></a>${like(x.i)}</article>`
    function directoryPage() {
        const source = catalog(cityIndex)
        out.innerHTML = `<div class="tools"><button data-open="place">${ico('map-pin')}${city} ${ico('chevron-down')}</button><input id="filterBiz" type="search" aria-label="جست‌وجوی کسب‌وکار" placeholder="نام یا محله را بنویسید"><select aria-label="ترتیب" id="orderBiz"><option>پیشنهادی</option><option>بالاترین امتیاز</option><option>بیشترین نظر</option></select></div><p id="countBiz"></p><div class="showcase"></div><div class="pages"></div>`
        let start = 0
        function render() {
            const term = normalize($('#filterBiz').value),
                sort = $('#orderBiz').selectedIndex
            const rows = source.filter((x) =>
                normalize(x.n + x.z).includes(term),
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
        $('.sectors').innerHTML = groups
            .map(
                (g, i) =>
                    `<button data-group="${i}">${ico(g.icon)}${g.name}${ico('chevron-left')}</button>`,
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
        const chosen = Array.from({ length: 8 }, (_, i) => eligible(0, i))
        $('#picks').innerHTML = chosen.map(card).join('')
        function ad(x) {
            return `<a class="paid" href="${url('business', x.i)}">${visual(x)}<div><small>تبلیغ · ${plans[tier(x)][0]} · ${city}</small><b>${x.n}</b></div>${ico('arrow-left')}</a>`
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
    const money = (n) => n.toLocaleString('fa-IR') + ' تومان'
    if (page === 'submit') {
        const draft = read('businessDraft', {})
        const stepLabels = ['مسئول و هویت', 'معرفی و خدمات', 'موقعیت و ساعت کاری', 'رسانه و ارتباطات', 'بازبینی نهایی']
        const field = (label, name, type = 'text', attrs = '') =>
            `<label>${label}<input name="${name}" type="${type}" ${attrs} value="${esc(draft[name] || '')}"></label>`
        out.innerHTML = `
          <section class="enrollIntro"><div><span class="eyebrow">${ico('store')} پنل شروع همکاری با ${brand}</span><h2>کسب‌وکارتان را<br><em>حرفه‌ای معرفی کنید.</em></h2><p>اطلاعات مجموعه‌تان را ثبت کنید تا یک صفحه اختصاصی برای معرفی خدمات، تصاویر و راه‌های ارتباطی‌تان آماده شود.</p><div class="enrollBenefits"><span>${ico('images')} گالری اختصاصی</span><span>${ico('badge-check')} معرفی کامل خدمات</span><span>${ico('chart-no-axes-combined')} قابلیت توسعه تبلیغات</span></div></div><div class="enrollArt"><div class="enrollMock"><div class="mockCover"></div><div class="mockLogo">K</div><b>صفحه اختصاصی کسب‌وکار شما</b><small>خدمات · تصاویر · اطلاعات تماس · نظرات</small><div class="mockLines"><i></i><i></i><i></i></div></div></div></section>
          <div class="enrollShell">
            <aside class="enrollAside"><b>ثبت کسب‌وکار در ۵ گام</b><p>هر زمان خواستید می‌توانید به مرحله قبل برگردید و اطلاعات را اصلاح کنید.</p><div class="enrollSteps">${stepLabels.map((t,i)=>`<div class="enrollStep" data-step-label="${i}"><span>${fa(i+1)}</span><div><b>${t}</b><small>${['اطلاعات پایه مجموعه','آنچه مشتری باید بداند','نشانی و زمان پاسخ‌گویی','تصاویر و مسیرهای ارتباط','تأیید اطلاعات واردشده'][i]}</small></div></div>`).join('')}</div><div class="enrollHelp">${ico('shield-check')}<span>اطلاعات شما در این پیش‌نمایش فقط در مرورگر ذخیره می‌شود و به سرور ارسال نمی‌شود.</span></div></aside>
            <form id="enrollWizard" class="enrollForm" novalidate>
              <div class="enrollProgress"><span id="stepCaption">مرحله ۱ از ۵</span><div><i id="stepProgress"></i></div></div>
              <section class="enrollPanel" data-step="0"><span class="eyebrow">شروع همکاری</span><h2>اول از همه، شما و مجموعه‌تان را بشناسیم.</h2><p>اطلاعات تماس مسئول و مشخصات اصلی کسب‌وکار را وارد کنید.</p><div class="formGrid">
                ${field('نام و نام خانوادگی مسئول *','manager','text','required maxlength="70"')}
                ${field('شماره موبایل مسئول *','mobile','tel','required dir="ltr" inputmode="numeric" placeholder="09120000000" pattern="[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}"')}
                <label>سمت در مجموعه<select name="role">${options(['مالک','مدیر','نماینده رسمی'])}</select></label>
                ${field('نام کسب‌وکار یا برند *','name','text','required maxlength="90"')}
                <label>دسته‌بندی اصلی *<select name="category" required><option value="">انتخاب دسته‌بندی</option>${options([...new Set(services.map(x=>x.name))])}<option>سایر</option></select></label>
                ${field('زیرعنوان یا تخصص مجموعه','specialty','text','maxlength="100"')}
                ${field('سال شروع فعالیت','since','number','min="1300" max="1405"')}
                ${field('تعداد شعب','branches','number','min="1"')}
              </div></section>
              <section class="enrollPanel" data-step="1" hidden><span class="eyebrow">معرفی مجموعه</span><h2>چه چیزی شما را متمایز می‌کند؟</h2><p>با توضیحات دقیق‌تر به مشتری کمک کنید انتخاب مطمئن‌تری داشته باشد.</p><div class="formGrid">
                <label class="wide">معرفی کوتاه کسب‌وکار *<textarea name="summary" required maxlength="260" rows="3" placeholder="در یک یا دو جمله بگویید چه خدماتی ارائه می‌کنید.">${esc(draft.summary||'')}</textarea><small>حداکثر ۲۶۰ کاراکتر</small></label>
                <label class="wide">درباره کسب‌وکار *<textarea name="description" required maxlength="1800" rows="6" placeholder="تاریخچه، تخصص، تجربه، مزیت رقابتی و هر نکته‌ای که مشتری باید بداند...">${esc(draft.description||'')}</textarea><small>حداکثر ۱۸۰۰ کاراکتر</small></label>
                <label class="wide">خدمات یا محصولات اصلی <textarea name="services" rows="4" placeholder="هر خدمت را در یک خط بنویسید.">${esc(draft.services||'')}</textarea></label>
                <label class="wide">امکانات و ویژگی‌ها <textarea name="amenities" rows="3" placeholder="مثلاً پارکینگ، اینترنت رایگان، دسترسی معلولین، مشاوره رایگان...">${esc(draft.amenities||'')}</textarea></label>
                <div class="formGrid wide"><label>محدوده قیمت<select name="priceRange">${options(['اقتصادی','متوسط','ویژه','متغیر / توافقی','رایگان'])}</select></label>${field('حداقل قیمت (تومان)','priceMin','number','min="0"')}${field('حداکثر قیمت (تومان)','priceMax','number','min="0"')}</div>
              </div></section>
              <section class="enrollPanel" data-step="2" hidden><span class="eyebrow">موقعیت و پاسخ‌گویی</span><h2>مشتری چطور شما را پیدا کند؟</h2><p>نشانی دقیق و زمان فعالیت مجموعه را مشخص کنید.</p><div class="formGrid">
                <label>استان *<select class="province" required></select></label><label>شهر *<select class="town" required></select></label>
                ${field('محله یا محدوده','district','text','')}
                ${field('کد پستی','postal','text','dir="ltr" maxlength="10"')}
                <label class="wide">نشانی کامل *<textarea name="address" required rows="3">${esc(draft.address||'')}</textarea></label>
                ${field('شماره تماس ثابت','landline','tel','dir="ltr"')}
                ${field('شماره تماس دوم','phone2','tel','dir="ltr"')}
                <label>نحوه ارائه خدمات<select name="delivery">${options(['حضوری','آنلاین','در محل مشتری','حضوری و آنلاین'])}</select></label>
                <label>ساعت شروع فعالیت<input name="openTime" type="time" value="${esc(draft.openTime||'09:00')}"></label>
                <label>ساعت پایان فعالیت<input name="closeTime" type="time" value="${esc(draft.closeTime||'21:00')}"></label>
                <label>روزهای تعطیل<input name="closedDays" placeholder="مثلاً جمعه‌ها" value="${esc(draft.closedDays||'')}"></label>
                <label class="wide">لینک موقعیت روی نقشه<input name="mapUrl" type="url" dir="ltr" placeholder="https://maps.google.com/..." value="${esc(draft.mapUrl||'')}"></label>
              </div></section>
              <section class="enrollPanel" data-step="3" hidden><span class="eyebrow">تصاویر و راه‌های ارتباط</span><h2>ویترین آنلاین خودتان را بسازید.</h2><p>تصاویر باکیفیت و مسیرهای ارتباطی کامل، صفحه شما را قابل اعتمادتر می‌کند.</p><div class="uploadGrid">
                <label class="uploadTile">${ico('image-plus')}<b>لوگوی کسب‌وکار</b><small>PNG یا JPG · پیشنهاد ۵۱۲×۵۱۲</small><input type="file" name="logo" accept="image/png,image/jpeg,image/webp"></label>
                <label class="uploadTile">${ico('panorama')}<b>تصویر کاور</b><small>تصویر افقی · پیشنهاد ۱۶:۹</small><input type="file" name="cover" accept="image/*"></label>
                <label class="uploadTile wide">${ico('images')}<b>گالری تصاویر</b><small>محیط، نمونه‌کارها، محصولات و تیم · حداکثر ۱۲ تصویر</small><input type="file" name="gallery" accept="image/*" multiple></label>
              </div><div class="formGrid">
                ${field('وب‌سایت','website','url','dir="ltr" placeholder="https://"')}
                ${field('اینستاگرام','instagram','url','dir="ltr" placeholder="https://instagram.com/..."')}
                ${field('تلگرام یا پیام‌رسان','messenger','url','dir="ltr" placeholder="https://"')}
                ${field('لینک واتساپ','whatsapp','url','dir="ltr" placeholder="https://wa.me/..."')}
                ${field('ایمیل رسمی','email','email','dir="ltr"')}
                <label>درخواست امکانات<select name="promotion">${options(['فقط صفحه معرفی','نمایش ویژه در شهر','کمپین تخفیف و پیشنهاد','تبلیغات بنری','نیاز به مشاوره دارم'])}</select></label>
              </div><div id="uploadPreview" class="uploadPreview"></div></section>
              <section class="enrollPanel" data-step="4" hidden><span class="eyebrow">بازبینی اطلاعات</span><h2>قبل از ثبت، همه‌چیز را مرور کنید.</h2><p>با انتخاب هر مرحله می‌توانید اطلاعات همان بخش را اصلاح کنید.</p><div id="enrollReview" class="enrollReview"></div><label class="agreeCheck"><input type="checkbox" name="agree" required> اطلاعات واردشده صحیح است و با قوانین ثبت کسب‌وکار موافقم.</label></section>
              <div class="enrollActions"><button type="button" class="secondary" id="stepBack" hidden>${ico('arrow-right')} مرحله قبل</button><span></span><button type="button" class="primary" id="stepNext">ادامه و مرحله بعد ${ico('arrow-left')}</button></div>
            </form>
          </div>`
        const form = $('#enrollWizard'), panels = [...form.querySelectorAll('[data-step]')]
        let activeStep = 0, locationId = cityIndex
        const province = form.querySelector('.province'), town = form.querySelector('.town')
        province.innerHTML = options(Object.keys(regions))
        const initPlace = places[draft.pos ?? cityIndex] || places[cityIndex]
        province.value = initPlace[0]
        function fillTowns() { town.innerHTML = options(regions[province.value] || []); town.value = initPlace[0] === province.value ? initPlace[1] : regions[province.value][0] }
        fillTowns()
        province.onchange = () => { fillTowns(); updateLocation() }
        town.onchange = updateLocation
        function updateLocation(){ locationId = places.findIndex(x=>x[0]===province.value&&x[1]===town.value) }
        Object.entries(draft).forEach(([k,v])=>{const el=form.elements.namedItem(k);if(el && !['province','town'].includes(k) && !['file','checkbox'].includes(el.type)) el.value=v})
        function persist(){
          const data={}
          new FormData(form).forEach((v,k)=>{if(typeof v==='string' && k!=='agree') data[k]=v})
          data.pos=locationId
          write('businessDraft',data)
          return data
        }
        function review(){
          const d=persist()
          const rows=[['مسئول',d.manager],['موبایل',d.mobile],['کسب‌وکار',d.name],['دسته‌بندی',d.category],['معرفی کوتاه',d.summary],['خدمات',d.services],['استان و شهر',province.value+'، '+town.value],['نشانی',d.address],['تلفن ثابت',d.landline],['وب‌سایت',d.website],['اینستاگرام',d.instagram],['امکانات تبلیغاتی',d.promotion]]
          $('#enrollReview').innerHTML=rows.map(([k,v])=>`<div><small>${k}</small><b>${esc(v||'ثبت نشده')}</b></div>`).join('')
        }
        function renderStep(){
          panels.forEach((p,i)=>p.hidden=i!==activeStep)
          all('[data-step-label]').forEach((el,i)=>{el.classList.toggle('active',i===activeStep);el.classList.toggle('done',i<activeStep)})
          $('#stepCaption').textContent=`مرحله ${fa(activeStep+1)} از ${fa(5)} · ${stepLabels[activeStep]}`
          $('#stepProgress').style.width=((activeStep+1)*20)+'%'
          $('#stepBack').hidden=activeStep===0
          $('#stepNext').innerHTML=activeStep===4?'ذخیره اطلاعات و انتخاب طرح '+ico('arrow-left'):'ادامه و مرحله بعد '+ico('arrow-left')
          if(activeStep===4) review()
          icons()
        }
        function validateStep(){
          const panel=panels[activeStep]
          for(const el of panel.querySelectorAll('input,textarea,select')){
            if(el.type==='file'||el.type==='checkbox'&&!el.required) continue
            if(!el.checkValidity()){el.reportValidity();el.focus();return false}
          }
          return true
        }
        $('#stepBack').onclick=()=>{persist();activeStep=Math.max(0,activeStep-1);renderStep()}
        $('#stepNext').onclick=()=>{
          if(!validateStep()) return
          if(activeStep<4){persist();activeStep++;renderStep();form.scrollIntoView({behavior:'smooth',block:'start'});return}
          if(!form.elements.agree.checked){form.elements.agree.reportValidity();return}
          const data=persist()
          write('draft',{...data,name:data.name,pos:locationId})
          write('businessDraft',null)
          goto('plans')
        }
        form.querySelectorAll('input,textarea,select').forEach(el=>el.addEventListener('change',persist))
        form.querySelector('[name="gallery"]').onchange=(e)=>{
          const files=[...e.target.files].slice(0,12)
          $('#uploadPreview').innerHTML=files.map(f=>`<span>${esc(f.name)}</span>`).join('')
        }
        renderStep()
    }
    if (page === 'account') {
        $('#appointments').parentElement.insertAdjacentHTML(
            'afterbegin',
            '<h2>اشتراک‌های من</h2>' +
                (requests
                    .map(
                        (r, i) =>
                            `<div class="paper"><b>${esc(r.name)} · ${places[r.pos][1]}</b><p>${plans[r.level][0]} · ${fa(r.months)} ماه اعتبار پس از تأیید · در انتظار تأیید</p>${cta('plans', 'شارژ اشتراک', i)}</div>`,
                    )
                    .join('') || '<p>هنوز درخواستی ثبت نکرده‌اید.</p>'),
        )
    }
    if (page === 'plans') {
        const renew = params.has('id'),
            draft = renew ? requests[id] : read('draft', null)
        if (!draft)
            out.innerHTML =
                '<div class="paper">ابتدا مشخصات کسب‌وکار را وارد کنید. ' +
                cta('submit', 'ثبت کسب‌وکار') +
                '</div>'
        else {
            let period = 1
            const caption = esc(draft.name) + ' · ' + places[draft.pos][1]
            function choosePlan() {
                out.innerHTML =
                    ribbon(
                        'gem',
                        caption,
                        'تعرفه‌های نمونه · اعتبار اشتراک از زمان تأیید شروع می‌شود.',
                    ) +
                    `<div class="pages"><button data-month="1">یک ماه</button><button data-month="12">یک سال با هزینه ۱۰ ماه</button></div><div class="tiers ${renew ? 'renew' : ''}"></div><p>پرداخت، جای تأیید مدیر را نمی‌گیرد. تا پایان بررسی، معرفی شما عمومی نمی‌شود.</p>`
                function repaint() {
                    all('[data-month]').forEach((el) => {
                        el.setAttribute(
                            'aria-pressed',
                            +el.dataset.month === period,
                        )
                        el.onclick = () => {
                            period = +el.dataset.month
                            repaint()
                        }
                    })
                    $('.tiers').innerHTML = plans
                        .map(([name, price, details, icon], i) =>
                            renew && draft.level !== i
                                ? ''
                                : `<div class="paper">${ico(icon)}<h2>${name}</h2><strong>${money(price * (period === 12 ? 10 : 1))}</strong> / ${period === 12 ? 'سال' : 'ماه'}<p>${details}</p><button class="primary" data-plan="${i}">انتخاب ${name}</button></div>`,
                        )
                        .join('')
                    all('[data-plan]').forEach(
                        (el, i) => (el.onclick = () => pay(+el.dataset.plan)),
                    )
                    icons()
                }
                repaint()
            }
            function pay(level) {
                scrollTo(0, 0)
                const amount = plans[level][1] * (period === 12 ? 10 : 1)
                out.innerHTML =
                    ribbon('wallet', 'خلاصه پرداخت', caption) +
                    `<div class="paper compact"><h2>${plans[level][0]} · ${fa(period)} ماه</h2><p>${plans[level][2]}</p><strong>مبلغ قابل پرداخت · ${money(amount)}</strong><p>این پرداخت آزمایشی است و پولی کسر نمی‌شود.</p><button class="primary" id="mockPay">پرداخت نمایشی</button> <button id="revise">تغییر طرح</button></div>`
                icons()
                $('#revise').onclick = choosePlan
                $('#mockPay').onclick = () => {
                    scrollTo(0, 0)
                    const latest = read('subscriptions', [])
                    if (renew)
                        latest[id] = {
                            ...draft,
                            level,
                            months: draft.months + period,
                        }
                    else {
                        latest.push({ ...draft, level, months: period })
                        write('draft', null)
                    }
                    write('subscriptions', latest)
                    out.innerHTML =
                        ribbon(
                            'clock-3',
                            renew
                                ? 'اعتبار نمایشی اضافه شد'
                                : 'مشخصات کسب‌وکار شما ثبت شد',
                            'منتظر تأیید باشید. کسب‌وکار شما پس از تأیید مدیر منتشر می‌شود.',
                        ) +
                        `<div class="paper"><b>${caption} · ${plans[level][0]} · ${money(amount)}</b><p>پرداخت نمایشی موفق بود. این درخواست فقط روی همین مرورگر نمایش داده می‌شود.</p>${cta('account', 'پیگیری در حساب کاربری')}</div>`
                    icons()
                }
            }
            choosePlan()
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
                    'قلب روی هر دو کارت را بزنید. در علاقه‌مندی‌ها آدرس، ساعت و امتیاز هر دو را بررسی کنید. برای حذف، دوباره قلب را بزنید.',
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
                    'فقط نام و شهر کسب‌وکار و وضعیت طرح، انتخاب شهر، نوبت‌ها، ورود نمونه و علاقه‌مندی‌ها در همین مرورگر می‌مانند. با پاک کردن داده سایت این موارد حذف می‌شوند.',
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
        ...new Set([...featured, ...services.map((_, i) => i)]),
    ]
        .slice(0, 20)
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
            const cards = (
                city === 'تهران' ? cafes.map((x) => record(x.i)) : []
            )
                .concat(
                    featured
                        .slice(city === 'تهران' ? 1 : 0)
                        .flatMap((cat) => listFor(cat)),
                )
                .filter((x) => normalize(x.n + x.z + x.a).includes(v))
            results.innerHTML =
                matches.length || cards.length
                    ? '<div class="pills">' +
                      matches.slice(0, 14).map(link).join('') +
                      '</div>' +
                      cards
                          .slice(0, 16)
                          .map((x) => entry(x))
                          .join('')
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
            ? fav.map((i) => entry(record(i))).join('')
            : empty('هنوز جایی ذخیره نکرده‌اید.')
    if (page === 'business') {
        const x = current, s = services[x.cat]
        title(x.n)
        $('.ctCrumb').insertAdjacentHTML('beforeend', ico('chevron-left') + link(s))
        const heroImages = x.demo
            ? [asset('p' + (x.img ?? 1)), asset('p' + (((x.img ?? 1)+3)%9)), asset('p' + (((x.img ?? 1)+5)%9))]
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
            <div class="businessHeroCopy"><div class="profileTags"><span>${ico(s.icon)} ${esc(s.name)}</span><span>${ico('map-pin')} ${esc(x.city)}، ${esc(x.z)}</span><span class="verifiedTag">${ico('badge-check')} پروفایل معرفی</span></div><h1>${esc(x.n)}</h1><p>اطلاعات، خدمات و راه‌های ارتباط با ${esc(x.n)} را یک‌جا ببینید و با آگاهی بیشتر انتخاب کنید.</p><div class="profileRating"><b>★ ${fa(x.r)}</b><span>${fa(x.v)} دیدگاه نمایشی</span><span class="profileStatus">${ico('clock')} ${hours(x)[0]}</span></div><div class="businessHeroActions"><a class="primary" href="${url('booking',x.i)}">${ico('calendar-check')} درخواست رزرو</a><a class="heroGhost" href="#profileContact">${ico('phone')} راه‌های ارتباط</a></div></div>
            <div class="businessHeroMedia"><div class="profileGallery">${galleryMarkup}</div><span class="galleryCount">${ico('images')} ${fa(heroImages.length)} تصویر</span></div>
          </div>
          <nav class="profileNav" aria-label="بخش‌های صفحه کسب‌وکار"><a href="#profileAbout">معرفی مجموعه</a><a href="#profileServices">خدمات و امکانات</a><a href="#profileGallerySection">گالری تصاویر</a><a href="#profileHours">ساعات کاری</a><a href="#profileReviews">دیدگاه‌ها</a><a href="#profileContact">اطلاعات تماس</a></nav>
          <div class="profileLayout">
            <div class="profileMain">
              <section class="profileSection" id="profileAbout"><div class="sectionEyebrow">ABOUT THE BUSINESS</div><h2>با ${esc(x.n)} بیشتر آشنا شوید</h2><p class="profileLead">${esc(about)}</p><div class="profileFacts"><div>${ico('map-pin')}<span><small>محدوده فعالیت</small><b>${esc(x.city)}، ${esc(x.z)}</b></span></div><div>${ico('layers-3')}<span><small>حوزه فعالیت</small><b>${esc(s.name)}</b></span></div><div>${ico('star')}<span><small>امتیاز کاربران</small><b>${fa(x.r)} از ۵</b></span></div></div></section>
              <section class="profileSection" id="profileServices"><div class="sectionEyebrow">WHAT WE OFFER</div><h2>خدمات و امکانات</h2><p>برای آشنایی بهتر با مجموعه، موارد زیر را پیش از مراجعه بررسی کنید.</p><div class="serviceFeatureGrid">${features.map((t,i)=>`<article>${ico(['sparkles','headset','clipboard-check'][i])}<b>${['تخصص و تجربه','هماهنگی و پاسخ‌گویی','اطلاع‌رسانی شفاف'][i]}</b><p>${esc(t)}</p></article>`).join('')}</div><div class="profileServiceList"><h3>زمینه‌های فعالیت</h3><div class="profilePills"><span>${esc(s.name)}</span><span>مشاوره و راهنمایی</span><span>ارائه خدمات تخصصی</span></div></div></section>
              <section class="profileSection" id="profileGallerySection"><div class="sectionEyebrow">GALLERY</div><h2>گالری تصاویر مجموعه</h2><p>فضای مجموعه و نمونه‌هایی از خدمات را در تصاویر ببینید.</p><div class="profileGalleryWall">${heroImages.map((src,i)=>`<button data-gallery-index="${i}"><img src="${src}" alt="تصویر ${fa(i+1)} ${esc(x.n)}"><span>${ico('maximize-2')} مشاهده تصویر</span></button>`).join('')}</div></section>
              <section class="profileSection" id="profileReviews"><div class="sectionEyebrow">CUSTOMER FEEDBACK</div><h2>دیدگاه و تجربه کاربران</h2><div class="reviewSummary"><strong>${fa(x.r)}</strong><div><b>امتیاز کاربران</b><span>بر اساس ${fa(x.v)} دیدگاه نمایشی</span></div><span class="reviewStars">★★★★★</span></div><div class="reviewSample"><div class="reviewAvatar">ک</div><div><b>کاربر کاوینا</b><small>دیدگاه نمونه · ثبت نشده در سامانه</small><p>برای دریافت تجربه واقعی کاربران، بخش دیدگاه‌ها پس از اتصال بک‌اند فعال خواهد شد.</p></div></div><form id="review" class="reviewForm"><h3>تجربه شما چیست؟</h3><p>در نسخه فعلی، دیدگاه فقط به‌صورت پیش‌نمایش در همین صفحه نمایش داده می‌شود.</p><div class="formGrid"><label>امتیاز شما<select aria-label="امتیاز">${[5,4,3,2,1].map(n=>`<option value="${n}">${fa(n)} ستاره</option>`).join('')}</select></label><label class="wide">متن دیدگاه<textarea required maxlength="500" placeholder="تجربه خود را بنویسید..."></textarea></label></div><button class="primary">ثبت پیش‌نمایش دیدگاه</button><p id="myReview" aria-live="polite"></p></form></section>
            </div>
            <aside class="profileSide">
              <div class="profileSideCard"><span class="sideEyebrow">QUICK CONTACT</span><h3>ارتباط با مجموعه</h3><p>برای اطلاع از جزئیات خدمات و هماهنگی مراجعه، از راه‌های ارتباطی استفاده کنید.</p><a class="primary full" href="#profileContact">${ico('phone')} مشاهده اطلاعات تماس</a><button class="sideAction" data-like="${x.i}">${ico('heart')} افزودن به علاقه‌مندی‌ها</button><div class="sideDivider"></div><div class="sideMiniFact">${ico('map-pin')}<span>${esc(x.city)}، ${esc(x.z)}</span></div><div class="sideMiniFact">${ico('clock')}<span>${hours(x)[0]}</span></div></div>
              <div class="profileSideCard" id="profileHours"><span class="sideEyebrow">OPENING HOURS</span><h3>ساعات کاری</h3><div class="profileHours">${times}</div><small>ساعت‌ها در این نسخه اطلاعات نمایشی هستند؛ پیش از مراجعه هماهنگ کنید.</small></div>
              <div class="profileSideCard profileContactCard" id="profileContact"><span class="sideEyebrow">LOCATION & CONTACT</span><h3>موقعیت و نشانی</h3><p>${esc(x.a)}</p><a class="sideAction" href="${x.demo ? 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x.a) : mapLink(x)}" target="_blank" rel="noopener noreferrer">${ico('map')} مشاهده روی نقشه</a><div class="sideDivider"></div><div class="sideMiniFact">${ico('phone')}<span>شماره تماس پس از ثبت اطلاعات واقعی نمایش داده می‌شود.</span></div></div>
            </aside>
          </div>
          <section class="similarSection"><div class="bar"><div><span class="sectionEyebrow">YOU MAY ALSO LIKE</span><h2>کسب‌وکارهای مشابه</h2></div>${link(s)}</div><div class="showcase similar">${listFor(x.cat,x.demo?Math.floor(((x.i-100)%100000)/10):cities.indexOf('تهران')).filter(y=>y.i!==x.i).slice(0,3).map(card).join('')}</div></section>`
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
                    cart.push({ i: x.i, label })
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
            if (page === 'favorites') {
                b.closest('.entry').remove()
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

    setupMotion()
})()
