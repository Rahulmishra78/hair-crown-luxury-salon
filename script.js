document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Navbar & Scroll To Top Button ---
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if(navLinks.classList.contains('active')) {
            icon.classList.replace('bx-menu', 'bx-x');
        } else {
            icon.classList.replace('bx-x', 'bx-menu');
        }
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.replace('bx-x', 'bx-menu');
        });
    });

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // --- Active Nav Link Update on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Interactive Service Cards -> Pre-fill & Scroll to Booking Form ---
    const bookingSection = document.getElementById('booking');
    const bookingServiceSelect = document.getElementById('bookingService');
    const bookingNameInput = document.getElementById('bookingName');
    const bookingFormWrap = document.querySelector('.booking-form-wrap');
    const bookingStatus = document.getElementById('bookingStatus');

    const selectServiceAndScroll = (serviceKey) => {
        if (!bookingSection || !bookingServiceSelect) return;

        const hasOption = Array.from(bookingServiceSelect.options).some(opt => opt.value === serviceKey);
        if (hasOption) {
            bookingServiceSelect.value = serviceKey;
        }

        if (bookingStatus) {
            const selectedText = bookingServiceSelect.options[bookingServiceSelect.selectedIndex]?.text || '';
            bookingStatus.textContent = selectedText ? `Selected: ${selectedText}` : '';
        }

        bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        if (bookingFormWrap) {
            bookingFormWrap.classList.remove('highlight');
            void bookingFormWrap.offsetWidth;
            bookingFormWrap.classList.add('highlight');
            setTimeout(() => bookingFormWrap.classList.remove('highlight'), 1800);
        }

        if (bookingNameInput) {
            bookingNameInput.focus({ preventScroll: true });
        }
    };

    document.addEventListener('click', (e) => {
        const card = e.target.closest('.service-card[data-service]');
        if (card) {
            selectServiceAndScroll(card.dataset.service);
        }
    });

    document.querySelectorAll('.service-card[data-service]').forEach(card => {
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectServiceAndScroll(card.dataset.service);
            }
        });
    });

    // --- Booking Form Submission ---
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const customerName = bookingNameInput ? bookingNameInput.value.trim() : '';
            const chosenService = bookingServiceSelect && bookingServiceSelect.selectedIndex > 0
                ? bookingServiceSelect.options[bookingServiceSelect.selectedIndex].text
                : 'your appointment';

            const message = `Thank you${customerName ? `, ${customerName}` : ''}! Your reservation request for ${chosenService} has been received. Our concierge will confirm shortly.`;
            if (bookingStatus) {
                bookingStatus.textContent = message;
            }
            bookingForm.reset();
        });
    }

});
