/* ============================================================
   NexCell — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Dark Mode ──────────────────────────────────────────
    const darkmodeBtn = document.getElementById('darkmode-btn');
    const body = document.body;
    const DARK_KEY = 'nexcell-dark';

    const setDark = (on) => {
        body.classList.toggle('dark', on);
        darkmodeBtn.innerHTML = on
            ? '<i class="bi bi-sun-fill"></i>'
            : '<i class="bi bi-moon-fill"></i>';
        localStorage.setItem(DARK_KEY, on ? '1' : '0');
    };

    // Persist preference, default to dark if no saved pref
    const saved = localStorage.getItem(DARK_KEY);
    if (saved === '0') {
        setDark(false);
    } else {
        // Default dark OR OS dark preference
        setDark(true);
    }

    darkmodeBtn.addEventListener('click', () => setDark(!body.classList.contains('dark')));


    // ── Header scroll shadow ───────────────────────────────
    const header = document.getElementById('header');
    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 10);
        backToTop.classList.toggle('visible', window.scrollY > 300);
        updateActiveNav();
    };
    window.addEventListener('scroll', onScroll, { passive: true });


    // ── Back to Top ────────────────────────────────────────
    const backToTop = document.getElementById('back-to-top');


    // ── Active Nav Link on Scroll ──────────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

    const updateActiveNav = () => {
        const scrollY = window.scrollY + 100;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            const link = document.querySelector(`.desktop-nav .nav-link[href="#${id}"]`);
            if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + height);
        });
    };

    // Map sub-sections to nav items
    const navMap = {
        'all-products': 'trending',
        'gaming': 'gaming',
        'testimonials': 'testimonials',
        'about': 'testimonials',
        'contact': 'contact',
        'brands': 'brands',
        'stats': 'home',
        'home': 'home',
        'trending': 'trending',
    };


    // ── Smooth scroll for anchor links ────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = document.getElementById('header').offsetHeight;
                window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
            }
        });
    });


    // ── Contact Form ───────────────────────────────────────
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            btn.textContent = 'Message Sent! ✓';
            btn.style.background = '#10b981';
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = 'Send Message <i class="bi bi-send-fill"></i>';
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 3000);
        });
    }

});
