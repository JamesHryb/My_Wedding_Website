// ============================================
// Wedding Website JavaScript
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initCountdown();
    initSmoothScroll();
    initStickyNav();
    initScrollAnimations();
    initMobileMenu();
    initFAQ();
    initLightbox();
    initFormHandling();
});

// ============================================
// Countdown Timer
// ============================================
function initCountdown() {
    // Wedding date: 21st August 2027
    const weddingDate = new Date('2027-08-21T00:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Update DOM
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.textContent = String(days).padStart(3, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');

        // If countdown is over
        if (distance < 0) {
            clearInterval(countdownInterval);
            if (daysEl) daysEl.textContent = '000';
            if (hoursEl) hoursEl.textContent = '00';
            if (minutesEl) minutesEl.textContent = '00';
            if (secondsEl) secondsEl.textContent = '00';
        }
    }

    // Update immediately and then every second
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// ============================================
// Smooth Scroll Navigation
// ============================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            const navToggle = document.querySelector('.nav-toggle');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (navToggle) navToggle.classList.remove('active');
            }

            // Calculate offset for fixed navbar
            const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
            const targetPosition = targetSection.offsetTop - navHeight;

            // Smooth scroll
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

// ============================================
// Sticky Navigation
// ============================================
function initStickyNav() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        // Add scrolled class for styling
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ============================================
// Scroll Animations
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-fade class
    const animatedElements = document.querySelectorAll('.scroll-fade');
    animatedElements.forEach(el => observer.observe(el));
}

// ============================================
// Mobile Menu Toggle
// ============================================
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', function() {
        const isActive = navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', isActive);
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// ============================================
// FAQ Accordion
// ============================================
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Close all other FAQs
            faqQuestions.forEach(q => {
                if (q !== question) {
                    q.setAttribute('aria-expanded', 'false');
                    const otherAnswer = q.parentElement.querySelector('.faq-answer');
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = null;
                    }
                }
            });

            // Toggle current FAQ
            this.setAttribute('aria-expanded', !isExpanded);

            if (!isExpanded) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = null;
            }
        });
    });
}

// ============================================
// Lightbox Gallery
// ============================================
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const lightboxCounter = document.querySelector('.lightbox-counter');

    if (!lightbox || !lightboxImg) return;

    let currentIndex = 0;
    const images = Array.from(galleryItems).map(item => {
        const img = item.querySelector('img');
        return {
            src: img.src,
            alt: img.alt
        };
    });

    function showImage(index) {
        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;

        currentIndex = index;
        lightboxImg.src = images[index].src;
        lightboxImg.alt = images[index].alt;

        if (lightboxCounter) {
            lightboxCounter.textContent = `${index + 1} / ${images.length}`;
        }
    }

    function openLightbox(index) {
        lightbox.classList.add('active');
        showImage(index);
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Gallery item click
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));

        // Keyboard accessibility
        item.setAttribute('tabindex', '0');
        item.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });
    });

    // Close button
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    // Previous button
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => showImage(currentIndex - 1));
    }

    // Next button
    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => showImage(currentIndex + 1));
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showImage(currentIndex - 1);
                break;
            case 'ArrowRight':
                showImage(currentIndex + 1);
                break;
        }
    });

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// ============================================
// Form Handling
// ============================================
function initFormHandling() {
    const form = document.getElementById('rsvp-form');
    const formMessage = document.getElementById('form-message');
    const attendanceSelect = document.getElementById('attendance');
    const guestCountInput = document.getElementById('guest-count');
    const mealPreferenceSelect = document.getElementById('meal-preference');

    if (!form) return;

    // Show/hide fields based on attendance
    if (attendanceSelect) {
        attendanceSelect.addEventListener('change', function() {
            const willAttend = this.value === 'yes';

            if (guestCountInput) {
                guestCountInput.disabled = !willAttend;
                if (!willAttend) guestCountInput.value = '';
            }

            if (mealPreferenceSelect) {
                mealPreferenceSelect.disabled = !willAttend;
                if (!willAttend) mealPreferenceSelect.value = '';
            }
        });
    }

    // Form submission
    form.addEventListener('submit', function(e) {
        // Note: Formspree will handle the actual submission
        // This is just for client-side validation and user feedback

        // Basic validation
        const guestName = document.getElementById('guest-name');
        const email = document.getElementById('email');

        if (!guestName || !guestName.value.trim()) {
            e.preventDefault();
            showFormMessage('Please enter your name.', 'error');
            return;
        }

        if (!email || !email.value.trim()) {
            e.preventDefault();
            showFormMessage('Please enter your email address.', 'error');
            return;
        }

        if (attendanceSelect && !attendanceSelect.value) {
            e.preventDefault();
            showFormMessage('Please let us know if you can attend.', 'error');
            return;
        }

        if (attendanceSelect && attendanceSelect.value === 'yes') {
            if (!guestCountInput || !guestCountInput.value) {
                e.preventDefault();
                showFormMessage('Please enter the number of guests.', 'error');
                return;
            }

            if (!mealPreferenceSelect || !mealPreferenceSelect.value) {
                e.preventDefault();
                showFormMessage('Please select a meal preference.', 'error');
                return;
            }
        }

        // If validation passes, show loading message
        showFormMessage('Sending your RSVP...', 'success');
    });

    function showFormMessage(message, type) {
        if (!formMessage) return;

        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
}

// ============================================
// Performance Optimization
// ============================================

// Lazy load images (if needed in future)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    // Observe images with data-src attribute
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ============================================
// Accessibility Enhancements
// ============================================

// Skip to main content (for keyboard users)
const skipLink = document.querySelector('a[href="#home"]');
if (skipLink) {
    skipLink.addEventListener('click', function(e) {
        e.preventDefault();
        const main = document.querySelector('main') || document.querySelector('.hero');
        if (main) {
            main.setAttribute('tabindex', '-1');
            main.focus();
            main.removeAttribute('tabindex');
        }
    });
}

// Focus trap for lightbox (accessibility)
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function(e) {
        if (e.key !== 'Tab') return;

        if (e.shiftKey) {
            if (document.activeElement === firstFocusable) {
                lastFocusable.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastFocusable) {
                firstFocusable.focus();
                e.preventDefault();
            }
        }
    });
}

// Apply focus trap to lightbox
const lightbox = document.getElementById('lightbox');
if (lightbox) {
    trapFocus(lightbox);
}

// Console message for developers
console.log('%c💒 James & Akaknksha Wedding Website 💐', 'color: #B76E79; font-size: 20px; font-weight: bold;');
console.log('%cWedding Date: 21st August 2027', 'color: #4A4A4A; font-size: 14px;');
console.log('%cVenue: Cragwood Hotel', 'color: #4A4A4A; font-size: 14px;');
