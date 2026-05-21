document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuBtn.classList.remove('active');
                mainNav.classList.remove('active');
            });
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Handle EXE download button
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            // Provide user feedback
            showDownloadFeedback(downloadBtn, 'exe');
            
            // Track download analytics
            trackDownload('Windows Desktop App', 'exe');
            
            // Check if file exists before allowing download
            checkFileExists(this.href)
                .then(exists => {
                    if (!exists) {
                        e.preventDefault();
                        showDownloadError('Desktop app not available. Please try again later.');
                    }
                })
                .catch(error => {
                    console.warn('Could not verify EXE file existence:', error);
                    // Allow download to proceed even if check fails
                });
        });
    }

    // Handle APK download button
    const downloadApkBtn = document.getElementById('downloadApkBtn');
    if (downloadApkBtn) {
        downloadApkBtn.addEventListener('click', function(e) {
            // Provide user feedback
            showDownloadFeedback(downloadApkBtn, 'apk');
            
            // Track download analytics
            trackDownload('Android Remote App', 'apk');
            
            // Check if file exists before allowing download
            checkFileExists(this.href)
                .then(exists => {
                    if (!exists) {
                        e.preventDefault();
                        showDownloadError('Android APK not available. Please try again later.');
                    }
                })
                .catch(error => {
                    console.warn('Could not verify APK file existence:', error);
                    // Allow download to proceed even if check fails
                });
        });
    }

    // Show download feedback to user
    function showDownloadFeedback(button, fileType) {
        const originalText = button.innerHTML;
        const loadingText = fileType === 'apk' ? 
            '<i class="fas fa-spinner fa-spin"></i> Downloading APK...' :
            '<i class="fas fa-spinner fa-spin"></i> Downloading...';
        const successText = fileType === 'apk' ?
            '<i class="fas fa-check"></i> APK Downloaded!' :
            '<i class="fas fa-check"></i> Downloaded!';

        button.innerHTML = loadingText;
        button.style.pointerEvents = 'none';
        
        // Reset after 3 seconds
        setTimeout(() => {
            button.innerHTML = successText;
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.pointerEvents = 'auto';
            }, 2000);
        }, 1000);
    }

    // Show download error
    function showDownloadError(message) {
        const notification = document.createElement('div');
        notification.className = 'download-notification error';
        notification.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Add styles if not already added
        if (!document.querySelector('#download-notification-styles')) {
            const style = document.createElement('style');
            style.id = 'download-notification-styles';
            style.textContent = `
                .download-notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #ff4757;
                    color: white;
                    padding: 15px 20px;
                    border-radius: 5px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                    z-index: 10000;
                    animation: slideInNotification 0.3s ease-out;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    max-width: 300px;
                }
                
                .download-notification.error {
                    background: #ff4757;
                }
                
                .download-notification.success {
                    background: #2ed573;
                }
                
                @keyframes slideInNotification {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideInNotification 0.3s ease-out reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // Check if file exists (for production environments)
    function checkFileExists(url) {
        return fetch(url, { method: 'HEAD' })
            .then(response => response.ok)
            .catch(() => true); // Assume file exists if check fails
    }

    // Track download for analytics
    function trackDownload(appType, fileType) {
        // Log download attempt
        console.log(`SmartMouse ${fileType.toUpperCase()} download initiated: ${appType}`);
        
        // You can add Google Analytics or other tracking here
        if (typeof gtag !== 'undefined') {
            gtag('event', 'download', {
                'event_category': 'SmartMouse',
                'event_label': appType,
                'file_type': fileType,
                'value': 1
            });
        }
        
        // Store download info for debugging
        const timestamp = new Date().toISOString();
        localStorage.setItem(`smartmouse_${fileType}_download_timestamp`, timestamp);
        
        // Track separate counts for different file types
        const countKey = `smartmouse_${fileType}_download_count`;
        localStorage.setItem(countKey, 
            (parseInt(localStorage.getItem(countKey) || '0') + 1).toString());
        
        // Track total downloads
        localStorage.setItem('smartmouse_total_downloads', 
            (parseInt(localStorage.getItem('smartmouse_total_downloads') || '0') + 1).toString());
    }

    // Get and display actual file sizes
    function updateFileSizes() {
        // Update EXE file size
        const exeFileSizeElement = document.getElementById('fileSize');
        if (exeFileSizeElement) {
            fetch('mouse-websocket.exe', { method: 'HEAD' })
                .then(response => {
                    const contentLength = response.headers.get('Content-Length');
                    if (contentLength) {
                        const sizeInBytes = parseInt(contentLength);
                        const sizeInMB = (sizeInBytes / (1024 * 1024)).toFixed(1);
                        exeFileSizeElement.textContent = `${sizeInMB}MB`;
                    } else {
                        exeFileSizeElement.textContent = '~5MB';
                    }
                })
                .catch(() => {
                    exeFileSizeElement.textContent = '~5MB';
                });
        }

        // Update APK file size
        const apkFileSizeElement = document.getElementById('apkFileSize');
        if (apkFileSizeElement) {
            fetch('smartmouse.apk', { method: 'HEAD' })
                .then(response => {
                    const contentLength = response.headers.get('Content-Length');
                    if (contentLength) {
                        const sizeInBytes = parseInt(contentLength);
                        const sizeInMB = (sizeInBytes / (1024 * 1024)).toFixed(1);
                        apkFileSizeElement.textContent = `${sizeInMB}MB`;
                    } else {
                        apkFileSizeElement.textContent = '~8MB';
                    }
                })
                .catch(() => {
                    apkFileSizeElement.textContent = '~8MB';
                });
        }
    }

    // Initialize file size display
    updateFileSizes();

    // APK Installation Guide Modal
    const apkInstallGuide = document.getElementById('apkInstallGuide');
    const apkInstallModal = document.getElementById('apk-install-modal');
    const closeApkGuide = document.getElementById('closeApkGuide');

    if (apkInstallGuide && apkInstallModal) {
        apkInstallGuide.addEventListener('click', function(e) {
            e.preventDefault();
            apkInstallModal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        // Close modal when clicking X
        if (closeApkGuide) {
            closeApkGuide.addEventListener('click', function() {
                apkInstallModal.style.display = 'none';
                document.body.style.overflow = ''; // Restore scrolling
            });
        }

        // Close modal when clicking outside
        window.addEventListener('click', function(e) {
            if (e.target === apkInstallModal) {
                apkInstallModal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }
});
