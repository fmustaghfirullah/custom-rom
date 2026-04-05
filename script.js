document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const toggleIcon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if(navLinks.classList.contains('active')){
            toggleIcon.classList.remove('ri-menu-3-line');
            toggleIcon.classList.add('ri-close-line');
        } else {
            toggleIcon.classList.add('ri-menu-3-line');
            toggleIcon.classList.remove('ri-close-line');
        }
    });

    // Close menu when clicking nav item
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            toggleIcon.classList.add('ri-menu-3-line');
            toggleIcon.classList.remove('ri-close-line');
        });
    });

    // 2. Navbar Background on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Animations (Intersection Observer)
    // Elements are hidden initially by having opacity-0 and classes like fade-in-up, etc.
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove opacity-0 which acts as a blocker to run animation
                entry.target.classList.remove('opacity-0');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    // Observe all elements that have opacity-0 class initially
    document.querySelectorAll('.opacity-0').forEach(elem => {
        observer.observe(elem);
    });
});
