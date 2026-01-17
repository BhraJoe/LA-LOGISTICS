
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       Mobile Menu Toggle
       ========================================= */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const body = document.body;

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        if (closeMenu) {
            closeMenu.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                body.style.overflow = '';
            });
        }

        // Close when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                body.style.overflow = '';
            });
        });
    }

    /* =========================================
       Smooth Scroll
       ========================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* =========================================
       Stats Counter Animation
       ========================================= */
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-num');
    let started = false; // Function started ? No

    if (statsSection && statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !started) {
                    statNumbers.forEach((num) => startCount(num));
                    started = true;
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }

    function startCount(el) {
        const goal = parseInt(el.dataset.val);
        const duration = 2000; // 2 seconds
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = goal / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= goal) {
                el.innerText = goal + "+";
                clearInterval(timer);
            } else {
                el.innerText = Math.ceil(current);
            }
        }, stepTime);
    }

    /* =========================================
       Scroll Animations (Fade In Up)
       ========================================= */
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active'); // CSS matches .reveal.active or .fade-in-up
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    // Target elements that need animation
    const revealElements = document.querySelectorAll('.service-card, .glass-card, .footer-top, .feature-list-modern li');

    // Add base styles for JS-controlled reveals if not in CSS
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });

    /* =========================================
       Forms Handling (Tracking, Contact, Quote)
       ========================================= */

    // 1. Tracking Form
    const trackingForms = document.querySelectorAll('form[action="tracking.html"]');
    trackingForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            // Let the natural GET request happen, just ensure input is valid
            const input = form.querySelector('input[name="id"]');
            if (input && !input.value.trim()) {
                e.preventDefault();
                input.focus();
                input.style.borderColor = 'red';
            }
        });
    });

    // 2. Contact Form with AJAX
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            // Simplified data gathering
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;

            try {
                // Simulate API call for demo (replace with real fetch if backend exists)
                // const response = await fetch('/api/contact', { ... });
                await new Promise(r => setTimeout(r, 1500)); // Fake delay

                alert('Message sent successfully! We will get back to you soon.');
                contactForm.reset();
            } catch (error) {
                console.error('Error:', error);
                alert('Something went wrong. Please try again.');
            } finally {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }
        });
    }

    // 3. Quote Form with AJAX
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
        quoteForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = quoteForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            const formData = new FormData(quoteForm);
            const data = Object.fromEntries(formData.entries());

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            btn.disabled = true;

            try {
                // Simulate API call
                await new Promise(r => setTimeout(r, 2000));

                alert('Quote request received! Our team will contact you shortly.');
                quoteForm.reset();
            } catch (error) {
                alert('Error submitting quote. Please try again.');
            } finally {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }
        });
    }
});
