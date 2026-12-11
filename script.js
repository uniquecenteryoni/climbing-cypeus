// Language switcher and interaction functionality
// Hebrew keeps the existing URLs; English uses /en/...
function pagePathForLanguage(lang) {
    const current = window.location.pathname;
    const withoutEnglishPrefix = current.replace(/^\/en(?:\/|$)/, '/');
    const normalizedPath = withoutEnglishPrefix.replace(/\.html$/, '');
    const normalized = normalizedPath === '/index' || normalizedPath === '' ? '/' : normalizedPath;
    return lang === 'en' ? `/en${normalized === '/' ? '/' : normalized}` : normalized;
}

function redirectLegacyLanguageUrl() {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('lang');
    if (!['he', 'en'].includes(requested)) return;
    params.delete('lang');
    const query = params.toString();
    const target = `${pagePathForLanguage(requested)}${query ? `?${query}` : ''}${window.location.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (target !== current) window.location.replace(target);
}

function updateLanguageSeoLinks() {
    const origin = window.location.origin;
    const heUrl = `${origin}${pagePathForLanguage('he')}`;
    const enUrl = `${origin}${pagePathForLanguage('en')}`;
    [['he', heUrl], ['en', enUrl], ['x-default', heUrl]].forEach(([lang, href]) => {
        let link = document.head.querySelector(`link[rel="alternate"][hreflang="${lang}"]`);
        if (!link) {
            link = document.createElement('link');
            link.rel = 'alternate';
            link.hreflang = lang;
            document.head.appendChild(link);
        }
        link.href = href;
    });
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
    }
    const canonicalPath = window.location.pathname.replace(/\.html$/, '') || '/';
    canonical.href = `${origin}${canonicalPath}`;
}

function addFloatingWhatsApp() {
    if (document.querySelector('.floating-whatsapp')) return;
    if (/\/(admin|waiver)\//.test(window.location.pathname)) return;

    const isEnglish = currentLang === 'en' || document.documentElement.lang === 'en';
    const message = isEnglish
        ? 'Hi, I’m interested in climbing activities in Cyprus'
        : 'היי, אני מעוניין/ת בפרטים על פעילויות טיפוס בקפריסין';
    const label = isEnglish ? 'Message us on WhatsApp' : 'שלחו לנו הודעה בוואטסאפ';
    const link = document.createElement('a');
    link.className = 'floating-whatsapp';
    link.href = `https://wa.me/972504443328?text=${encodeURIComponent(message)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', label);
    link.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i>';
    document.body.appendChild(link);
}

function addBackToTopButton() {
    if (document.querySelector('.back-to-top')) return;
    const isEnglish = document.documentElement.lang === 'en' || window.location.pathname.startsWith('/en/');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'back-to-top';
    button.setAttribute('aria-label', isEnglish ? 'Back to top' : 'חזרה לראש העמוד');
    button.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i><span></span>';
    button.querySelector('span').textContent = isEnglish ? 'Back to top' : 'חזרה לראש העמוד';
    button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(button);
    const update = () => button.classList.toggle('is-visible', window.scrollY > 500);
    window.addEventListener('scroll', update, { passive: true });
    update();
}

function upgradeCompactFooter() {
    const footer = document.querySelector('footer.footer');
    if (!footer) return;

    const isEnglish = document.documentElement.lang === 'en' || window.location.pathname.startsWith('/en/');
    const home = isEnglish ? '/en/' : '/';
    const labels = isEnglish
        ? { tagline: 'Rock climbing, lead courses and gear rental in Cyprus', links: 'Explore', tours: 'Activities', course: 'Lead climbing course', gear: 'Equipment rental', contact: 'Contact', admin: 'Admin panel', social: 'Follow Climbing Cyprus', rights: 'All rights reserved' }
        : { tagline: 'טיפוס צוקים, קורסי הובלה והשכרת ציוד בקפריסין', links: 'לגלות', tours: 'פעילויות', course: 'קורס טיפוס הובלה', gear: 'השכרת ציוד', contact: 'יצירת קשר', admin: 'פאנל ניהול', social: 'עקבו אחרי Climbing Cyprus', rights: 'כל הזכויות שמורות' };

    const container = document.createElement('div');
    container.className = 'container';
    const content = document.createElement('div');
    content.className = 'footer-content';

    const brand = document.createElement('div');
    brand.className = 'footer-section footer-brand';
    brand.innerHTML = `<a class="footer-brand-name" href="${home}">Climbing Cyprus</a><p>${labels.tagline}</p>`;

    const navigation = document.createElement('div');
    navigation.className = 'footer-section';
    const heading = document.createElement('h4');
    heading.textContent = labels.links;
    const list = document.createElement('ul');
    [[labels.tours, `${home}#activities`], [labels.course, `${home}course.html`], [labels.gear, `${home}equipment.html`], [labels.contact, `${home}#contact`], [labels.admin, '/admin/dashboard']].forEach(([label, href]) => {
        const item = document.createElement('li');
        const anchor = document.createElement('a');
        anchor.href = href;
        anchor.textContent = label;
        item.appendChild(anchor);
        list.appendChild(item);
    });
    navigation.append(heading, list);

    const social = document.createElement('div');
    social.className = 'footer-section';
    const socialHeading = document.createElement('h4');
    socialHeading.textContent = labels.social;
    const instagram = document.createElement('a');
    instagram.className = 'footer-instagram-cta';
    instagram.href = 'https://www.instagram.com/climbing.cyprus';
    instagram.target = '_blank';
    instagram.rel = 'noopener noreferrer';
    instagram.innerHTML = '<i class="fab fa-instagram" aria-hidden="true"></i>';
    const socialLabel = document.createElement('span');
    socialLabel.textContent = 'Instagram';
    instagram.appendChild(socialLabel);
    social.append(socialHeading, instagram);

    content.append(brand, navigation, social);
    const bottom = document.createElement('div');
    bottom.className = 'footer-bottom';
    const copyright = document.createElement('p');
    copyright.innerHTML = `© <span class="current-year">${new Date().getFullYear()}</span> Climbing Cyprus · ${labels.rights}`;
    bottom.appendChild(copyright);
    container.append(content, bottom);
    footer.replaceChildren(container);
}

function redirectFirstVisitByBrowserLanguage() {
    const path = window.location.pathname;
    const isEnglishPath = path === '/en' || path.startsWith('/en/');
    const hasLanguageQuery = new URLSearchParams(window.location.search).has('lang');
    const hasSavedPreference = localStorage.getItem('preferred-language');
    const isCrawler = /bot|crawler|spider|slurp|archiver/i.test(navigator.userAgent);
    if (isEnglishPath || hasLanguageQuery || isCrawler) return;

    if (hasSavedPreference === 'en') {
        window.location.replace(pagePathForLanguage('en'));
        return;
    }
    if (hasSavedPreference) return;

    const browserLocale = (navigator.language || '').toLowerCase();
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const isLikelyIsrael = browserLocale === 'he-il' || browserLocale.endsWith('-il') || timezone === 'Asia/Jerusalem';
    const preferred = isLikelyIsrael ? 'he' : 'en';
    localStorage.setItem('preferred-language', preferred);
    if (preferred === 'en') window.location.replace(pagePathForLanguage('en'));
}

redirectFirstVisitByBrowserLanguage();

// Get language from the URL path first, then localStorage, then browser preference
function getInitialLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    
    if (window.location.pathname === '/en' || window.location.pathname.startsWith('/en/')) {
        localStorage.setItem('preferred-language', 'en');
        return 'en';
    }

    if (urlLang && ['he', 'en'].includes(urlLang)) {
        localStorage.setItem('preferred-language', urlLang);
        return urlLang;
    }
    
    const saved = localStorage.getItem('preferred-language');
    if (saved && ['he', 'en'].includes(saved)) return saved;
    const browserLocale = (navigator.language || '').toLowerCase();
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return (browserLocale === 'he-il' || browserLocale.endsWith('-il') || timezone === 'Asia/Jerusalem') ? 'he' : 'en';
}

let currentLang = getInitialLanguage();

