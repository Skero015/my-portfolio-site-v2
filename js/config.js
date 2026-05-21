// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDwUVZmciOP3xD9PX1RIYOKCi1dmAdVaw4",
    authDomain: "my-portfolio-1fe22.firebaseapp.com",
    projectId: "my-portfolio-1fe22",
    storageBucket: "my-portfolio-1fe22.appspot.com",
    messagingSenderId: "317357469108",
    appId: "1:317357469108:web:d0bf1349528bd7c39416e1",
    measurementId: "G-M2J8Q4FLRS"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const analytics = firebase.analytics();

// Function to get EmailJS configuration from Firebase
async function getEmailJSConfig() {
    try {
        const docRef = db.collection('config').doc('EMAILJS_GMAIL');
        const doc = await docRef.get();
        
        if (doc.exists) {
            const data = doc.data();
            return {
                publicKey: data.public_key,
                templateId: data.template_id,
                serviceId: data.service_id
            };
        } else {
            console.error('EmailJS configuration not found in Firebase');
            return null;
        }
    } catch (error) {
        console.error('Error fetching EmailJS configuration:', error);
        return null;
    }
}

// Analytics tracking functions
function trackPageView(pageName) {
    analytics.logEvent('page_view', {
        page_title: pageName,
        page_location: window.location.href
    });
}

function trackEvent(eventName, parameters = {}) {
    analytics.logEvent(eventName, {
        ...parameters,
        timestamp: new Date().toISOString()
    });
}

function trackProjectView(projectName) {
    analytics.logEvent('select_content', {
        content_type: 'project',
        content_id: projectName,
        custom_parameters: {
            action: 'project_view'
        }
    });
}

function trackResumeDownload() {
    analytics.logEvent('select_content', {
        content_type: 'resume',
        content_id: 'kamo_resume',
        custom_parameters: {
            action: 'download'
        }
    });
}

function trackContactFormSubmit() {
    analytics.logEvent('generate_lead', {
        method: 'contact_form',
        custom_parameters: {
            form_location: 'main_contact'
        }
    });
}

function trackSectionView(sectionName) {
    analytics.logEvent('select_content', {
        content_type: 'section',
        content_id: sectionName,
        custom_parameters: {
            action: 'section_view'
        }
    });
}

// Track initial page load
document.addEventListener('DOMContentLoaded', function() {
    trackPageView('Portfolio Home');
    console.log('Firebase Analytics initialized and page view tracked');
});

// Export functions
export { 
    getEmailJSConfig, 
    trackPageView, 
    trackEvent, 
    trackProjectView, 
    trackResumeDownload, 
    trackContactFormSubmit, 
    trackSectionView,
    analytics 
}; 