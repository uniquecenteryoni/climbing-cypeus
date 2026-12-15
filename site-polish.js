/* Site-wide polish (2026-12-11): heading colour, homepage tours "show more", new-content popup. */
(function () {
    'use strict';

    /* ------------------------------------------------------------------
       NEW CONTENT POPUP
       When you publish a new article or quiz, add it at the TOP of this list.
       It pops up on every page for 14 days after `date`, once per visit,
       and never again for a visitor who closed or opened it.
       type: 'article' | 'quiz'
       ------------------------------------------------------------------ */
    var NEW_CONTENT = [
        {
            id: 'ok-or-not-quiz',
            date: '2026-12-15',
            type: 'quiz',
            path: '/ok-or-not-quiz/',
            enPath: '/ok-or-not-quiz/?lang=en',
            image: '/pics/Galerry/climb22.webp',
            imagePosition: 'center 55%',
            he: { line: 'תקין', hl: 'או לא?', title: 'תקין או לא תקין?', text: '10 מצבים גבוליים מהשטח. חלקם נראים מסוכנים ובסדר גמור, וחלקם לא.' },
            en: { line: 'OK', hl: 'or not?', title: 'OK or not OK?', text: '10 borderline situations from the crag. Some look risky and are fine; some are not.' }
        },
        {
            id: 'bolts-article',
            date: '2026-12-08',
            type: 'article',
            path: '/bolts-climbing-cyprus',
            image: '/pics/climberguide/Episkopi3.webp',
            imagePosition: 'center 30%',
            he: { line: 'על מה אנחנו', hl: 'תלויים?', title: 'בולטים בטיפוס ספורט', text: 'בולט התפשטות מול בולט כימי, A2 מול A4, מבחן הסיבוב ותחנות הורדה.' },
            en: { line: 'What are we', hl: 'hanging on?', title: 'Climbing bolts explained', text: 'Expansion vs glue-in, A2 vs A4, the twist test and lower-off anchors.' }
        },
        {
            id: 'geology-article',
            date: '2026-12-07',
            type: 'article',
            path: '/geology-climbing-cyprus',
            image: '/pics/climberguide/gerakopetra.webp',
            imagePosition: 'center 15%',
            he: { line: 'על מה אנחנו', hl: 'מטפסים?', title: 'למה לא מטפסים על אבן חול רטובה', text: 'אבן החול של Gerakopetra, הגיר של שאר האי, ולמה לא מטפסים עליה בגשם.' },
            en: { line: 'What are we', hl: 'climbing on?', title: "Why we don't climb on wet sandstone", text: 'Gerakopetra sandstone, the island’s limestone, and why wet sandstone needs a rest.' }
        }
    ];
    var NEW_WINDOW_DAYS = 14;
    var POPUP_DELAY_MS = 4000;

    var isEnglish = function () {
        return (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0 || location.pathname.indexOf('/en/') === 0;
    };
    var store = {
        get: function (area, key) { try { return window[area].getItem(key); } catch (e) { return null; } },
        set: function (area, key, value) { try { window[area].setItem(key, value); } catch (e) { /* private mode */ } }
    };

    /* ---------- Headings: one dark ink colour across the site ---------- */
    function normaliseHeadingInk() {
        var skip = '.waiver, .quiz-thumb, .cc-new-popup, footer';
        document.querySelectorAll('h1:not(.cc-ink), h2:not(.cc-ink), h3:not(.cc-ink)').forEach(function (h) {
            if (h.closest(skip)) return;
            var m = getComputedStyle(h).color.match(/\d+(\.\d+)?/g);
            if (!m) return;
            var r = +m[0], g = +m[1], b = +m[2];
            var lum = function (c) { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
            var L = 0.2126 * lum(r) + 0.7152 * lum(g) + 0.0722 * lum(b);
            if (L > 0.12) return; // light heading on a photo or dark band: leave it
            var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
            var sat = max === 0 ? 0 : d / max;
            var hue = 0;
            if (d) {
                if (max === r) hue = 60 * (((g - b) / d) % 6);
                else if (max === g) hue = 60 * ((b - r) / d + 2);
                else hue = 60 * ((r - g) / d + 4);
                if (hue < 0) hue += 360;
            }
            // Only near-black, greens and blue-greys; keep deliberate warm/red accents.
            if (sat < 0.3 || (hue >= 80 && hue <= 210)) h.classList.add('cc-ink');
        });
    }

    /* ---------- Homepage tours: first three, then "show more" ---------- */
    function collapseTours() {
        var grid = document.querySelector('body.homepage #tours .tours-grid');
        if (!grid || grid.dataset.ccCollapse) return;
        var cards = grid.querySelectorAll(':scope > .tour-card');
        if (cards.length <= 3) return;
        grid.dataset.ccCollapse = '1';
        grid.id = grid.id || 'tours-grid';
        grid.classList.add('is-collapsed');
        var en = isEnglish();
        var labels = en
            ? { more: 'Show more routes (' + (cards.length - 3) + ')', less: 'Show less' }
            : { more: 'הצג עוד מסלולים (' + (cards.length - 3) + ')', less: 'הצג פחות' };
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tours-show-more';
        btn.setAttribute('aria-controls', grid.id);
        btn.setAttribute('aria-expanded', 'false');
        var render = function () {
            var open = !grid.classList.contains('is-collapsed');
            btn.setAttribute('aria-expanded', String(open));
            btn.innerHTML = '<span>' + (open ? labels.less : labels.more) + '</span><i class="fas fa-chevron-down" aria-hidden="true"></i>';
        };
        btn.addEventListener('click', function () {
            var collapsing = !grid.classList.contains('is-collapsed');
            grid.classList.toggle('is-collapsed');
            render();
            if (collapsing) document.getElementById('tours').scrollIntoView({ behavior: 'smooth', block: 'start' });
            else cards[3].querySelector('a') && cards[3].querySelector('a').focus({ preventScroll: true });
        });
        render();
        grid.insertAdjacentElement('afterend', btn);
    }

    /* ---------- New-content popup ---------- */
    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
    }
    function normalisePath(p) { return p.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/\/+$/, '') || '/'; }

    function pickNewItem() {
        var now = Date.now();
        var here = normalisePath(location.pathname.replace(/^\/en(?=\/)/, ''));
        for (var i = 0; i < NEW_CONTENT.length; i++) {
            var item = NEW_CONTENT[i];
            var age = (now - new Date(item.date + 'T00:00:00').getTime()) / 86400000;
            if (age < 0 || age > NEW_WINDOW_DAYS) continue;
            if (normalisePath(item.path) === here) continue;
            if (store.get('localStorage', 'cc-new-seen-' + item.id)) continue;
            return item;
        }
        return null;
    }

    function showNewContentPopup() {
        if (store.get('sessionStorage', 'cc-new-shown')) return;
        if (/\/(admin|waiver)(\/|$)/.test(location.pathname)) return;
        if (/(quiz)(\/|\.html)?$/.test(location.pathname.replace(/\/+$/, ''))) return; /* never cover quiz answers */
        var item = pickNewItem();
        if (!item) return;
        var en = isEnglish();
        var t = en ? item.en : item.he;
        var href = en ? (item.enPath || '/en' + item.path) : item.path;
        var badge = item.type === 'quiz' ? (en ? 'New quiz' : 'בוחן חדש') : (en ? 'New article' : 'מאמר חדש');
        var cta = item.type === 'quiz' ? (en ? 'Take the quiz' : 'לבוחן') : (en ? 'Read the article' : 'לקריאת המאמר');
        var close = en ? 'Close' : 'סגירה';

        var box = document.createElement('aside');
        box.className = 'cc-new-popup';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-live', 'polite');
        box.setAttribute('aria-label', badge + ': ' + t.title);
        box.innerHTML =
            '<button type="button" class="cc-new-close" aria-label="' + close + '">&times;</button>' +
            '<a class="cc-new-thumb" href="' + href + '" tabindex="-1" aria-hidden="true">' +
                '<span class="cc-new-badge">★ ' + badge + '</span>' +
                '<img src="' + item.image + '" alt="" loading="lazy" style="object-position:' + (item.imagePosition || 'center') + '">' +
                '<span class="cc-new-thumb-text"><span class="qt-line">' + escapeHtml(t.line) + '</span><span class="qt-hl">' + escapeHtml(t.hl) + '</span></span>' +
            '</a>' +
            '<div class="cc-new-body"><h3>' + escapeHtml(t.title) + '</h3><p>' + escapeHtml(t.text) + '</p>' +
            '<a class="cc-new-cta" href="' + href + '">' + cta + ' <i class="fas fa-arrow-' + (en ? 'right' : 'left') + '" aria-hidden="true"></i></a></div>';

        var markSeen = function () { store.set('localStorage', 'cc-new-seen-' + item.id, '1'); };
        var dismiss = function () {
            markSeen();
            box.classList.remove('is-visible');
            setTimeout(function () { box.remove(); }, 400);
            document.removeEventListener('keydown', onKey);
        };
        var onKey = function (e) { if (e.key === 'Escape') dismiss(); };
        box.querySelector('.cc-new-close').addEventListener('click', dismiss);
        box.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', markSeen); });
        document.addEventListener('keydown', onKey);

        document.body.appendChild(box);
        store.set('sessionStorage', 'cc-new-shown', '1');
        requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('is-visible'); }); });
    }

    function watchHeadings() {
        normaliseHeadingInk();
        // Translations and widgets re-render markup after load; re-apply to new headings.
        var pending = false;
        new MutationObserver(function () {
            if (pending) return;
            pending = true;
            requestAnimationFrame(function () { pending = false; normaliseHeadingInk(); });
        }).observe(document.body, { childList: true, subtree: true });
    }

    function init() {
        watchHeadings();
        collapseTours();
        // Wait a few seconds and until the visitor has scrolled past half a screen,
        // so the popup never covers the hero and its buttons.
        var timeUp = false, shown = false;
        var tryShow = function () {
            if (shown || !timeUp) return;
            var scrollable = document.documentElement.scrollHeight - window.innerHeight > window.innerHeight * 0.5;
            if (scrollable && window.scrollY < window.innerHeight * 0.5) return;
            shown = true;
            window.removeEventListener('scroll', tryShow);
            showNewContentPopup();
        };
        window.addEventListener('scroll', tryShow, { passive: true });
        setTimeout(function () { timeUp = true; tryShow(); }, POPUP_DELAY_MS);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();

    window.ccNewContent = { items: NEW_CONTENT, show: function () { store.set('sessionStorage', 'cc-new-shown', ''); showNewContentPopup(); } };
})();