// Apply language immediately to prevent flash of wrong language
(function() {
    const html = document.documentElement;
    html.setAttribute('lang', currentLang);
    
    // Set text direction (RTL for Hebrew, LTR for others)
    if (currentLang === 'he') {
        html.setAttribute('dir', 'rtl');
        document.body.classList.add('rtl');
    } else {
        html.setAttribute('dir', 'ltr');
        document.body.classList.add('ltr');
    }
})();

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    const savedLanguageSwitchScroll = sessionStorage.getItem('cc-home-language-switch-scroll');
    if (savedLanguageSwitchScroll !== null && (window.location.pathname === '/' || /^\/en\/?$/.test(window.location.pathname))) {
        sessionStorage.removeItem('cc-home-language-switch-scroll');
        const scrollTop = Math.max(0, Number(savedLanguageSwitchScroll) || 0);
        requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, scrollTop)));
    }

    redirectLegacyLanguageUrl();
    updateLanguageSeoLinks();
    addFloatingWhatsApp();
    addBackToTopButton();
    upgradeCompactFooter();
    document.querySelectorAll('.current-year').forEach(year => { year.textContent = new Date().getFullYear(); });

    const guideVideo = document.querySelector('.guide-hero iframe');
    const guidePlaceholder = document.querySelector('.guide-video-placeholder');
    if (guideVideo && guidePlaceholder) {
        guideVideo.addEventListener('load', () => guidePlaceholder.classList.add('is-hidden'), { once: true });
        window.setTimeout(() => guidePlaceholder.classList.add('is-hidden'), 12000);
    }

    const equipmentVideos = document.querySelector('.equipment-bouldering-videos');
    const rentalContent = document.querySelector('#rental .tour-content');
    const equipmentInfo = document.querySelector('#rental .equipment-info');
    if (equipmentVideos && rentalContent && equipmentInfo) rentalContent.insertBefore(equipmentVideos, equipmentInfo);
    initEquipmentRentalBuilder();

    document.querySelectorAll('.gallery-item img').forEach(image => {
        image.addEventListener('click', () => {
            if (document.getElementById('gallery')) window.location.hash = 'gallery';
        }, true);
    });

    const quizLead = sessionStorage.getItem('climbingQuizLead');
    if (quizLead) {
        try {
            const lead = JSON.parse(quizLead);
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const message = document.getElementById('message');
            if (name && lead.name) name.value = lead.name;
            if (email && lead.email) email.value = lead.email;
            if (phone && lead.phone) phone.value = lead.phone;
        if (message && lead.interest) message.value = `Climbing safety quiz score: ${lead.score}/9. Follow-up requested: ${lead.interest}`;
            sessionStorage.removeItem('climbingQuizLead');
        } catch (error) {
            sessionStorage.removeItem('climbingQuizLead');
        }
    }
    // Set initial language and translate content
    setLanguage(currentLang);
    
    // Check for climber guide links when in English mode
    checkClimberGuideLinks();
    
    // Language switcher - simple buttons
    const langButtons = document.querySelectorAll('.lang-btn');
    
    if (langButtons.length > 0) {
        // Set active button based on current language
        langButtons.forEach(btn => {
            const btnLang = btn.getAttribute('data-lang');
            if (btnLang === currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Language button click
        langButtons.forEach(button => {
            button.addEventListener('click', () => {
                closeMobileMenu();
                const lang = button.getAttribute('data-lang');
                localStorage.setItem('preferred-language', lang);
                const isHomePage = window.location.pathname === '/' || window.location.pathname === '/index.html' || /^\/en\/?$/.test(window.location.pathname) || window.location.pathname === '/en/index.html';
                if (isHomePage) {
                    sessionStorage.setItem('cc-home-language-switch-scroll', String(window.scrollY));
                    window.location.assign(`${pagePathForLanguage(lang)}${window.location.search}`);
                    return;
                }
                window.location.assign(`${pagePathForLanguage(lang)}${window.location.hash}`);
            });
        });
    }
    
    // Contact form is now handled by Formspree
    // No need for JavaScript form handling
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    const isEnglishPage = document.documentElement.lang === 'en' || window.location.pathname.startsWith('/en/');
    const closeMobileMenu = () => {
        if (!hamburger) return;
        hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', isEnglishPage ? 'Open navigation menu' : 'פתיחת תפריט ניווט');
    };

    if (hamburger) {
        // A restored page can retain the old class state (notably on mobile
        // back/forward navigation). Always begin a new page with the menu closed.
        closeMobileMenu();
        if (navMenu && !navMenu.id) navMenu.id = 'site-navigation';
        hamburger.setAttribute('role', 'button');
        hamburger.setAttribute('tabindex', '0');
        if (navMenu) hamburger.setAttribute('aria-controls', navMenu.id);
        hamburger.setAttribute('aria-label', isEnglishPage ? 'Open navigation menu' : 'פתיחת תפריט ניווט');
        hamburger.setAttribute('aria-expanded', 'false');
    }
    document.querySelectorAll('button.carousel-btn').forEach(button => {
        if (!button.hasAttribute('aria-label')) {
            const previous = button.classList.contains('prev');
            button.setAttribute('aria-label', isEnglishPage
                ? (previous ? 'Previous slide' : 'Next slide')
                : (previous ? 'השקופית הקודמת' : 'השקופית הבאה'));
        }
    });
    document.querySelectorAll('button.lightbox-close').forEach(button => button.setAttribute('aria-label', isEnglishPage ? 'Close viewer' : 'סגירת התצוגה'));
    document.querySelectorAll('button.lightbox-prev').forEach(button => button.setAttribute('aria-label', isEnglishPage ? 'Previous image' : 'התמונה הקודמת'));
    document.querySelectorAll('button.lightbox-next').forEach(button => button.setAttribute('aria-label', isEnglishPage ? 'Next image' : 'התמונה הבאה'));
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            if (navMenu) navMenu.classList.toggle('active');
            const expanded = hamburger.classList.contains('active');
            hamburger.setAttribute('aria-expanded', String(expanded));
            hamburger.setAttribute('aria-label', expanded
                ? (isEnglishPage ? 'Close navigation menu' : 'סגירת תפריט ניווט')
                : (isEnglishPage ? 'Open navigation menu' : 'פתיחת תפריט ניווט'));
        });
        hamburger.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                hamburger.click();
            }
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // Close before navigating from any page link, including activity cards.
        document.querySelectorAll('a[href]').forEach(link => {
            link.addEventListener('click', closeMobileMenu, { capture: true });
        });

        window.addEventListener('pagehide', closeMobileMenu);
        window.addEventListener('scroll', closeMobileMenu, { passive: true });
    }
    
    // Smooth scrolling for anchor links
    // Hrefs can be rewritten after binding (e.g. "#gallery" -> "/#gallery"),
    // so resolve the link at click time and only intercept same-page anchors.
    document.querySelectorAll('a[href*="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const url = new URL(this.getAttribute('href'), window.location.href);
            const samePage = url.origin === window.location.origin
                && url.pathname.replace(/\/index(\.html)?$/, '/') === window.location.pathname.replace(/\/index(\.html)?$/, '/')
                && (url.search === '' || url.search === window.location.search);
            if (!samePage || url.hash.length < 2) return;
            const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.replaceState(null, '', url.hash);
        });
    });

    // Keep the shared logo and gallery navigation from inheriting a contact URL.
    document.querySelectorAll('.navbar .logo').forEach(logo => {
        logo.setAttribute('href', currentLang === 'en' ? '/en/' : '/');
        logo.addEventListener('click', function (e) {
            e.preventDefault();
            window.location.assign(currentLang === 'en' ? '/en/' : '/');
        });
    });

    document.querySelectorAll('.navbar a[href*="#gallery"]').forEach(galleryLink => {
                galleryLink.setAttribute('href', `${currentLang === 'en' ? '/en/' : '/'}#gallery`);
    });
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Testimonials Carousel
    initTestimonialsCarousel();
    initGoogleReviewsCarousel();
    
    // Lightbox
    initLightbox();

    // Interactive climbing-session pricing selector.
    initClimbingPricing();
    initBoulderingVideoCarousels();

    // Single-strip climbing-wall carousel on the climber guide page.
    const wallsCarousel = document.querySelector('[data-walls-carousel]');
    if (wallsCarousel) {
        const slides = [...wallsCarousel.querySelectorAll('.walls-carousel-slide')];
        const dots = [...wallsCarousel.querySelectorAll('.walls-carousel-dots button')];
        let wallsIndex = Math.max(0, slides.findIndex(slide => slide.classList.contains('active')));
        const renderWallsSlide = (index) => {
            if (!slides.length) return;
            wallsIndex = (index + slides.length) % slides.length;
            slides.forEach((slide, i) => slide.classList.toggle('active', i === wallsIndex));
            dots.forEach((dot, i) => dot.classList.toggle('active', i === wallsIndex));
        };
        wallsCarousel.querySelector('.walls-carousel-button.prev')?.addEventListener('click', () => renderWallsSlide(wallsIndex - 1));
        wallsCarousel.querySelector('.walls-carousel-button.next')?.addEventListener('click', () => renderWallsSlide(wallsIndex + 1));
        dots.forEach((dot, i) => dot.addEventListener('click', () => renderWallsSlide(i)));
        renderWallsSlide(wallsIndex);
    }

    // Handle guidebook order button clicks
    const guidebookButtons = document.querySelectorAll('a[href="#contact"][data-i18n="activity-guidebook-btn"]');
    guidebookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Scroll to contact form
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
                
                // Wait for scroll, then fill in the message
                setTimeout(() => {
                    const messageField = document.querySelector('#message');
                    if (messageField) {
                        const messages = {
                            'he': 'שלום, אני מעוניין/ת בהזמנת גייד בוק של קפריסין ואיסוף ציוד טיפוס דרכך. נשמח לפרטים נוספים.',
                            'en': 'Hello, I am interested in ordering the Cyprus climbing guidebook and picking up climbing gear from you. I would appreciate more details.',
                            'ru': 'Здравствуйте, я заинтересован в заказе путеводителя по скалолазанию на Кипре и получении снаряжения от вас. Буду рад дополнительной информации.',
                            'el': 'Γεια σας, ενδιαφέρομαι να παραγγείλω τον οδηγό αναρρίχησης της Κύπρου και να παραλάβω εξοπλισμό από εσάς. Θα εκτιμούσα περισσότερες λεπτομέρειες.'
                        };
                        messageField.value = messages[currentLang] || messages['he'];
                        messageField.focus();
                    }
                }, 1000);
            }
        });
    });
});

