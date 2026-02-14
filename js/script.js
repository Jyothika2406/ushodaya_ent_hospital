// ===== MOBILE SIDEBAR NAVIGATION TOGGLE =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const sidebarOverlay = document.querySelector('.sidebar-overlay');
const sidebarClose = document.querySelector('.sidebar-close');

function openSidebar() {
    navLinks.classList.add('active');
    if (sidebarOverlay) sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when sidebar is open
}

function closeSidebar() {
    navLinks.classList.remove('active');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable scrolling
}

if (hamburger) {
    hamburger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (navLinks.classList.contains('active')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });
}

if (sidebarClose) {
    sidebarClose.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeSidebar();
    });
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => {
        closeSidebar();
    });
}

// Close sidebar when clicking on a nav link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        closeSidebar();
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== SET ACTIVE NAV LINK BASED ON CURRENT PAGE =====
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===== APPOINTMENT FORM HANDLING WITH EMAIL =====
function setupAppointmentForm() {
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (appointmentForm) {
        // Using Web3Forms - Free email service (https://web3forms.com/)
        // GET YOUR FREE ACCESS KEY:
        // 1. Go to https://web3forms.com/
        // 2. Enter your email address where you want to receive appointments
        // 3. Click "Create Access Key"
        // 4. Check your email and copy the access key
        // 5. Paste it below replacing 'YOUR_ACCESS_KEY_HERE'
        
        const WEB3FORMS_ACCESS_KEY = '275a4150-aec7-44bc-9a13-7337600888d6'; // Replace with your Web3Forms access key
        
        appointmentForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const btnText = document.getElementById('btnText');
            const btnLoader = document.getElementById('btnLoader');
            const formMessage = document.getElementById('formMessage');
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const email = formData.get('email');
            const problem = formData.get('problem');
            const date = formData.get('date') || 'Any available date';
            const time = formData.get('time') || 'Any available time';
            const doctor = formData.get('doctor') || 'Any available doctor';
            const age = formData.get('age') || 'Not specified';
            const gender = formData.get('gender') || 'Not specified';
            
            // Simple validation
            if (!name || !phone || !email || !problem) {
                showMessage(formMessage, 'Please fill in all required fields.', 'error');
                return;
            }
            
            // Phone number validation (Indian format)
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(phone)) {
                showMessage(formMessage, 'Please enter a valid 10-digit Indian phone number.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage(formMessage, 'Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state
            if (btnText) btnText.style.display = 'none';
            if (btnLoader) btnLoader.style.display = 'inline';
            if (submitBtn) submitBtn.disabled = true;
            
            // Check if access key is configured
            if (WEB3FORMS_ACCESS_KEY === 'YOUR_ACCESS_KEY_HERE') {
                // Fallback - use mailto
                const mailtoLink = `mailto:info@ushodayaenthospital.com?subject=New Appointment Request from ${encodeURIComponent(name)}&body=${encodeURIComponent(
                    `NEW APPOINTMENT REQUEST\n\n` +
                    `Patient Name: ${name}\n` +
                    `Phone: ${phone}\n` +
                    `Email: ${email}\n` +
                    `Age: ${age}\n` +
                    `Gender: ${gender}\n\n` +
                    `Medical Problem:\n${problem}\n\n` +
                    `Preferred Doctor: ${doctor}\n` +
                    `Preferred Date: ${date}\n` +
                    `Preferred Time: ${time}`
                )}`;
                
                window.location.href = mailtoLink;
                showMessage(formMessage, `Thank you ${name}! Your email app should open. Please send the email to complete your appointment request. We will contact you at ${phone} within 24 hours.`, 'success');
                appointmentForm.reset();
                
                // Reset button
                if (btnText) btnText.style.display = 'inline';
                if (btnLoader) btnLoader.style.display = 'none';
                if (submitBtn) submitBtn.disabled = false;
                return;
            }
            
            // Send via Web3Forms API
            const web3FormData = new FormData();
            web3FormData.append('access_key', WEB3FORMS_ACCESS_KEY);
            web3FormData.append('subject', `New Appointment Request from ${name}`);
            web3FormData.append('from_name', 'Ushodaya ENT Hospital Website');
            web3FormData.append('Patient Name', name);
            web3FormData.append('Phone', phone);
            web3FormData.append('Email', email);
            web3FormData.append('Age', age);
            web3FormData.append('Gender', gender);
            web3FormData.append('Medical Problem', problem);
            web3FormData.append('Preferred Doctor', doctor);
            web3FormData.append('Preferred Date', date);
            web3FormData.append('Preferred Time', time);
            web3FormData.append('replyto', email);
            
            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: web3FormData
                });
                
                const result = await response.json();
                
                if (result.success) {
                    showMessage(formMessage, `Thank you ${name}! Your appointment request has been submitted successfully. We have received your details and will contact you at ${phone} within 24 hours to confirm your appointment.`, 'success');
                    appointmentForm.reset();
                } else {
                    throw new Error(result.message || 'Submission failed');
                }
                
            } catch (error) {
                console.error('Form submission error:', error);
                showMessage(formMessage, `There was an error submitting your request. Please call us directly at +91 98765 43210 or WhatsApp us.`, 'error');
            }
            
            // Reset button state
            if (btnText) btnText.style.display = 'inline';
            if (btnLoader) btnLoader.style.display = 'none';
            if (submitBtn) submitBtn.disabled = false;
        });
    }
}

