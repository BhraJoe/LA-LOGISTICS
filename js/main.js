
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileBtn.querySelector('i').classList.remove('fa-times');
                    mobileBtn.querySelector('i').classList.add('fa-bars');
                }
            }
        });
    });

    // Tracking Form - Real API Call
    const trackingForm = document.getElementById('tracking-form');
    const trackingResult = document.getElementById('tracking-result');

    if (trackingForm && trackingResult) {
        // Check if URL has id param on load
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('id')) {
            const idInput = document.getElementById('tracking-id');
            if (idInput) {
                idInput.value = urlParams.get('id');
                // Auto-submit on page load
                trackingForm.dispatchEvent(new Event('submit'));
            }
        }

        trackingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const trackingId = document.getElementById('tracking-id').value.trim();
            const btn = trackingForm.querySelector('button');
            const originalText = btn.textContent;

            if (!trackingId) return;

            btn.textContent = 'Searching...';
            btn.disabled = true;

            try {
                const response = await fetch(`/api/track/${encodeURIComponent(trackingId)}`);
                const result = await response.json();

                if (result.success) {
                    renderTrackingResult(result.data);
                    trackingResult.classList.add('active');
                    trackingResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                    alert(result.message || 'Shipment not found.');
                    trackingResult.classList.remove('active');
                }
            } catch (error) {
                console.error('Tracking error:', error);
                alert('Unable to connect to the server. Please try again.');
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        });
    }

    // Render tracking result dynamically
    function renderTrackingResult(shipment) {
        const resultEl = document.getElementById('tracking-result');
        if (!resultEl) return;

        let timelineHTML = shipment.timeline.map(step => `
            <div class="timeline-item ${step.completed ? 'completed' : ''}" ${!step.completed && step.date.includes('Est.') ? 'style="opacity: 0.5;"' : ''}>
                <div class="timeline-date">${step.date}</div>
                <h4>${step.title}</h4>
                <p>${step.location}</p>
            </div>
        `).join('');

        resultEl.innerHTML = `
            <div class="flex justify-between items-center mb-4" style="border-bottom: 1px solid #eee; padding-bottom: 1rem;">
                <div>
                    <h3 class="text-h3" style="margin:0;">${shipment.id}</h3>
                    <p class="text-sm text-gray-500">${shipment.type} • ${shipment.container}</p>
                </div>
                <div class="btn btn-outline-dark" style="font-size: 0.9rem; padding: 0.5rem 1rem;">
                    ${shipment.status}
                </div>
            </div>
            <div class="timeline">
                ${timelineHTML}
            </div>
        `;
    }

    // Contact Form - Real API Call
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            const formData = {
                name: document.getElementById('contact-name').value.trim(),
                email: document.getElementById('contact-email').value.trim(),
                service: document.getElementById('contact-service').value,
                message: document.getElementById('contact-message').value.trim()
            };

            btn.textContent = 'Sending...';
            btn.disabled = true;

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const result = await response.json();

                if (result.success) {
                    alert(result.message);
                    contactForm.reset();
                } else {
                    alert(result.message || 'Something went wrong. Please try again.');
                }
            } catch (error) {
                console.error('Contact form error:', error);
                alert('Unable to connect to the server. Please try again.');
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        });
    }

    // Quote Form - Real API Call
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
        quoteForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = quoteForm.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;

            const formData = {
                name: document.getElementById('quote-name').value.trim(),
                company: document.getElementById('quote-company').value.trim(),
                email: document.getElementById('quote-email').value.trim(),
                phone: document.getElementById('quote-phone').value.trim(),
                service: document.getElementById('quote-service').value,
                cargoType: document.getElementById('quote-cargo-type').value,
                weight: document.getElementById('quote-weight').value,
                dimensions: document.getElementById('quote-dimensions').value.trim(),
                origin: document.getElementById('quote-origin').value.trim(),
                destination: document.getElementById('quote-destination').value.trim(),
                shippingDate: document.getElementById('quote-date').value,
                notes: document.getElementById('quote-notes').value.trim()
            };

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            btn.disabled = true;

            try {
                const response = await fetch('/api/quote', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const result = await response.json();

                if (result.success) {
                    alert(result.message);
                    quoteForm.reset();
                } else {
                    alert(result.message || 'Something went wrong. Please try again.');
                }
            } catch (error) {
                console.error('Quote form error:', error);
                alert('Unable to connect to the server. Please try again.');
            } finally {
                btn.innerHTML = originalHTML;
                btn.disabled = false;
            }
        });
    }

    // --- reveal animations ---
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    // Select elements to animate
    const revealElements = document.querySelectorAll('section, .service-card, .team-card, .value-card, .hero-content, .page-header, .feature-list li, .footer-col');

    revealElements.forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });
});