function initEquipmentRentalBuilder() {
    const rental = document.querySelector('#rental .tour-content');
    if (!rental || document.querySelector('[data-equipment-rental-builder]')) return;

    const isEnglish = currentLang === 'en';
    const couponRulesPromise = fetch(`/rental-coupons.json?v=${Date.now()}`, { cache: 'no-store' })
        .then(response => response.ok ? response.json() : { coupons: [] })
        .then(data => Array.isArray(data.coupons) ? data.coupons : [])
        .catch(() => []);
    const t = isEnglish ? {
        title: 'Build your equipment rental',
        from: 'Pickup date', to: 'Return date', items: 'Available equipment', qty: 'Quantity', size: 'size', availableSizes: 'Available sizes', selectedItems: 'Your selected equipment', selectedEmpty: 'Your selection will appear here.', confirmSizes: 'Confirm sizes', closePicker: 'Close', unavailable: 'Unavailable',
        deviceOptions: 'Choose a belay device', deviceTypes: ['ATC', 'Reverso', 'Smart', 'GriGri'],
        total: 'Estimated total', days: 'rental days', discount: 'Multi-day discount (10%)', quantityDiscount: 'Crash pad quantity discount', couponTitle: 'Apply a coupon',
        send: 'Continue to order', choose: 'Choose at least one item and both rental dates to continue.', invalidDates: 'The return date must be the same as or later than the pickup date.',
        names: ['Climbing rope', 'Climbing shoes', 'Harness', 'Chalk bag', 'Helmet', '12 quickdraws (set)', 'Belay device', 'Crash pad'],
        message: 'Hello, I would like to request this equipment rental:', dates: 'Dates',
        subtotal: 'Subtotal', estimate: 'Estimated total', coupon: 'Have a coupon code?', couponPlaceholder: 'Enter coupon code', applyCoupon: 'Apply', couponDiscount: 'Coupon discount', couponSuccess: percent => `Coupon applied: ${percent}% off your rental.`, couponInvalid: 'That coupon code is not valid.', continueWhatsApp: 'Continue to WhatsApp', skipCoupon: 'Continue without a coupon', couponApplied: 'Applied', note: 'Availability and final price will be confirmed with you.', hint: 'Choose dates and equipment to continue.', hintDates: 'Estimate shows one rental day until you choose dates.', hintItems: 'Choose at least one item to continue.', hintReady: 'Your request is ready to continue.'
    } : {
        title: 'בונים את הזמנת השכרת הציוד',
        from: 'תאריך איסוף', to: 'תאריך החזרה', items: 'הציוד הזמין', qty: 'כמות', size: 'מידה', availableSizes: 'מידות זמינות', selectedItems: 'הציוד שבחרתם', selectedEmpty: 'הבחירות שלכם יופיעו כאן.', confirmSizes: 'אישור מידות', closePicker: 'סגירה', unavailable: 'לא זמין',
        deviceOptions: 'בחירת מכשיר אבטחה', deviceTypes: ['ATC', 'Reverso', 'Smart', 'GriGri'],
        total: 'סה״כ משוער', days: 'ימי השכרה', discount: 'הנחת השכרה לכמה ימים (10%)', quantityDiscount: 'הנחה על כמות קראשפדים', couponTitle: 'הזנת קופון והמשך להזמנה',
        send: 'המשך להזמנה', choose: 'בחרו לפחות פריט אחד ואת שני תאריכי ההשכרה כדי להמשיך.', invalidDates: 'תאריך ההחזרה חייב להיות זהה לתאריך האיסוף או מאוחר ממנו.',
        names: ['חבל טיפוס', 'נעלי טיפוס', 'רתמה', 'שק מגנזיום', 'קסדה', 'סט של 12 ראנרים', 'מכשיר אבטחה', 'קראשפד'],
        message: 'שלום, אשמח להזמין את הציוד הבא:', dates: 'תאריכים',
        subtotal: 'סכום לפני הנחה', estimate: 'סה״כ משוער', coupon: 'יש לכם קוד קופון?', couponPlaceholder: 'הזינו קוד קופון', applyCoupon: 'מימוש קופון', couponDiscount: 'הנחת קופון', couponSuccess: percent => `הקופון הופעל: ${percent}% הנחה על ההשכרה.`, couponInvalid: 'קוד הקופון אינו תקף.', continueWhatsApp: 'המשך לוואטסאפ', skipCoupon: 'המשך בלי קופון', couponApplied: 'הקופון הופעל', note: 'הזמינות והמחיר הסופי יאושרו מולכם.', hint: 'בחרו תאריכים וציוד כדי להמשיך.', hintDates: 'המחיר מוצג לפי יום השכרה אחד עד לבחירת תאריכים.', hintItems: 'בחרו לפחות פריט אחד כדי להמשיך.', hintReady: 'ההזמנה מוכנה להמשך.'
    };
    const items = [
        { price: 10 }, { price: 7 }, { price: 5 }, { price: 2 }, { price: 3 },
        { price: 6 }, { price: 3 }, { price: 15, quantityDiscount: 5 }
    ];
    const sizeOptions = {
        1: { sizes: Array.from({ length: 14 }, (_, index) => String(index + 32)), available: new Set(['37', '39', '40', '41', '42']) },
        2: { sizes: ['Kids', 'XS', 'S', 'M', 'L'], available: new Set(['Kids', 'XS', 'S', 'M', 'L']) }
    };
    const sizeControls = (itemIndex, size) => {
        const config = sizeOptions[itemIndex];
        if (!config.available.has(size)) return `<button type="button" class="rental-size-option is-unavailable" disabled aria-label="${size}, ${t.unavailable}"><span class="rental-size-label">${size}</span><span class="rental-size-unavailable-mark" aria-hidden="true">×</span></button>`;
        const key = `${itemIndex}-${size}`;
        return `<div class="rental-size-option is-available"><span class="rental-size-label">${size}</span><div class="rental-size-quantity" role="group" aria-label="${t.qty}, ${t.size} ${size}"><button type="button" data-rental-size-minus="${key}" aria-label="${isEnglish ? 'Decrease' : 'הפחתת'} ${t.qty}, ${t.size} ${size}" disabled>−</button><input type="number" min="0" step="1" value="0" inputmode="numeric" data-rental-size-qty="${key}" data-rental-size-index="${itemIndex}" data-rental-size="${size}" aria-label="${t.qty}, ${t.size} ${size}"><button type="button" data-rental-size-plus="${key}" aria-label="${isEnglish ? 'Increase' : 'הוספת'} ${t.qty}, ${t.size} ${size}">+</button></div></div>`;
    };
    const itemControls = (item, index) => {
        const config = sizeOptions[index];
        if (index === 6) return `<div class="rental-quantity" role="group" aria-label="${t.qty}: ${t.names[index]}"><button type="button" class="rental-quantity-minus" data-rental-minus="6" aria-label="${isEnglish ? 'Decrease' : 'הפחתת'} ${t.names[index]}" disabled>−</button><input type="number" min="0" step="1" value="0" readonly data-rental-qty="6" aria-label="${t.qty}: ${t.names[index]}"><button type="button" class="rental-quantity-plus" data-rental-open-belay-picker aria-label="${isEnglish ? 'Choose a device' : 'בחירת מכשיר אבטחה'}">+</button></div>`;
        if (config) return `<div class="rental-quantity" role="group" aria-label="${t.qty}: ${t.names[index]}"><button type="button" class="rental-quantity-minus" data-rental-size-card-minus="${index}" aria-label="${isEnglish ? 'Remove one' : 'הסרת פריט אחד'}: ${t.names[index]}" disabled>−</button><input type="number" min="0" step="1" value="0" readonly data-rental-size-total="${index}" aria-label="${t.qty}: ${t.names[index]}"><button type="button" class="rental-quantity-plus" data-rental-open-size-picker="${index}" aria-label="${isEnglish ? 'Choose a size' : 'בחירת מידה'}: ${t.names[index]}">+</button></div>`;
        if (!config) return `<div class="rental-quantity" role="group" aria-label="${t.qty}: ${t.names[index]}"><button type="button" class="rental-quantity-minus" data-rental-minus="${index}" aria-label="${isEnglish ? 'Decrease' : 'הפחתת'} ${t.names[index]}" disabled>−</button><input type="number" min="0" step="1" value="0" inputmode="numeric" data-rental-qty="${index}" aria-label="${t.qty}: ${t.names[index]}"><button type="button" class="rental-quantity-plus" data-rental-plus="${index}" aria-label="${isEnglish ? 'Increase' : 'הוספת'} ${t.names[index]}">+</button></div>`;
    };
    // Keep the existing bouldering videos and guidebook cards, while removing the old fixed-price rental packages.
    rental.querySelectorAll('.equipment-package').forEach(card => {
        if (!card.closest('#guidebook, #bouldering-guidebook')) card.remove();
    });
    const builder = document.createElement('section');
    builder.className = 'rental-builder';
    builder.dataset.equipmentRentalBuilder = '';
    builder.innerHTML = `<header class="rental-builder-heading"><div class="rental-heading-copy"><h2>${t.title}</h2></div><svg class="rental-mountain-art" viewBox="0 0 400 150" aria-hidden="true"><path d="M0 132 73 55l33 35 54-72 56 67 35-34 76 81H0Z"/><path d="m132 49 28-31 25 30-20-8-14 9-9-8-10 8ZM230 92l21-41 18 23-15-5-8 9-7-4-9 18Z"/><path d="M320 125c16-17 25-35 29-54l9-4 5 18 16 5v35"/></svg></header>
        <div class="rental-dates"><label><span><i class="far fa-calendar-alt" aria-hidden="true"></i>${t.from}</span><input type="date" data-rental-start required aria-label="${t.from}"></label><label><span><i class="far fa-calendar-alt" aria-hidden="true"></i>${t.to}</span><input type="date" data-rental-end required aria-label="${t.to}"></label></div>
        <h3 class="rental-items-title"><i class="fas fa-mountain" aria-hidden="true"></i>${t.items}</h3><div class="rental-item-grid" dir="${isEnglish ? 'ltr' : 'rtl'}">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const item = items[i]; return `<article class="rental-item${sizeOptions[i] ? ' rental-item-with-sizes' : ''}" data-rental-card="${i}"><div class="rental-item-illustration rental-tone-${i % 4} rental-image-${i}" aria-hidden="true"></div><div class="rental-item-details"><h4>${t.names[i]}</h4>${itemControls(item, i)}</div></article>`; }).join('')}</div>
        ${Object.keys(sizeOptions).map(index => `<div class="rental-picker-overlay" data-rental-size-modal="${index}" hidden><section class="rental-picker-dialog" role="dialog" aria-modal="true" aria-labelledby="rental-size-title-${index}" tabindex="-1"><button type="button" class="rental-picker-close" data-rental-picker-close aria-label="${t.closePicker}">×</button><h3 id="rental-size-title-${index}">${t.names[index]}</h3><p>${t.availableSizes}</p><div class="rental-size-grid" role="group" aria-label="${t.availableSizes}: ${t.names[index]}">${sizeOptions[index].sizes.map(size => sizeControls(index, size)).join('')}</div><button type="button" class="rental-picker-confirm" data-rental-picker-confirm>${t.confirmSizes}</button></section></div>`).join('')}
        <div class="rental-picker-overlay" data-rental-belay-modal hidden><section class="rental-picker-dialog rental-belay-dialog" role="dialog" aria-modal="true" aria-labelledby="rental-belay-title" tabindex="-1"><button type="button" class="rental-picker-close" data-rental-picker-close aria-label="${t.closePicker}">×</button><h3 id="rental-belay-title">${t.deviceOptions}</h3><div class="rental-belay-options">${t.deviceTypes.map(type => `<button type="button" data-belay-add="${type}">${type}<i class="fas fa-plus" aria-hidden="true"></i></button>`).join('')}</div></section></div>
        <section class="rental-selected-items" data-rental-selected-items aria-live="polite" dir="${isEnglish ? 'ltr' : 'rtl'}"><h3>${t.selectedItems}</h3><p data-rental-empty>${t.selectedEmpty}</p><ul data-rental-selected-list></ul></section>
        <section class="rental-summary" aria-label="${t.total}" aria-live="polite"><div class="rental-summary-metric"><span class="rental-metric-icon"><i class="fas fa-calendar-check" aria-hidden="true"></i></span><span>${t.days}</span><strong data-rental-days>1</strong></div><div class="rental-summary-metric"><span class="rental-metric-icon"><i class="fas fa-tag" aria-hidden="true"></i></span><span>${t.subtotal}</span><strong data-rental-subtotal>€0</strong></div><div class="rental-summary-metric rental-discount-row" data-rental-quantity-discount-row hidden><span class="rental-metric-icon"><i class="fas fa-tags" aria-hidden="true"></i></span><span>${t.quantityDiscount}</span><strong data-rental-quantity-discount>−€0</strong></div><div class="rental-summary-metric rental-discount-row" data-rental-discount-row hidden><span class="rental-metric-icon"><i class="fas fa-percent" aria-hidden="true"></i></span><span>${t.discount}</span><strong data-rental-discount>−€0</strong></div><div class="rental-summary-metric rental-discount-row" data-rental-coupon-row hidden><span class="rental-metric-icon"><i class="fas fa-ticket-alt" aria-hidden="true"></i></span><span>${t.couponDiscount}</span><strong data-rental-coupon-discount>−€0</strong></div><div class="rental-summary-metric rental-total"><span class="rental-metric-icon"><i class="fas fa-wallet" aria-hidden="true"></i></span><span>${t.total}</span><strong data-rental-total>€0</strong></div><div class="rental-summary-action"><button type="button" class="rental-send"><span>${t.send}</span><i class="fas fa-arrow-left" aria-hidden="true"></i></button><dialog class="rental-coupon-dialog" data-rental-coupon-step aria-labelledby="rental-coupon-title"><button type="button" class="rental-coupon-close" data-rental-coupon-close aria-label="${t.closePicker}">×</button><h3 id="rental-coupon-title">${t.couponTitle}</h3><label class="rental-coupon-label" for="rental-coupon-code">${t.coupon}</label><div class="rental-coupon-form"><input id="rental-coupon-code" type="text" autocomplete="off" autocapitalize="characters" placeholder="${t.couponPlaceholder}" data-rental-coupon-input autofocus><button type="button" data-rental-apply-coupon>${t.applyCoupon}</button></div><p class="rental-coupon-status" data-rental-coupon-status role="status" aria-live="polite"></p><button type="button" class="rental-send" data-rental-whatsapp>${t.continueWhatsApp}<i class="fab fa-whatsapp" aria-hidden="true"></i></button><button type="button" class="rental-coupon-skip" data-rental-skip-coupon>${t.skipCoupon}</button></dialog><p class="rental-note" data-rental-hint>${t.hint}</p><p class="rental-note">${t.note}</p><p class="rental-validation" data-rental-validation role="alert" hidden></p></div></section>`;
    const oldVideos = rental.querySelector('.equipment-bouldering-videos');
    const selectionLayout = document.createElement('div');
    selectionLayout.className = 'rental-selection-layout';
    const itemGrid = builder.querySelector('.rental-item-grid');
    const selectedItems = builder.querySelector('[data-rental-selected-items]');
    itemGrid.before(selectionLayout);
    selectionLayout.append(selectedItems, itemGrid);
    rental.prepend(builder);
    if (oldVideos) builder.after(oldVideos);
    const pickerOverlays = [...builder.querySelectorAll('.rental-picker-overlay')];
    pickerOverlays.forEach(overlay => document.body.append(overlay));
    const start = builder.querySelector('[data-rental-start]');
    const end = builder.querySelector('[data-rental-end]');
    const selectedBelayDevices = [];
    const selectedSizesOrder = { 1: [], 2: [] };
    let couponApplied = null;
    let activePickerOpener = null;
    const openPicker = (overlay, opener) => {
        activePickerOpener = opener;
        overlay.hidden = false;
        document.body.classList.add('rental-picker-open');
        overlay.querySelector('[data-rental-picker-close]').focus();
    };
    const closePicker = overlay => {
        overlay.hidden = true;
        if (!pickerOverlays.some(candidate => !candidate.hidden)) document.body.classList.remove('rental-picker-open');
        if (activePickerOpener?.isConnected) activePickerOpener.focus();
        activePickerOpener = null;
    };
    builder.querySelectorAll('[data-rental-open-size-picker]').forEach(button => button.addEventListener('click', () => {
        openPicker(pickerOverlays.find(overlay => overlay.dataset.rentalSizeModal === button.dataset.rentalOpenSizePicker), button);
    }));
    builder.querySelector('[data-rental-open-belay-picker]').addEventListener('click', event => {
        openPicker(pickerOverlays.find(overlay => overlay.hasAttribute('data-rental-belay-modal')), event.currentTarget);
    });
    pickerOverlays.forEach(overlay => {
        overlay.querySelector('[data-rental-picker-close]').addEventListener('click', () => closePicker(overlay));
        overlay.querySelector('[data-rental-picker-confirm]')?.addEventListener('click', () => closePicker(overlay));
        overlay.addEventListener('click', event => { if (event.target === overlay) closePicker(overlay); });
        overlay.addEventListener('keydown', event => {
            if (event.key !== 'Tab') return;
            const focusable = [...overlay.querySelectorAll('button:not(:disabled), input:not(:disabled)')];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        });
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            const openOverlay = pickerOverlays.find(overlay => !overlay.hidden);
            if (openOverlay) closePicker(openOverlay);
        }
    });
    const syncSizeOrder = (index, size, count) => {
        const order = selectedSizesOrder[index];
        const currentCount = order.filter(value => value === size).length;
        if (count > currentCount) for (let n = currentCount; n < count; n++) order.push(size);
        else if (count < currentCount) {
            for (let n = currentCount; n > count; n--) order.splice(order.lastIndexOf(size), 1);
        }
    };
    const getSizeInputs = index => pickerOverlays.flatMap(overlay => [...overlay.querySelectorAll(`[data-rental-size-index="${index}"]`)]);
    const getItemQuantity = index => {
        if (index === 6) return selectedBelayDevices.length;
        if (sizeOptions[index]) return getSizeInputs(index).reduce((sum, input) => sum + Math.max(0, Math.floor(Number(input.value) || 0)), 0);
        return Math.max(0, Math.floor(Number(builder.querySelector(`[data-rental-qty="${index}"]`).value) || 0));
    };
    const money = value => `€${value.toFixed(2).replace(/\.00$/, '')}`;
    const today = new Date();
    const todayISO = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    start.min = todayISO;
    end.min = todayISO;
    function calculate() {
        const startDate = start.value ? new Date(`${start.value}T00:00:00`) : null;
        const endDate = end.value ? new Date(`${end.value}T00:00:00`) : null;
        const datesReversed = startDate && endDate && endDate < startDate;
        const days = datesReversed ? 0 : startDate && endDate ? Math.max(1, Math.ceil((endDate - startDate) / 86400000)) : 1;
        const quantities = items.map((_, i) => getItemQuantity(i));
        const subtotal = items.reduce((sum, item, i) => sum + item.price * quantities[i], 0) * days;
        const quantityDiscount = Math.max(0, (items[items.length - 1].quantityDiscount || 0) * (quantities[quantities.length - 1] >= 2 ? 1 : 0) * days);
        const discount = days > 1 ? (subtotal - quantityDiscount) * 0.1 : 0;
        const couponDiscount = couponApplied ? (subtotal - quantityDiscount - discount) * (couponApplied.percent / 100) : 0;
        const total = subtotal - quantityDiscount - discount - couponDiscount;
        builder.querySelector('[data-rental-days]').textContent = days || '—';
        builder.querySelector('[data-rental-subtotal]').textContent = money(subtotal);
        builder.querySelector('[data-rental-discount]').textContent = `−${money(discount)}`;
        builder.querySelector('[data-rental-quantity-discount]').textContent = `−${money(quantityDiscount)}`;
        builder.querySelector('[data-rental-coupon-discount]').textContent = `−${money(couponDiscount)}`;
        builder.querySelector('[data-rental-total]').textContent = money(total);
        builder.querySelector('[data-rental-quantity-discount-row]').hidden = !(quantityDiscount > 0);
        builder.querySelector('[data-rental-discount-row]').hidden = !(days > 1 && subtotal > 0);
        builder.querySelector('[data-rental-coupon-row]').hidden = !(couponDiscount > 0);
        builder.querySelector('[data-rental-validation]').textContent = datesReversed ? t.invalidDates : '';
        builder.querySelector('[data-rental-validation]').hidden = !datesReversed;
        const hasSelection = quantities.some(quantity => quantity > 0);
        builder.querySelector('[data-rental-hint]').textContent = datesReversed ? '' : (!start.value || !end.value) ? t.hintDates : !hasSelection ? t.hintItems : t.hintReady;
        end.min = start.value || todayISO;
        items.forEach((_, i) => {
            const quantity = quantities[i];
            builder.querySelector(`[data-rental-card="${i}"]`).classList.toggle('is-selected', quantity > 0);
            if (!sizeOptions[i]) {
                builder.querySelector(`[data-rental-minus="${i}"]`).disabled = quantity === 0;
                if (i === 6) builder.querySelector('[data-rental-qty="6"]').value = quantity;
            } else {
                builder.querySelector(`[data-rental-size-total="${i}"]`).value = quantity;
                builder.querySelector(`[data-rental-size-card-minus="${i}"]`).disabled = quantity === 0;
            }
        });
        pickerOverlays.forEach(overlay => overlay.querySelectorAll('[data-rental-size-qty]').forEach(input => {
            const count = Math.max(0, Math.floor(Number(input.value) || 0));
            const key = `${input.dataset.rentalSizeIndex}-${input.dataset.rentalSize}`;
            overlay.querySelector(`[data-rental-size-minus="${key}"]`).disabled = count === 0;
        }));
        const selectedRows = items.flatMap((_, i) => {
            if (sizeOptions[i]) return getSizeInputs(i).map(input => {
                const quantity = Math.max(0, Math.floor(Number(input.value) || 0));
                return quantity ? `${quantity} × ${t.names[i]} (${t.size} ${input.dataset.rentalSize})` : '';
            });
            if (i === 6) return [...selectedBelayDevices.reduce((counts, type) => counts.set(type, (counts.get(type) || 0) + 1), new Map())]
                .map(([type, quantity]) => `${quantity} × ${t.names[i]} (${type})`);
            const quantity = quantities[i];
            return quantity ? [`${quantity} × ${t.names[i]}`] : [];
        }).filter(Boolean);
        const selectedList = builder.querySelector('[data-rental-selected-list]');
        selectedList.replaceChildren(...selectedRows.map(row => {
            const li = document.createElement('li');
            li.textContent = row;
            return li;
        }));
        builder.querySelector('[data-rental-empty]').hidden = selectedRows.length > 0;
        return { days, subtotal, discount, quantityDiscount, couponDiscount, total };
    }
    builder.addEventListener('input', calculate);
    builder.querySelectorAll('[data-rental-qty]').forEach(input => input.addEventListener('change', () => {
        input.value = String(Math.max(0, Math.floor(Number(input.value) || 0)));
        calculate();
    }));
    pickerOverlays.forEach(overlay => overlay.querySelectorAll('[data-rental-size-qty]').forEach(input => input.addEventListener('change', () => {
        input.value = String(Math.max(0, Math.floor(Number(input.value) || 0)));
        syncSizeOrder(input.dataset.rentalSizeIndex, input.dataset.rentalSize, Number(input.value));
        calculate();
    })));
    builder.querySelectorAll('[data-rental-plus]').forEach(button => button.addEventListener('click', () => {
        const input = builder.querySelector(`[data-rental-qty="${button.dataset.rentalPlus}"]`);
        input.value = String(Math.max(0, Math.floor(Number(input.value) || 0) + 1));
        input.dispatchEvent(new Event('input', { bubbles: true }));
    }));
    builder.querySelectorAll('[data-rental-minus]').forEach(button => button.addEventListener('click', () => {
        if (button.dataset.rentalMinus === '6') {
            selectedBelayDevices.pop();
            calculate();
            return;
        }
        const input = builder.querySelector(`[data-rental-qty="${button.dataset.rentalMinus}"]`);
        input.value = String(Math.max(0, Math.floor(Number(input.value) || 0) - 1));
        input.dispatchEvent(new Event('input', { bubbles: true }));
    }));
    builder.querySelectorAll('[data-rental-size-card-minus]').forEach(button => button.addEventListener('click', () => {
        const index = button.dataset.rentalSizeCardMinus;
        const size = selectedSizesOrder[index].pop();
        if (!size) return;
        const input = getSizeInputs(index).find(candidate => candidate.dataset.rentalSize === size);
        input.value = String(Math.max(0, Number(input.value) - 1));
        calculate();
    }));
    pickerOverlays.forEach(overlay => overlay.querySelectorAll('[data-rental-size-plus], [data-rental-size-minus]').forEach(button => button.addEventListener('click', () => {
        const key = button.dataset.rentalSizePlus || button.dataset.rentalSizeMinus;
        const input = overlay.querySelector(`[data-rental-size-qty="${key}"]`);
        const delta = button.dataset.rentalSizePlus ? 1 : -1;
        input.value = String(Math.max(0, Math.floor(Number(input.value) || 0) + delta));
        syncSizeOrder(input.dataset.rentalSizeIndex, input.dataset.rentalSize, Number(input.value));
        calculate();
    })));
    pickerOverlays.forEach(overlay => overlay.querySelectorAll('[data-belay-add]').forEach(button => button.addEventListener('click', () => {
        selectedBelayDevices.push(button.dataset.belayAdd);
        calculate();
        closePicker(button.closest('.rental-picker-overlay'));
    })));
    const sendRentalToWhatsApp = () => {
        const { days, subtotal, discount, quantityDiscount, couponDiscount, total } = calculate();
        const validation = builder.querySelector('[data-rental-validation]');
        const hasSelection = items.some((_, i) => getItemQuantity(i) > 0);
        const datesReversed = start.value && end.value && new Date(`${end.value}T00:00:00`) < new Date(`${start.value}T00:00:00`);
        if (datesReversed || !hasSelection || !start.value || !end.value || !days) {
            validation.textContent = datesReversed ? t.invalidDates : t.choose;
            validation.hidden = false;
            builder.querySelector('[data-rental-coupon-step]').close();
            builder.querySelector('.rental-send').hidden = false;
            if (!start.value) start.focus(); else if (!end.value) end.focus();
            return;
        }
        const selected = items.flatMap((_, i) => {
            if (sizeOptions[i]) return getSizeInputs(i).map(input => {
                const quantity = Math.max(0, Math.floor(Number(input.value) || 0));
                return quantity ? `${quantity} × ${t.names[i]} (${t.size} ${input.dataset.rentalSize})` : '';
            });
            if (i === 6) return selectedBelayDevices.length
                ? [...selectedBelayDevices.reduce((counts, type) => counts.set(type, (counts.get(type) || 0) + 1), new Map())].map(([type, quantity]) => `${quantity} × ${t.names[i]} (${type})`)
                : [];
            const quantity = getItemQuantity(i);
            return quantity ? [`${quantity} × ${t.names[i]}`] : [];
        }).filter(Boolean);
        validation.hidden = true;
        validation.textContent = '';
        const lines = [t.message, ...selected, `${t.dates}: ${start.value} – ${end.value} (${days} ${t.days})`, `${t.subtotal}: ${money(subtotal)}`];
        if (quantityDiscount) lines.push(`${t.quantityDiscount}: −${money(quantityDiscount)}`);
        if (discount) lines.push(`${t.discount}: −${money(discount)}`);
        if (couponApplied) lines.push(`${t.couponDiscount} (${couponApplied.code}, ${couponApplied.percent}%): −${money(couponDiscount)}`);
        lines.push(`${t.estimate}: ${money(total)}`);
        window.open(`https://wa.me/972504443328?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
        return true;
    };
    builder.querySelector('.rental-send').addEventListener('click', () => {
        calculate();
        const validation = builder.querySelector('[data-rental-validation]');
        const hasSelection = items.some((_, i) => getItemQuantity(i) > 0);
        if (start.value && end.value && new Date(`${end.value}T00:00:00`) < new Date(`${start.value}T00:00:00`)) {
            validation.textContent = t.invalidDates;
            validation.hidden = false;
            end.focus();
            return;
        }
        if (!hasSelection || !start.value || !end.value) {
            validation.textContent = t.choose;
            validation.hidden = false;
            if (!start.value) start.focus(); else if (!end.value) end.focus();
            return;
        }
        validation.hidden = true;
        validation.textContent = '';
        const couponDialog = builder.querySelector('[data-rental-coupon-step]');
        if (!couponDialog.open) couponDialog.showModal();
        builder.querySelector('[data-rental-coupon-input]').focus();
    });
    const applyRentalCoupon = async () => {
        const input = builder.querySelector('[data-rental-coupon-input]');
        const code = input.value.trim().toLowerCase();
        const coupon = (await couponRulesPromise).find(item => item.active !== false && String(item.code || '').trim().toLowerCase() === code && Number(item.percent) > 0 && Number(item.percent) <= 100);
        couponApplied = coupon ? { code: String(coupon.code).trim(), percent: Number(coupon.percent) } : null;
        const status = builder.querySelector('[data-rental-coupon-status]');
        status.textContent = couponApplied ? t.couponSuccess(couponApplied.percent) : t.couponInvalid;
        status.classList.toggle('is-success', Boolean(couponApplied));
        status.classList.toggle('is-error', !couponApplied);
        calculate();
    };
    builder.querySelector('[data-rental-apply-coupon]').addEventListener('click', applyRentalCoupon);
    builder.querySelector('[data-rental-coupon-input]').addEventListener('keydown', event => {
        if (event.key === 'Enter') { event.preventDefault(); applyRentalCoupon(); }
    });
    builder.querySelector('[data-rental-coupon-input]').addEventListener('input', () => {
        if (!couponApplied) return;
        couponApplied = null;
        const status = builder.querySelector('[data-rental-coupon-status]');
        status.textContent = '';
        status.classList.remove('is-success', 'is-error');
        calculate();
    });
    const couponDialog = builder.querySelector('[data-rental-coupon-step]');
    couponDialog.querySelector('[data-rental-coupon-close]').addEventListener('click', () => couponDialog.close());
    couponDialog.addEventListener('close', () => builder.querySelector('.rental-send').focus());
    builder.querySelector('[data-rental-whatsapp]').addEventListener('click', () => { if (sendRentalToWhatsApp()) couponDialog.close(); });
    builder.querySelector('[data-rental-skip-coupon]').addEventListener('click', () => {
        couponApplied = null;
        calculate();
        if (sendRentalToWhatsApp()) couponDialog.close();
    });
    calculate();
}

function initClimbingPricing() {
    const pricing = document.querySelector('[data-climbing-pricing]');
    if (!pricing) return;

    const options = pricing.querySelectorAll('[data-pricing-option]');
    const value = pricing.querySelector('[data-pricing-value]');
    const currency = pricing.querySelector('[data-pricing-currency]');
    const from = pricing.querySelector('[data-pricing-from]');
    const perParticipant = pricing.querySelector('[data-pricing-per]');
    const states = {
        group: { value: '300', currency: true, from: true, perParticipant: true },
        couple: { value: '250', currency: true, from: true, perParticipant: true },
        larger: { translationKey: 'pricing-desc-larger', currency: false, from: false, perParticipant: false }
    };

    function renderPricing(state) {
        const selected = states[state];
        options.forEach(option => {
            const isActive = option.dataset.pricingOption === state;
            option.classList.toggle('is-active', isActive);
            option.setAttribute('aria-selected', String(isActive));
        });
        value.textContent = selected.translationKey
            ? translations[document.documentElement.lang]?.[selected.translationKey] ?? translations.en[selected.translationKey]
            : selected.value;
        currency.hidden = !selected.currency;
        if (from) from.hidden = !selected.from;
        if (perParticipant) perParticipant.hidden = !selected.perParticipant;
    }

    options.forEach(option => {
        option.addEventListener('click', () => renderPricing(option.dataset.pricingOption));
    });
    renderPricing('couple');
}

function initGoogleReviewsCarousel() {
    document.querySelectorAll('[data-google-reviews-carousel]').forEach((carousel) => {
        const track = carousel.querySelector('.google-reviews-track');
        const cards = [...carousel.querySelectorAll('.google-review-card')];
        const dotsContainer = carousel.querySelector('.google-reviews-dots');
        if (!track || cards.length < 2 || !dotsContainer) return;
        let index = 0;
        let dots = [];

        function visibleCards() {
            return window.matchMedia('(max-width: 560px)').matches ? 1 : 2;
        }
        function buildDots() {
            const positions = Math.max(1, cards.length - visibleCards() + 1);
            dotsContainer.replaceChildren();
            for (let position = 0; position < positions; position += 1) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = `google-reviews-dot${position === index ? ' is-active' : ''}`;
                dot.setAttribute('aria-label', `${document.documentElement.lang === 'en' ? 'Show review' : 'הצגת ביקורת'} ${position + 1}`);
                dot.addEventListener('click', () => goTo(position));
                dotsContainer.appendChild(dot);
            }
            dots = [...dotsContainer.children];
        }
        function goTo(nextIndex) {
            const maxIndex = Math.max(0, cards.length - visibleCards());
            index = Math.min(Math.max(nextIndex, 0), maxIndex);
            const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
            track.style.transform = `translate3d(${-index * (cards[0].getBoundingClientRect().width + gap)}px, 0, 0)`;
            cards.forEach((card, i) => card.classList.toggle('is-active', i === index));
            dots.forEach((dot, i) => dot.classList.toggle('is-active', i === Math.min(index, dots.length - 1)));
        }
        carousel.querySelector('.google-reviews-arrow.prev')?.addEventListener('click', () => goTo(index - 1));
        carousel.querySelector('.google-reviews-arrow.next')?.addEventListener('click', () => goTo(index + 1));
        window.addEventListener('resize', () => { buildDots(); goTo(index); });
        buildDots();
        goTo(0);
    });
}

function initBoulderingVideoCarousels() {
    document.querySelectorAll('.bouldering-video-carousel').forEach(carousel => {
        const slides = [...carousel.querySelectorAll('.bouldering-video-slide')];
        const dots = [...carousel.querySelectorAll('.bouldering-video-dots button')];
        const buttons = [...carousel.querySelectorAll('[data-bouldering-direction]')];
        if (slides.length < 2) return;

        let current = 0;
        const render = index => {
            current = (index + slides.length) % slides.length;
            slides.forEach((slide, slideIndex) => slide.classList.toggle('is-active', slideIndex === current));
            dots.forEach((dot, dotIndex) => {
                const active = dotIndex === current;
                dot.classList.toggle('is-active', active);
                dot.setAttribute('aria-selected', String(active));
            });
        };

        buttons.forEach(button => button.addEventListener('click', () => {
            render(current + Number(button.dataset.boulderingDirection));
        }));
        dots.forEach((dot, dotIndex) => dot.addEventListener('click', () => render(dotIndex)));
        render(0);
    });
}

// Lightweight fallback controls for carousels on pages without the guide's inline script.
if (typeof window.changeSlide !== 'function') {
    window.changeSlide = function(btn, direction, event) {
        if (event) event.stopPropagation();
        const carousel = btn.closest('.image-carousel');
        if (!carousel) return;
        const images = [...carousel.querySelectorAll('.carousel-image')];
        const dots = [...carousel.querySelectorAll('.carousel-dot')];
        const current = images.findIndex(image => image.classList.contains('active'));
        if (!images.length || current < 0) return;
        const next = (current + direction + images.length) % images.length;
        images.forEach((image, index) => image.classList.toggle('active', index === next));
        dots.forEach((dot, index) => dot.classList.toggle('active', index === next));
    };
}

if (typeof window.currentSlide !== 'function') {
    window.currentSlide = function(dot, index, event) {
        if (event) event.stopPropagation();
        const carousel = dot.closest('.image-carousel');
        if (!carousel) return;
        const images = [...carousel.querySelectorAll('.carousel-image')];
        const dots = [...carousel.querySelectorAll('.carousel-dot')];
        images.forEach((image, imageIndex) => image.classList.toggle('active', imageIndex === index));
        dots.forEach((item, dotIndex) => item.classList.toggle('active', dotIndex === index));
    };
}

// Set language function
function setLanguage(lang) {
    currentLang = lang;
    
    // Update HTML lang and dir attributes
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    
    // Set text direction (RTL for Hebrew, LTR for others)
    if (lang === 'he') {
        html.setAttribute('dir', 'rtl');
        document.body.classList.add('rtl');
        document.body.classList.remove('ltr');
    } else {
        html.setAttribute('dir', 'ltr');
        document.body.classList.add('ltr');
        document.body.classList.remove('rtl');
    }
    
    // Update all translatable elements
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(element => {
        const key = element.getAttribute('data-i18n-html');
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.setAttribute('placeholder', translations[lang][key]);
        }
    });

    const guideContent = document.querySelector('.guide-content');
    if (guideContent) {
        guideContent.querySelectorAll('[data-auto-hidden-en]').forEach(element => {
            element.hidden = false;
            element.removeAttribute('data-auto-hidden-en');
        });

        if (lang === 'en') {
            const walker = document.createTreeWalker(guideContent, NodeFilter.SHOW_TEXT);
            const textNodes = [];
            let node;
            while ((node = walker.nextNode())) textNodes.push(node);
            textNodes.forEach(textNode => {
                if (!/[א-ת]/.test(textNode.nodeValue || '')) return;
                const element = textNode.parentElement?.closest('p, h1, h2, h3, h4, h5, a, button, li, label, span, div');
                const key = element?.getAttribute('data-i18n') || element?.getAttribute('data-i18n-html');
                const hasTranslation = key && translations[lang] && translations[lang][key];
                if (element && !hasTranslation) {
                    element.hidden = true;
                    element.setAttribute('data-auto-hidden-en', 'true');
                }
            });
        }
    }

    document.querySelectorAll('[data-hide-in-en]').forEach(element => {
        element.hidden = lang === 'en';
    });
    
    // Update displayed language code
    const langCodes = { 'he': 'HE', 'en': 'EN', 'ru': 'RU', 'el': 'EL' };
    const currentLangElement = document.querySelector('.current-lang');
    if (currentLangElement) {
        currentLangElement.textContent = langCodes[lang];
    }
    
    // Update active option state
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        if (option.getAttribute('data-lang') === lang) {
            option.classList.add('active');
        }
    });
    
    // Save language preference
    localStorage.setItem('preferred-language', lang);
    
    // Re-check climber guide links when language changes
    checkClimberGuideLinks();
}

// Check and handle climber guide links when in English mode
function checkClimberGuideLinks() {
    document.querySelectorAll('[data-quiz-link]').forEach(link => {
        link.setAttribute('href', currentLang === 'en' ? '/en/safety-quiz' : '/safety-quiz');
    });
}

// Testimonials Carousel Function
function initTestimonialsCarousel() {
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    if (!cards.length) return;
    
    let currentIndex = 0;
    
    // Create dots
    cards.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', `${document.documentElement.lang === 'en' ? 'Show testimonial' : 'הצגת המלצה'} ${index + 1}`);
        dot.setAttribute('aria-pressed', String(index === 0));
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.carousel-dot');
    
    function showSlide(index) {
        cards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        cards[index].classList.add('active');
        dots[index].classList.add('active');
        dots.forEach((dot, dotIndex) => dot.setAttribute('aria-pressed', String(dotIndex === index)));
    }

    function goToSlide(index) {
        currentIndex = index;
        showSlide(currentIndex);
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % cards.length;
        showSlide(currentIndex);
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        showSlide(currentIndex);
    }
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Auto-advance carousel every 5 seconds
    setInterval(nextSlide, 5000);
}

// Lightbox functionality
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-image');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    const counter = document.querySelector('.lightbox-counter');
    
    let currentImageIndex = 0;
    const images = Array.from(galleryItems);
    
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function updateLightboxImage() {
        if (images[currentImageIndex]) {
            lightboxImg.src = images[currentImageIndex].src;
            lightboxImg.alt = images[currentImageIndex].alt || (document.documentElement.lang === 'en' ? 'Rock climbing in Cyprus' : 'טיפוס צוקים בקפריסין');
            counter.textContent = `${currentImageIndex + 1} / ${images.length}`;
        }
    }
    
    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
    }
    
    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }
    
    // Event listeners
    galleryItems.forEach((img, index) => {
        img.addEventListener('click', () => openLightbox(index));
    });
    
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextBtn) nextBtn.addEventListener('click', nextImage);
    if (prevBtn) prevBtn.addEventListener('click', prevImage);
    
    // Close on background click
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });
}

// Video Modal Functions
function openVideoModal(videoSrc) {
    const videoModal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    
    if (videoModal && modalVideo) {
        modalVideo.src = videoSrc;
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        modalVideo.play();
    }
}

function closeVideoModal() {
    const videoModal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    
    if (videoModal && modalVideo) {
        videoModal.classList.remove('active');
        document.body.style.overflow = '';
        modalVideo.pause();
        modalVideo.currentTime = 0;
    }
}

// Close video modal on background click
document.addEventListener('DOMContentLoaded', () => {
    const videoModal = document.getElementById('videoModal');
    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
    }
    
    // Keyboard navigation for video modal
    document.addEventListener('keydown', (e) => {
        if (videoModal && videoModal.classList.contains('active')) {
            if (e.key === 'Escape') closeVideoModal();
        }
    });

    // Video autoplay on hover
    const videoContainer = document.querySelector('.video-container-full');
    const videoIframe = document.getElementById('videoIframe');
    
    
    if (videoContainer && videoIframe) {
        videoContainer.addEventListener('mouseenter', () => {
            // Send play command to YouTube iframe
            videoIframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
        });
        
        videoContainer.addEventListener('mouseleave', () => {
            // Send pause command to YouTube iframe
            videoIframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
        });

        // Start the muted homepage film when it reaches the viewport.
        const playWhenVisible = new IntersectionObserver((entries, observer) => {
            if (entries.some(entry => entry.isIntersecting)) {
                videoIframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
                observer.disconnect();
            }
        }, { threshold: 0.55 });
        playWhenVisible.observe(videoContainer);
    }

    // Auto-fill contact form message based on source
    function applyContactInterestFromUrl() {
        const requested = new URLSearchParams(window.location.search).get('interest');
        const labels = { 'climbing-day': 'יום טיפוס', course: 'קורס הובלה', 'lead-course': 'קורס הובלה', rappelling: 'יום טיפוס', equipment: 'השכרת ציוד' };
        const interest = labels[requested] || requested;
        if (!interest) return;
        const options = document.querySelectorAll('#contact .interest-option');
        const selected = [...options].find(option => option.dataset.interest === interest);
        if (!selected) return;
        options.forEach(option => option.classList.toggle('is-selected', option === selected));
        const hidden = document.getElementById('interest');
        if (hidden) hidden.value = selected.dataset.interest;
    }

    applyContactInterestFromUrl();

    function prefillContactMessage() {
        const urlParams = new URLSearchParams(window.location.search);
        const equipmentType = urlParams.get('equipment');
        const tourType = urlParams.get('tour');
        const activityType = urlParams.get('activity');
        
        const messageField = document.getElementById('message');
        
        if (messageField && (equipmentType || tourType || activityType)) {
            let prefillText = currentLang === 'en' ? 'Hello, I am interested in climbing in Cyprus.' : 'היי, אני מעוניין/ת בחוויית טיפוס בקפריסין.';
            
            if (equipmentType) {
                prefillText = currentLang === 'en'
                    ? `Hello, I am interested in renting ${equipmentType}. Please send me more information.`
                    : `שלום, אני מעוניין/ת בהשכרת ${equipmentType}. אשמח לקבל פרטים נוספים.`;
            } else if (tourType) {
                prefillText = currentLang === 'en' ? `Hello, I am interested in the ${tourType} tour. Please send me more information.` : `שלום, אני מעוניין/ת בטיול ${tourType}. אשמח לקבל פרטים נוספים.`;
            } else if (activityType) {
                prefillText = currentLang === 'en' ? `Hello, I am interested in ${activityType}. Please send me more information.` : `שלום, אני מעוניין/ת ב${activityType}. אשמח לקבל פרטים נוספים.`;
            }
            
            if (prefillText) {
                messageField.value = prefillText;
                // Scroll to contact form
                setTimeout(() => {
                    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }
    
    // Run on page load
    prefillContactMessage();
    
    // Handle equipment order buttons
    document.querySelectorAll('.equipment-order-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const equipmentType = this.getAttribute('data-equipment-type');
            if (!equipmentType) return;
            e.preventDefault();
            window.location.href = `${currentLang === 'en' ? '/en/' : '/'}?interest=equipment&equipment=${encodeURIComponent(equipmentType)}#contact`;
        });
    });
    
    // Handle activity booking buttons
    document.querySelectorAll('.activity-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.includes('#contact') && !new URL(href, window.location.href).searchParams.has('activity')) {
                e.preventDefault();
                const activityCard = this.closest('.activity-card');
                const activityTitle = activityCard ? activityCard.querySelector('h3').textContent : '';
                const interest = this.dataset.contactInterest || (/סנפלינג|rappel/i.test(activityTitle) ? 'rappelling' : 'climbing-day');
                window.location.href = `${currentLang === 'en' ? '/en/' : '/'}?interest=${interest}&activity=${encodeURIComponent(activityTitle)}#contact`;
            }
        });
    });
    
    // Handle tour booking buttons
    document.querySelectorAll('.tour-book-btn, .cta-button, .book-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.includes('#contact')) {
                e.preventDefault();
                const tourTitle = document.querySelector('.tour-hero h1')?.textContent || 
                                document.querySelector('h1')?.textContent || '';
                const page = window.location.pathname.toLowerCase();
                const interest = this.dataset.contactInterest || (/course|syllabus|sylabus/.test(page) ? 'course' : /equipment/.test(page) ? 'equipment' : 'climbing-day');
                window.location.href = `${currentLang === 'en' ? '/en/' : '/'}?interest=${interest}&tour=${encodeURIComponent(tourTitle)}#contact`;
            }
        });
    });
});
