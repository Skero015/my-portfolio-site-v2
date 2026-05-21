/**
 * Portfolio Website JavaScript
 * Handles interactivity and animations
 * Inspired by AngelList
 */

// Import EmailJS configuration function and analytics functions
import { 
    getEmailJSConfig, 
    trackProjectView, 
    trackResumeDownload, 
    trackContactFormSubmit, 
    trackSectionView, 
    trackEvent 
} from './config.js';

// Initialize EmailJS
let emailjsConfig = null;

// Function to initialize EmailJS with Firebase config
async function initializeEmailJS() {
    emailjsConfig = await getEmailJSConfig();
    if (emailjsConfig) {
        // Initialize EmailJS with the public key
        emailjs.init(emailjsConfig.publicKey);

    } else {
        console.error('Failed to initialize EmailJS: Configuration not found');
    }
}

// Call initialization when the page loads
document.addEventListener('DOMContentLoaded', initializeEmailJS);

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const themeToggle = document.getElementById('themeToggle');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.querySelector('.nav');
    const projectCards = document.querySelectorAll('.project-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const contactForm = document.getElementById('contactForm');
    
    // Add particle background to hero section
    initParticleBackground();
    
    // Add animated skill bars
    initSkillBars();
    
    // Add hover effect to project cards
    initProjectCardEffects();
    
    // Enhance hero image with interactive effects
    enhanceHeroImage();
    
    // Theme Toggle Functionality
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            
            // Track theme toggle
            trackEvent('theme_toggle', {
                previous_theme: currentTheme,
                new_theme: newTheme
            });
            
            // Update toggle icon
            if (newTheme === 'dark') {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
            
            // Save theme preference
            localStorage.setItem('theme', newTheme);
        });
    }
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        if (savedTheme === 'dark' && themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
    
    // Mobile Menu Toggle
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            
            // Track mobile menu usage
            trackEvent('mobile_menu_toggle', {
                menu_state: nav.classList.contains('active') ? 'opened' : 'closed'
            });
            
            // Animate hamburger to X
            const spans = mobileMenuBtn.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
            
            if (nav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking a nav item
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function() {
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                
                // Reset hamburger icon
                if (mobileMenuBtn) {
                    const spans = mobileMenuBtn.querySelectorAll('span');
                    if (spans[0]) spans[0].style.transform = 'none';
                    if (spans[1]) spans[1].style.opacity = '1';
                    if (spans[2]) spans[2].style.transform = 'none';
                }
            }
        });
    });
    
    // Project Filtering with AngelList-like animations
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Track project filter usage
            trackEvent('project_filter', {
                filter_type: filterValue,
                filter_label: this.textContent
            });
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            // Track navigation clicks
            trackEvent('navigation_click', {
                target_section: targetId.replace('#', ''),
                link_text: this.textContent.trim()
            });
            
            if (targetElement) {
                // Offset for fixed header
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Track section view
                trackSectionView(targetId.replace('#', ''));
            }
        });
    });
    
    // Enhanced Scroll Animations (AngelList style)
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);
    
    // Staggered animations for elements
    const staggerElements = (elements, staggerTime = 100) => {
        elements.forEach((el, index) => {
            el.style.transitionDelay = `${index * staggerTime}ms`;
        });
    };
    
    // Observe section headers
    document.querySelectorAll('.section-header').forEach(element => {
        element.classList.add('scroll-animation');
        observer.observe(element);
    });
    
    // Observe and stagger project cards
    const projectCardElements = document.querySelectorAll('.project-card');
    projectCardElements.forEach(element => {
        element.classList.add('scroll-animation');
        observer.observe(element);
    });
    staggerElements(projectCardElements);
    
    // Observe and stagger skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(element => {
        element.classList.add('scroll-animation');
        observer.observe(element);
    });
    staggerElements(skillItems, 50);
    
    // Observe timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(element => {
        element.classList.add('scroll-animation');
        observer.observe(element);
    });
    staggerElements(timelineItems, 200);
    
    // Observe stat items
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(element => {
        element.classList.add('scroll-animation');
        observer.observe(element);
    });
    staggerElements(statItems, 100);
    
    // Typing effect for hero section
    initTypingEffect();
    
    // Counters for stat numbers
    initCounters();
    
    // Form Submission with improved validation and feedback
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            if (!emailjsConfig) {
                alert('Email service is not properly configured. Please try again later.');
                return;
            }

            const formData = {
                user_name: document.getElementById('name').value,
                user_email: document.getElementById('email').value,
                user_subject: document.getElementById('subject').value,
                user_message: document.getElementById('message').value
            };

            try {
                const response = await emailjs.send(
                    emailjsConfig.serviceId,
                    emailjsConfig.templateId,
                    formData
                );
                
                if (response.status === 200) {
                    // Track successful contact form submission
                    trackContactFormSubmit();
                    
                    alert('Message sent successfully!');
                    this.reset();
                } else {
                    throw new Error('Failed to send message');
                }
            } catch (error) {
                console.error('Error sending email:', error);
                alert('Failed to send message. Please try again later.');
            }
        });
        
        // Remove error class on input when user types
        contactForm.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', function() {
                if (this.value.trim()) {
                    this.classList.remove('error');
                    
                    // Remove error message if exists
                    const existingError = this.parentNode.querySelector('.error-message');
                    if (existingError) {
                        existingError.remove();
                    }
                }
            });
        });
    }
    
    // Function to initialize the particle background
    function initParticleBackground() {
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;
        
        // Create canvas element
        const canvas = document.createElement('canvas');
        canvas.className = 'particles-canvas';
        
        // Insert before the first child of hero section
        heroSection.insertBefore(canvas, heroSection.firstChild);
        
        // Get canvas context
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        canvas.width = heroSection.offsetWidth;
        canvas.height = heroSection.offsetHeight;
        
        // Get computed accent and primary colors
        const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim();
        const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
        
        // Particle settings
        const particleCount = 40;
        const particles = [];
        
        // Create particles
        for (let i = 0; i < particleCount; i++) {
            // Determine if particle will be accent or primary color
            const useAccentColor = Math.random() > 0.6;
            
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2 + 0.5,
                color: useAccentColor ? accentColor : primaryColor,
                alpha: Math.random() * 0.5 + 0.1,
                speed: Math.random() * 0.3 + 0.05,
                direction: Math.random() * 360,
                spin: Math.random() > 0.5 ? 1 : -1, // direction of rotation
                rotateSpeed: Math.random() * 0.5 + 0.1 // speed of rotation in degrees
            });
        }
        
        // Animation loop
        function animate() {
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update and draw particles
            particles.forEach(particle => {
                // Move particle
                const radian = (particle.direction * Math.PI) / 180;
                particle.x += particle.speed * Math.cos(radian);
                particle.y += particle.speed * Math.sin(radian);
                
                // Rotate particle direction slightly
                particle.direction += particle.spin * particle.rotateSpeed;
                
                // Boundary checking
                if (particle.x < 0 || particle.x > canvas.width) {
                    particle.direction = 180 - particle.direction;
                }
                if (particle.y < 0 || particle.y > canvas.height) {
                    particle.direction = 360 - particle.direction;
                }
                
                // Draw particle
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                ctx.fillStyle = particle.color;
                ctx.globalAlpha = particle.alpha;
                ctx.fill();
                ctx.globalAlpha = 1;
            });
            
            // Request next frame
            requestAnimationFrame(animate);
        }
        
        // Start animation
        animate();
        
        // Resize handling
        window.addEventListener('resize', function() {
            canvas.width = heroSection.offsetWidth;
            canvas.height = heroSection.offsetHeight;
        });
    }
    
    // Function to add skill bars with animations
    function initSkillBars() {
        // Create and add skill level bars to skill items
        const skillItems = document.querySelectorAll('.skill-item');
        
        skillItems.forEach(item => {
            // Generate a random skill level between 70-95%
            const skillLevel = Math.floor(Math.random() * 25) + 70;
            
            // Create skill level indicator
            const skillBar = document.createElement('div');
            skillBar.className = 'skill-level';
            skillBar.innerHTML = `
                <div class="skill-progress">
                    <div class="skill-progress-bar" data-level="${skillLevel}%"></div>
                </div>
                <div class="skill-percentage">${skillLevel}%</div>
            `;
            
            // Add to skill item
            item.appendChild(skillBar);
        });
        
        // Observer for skill bars animation
        const skillObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target.querySelector('.skill-progress-bar');
                    if (progressBar) {
                        const level = progressBar.getAttribute('data-level');
                        progressBar.style.width = level;
                    }
                    skillObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        // Observe all skill items
        document.querySelectorAll('.skill-item').forEach(item => {
            skillObserver.observe(item);
        });
    }
    
    // Function to initialize project card hover effects
    function initProjectCardEffects() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; // x position within the element
                const y = e.clientY - rect.top; // y position within the element
                
                // Calculate rotation based on mouse position
                const rotateY = ((x / rect.width) - 0.5) * 5; // -2.5 to 2.5 degrees
                const rotateX = ((y / rect.height) - 0.5) * -5; // 2.5 to -2.5 degrees
                
                // Apply the rotation and subtle lift effect
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });
            
            card.addEventListener('mouseleave', function() {
                // Reset the transform on mouse leave
                card.style.transform = '';
            });
        });
    }
    
    // Function to create typing effect in hero section
    function initTypingEffect() {
        const heroHeading = document.querySelector('.hero-content h1');
        if (!heroHeading) return;
        
        const originalText = heroHeading.textContent;
        
        // Clear the heading
        heroHeading.textContent = '';
        
        // Create a typing span
        const typingSpan = document.createElement('span');
        heroHeading.appendChild(typingSpan);
        
        // Create a cursor
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        cursor.textContent = '|';
        heroHeading.appendChild(cursor);
        
        // Add typing animation
        let charIndex = 0;
        const typeInterval = setInterval(() => {
            if (charIndex < originalText.length) {
                typingSpan.textContent += originalText.charAt(charIndex);
                charIndex++;
            } else {
                clearInterval(typeInterval);
                cursor.classList.add('blinking');
            }
        }, 100);
    }
    
    // Function to animate counting for stat numbers
    function initCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        const observerOptions = {
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statElement = entry.target;
                    const targetNumber = parseInt(statElement.textContent.replace(/[^\d]/g, ''));
                    const duration = 2000; // animation duration in milliseconds
                    const framesPerSecond = 60;
                    const totalFrames = duration / 1000 * framesPerSecond;
                    let currentNumber = 0;
                    let frame = 0;
                    
                    const countUp = () => {
                        frame++;
                        const progress = frame / totalFrames;
                        const easedProgress = easeOutQuad(progress);
                        currentNumber = Math.floor(easedProgress * targetNumber);
                        
                        // Add + sign if the original had it
                        statElement.textContent = statElement.textContent.includes('+') 
                            ? currentNumber + '+' 
                            : currentNumber;
                        
                        if (frame < totalFrames) {
                            requestAnimationFrame(countUp);
                        } else {
                            statElement.textContent = statElement.textContent.includes('+')
                                ? targetNumber + '+'
                                : targetNumber;
                        }
                    };
                    
                    // Easing function
                    function easeOutQuad(t) {
                        return t * (2 - t);
                    }
                    
                    countUp();
                    observer.unobserve(statElement);
                }
            });
        }, observerOptions);
        
        statNumbers.forEach(stat => {
            observer.observe(stat);
        });
    }
    
    // Function to enhance hero image interaction
    function enhanceHeroImage() {
        const heroImageContainer = document.querySelector('.hero-image .img-container');
        const heroSection = document.querySelector('.hero');
        
        if (!heroImageContainer || !heroSection) return;
        
        // Add mouse movement parallax effect to the hero image
        heroSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            heroImageContainer.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${-yAxis}deg) translateZ(10px)`;
        });
        
        // Reset on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            heroImageContainer.style.transform = 'perspective(1000px) rotateY(-5deg) rotateX(5deg)';
        });
        
        // Add a subtle shine effect to simulate light reflection
        const imgOverlay = document.querySelector('.img-overlay');
        if (imgOverlay) {
            heroSection.addEventListener('mousemove', (e) => {
                const boundingRect = heroImageContainer.getBoundingClientRect();
                const x = e.clientX - boundingRect.left;
                const y = e.clientY - boundingRect.top;
                
                const centerX = boundingRect.width / 2;
                const centerY = boundingRect.height / 2;
                
                const percentX = (x - centerX) / centerX * 100;
                const percentY = (y - centerY) / centerY * 100;
                
                imgOverlay.style.background = `radial-gradient(circle at ${50 + percentX / 10}% ${50 + percentY / 10}%, rgba(255, 255, 255, 0.3), transparent), linear-gradient(45deg, rgba(15, 81, 50, 0.2), rgba(184, 134, 11, 0.2))`;
            });
        }
    }
    
    // Add additional CSS for all the new interactive features
    const style = document.createElement('style');
    style.textContent = `
        .scroll-animation {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
        
        .scroll-animation.in-view {
            opacity: 1;
            transform: translateY(0);
        }
        
        .success-message {
            background-color: var(--success-color);
            color: white;
            padding: 1rem;
            border-radius: var(--border-radius-md);
            margin-top: 1rem;
            text-align: center;
            opacity: 1;
            transition: opacity 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
        }
        
        .success-message i {
            margin-right: 8px;
            font-size: 1.2rem;
        }
        
        .error {
            border-color: var(--error-color) !important;
            box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.2) !important;
        }
        
        .error-message {
            color: var(--error-color);
            font-size: 0.85rem;
            margin-top: 5px;
            display: block;
        }
        
        .mobile-menu-btn span.active {
            background-color: var(--primary-color);
        }
        
        /* Particle background styles */
        .hero {
            position: relative;
            overflow: hidden;
        }
        
        .particles-canvas {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
            pointer-events: none;
        }
        
        .hero .container {
            position: relative;
            z-index: 2;
        }
        
        /* Skill level bar styles */
        .skill-level {
            width: 100%;
            margin-top: 8px;
        }
        
        .skill-progress {
            width: 100%;
            height: 4px;
            background-color: var(--border-color);
            border-radius: 2px;
            overflow: hidden;
        }
        
        .skill-progress-bar {
            height: 100%;
            width: 0; /* Will be set dynamically */
            background-color: var(--accent-color);
            transition: width 1.5s ease-in-out;
        }
        
        .skill-percentage {
            font-size: 0.8rem;
            color: var(--text-light);
            text-align: center;
            margin-top: 4px;
        }
        
        /* Typing cursor animation */
        .typing-cursor {
            opacity: 1;
            font-weight: 100;
            color: var(--accent-color);
        }
        
        .typing-cursor.blinking {
            animation: blink 1s infinite;
        }
        
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        
        /* 3D hover effect for project cards */
        .project-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            transform-style: preserve-3d;
            will-change: transform;
        }
    `;
    document.head.appendChild(style);
    
    // Add analytics tracking for resume downloads
    const resumeModal = document.getElementById('resumeModal');
    const resumeOverlay = document.getElementById('resumeOverlay');
    const resumeClose = document.getElementById('resumeClose');
    const resumeFrame = document.getElementById('resumeFrame');
    const resumeDownload = document.getElementById('resumeDownload');

    function openResume(src) {
        if (!resumeModal) return;
        if (resumeFrame && src) resumeFrame.src = src;
        resumeModal.classList.add('open');
        resumeModal.setAttribute('aria-hidden', 'false');
        trackEvent('open_resume_modal');
    }

    function closeResume() {
        if (!resumeModal) return;
        resumeModal.classList.remove('open');
        resumeModal.setAttribute('aria-hidden', 'true');
        if (resumeFrame) resumeFrame.src = '';
    }

    const resumeLinks = document.querySelectorAll('.resume-link');
    resumeLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            if (resumeDownload && href) resumeDownload.setAttribute('href', href);
            openResume(href);
        });
    });

    if (resumeOverlay) resumeOverlay.addEventListener('click', closeResume);
    if (resumeClose) resumeClose.addEventListener('click', closeResume);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeResume(); });

    document.querySelectorAll('a[href*="resume"], a[download*="resume"], a[href*=".pdf"]').forEach(link => {
        link.addEventListener('click', function() {
            trackResumeDownload();
        });
    });
    
    // Add analytics tracking for project clicks
    document.querySelectorAll('.project-card a, a[href*="project"]').forEach(link => {
        link.addEventListener('click', function() {
            const projectCard = this.closest('.project-card');
            const projectName = projectCard ? 
                projectCard.querySelector('h3')?.textContent || 'Unknown Project' :
                'External Project';
            
            trackProjectView(projectName);
        });
    });
    
    // Add analytics tracking for external links
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('external_link_click', {
                url: this.href,
                link_text: this.textContent.trim()
            });
        });
    });
    
    // Add analytics tracking for skill item interactions
    document.querySelectorAll('.skill-item').forEach(skill => {
        skill.addEventListener('click', function() {
            const skillName = this.querySelector('span')?.textContent || 'Unknown Skill';
            trackEvent('skill_interaction', {
                skill_name: skillName,
                interaction_type: 'click'
            });
        });
    });

    // Preload Hooch iframe after page fully loads
    function preloadHoochIframe() {
        // Wait for 2 seconds after page load to ensure everything else is loaded
        setTimeout(() => {
            // Create a hidden iframe to preload the hooch project
            const preloadFrame = document.createElement('iframe');
            preloadFrame.src = 'https://the-hooch.vercel.app/';
            preloadFrame.style.display = 'none';
            preloadFrame.style.width = '0px';
            preloadFrame.style.height = '0px';
            preloadFrame.setAttribute('aria-hidden', 'true');
            
            // Add load event to track successful preload
            preloadFrame.addEventListener('load', () => {
                console.log('Hooch iframe preloaded successfully');
                // Store preload status
                sessionStorage.setItem('hooch_preloaded', 'true');
            });
            
            // Add error handling
            preloadFrame.addEventListener('error', () => {
                console.warn('Hooch iframe preload failed');
            });
            
            // Append to body
            document.body.appendChild(preloadFrame);
        }, 2000);
    }
    
    // Start preloading after everything is set up
    preloadHoochIframe();

    // Case Study Modal logic
    const caseModal = document.getElementById('caseStudyModal');
    const caseOverlay = document.getElementById('caseStudyOverlay');
    const caseClose = document.getElementById('caseStudyClose');
    const caseTitle = document.getElementById('caseStudyTitle');
    const caseBody = document.getElementById('caseStudyBody');
    const caseButtons = document.querySelectorAll('.case-study-btn');

    const caseContent = {
        hooch: {
            title: 'The Hooch Delivery — Case Study',
            html: `
                <p>On-demand beverage delivery platform with integrated payments, real-time tracking, and role-based apps.</p>
                <h4>Overview</h4>
                <ul>
                    <li>Multi-app ecosystem: Client App, Driver App, and Admin Dashboard.</li>
                    <li>End-to-end order lifecycle: browse, checkout, assign driver, deliver, confirm.</li>
                </ul>
                <h4>Tech Stack</h4>
                <ul>
                    <li>Mobile: Flutter (flavors, MVVM)</li>
                    <li>Backend: Node.js, Firebase (Auth, Firestore, Cloud Functions), GCP</li>
                    <li>APIs: REST, Webhooks (payments)</li>
                </ul>
                <h4>Architecture</h4>
                <ul>
                    <li>Clean Architecture with MVVM on mobile</li>
                    <li>Event-driven workflows with Cloud Functions</li>
                    <li>Role-based access across client, driver, and admin</li>
                </ul>
                <h4>Approach & Highlights</h4>
                <ul>
                    <li>Real-time updates via Firestore listeners</li>
                    <li>Secure payments integration and order state orchestration</li>
                    <li>Observability with structured logs and error reporting</li>
                </ul>
            `
        },
        camreq: {
            title: 'Camreq — Case Study',
            html: `
                <p>Photography services platform connecting customers and photographers with an integrated storage feature.</p>
                <h4>Overview</h4>
                <ul>
                    <li>Unified client app for customers and photographers</li>
                    <li>Admin app for content and operations management</li>
                    <li>User storage for uploading and persisting media</li>
                </ul>
                <h4>Tech Stack</h4>
                <ul>
                    <li>Mobile/Web: Flutter (primary), Web replica for portfolio</li>
                    <li>Backend: Firebase (Auth, Firestore, Storage), Cloud Functions</li>
                    <li>APIs: REST</li>
                </ul>
                <h4>Architecture</h4>
                <ul>
                    <li>Clean Architecture with MVVM</li>
                    <li>Multi-tenant data model with role-based authorization</li>
                    <li>CDN-backed media storage and retrieval</li>
                </ul>
                <h4>Approach & Highlights</h4>
                <ul>
                    <li>Seamless role switching within a single client app</li>
                    <li>Secure, scalable media storage for user content</li>
                    <li>Admin workflows for approvals and curation</li>
                </ul>
            `
        },
        nakong: {
            title: 'Nakong IT Solutions — Case Study',
            html: `
                <p>Business web app with integrated storefront and admin dashboard to manage orders and content.</p>
                <h4>Overview</h4>
                <ul>
                    <li>Marketing site with product catalogue and contact flows</li>
                    <li>Admin dashboard for order handling and updates</li>
                </ul>
                <h4>Tech Stack</h4>
                <ul>
                    <li>Frontend: HTML, CSS, JavaScript, Bootstrap</li>
                    <li>Services: EmailJS, Firebase</li>
                </ul>
                <h4>Architecture</h4>
                <ul>
                    <li>Client-rendered UI with modular components</li>
                    <li>Integration with EmailJS for messaging</li>
                    <li>Firebase for lightweight data needs</li>
                </ul>
                <h4>Approach & Highlights</h4>
                <ul>
                    <li>Responsive design for mobile and desktop</li>
                    <li>Simple admin flows to manage orders efficiently</li>
                </ul>
            `
        }
    };

    function openCaseStudy(key) {
        const content = caseContent[key];
        if (!content || !caseModal) return;
        caseTitle.textContent = content.title;
        caseBody.innerHTML = content.html;
        caseModal.classList.add('open');
        caseModal.setAttribute('aria-hidden', 'false');
        trackEvent('open_case_study', { project: key });
    }

    function closeCaseStudy() {
        if (!caseModal) return;
        caseModal.classList.remove('open');
        caseModal.setAttribute('aria-hidden', 'true');
    }

    caseButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const key = btn.getAttribute('data-case');
            openCaseStudy(key);
        });
    });

    if (caseOverlay) caseOverlay.addEventListener('click', closeCaseStudy);
    if (caseClose) caseClose.addEventListener('click', closeCaseStudy);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCaseStudy(); });
}); 