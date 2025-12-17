/* ===================================
   ROOFING MARKET INTELLIGENCE
   Landing Page JavaScript
   =================================== */

// ===============================
// THEME TOGGLE
// ===============================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle?.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// ===============================
// SMOOTH SCROLL
// ===============================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offset = 80; // navbar height
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===============================
// NAVBAR SCROLL EFFECT
// ===============================
function initNavbarScroll() {
    const navbar = document.querySelector('.nav-bar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ===============================
// MOBILE MENU
// ===============================
function initMobileMenu() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');

    menuToggle?.addEventListener('click', () => {
        navMenu?.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('active');
            menuToggle?.classList.remove('active');
        });
    });
}

// ===============================
// ANIMATED COUNTER
// ===============================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000) {
        return num.toLocaleString('es-ES');
    }
    return num;
}

// ===============================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===============================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate counters when they become visible
                if (entry.target.classList.contains('stat-value') ||
                    entry.target.classList.contains('metric-value')) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    if (target && !entry.target.dataset.animated) {
                        entry.target.dataset.animated = 'true';
                        animateCounter(entry.target, target);
                    }
                }

                // Unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Observe counter elements
    document.querySelectorAll('[data-target]').forEach(el => {
        observer.observe(el);
    });

    // Observe cards and sections
    document.querySelectorAll('.problem-card, .feature-card, .metric-card, .step-item').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// ===============================
// LAZY LOAD IMAGES
// ===============================
function initLazyLoad() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// ===============================
// PARALLAX EFFECT (Optional)
// ===============================
function initParallax() {
    const heroBackground = document.querySelector('.hero-background');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (heroBackground && scrolled < window.innerHeight) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// ===============================
// ACTIVE NAV LINK
// ===============================
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===============================
// SCROLL REVEAL EFFECT
// ===============================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.section-header, .problem-grid, .solution-content, .features-grid, .metrics-grid, .demo-content, .cta-card');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100); // Stagger animation

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });
}

// ===============================
// AUTO-START HERO COUNTERS
// ===============================
function initHeroCounters() {
    // Start hero counters immediately when page loads
    setTimeout(() => {
        document.querySelectorAll('.hero-stats .stat-value').forEach(element => {
            const target = parseInt(element.getAttribute('data-target'));
            if (target) {
                animateCounter(element, target, 2500);
            }
        });
    }, 500); // Delay to let page load
}

// ===============================
// PERFORMANCE: Debounce scroll events
// ===============================
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Wrap scroll handlers in debounce
const debouncedScroll = debounce(() => {
    // Any scroll-heavy operations
});

window.addEventListener('scroll', debouncedScroll);

// ===============================
// INITIALIZE ALL
// ===============================
function init() {
    console.log('🏠 Roofing Intelligence - Landing Page Initialized');

    // Core functionality
    initThemeToggle();
    initSmoothScroll();
    initNavbarScroll();
    initMobileMenu();

    // Animations
    initScrollAnimations();
    initScrollReveal();
    initHeroCounters();
    initLazyLoad();
    initParallax();
    initActiveNavLink();

    // Add loaded class to body
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
}

// ===============================
// START
// ===============================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===============================
// EXPORT FOR DEBUGGING
// ===============================
window.RoofingIntelligence = {
    animateCounter,
    formatNumber,
    version: '1.0.0'
};
