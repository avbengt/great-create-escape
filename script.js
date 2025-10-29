// The Great Crate Escape - Interactive Features

// Load footer component
async function loadFooter() {
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        try {
            const response = await fetch('footer.html');
            const html = await response.text();
            footerPlaceholder.innerHTML = html;

            // Update copyright year after footer is loaded
            const copyrightElement = document.querySelector('.copyright-year');
            if (copyrightElement) {
                const currentYear = new Date().getFullYear();
                copyrightElement.textContent = currentYear;
            }
        } catch (error) {
            console.error('Error loading footer:', error);
        }
    }
}

document.addEventListener('DOMContentLoaded', function () {
    // Load footer first
    loadFooter();
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Ensure images are visible
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Make sure images are always visible
        img.style.opacity = '1';
        img.style.transition = 'opacity 0.3s ease';

        // Add error handling
        img.addEventListener('error', function () {
            console.warn('Image failed to load:', this.src);
            // Keep image visible even if it fails to load
        });
    });

    // Add click-to-call functionality for phone numbers
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function () {
            // Track phone clicks for analytics if needed
            console.log('Phone number clicked:', this.textContent);
        });
    });

    // Add subtle hover effects to testimonial cards (removed transform to prevent page shift)
    const testimonialCards = document.querySelectorAll('.bg-gce-light-gray');
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            // Removed box shadow effect
        });

        card.addEventListener('mouseleave', function () {
            // Removed box shadow effect
        });
    });

    // Lazy loading for images (simple implementation)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // Add keyboard navigation support
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function () {
        document.body.classList.remove('keyboard-navigation');
    });

    // Simple form validation for contact forms (if any are added)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('border-red-500');
                } else {
                    field.classList.remove('border-red-500');
                }
            });

            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields.');
            }
        });
    });

    // Add loading animation for page transitions
    window.addEventListener('beforeunload', function () {
        document.body.style.opacity = '0.8';
    });

    // Mobile menu toggle functionality
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuClose = document.getElementById('mobile-menu-close');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function () {
            if (mobileMenu.classList.contains('hidden')) {
                // Opening menu
                mobileMenu.classList.remove('hidden');
                const svg = menuToggle.querySelector('svg');
                svg.innerHTML = '<path class="group-hover:stroke-gce-purple transition-colors" stroke-linecap="square" stroke-linejoin="square" stroke-width="3" d="M6 18L18 6M6 6l12 12"></path>';
                document.body.style.overflow = 'hidden'; // Disable scrolling when menu is open
            } else {
                // Closing menu
                mobileMenu.classList.add('closing');

                // Listen for animation end
                const handleAnimationEnd = () => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('closing');
                    mobileMenu.removeEventListener('animationend', handleAnimationEnd);
                };

                mobileMenu.addEventListener('animationend', handleAnimationEnd);

                const svg = menuToggle.querySelector('svg');
                svg.innerHTML = '<path class="group-hover:stroke-gce-purple transition-colors" stroke-linecap="square" stroke-linejoin="square" stroke-width="3" d="M4 6h16M4 12h16M4 18h16"></path>';
                document.body.style.overflow = 'auto'; // Re-enable scrolling
            }
        });

        // Close menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function () {
                mobileMenu.classList.add('closing');

                // Listen for animation end
                const handleAnimationEnd = () => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('closing');
                    mobileMenu.removeEventListener('animationend', handleAnimationEnd);
                };

                mobileMenu.addEventListener('animationend', handleAnimationEnd);

                const svg = menuToggle.querySelector('svg');
                svg.innerHTML = '<path class="group-hover:stroke-gce-purple transition-colors" stroke-linecap="square" stroke-linejoin="square" stroke-width="3" d="M4 6h16M4 12h16M4 18h16"></path>';
                document.body.style.overflow = 'auto'; // Re-enable scrolling
            });
        });
    }

    // Console welcome message
    console.log('%c🐕 The Great Crate Escape 🐕', 'color: #4587a6; font-size: 20px; font-weight: bold;');
    console.log('%cThanks for visiting our website!', 'color: #373737; font-size: 14px;');

    // Update copyright year dynamically
    const copyrightElement = document.querySelector('.copyright-year');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        copyrightElement.textContent = currentYear;
    }
});
