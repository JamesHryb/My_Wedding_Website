// ============================================
// CONTACT DETAILS: set these once and they appear everywhere on the site
// (Cragwood booking box, FAQ, footer, RSVP error message).
// Anything left blank stays hidden.
// ============================================
const CONTACT = {
    email: 'jakanksha.wedding@gmail.com',   // e.g. 'jamesandakanksha2027@gmail.com'
    phone: ''    // optional, e.g. '07700 900000'
};

document.addEventListener('DOMContentLoaded', function () {
    initContactDetails();
    initCountdown();
    initSmoothScroll();
    initStickyNav();
    initScrollAnimations();
    initMobileMenu();
    initFAQ();
    initFormHandling();
    initRoomsRemaining();
});

// ============================================
// Cragwood rooms remaining
// The number itself lives in index.html (#cragwood-rooms) so it can be
// updated in one place; this just fixes the wording ("1 room", "Fully booked").
// ============================================
function initRoomsRemaining() {
    const countEl = document.getElementById('cragwood-rooms');
    const labelEl = document.getElementById('cragwood-rooms-label');
    if (!countEl || !labelEl) return;

    const rooms = parseInt(countEl.textContent, 10);
    if (isNaN(rooms)) return;

    if (rooms <= 0) {
        countEl.parentElement.classList.add('sold-out');
        countEl.textContent = 'Fully booked';
        labelEl.textContent = 'for the wedding night. Please see the options below';
    } else {
        labelEl.textContent = (rooms === 1 ? 'room' : 'rooms') + ' remaining for the wedding night';
    }
}

// ============================================
// Contact details
// <span data-contact="email"> is filled with a mailto link (or "phone" → tel link).
// Elements with data-contact-if="email phone" are only shown if at least one
// of the listed details is set.
// ============================================
function initContactDetails() {
    document.querySelectorAll('[data-contact]').forEach(el => {
        const type  = el.dataset.contact;
        const value = (CONTACT[type] || '').trim();
        if (!value) return;

        const link = document.createElement('a');
        link.className   = 'text-link';
        link.textContent = value;
        link.href = type === 'email'
            ? 'mailto:' + value
            : 'tel:' + value.replace(/[^\d+]/g, '');
        el.replaceChildren(link);
    });

    document.querySelectorAll('[data-contact-if]').forEach(el => {
        const types = el.dataset.contactIf.split(/\s+/);
        el.hidden = !types.some(t => (CONTACT[t] || '').trim());
    });
}

// ============================================
// Countdown Timer
// ============================================

// Ceremony start, in BST (UTC+1).
const WEDDING_DATE = '2027-08-21T13:30:00+01:00';

function initCountdown() {
    const weddingDate = new Date(WEDDING_DATE).getTime();
    const countdownEl = document.querySelector('.countdown');

    const daysEl    = document.getElementById('days');
    const hoursEl   = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    let interval;

    function update() {
        const distance = weddingDate - Date.now();

        if (distance <= 0) {
            clearInterval(interval);
            if (countdownEl) {
                countdownEl.innerHTML = '<p class="countdown-done">Today&rsquo;s the day!</p>';
            }
            return;
        }

        if (daysEl)    daysEl.textContent    = String(Math.floor(distance / 86400000)).padStart(3, '0');
        if (hoursEl)   hoursEl.textContent   = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, '0');
    }

    update();
    interval = setInterval(update, 1000);
}

// ============================================
// Smooth Scroll
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.getElementById(decodeURIComponent(targetId.slice(1)));
            if (!target) return;

            e.preventDefault();

            const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
            window.scrollTo({
                top: target.offsetTop - navHeight,
                behavior: 'smooth'
            });
        });
    });
}

// ============================================
// Sticky Nav
// ============================================
function initStickyNav() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', function () {
        navbar.classList.toggle('scrolled', window.scrollY > 80);
    }, { passive: true });
}

// ============================================
// Scroll Animations
// ============================================
function initScrollAnimations() {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.scroll-fade').forEach(el => observer.observe(el));
}

// ============================================
// Mobile Menu
// ============================================
function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const menu   = document.getElementById('nav-mobile');
    if (!toggle || !menu) return;

    function openMenu() {
        menu.classList.add('open');
        toggle.classList.add('active');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Close navigation menu');
    }

    function closeMenu() {
        menu.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation menu');
    }

    toggle.addEventListener('click', function () {
        menu.classList.contains('open') ? closeMenu() : openMenu();
    });

    // Close on link click
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

    // Close on outside click
    document.addEventListener('click', function (e) {
        if (!toggle.contains(e.target) && !menu.contains(e.target)) {
            closeMenu();
        }
    });
}

// ============================================
// FAQ Accordion
// ============================================
function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function () {
            const answer     = this.parentElement.querySelector('.faq-answer');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Close all others
            document.querySelectorAll('.faq-question').forEach(q => {
                if (q !== this) {
                    q.setAttribute('aria-expanded', 'false');
                    q.parentElement.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Toggle current
            this.setAttribute('aria-expanded', String(!isExpanded));
            answer.style.maxHeight = isExpanded ? null : answer.scrollHeight + 'px';
        });
    });
}

// ============================================
// RSVP Form — Formspree AJAX submission
// ============================================
function initFormHandling() {
    const form             = document.getElementById('rsvp-form');
    const formMessage      = document.getElementById('form-message');
    const attendanceSelect = document.getElementById('attendance');
    const guestCountInput  = document.getElementById('guest-count');

    if (!form) return;

    // Disable guest count when declining
    if (attendanceSelect && guestCountInput) {
        attendanceSelect.addEventListener('change', function () {
            const attending = this.value === 'yes';
            guestCountInput.disabled = !attending;
            if (!attending) guestCountInput.value = '';
        });
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const name       = document.getElementById('guest-name')?.value.trim();
        const email      = document.getElementById('email')?.value.trim();
        const attendance = attendanceSelect?.value;

        if (!name) {
            showMessage('Please enter your name.', 'error');
            return;
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        if (!attendance) {
            showMessage('Please let us know if you can attend.', 'error');
            return;
        }
        if (attendance === 'yes' && !(Number(guestCountInput?.value) >= 1)) {
            showMessage('Please enter the number of people in your party.', 'error');
            return;
        }

        const submitBtn = form.querySelector('.btn-submit');
        if (submitBtn) submitBtn.disabled = true;
        showMessage('Sending your RSVP…', 'success');

        try {
            const response = await fetch(form.action, {
                method:  'POST',
                body:    new FormData(form),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                showMessage(
                    attendance === 'yes'
                        ? 'Thank you! We look forward to celebrating with you.'
                        : 'Thank you for letting us know. You will be missed!',
                    'success'
                );
                form.reset();
                if (guestCountInput) guestCountInput.disabled = false;
            } else {
                showMessage('Something went wrong. Please try again or contact us directly'
                    + (CONTACT.email ? ' at ' + CONTACT.email : '') + '.', 'error');
            }
        } catch {
            showMessage('Could not send. Please check your connection and try again.', 'error');
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });

    function showMessage(text, type) {
        if (!formMessage) return;
        formMessage.textContent = text;
        formMessage.className   = 'form-message ' + type;
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}
