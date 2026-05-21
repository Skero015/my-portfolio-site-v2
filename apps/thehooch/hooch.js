// The Hooch - Professional Loading Experience

document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const loadingContainer = document.getElementById('loadingContainer');
    const iframeContainer = document.getElementById('iframeContainer');
    const hoochIframe = document.getElementById('hoochIframe');
    const loadingStatus = document.querySelector('.loading-status');
    const loadingPercentage = document.querySelector('.loading-percentage');
    
    // Configuration
    const IFRAME_URL = 'https://the-hooch.vercel.app/';
    const MIN_LOADING_TIME = 3500; // Minimum time for professional animation (3.5 seconds)
    const MAX_LOADING_TIME = 10000; // Maximum time to wait for iframe to load
    
    let loadingStartTime = Date.now();
    let iframeLoaded = false;
    let currentProgress = 0;
    let progressInterval;
    
    console.log('Professional Hooch loading experience initialized');
    
    // Check if the iframe was preloaded from the main portfolio
    const wasPreloaded = sessionStorage.getItem('hooch_preloaded') === 'true';
    console.log('Iframe preloaded status:', wasPreloaded);

    // Professional loading states with real progress
    const loadingStates = [
        { status: 'Initializing Experience', duration: 800 },
        { status: 'Loading Resources', duration: 1000 },
        { status: 'Preparing Interface', duration: 700 },
        { status: 'Configuring Services', duration: 600 },
        { status: 'Almost Ready', duration: 400 },
        { status: 'Launching Application', duration: 300 }
    ];

    let currentStateIndex = 0;
    
    // Professional progress management
    function updateProgress() {
        const progressSpeed = wasPreloaded ? 2.5 : 1.8; // Faster if preloaded
        const increment = Math.random() * progressSpeed + 0.5;
        
        currentProgress = Math.min(currentProgress + increment, 100);
        
        if (loadingPercentage) {
            loadingPercentage.textContent = Math.floor(currentProgress) + '%';
        }
        
        // Update loading state based on progress
        updateLoadingState();
        
        if (currentProgress < 100 && !iframeLoaded) {
            progressInterval = setTimeout(updateProgress, Math.random() * 200 + 100);
        }
    }

    function updateLoadingState() {
        const progressThresholds = [0, 15, 35, 60, 85, 95];
        
        for (let i = progressThresholds.length - 1; i >= 0; i--) {
            if (currentProgress >= progressThresholds[i] && currentStateIndex !== i) {
                currentStateIndex = i;
                if (loadingStatus && loadingStates[i]) {
                    loadingStatus.textContent = loadingStates[i].status;
                }
                break;
            }
        }
    }

    function completeLoading() {
        currentProgress = 100;
        if (loadingPercentage) {
            loadingPercentage.textContent = '100%';
        }
        if (loadingStatus) {
            loadingStatus.textContent = 'Ready!';
        }
        
        clearTimeout(progressInterval);
        
        // Ensure minimum loading time for professional experience
        const elapsedTime = Date.now() - loadingStartTime;
        const remainingMinTime = Math.max(0, MIN_LOADING_TIME - elapsedTime);
        
        setTimeout(() => {
            showIframe();
        }, remainingMinTime);
    }

    function showIframe() {
        // Smooth transition to iframe
        iframeContainer.classList.add('loaded');
        loadingContainer.classList.add('hidden');
        
        // Remove loading container after transition
        setTimeout(() => {
            if (loadingContainer.parentNode) {
                loadingContainer.style.display = 'none';
            }
        }, 1000);
        
        console.log('Professional loading complete - iframe displayed');
    }
    
    // Function to handle iframe load success
    function handleIframeLoad() {
        if (iframeLoaded) return;
        iframeLoaded = true;
        
        console.log('Iframe loaded successfully');
        completeLoading();
    }
    
    // Function to handle iframe load error
    function handleIframeError() {
        console.error('Failed to load iframe');
        clearTimeout(progressInterval);
        
        // Update to error state with professional styling
        if (loadingStatus) {
            loadingStatus.textContent = 'Connection Error';
        }
        if (loadingPercentage) {
            loadingPercentage.textContent = 'Error';
        }
        
        // Add error message to progress container
        const progressContainer = document.querySelector('.progress-container');
        if (progressContainer) {
            progressContainer.innerHTML += `
                <div class="error-message">
                    <p>Unable to load The Hooch application</p>
                    <button class="retry-btn" onclick="location.reload()">
                        <i class="fas fa-redo"></i> Retry
                    </button>
                </div>
            `;
        }
        
        // Add professional error styling
        const style = document.createElement('style');
        style.textContent = `
            .error-message {
                margin-top: 2rem;
                text-align: center;
                animation: error-fade-in 0.5s ease-out forwards;
            }
            .error-message p {
                color: #e74c3c;
                font-weight: 500;
                margin-bottom: 1rem;
            }
            .retry-btn {
                background: linear-gradient(135deg, var(--primary), var(--accent));
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 6px;
                font-family: var(--body-font);
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                box-shadow: 0 4px 15px rgba(91, 46, 145, 0.3);
            }
            .retry-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(91, 46, 145, 0.4);
            }
            .retry-btn i {
                margin-right: 8px;
            }
            @keyframes error-fade-in {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Function to start loading the iframe
    function loadIframe() {
        console.log('Starting professional iframe load...');
        
        // Start progress animation
        updateProgress();
        
        // Set iframe source
        hoochIframe.src = IFRAME_URL;
        
        // Add event listeners
        hoochIframe.addEventListener('load', handleIframeLoad);
        hoochIframe.addEventListener('error', handleIframeError);
        
        // Smart timeout based on preload status
        const timeoutDuration = wasPreloaded ? MAX_LOADING_TIME / 2 : MAX_LOADING_TIME;
        setTimeout(() => {
            if (!iframeLoaded) {
                console.warn('Iframe load timeout - completing loading');
                completeLoading();
            }
        }, timeoutDuration);
    }
    
    // Start the professional loading process
    if (wasPreloaded) {
        console.log('Using preloaded iframe data - accelerated loading');
        setTimeout(() => {
            loadIframe();
        }, 300);
    } else {
        console.log('Starting fresh professional load');
        setTimeout(() => {
            loadIframe();
        }, 500);
    }
    
    // Enhanced mobile experience
    function optimizeForDevice() {
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        const isTablet = /(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(navigator.userAgent);
        
        if (isMobile && !isTablet) {
            // Mobile-specific optimizations
            document.documentElement.style.setProperty('--loading-scale', '0.8');
            
            const logoCircle = document.querySelector('.logo-circle');
            if (logoCircle) {
                logoCircle.style.width = '90px';
                logoCircle.style.height = '90px';
            }
            
            const logoText = document.querySelector('.logo-text h1');
            if (logoText) {
                logoText.style.fontSize = '2rem';
            }
        }
        
        // Performance optimizations for all devices
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            document.documentElement.style.setProperty('--animation-duration', '0.3s');
        }
    }
    
    optimizeForDevice();
    
    // Professional keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key.toLowerCase() === 'r' && !iframeLoaded) {
            console.log('Manual refresh requested');
            location.reload();
        }
        
        if (e.key === 'Escape') {
            if (document.referrer.includes('index.html') || document.referrer.endsWith('/')) {
                history.back();
            }
        }
    });
    
    // Professional interactive feedback
    function addProfessionalInteractions() {
        const logoSvg = document.querySelector('.logo-svg');
        const particles = document.querySelectorAll('.particle');
        
        // Logo hover effect
        if (logoSvg) {
            logoSvg.addEventListener('mouseenter', () => {
                logoSvg.style.transform = 'scale(1.05) rotate(2deg)';
                logoSvg.style.filter = 'drop-shadow(0 15px 35px rgba(91, 46, 145, 0.4))';
            });
            
            logoSvg.addEventListener('mouseleave', () => {
                logoSvg.style.transform = '';
                logoSvg.style.filter = 'drop-shadow(0 10px 30px rgba(91, 46, 145, 0.2))';
            });
        }
        
        // Interactive particles on click
        loadingContainer.addEventListener('click', (e) => {
            if (e.target === loadingContainer) {
                particles.forEach((particle, index) => {
                    setTimeout(() => {
                        particle.style.animation = 'none';
                        particle.style.opacity = '1';
                        particle.style.transform = 'scale(1.5)';
                        
                        setTimeout(() => {
                            particle.style.animation = '';
                            particle.style.opacity = '';
                            particle.style.transform = '';
                        }, 300);
                    }, index * 100);
                });
            }
        });
    }
    
    addProfessionalInteractions();
    
    // Performance analytics
    function trackProfessionalMetrics() {
        const loadTime = Date.now() - loadingStartTime;
        
        console.log(`Professional loading completed in ${loadTime}ms`);
        console.log(`Preload optimization: ${wasPreloaded ? 'Active' : 'Not used'}`);
        
        // Store metrics for optimization
        sessionStorage.setItem('hooch_professional_load_time', loadTime.toString());
        sessionStorage.setItem('hooch_optimization_level', wasPreloaded ? 'high' : 'standard');
        
        // Performance grade
        const grade = loadTime < 2000 ? 'A+' : loadTime < 3000 ? 'A' : loadTime < 4000 ? 'B' : 'C';
        console.log(`Loading performance grade: ${grade}`);
    }
    
    // Override completion to include metrics
    const originalCompleteLoading = completeLoading;
    completeLoading = function() {
        trackProfessionalMetrics();
        originalCompleteLoading();
    };
    
    // Professional cleanup
    window.addEventListener('beforeunload', () => {
        clearTimeout(progressInterval);
        if (hoochIframe && hoochIframe.src) {
            hoochIframe.src = 'about:blank';
        }
        console.log('Professional loading manager cleaned up');
    });
    
    console.log('Professional Hooch loading experience fully initialized');
});