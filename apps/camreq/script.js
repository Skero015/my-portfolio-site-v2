// Navigation Functions
function navigateToAbout() {
    // For now, we'll scroll to about section or could be separate page
    window.location.href = '#about';
}

function navigateToContact() {
    // For now, we'll scroll to contact section or could be separate page  
    window.location.href = '#contact';
}

// App download function
function downloadApp() {
    // Detect platform and redirect accordingly
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    
    // Check if iOS
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        window.open('https://appgallery.huawei.com/app/C109070471', '_blank');
    } 
    // Check if Android
    else if (/android/i.test(userAgent)) {
        window.open('https://play.google.com/store/apps/details?id=com.scissorware.camreq', '_blank');
    } 
    // Default to Google Play for other platforms
    else {
        window.open('https://play.google.com/store/apps/details?id=com.scissorware.camreq', '_blank');
    }
}

// Scroll to next section
function scrollToNext() {
    const momentsSection = document.querySelector('.moments-section');
    if (momentsSection) {
        momentsSection.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

// Social media links
function openSocial(platform) {
    switch(platform) {
        case 'instagram':
            window.open('https://instagram.com/camreq', '_blank');
            break;
        case 'twitter':
            window.open('https://twitter.com/camreq', '_blank');
            break;
        case 'facebook':
            window.open('https://facebook.com/camreq', '_blank');
            break;
    }
}

// App store links
function openAppStore(store) {
    switch(store) {
        case 'huawei':
            window.open('https://appgallery.huawei.com/app/C109070471', '_blank');
            break;
        case 'apple':
            // App Store link would go here when available
            alert('Coming soon to the App Store!');
            break;
        case 'google':
            window.open('https://play.google.com/store/apps/details?id=com.scissorware.camreq', '_blank');
            break;
    }
}

// Footer links
function openTerms() {
    // Would open terms and conditions page
    alert('Terms and Conditions - Coming soon!');
}

function openPrivacy() {
    // Would open privacy policy page
    alert('Privacy Policy - Coming soon!');
}

function openHelp() {
    // Would open help page
    alert('Help - Coming soon!');
}

// Smooth scrolling for internal links
document.addEventListener('DOMContentLoaded', function() {
    // Add animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation (including hero)
    const animatedElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-description, .hero-actions, .hero-stats, .hero-visual, .moments-content, .imagination-content, .business-container, .why-camreq-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // No numeric stats; benefits are static

    // Add hover effects to buttons
    const buttons = document.querySelectorAll('button, .app-store-btn, .social-icon');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add parallax effect to hero background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-bg-image');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Add typing effect to hero heading (optional enhancement)
    const heroHeading = document.querySelector('.hero-heading');
    if (heroHeading) {
        const text = heroHeading.textContent;
        heroHeading.textContent = '';
        heroHeading.style.borderRight = '2px solid #EC7532';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroHeading.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    heroHeading.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 1000);
    }

    // Handle navigation menu for mobile (hamburger menu if needed)
    const navigation = document.querySelector('.navigation');
    if (window.innerWidth <= 768) {
        // Add mobile menu functionality if needed
        // This could be expanded based on requirements
    }

    // Form validation for contact forms (if added later)
    // Email validation, phone validation, etc.

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Add fade-in animations to navigation
        const navButtons = document.querySelectorAll('.nav-right button');
        navButtons.forEach((button, index) => {
            setTimeout(() => {
                button.classList.add('light-speed-in');
            }, index * 200);
        });

        // Add fade-in animation to logo
        const logo = document.querySelector('.nav-left button');
        if (logo) {
            setTimeout(() => {
                logo.classList.add('fade-in-down');
            }, 300);
        }
    });

    // Replica modal logic
    try {
        const MODAL_KEY = 'camreq_replica_modal_dismissed_v1';
        const modal = document.getElementById('replicaModal');
        const closeBtn = document.getElementById('replicaModalClose');
        const continueBtn = document.getElementById('replicaModalContinue');
        const backdrop = document.getElementById('replicaModalBackdrop');
        const dontShow = document.getElementById('replicaDontShow');

        const dismissed = localStorage.getItem(MODAL_KEY) === '1';
        if (modal && !dismissed) {
            modal.hidden = false;
        }

        function dismissModal() {
            if (dontShow && dontShow.checked) {
                localStorage.setItem(MODAL_KEY, '1');
            }
            if (modal) modal.hidden = true;
        }

        if (closeBtn) closeBtn.addEventListener('click', dismissModal);
        if (continueBtn) continueBtn.addEventListener('click', dismissModal);
        if (backdrop) backdrop.addEventListener('click', dismissModal);
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal && !modal.hidden) {
                dismissModal();
            }
        });
    } catch (e) {
        console.warn('Replica modal init failed', e);
    }

    // Add smooth scroll behavior for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Utility function to check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Debounce function for performance optimization
function debounce(func, wait) {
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

// Optimized scroll handler
const handleScroll = debounce(function() {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-bg-image');
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
}, 10);

window.addEventListener('scroll', handleScroll);

// Error handling for image loading
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.warn(`Failed to load image: ${this.src}`);
            // Could add placeholder image here
            this.style.opacity = '0.5';
        });
    });
});

// Console branding (fun addition)
console.log(`
 ██████╗ █████╗ ███╗   ███╗██████╗ ███████╗ ██████╗ 
██╔════╝██╔══██╗████╗ ████║██╔══██╗██╔════╝██╔═══██╗
██║     ███████║██╔████╔██║██████╔╝█████╗  ██║   ██║
██║     ██╔══██║██║╚██╔╝██║██╔══██╗██╔══╝  ██║▄▄ ██║
╚██████╗██║  ██║██║ ╚═╝ ██║██║  ██║███████╗╚██████╔╝
 ╚═════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝ ╚══▀▀═╝ 

Welcome to CamReq - Where moments become memories!
Visit us at: https://camreq-cb00d.web.app/
`);

// Analytics tracking (placeholder for future implementation)
function trackEvent(eventName, eventData = {}) {
    // Google Analytics, Facebook Pixel, or other tracking
    console.log(`Event tracked: ${eventName}`, eventData);
}

// Track button clicks
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn-orange')) {
        trackEvent('download_app_clicked');
    }
    if (e.target.matches('.app-store-btn')) {
        trackEvent('app_store_clicked', { store: e.target.alt });
    }
    if (e.target.matches('.social-icon')) {
        trackEvent('social_icon_clicked', { platform: e.target.alt });
    }
});