// Helper function to show messages
function showMessage(element, message, type) {
    if (element) {
        element.textContent = message;
        element.className = `form-message ${type}`;
        element.style.display = 'block';
        
        // Scroll to message
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Auto hide after 10 seconds for success messages
        if (type === 'success') {
            setTimeout(() => {
                element.style.display = 'none';
            }, 10000);
        }
    }
}

// ===== WHATSAPP CLICK-TO-CHAT =====
function setupWhatsAppButtons() {
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp');
    const phoneNumber = '+919876543210'; // Placeholder number
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // If it's a regular link, let it work normally
            if (this.getAttribute('href')) return;
            
            // Otherwise, open WhatsApp chat
            const message = encodeURIComponent('Hello, I would like to book an appointment at Ushodaya ENT Hospital.');
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
        });
    });
}
// ===== IMAGE LAZY LOADING =====
function setupLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

// ===== TESTIMONIAL SLIDER =====
function setupTestimonialSlider() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    let currentIndex = 0;
    
    if (testimonialCards.length <= 1) return;
    
    function showTestimonial(index) {
        testimonialCards.forEach((card, i) => {
            card.style.display = i === index ? 'block' : 'none';
        });
        
        // Update button states
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === testimonialCards.length - 1;
    }
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                showTestimonial(currentIndex);
            }
        });
        
        nextBtn.addEventListener('click', () => {
            if (currentIndex < testimonialCards.length - 1) {
                currentIndex++;
                showTestimonial(currentIndex);
            }
        });
        
        // Initialize
        showTestimonial(0);
    }
}

// ===== IMAGE SLIDER =====
function initImageSlider() {
    const slider = document.getElementById('imageSlider');
    if (!slider) return;
    
    const slides = slider.querySelectorAll('.slide');
    const dotsContainer = slider.querySelector('.slider-dots');
    const prevBtn = slider.querySelector('.slider-prev');
    const nextBtn = slider.querySelector('.slider-next');
    
    let currentSlide = 0;
    let slideInterval;
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.dot');
    
    // Show slide function
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    // Next slide
    function nextSlide() {
        let nextIndex = currentSlide + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        showSlide(nextIndex);
    }
    
    // Previous slide
    function prevSlide() {
        let prevIndex = currentSlide - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1;
        showSlide(prevIndex);
    }
    
    // Go to specific slide
    function goToSlide(index) {
        showSlide(index);
        resetInterval();
    }
    
    // Auto slide
    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }
    
    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }
    
    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });
    
    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });
    
    // Pause on hover
    slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    slider.addEventListener('mouseleave', startInterval);
    
    // Touch events for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    slider.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
        clearInterval(slideInterval);
    });
    
    slider.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startInterval();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide(); // Swipe left
            } else {
                prevSlide(); // Swipe right
            }
        }
    }
    
    // Initialize
    showSlide(0);
    startInterval();
}

// ===== INITIALIZE ALL FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    // Set active navigation link
    setActiveNavLink();
    
    // Setup appointment form
    setupAppointmentForm();
    
    // Setup WhatsApp buttons
    setupWhatsAppButtons();
    
    // Initialize image slider
    initImageSlider();
    
    // Setup lazy loading
    setupLazyLoading();
    
    // Setup testimonial slider
    setupTestimonialSlider();
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const hamburger = document.querySelector('.hamburger');
            const navLinksContainer = document.querySelector('.nav-links');
            
            if (navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
                if (hamburger) {
                    hamburger.textContent = '☰';
                }
            }
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});