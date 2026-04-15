// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            }
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Service modal functionality
    const serviceCards = document.querySelectorAll('.service-card');
    const modal = document.getElementById('service-modal');
    const modalTitle = document.getElementById('modal-title');
    const projectImg = document.getElementById('project-img');
    const closeModal = document.querySelector('.close');
    
    // Service data
    const serviceData = {
        'web-design': {
            title: 'Web Design & Development Projects',
            image: '/placeholder.svg?height=300&width=400',
            whatsapp: '+1234567890',
            driveLink: 'https://drive.google.com/drive/folders/web-design-projects'
        },
        'branding': {
            title: 'Brand Identity Projects',
            image: '/placeholder.svg?height=300&width=400',
            whatsapp: '+1234567890',
            driveLink: 'https://drive.google.com/drive/folders/branding-projects'
        },
        'digital-marketing': {
            title: 'Digital Marketing Projects',
            image: '/placeholder.svg?height=300&width=400',
            whatsapp: '+1234567890',
            driveLink: 'https://drive.google.com/drive/folders/marketing-projects'
        },
        'mobile-apps': {
            title: 'Mobile Application Projects',
            image: '/placeholder.svg?height=300&width=400',
            whatsapp: '+1234567890',
            driveLink: 'https://drive.google.com/drive/folders/mobile-app-projects'
        }
    };
    
    // Open service modal
    serviceCards.forEach(card => {
        const serviceBtn = card.querySelector('.service-btn');
        if (serviceBtn) {
            serviceBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const serviceType = card.getAttribute('data-service');
                const service = serviceData[serviceType];
                
                if (service && modal && modalTitle && projectImg) {
                    modalTitle.textContent = service.title;
                    projectImg.src = service.image;
                    projectImg.alt = service.title;
                    
                    // Store current service data for buttons
                    modal.setAttribute('data-current-service', serviceType);
                    
                    modal.style.display = 'block';
                    document.body.style.overflow = 'hidden';
                }
            });
        }
    });
    
    // Close modal
    if (closeModal && modal) {
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    if (modal) {
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Contact form functionality
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    // Animate elements on scroll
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
    
    // Observe elements for animation
    document.querySelectorAll('.service-card, .portfolio-item, .stat-card, .project-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Counter animation for stats
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }
    
    // Animate stats when they come into view
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('h4');
                if (statNumber && !statNumber.classList.contains('animated')) {
                    const target = parseInt(statNumber.textContent);
                    if (!isNaN(target)) {
                        statNumber.classList.add('animated');
                        animateCounter(statNumber, target);
                    }
                }
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.stat-item').forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // Progress bar animation
    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.progress-bar');
                progressBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);
                });
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.stat-card, .project-card').forEach(card => {
        progressObserver.observe(card);
    });
});

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// WhatsApp contact function
function contactWhatsApp() {
    const modal = document.getElementById('service-modal');
    const serviceType = modal ? modal.getAttribute('data-current-service') : null;
    
    // Service-specific WhatsApp messages
    const messages = {
        'web-design': 'Hi! I\'m interested in your Web Design & Development services. Can we discuss my project?',
        'branding': 'Hello! I\'d like to know more about your Brand Identity services. Can you help me?',
        'digital-marketing': 'Hi there! I\'m interested in your Digital Marketing services. Let\'s talk!',
        'mobile-apps': 'Hello! I want to discuss a Mobile Application project with you. Are you available?'
    };
    
    const message = messages[serviceType] || 'Hi! I\'m interested in your services. Can we discuss my project?';
    const phoneNumber = '+1234567890'; // Replace with your actual WhatsApp number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
}

// Google Drive function
function openGoogleDrive() {
    const modal = document.getElementById('service-modal');
    const serviceType = modal ? modal.getAttribute('data-current-service') : null;
    
    // Service-specific Google Drive links
    const driveLinks = {
        'web-design': 'https://drive.google.com/drive/folders/web-design-portfolio',
        'branding': 'https://drive.google.com/drive/folders/branding-portfolio',
        'digital-marketing': 'https://drive.google.com/drive/folders/marketing-portfolio',
        'mobile-apps': 'https://drive.google.com/drive/folders/mobile-apps-portfolio'
    };
    
    const driveLink = driveLinks[serviceType] || 'https://drive.google.com/drive/folders/creator-motion-portfolio';
    
    window.open(driveLink, '_blank');
}

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect on page load
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && window.innerWidth > 768) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 150);
    }
});

// Parallax effect for floating elements
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-element');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Dashboard specific animations
if (window.location.pathname.includes('dashboard.html')) {
    // Animate chart bars on load
    window.addEventListener('load', function() {
        const chartBars = document.querySelectorAll('.chart-bar');
        chartBars.forEach((bar, index) => {
            setTimeout(() => {
                bar.style.animation = `chartGrow 2s ease-in-out infinite alternate ${index * 0.2}s`;
            }, index * 200);
        });
    });
    
    // Animate progress bars
    setTimeout(() => {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.transition = 'width 2s ease-in-out';
                bar.style.width = width;
            }, 500);
        });
    }, 1000);
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Preloader (add this CSS to your styles.css if you want a preloader)
/*
.preloader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    transition: opacity 0.5s ease;
}

.preloader.fade-out {
    opacity: 0;
    pointer-events: none;
}

.spinner {
    width: 50px;
    height: 50px;
    border: 5px solid #f3f3f3;
    border-top: 5px solid #6366f1;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
*/

// Error handling for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = '/placeholder.svg?height=250&width=350';
            this.alt = 'Image not available';
        });
    });
});

// Add smooth reveal animation for sections
const revealSections = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, {
    threshold: 0.15
});

revealSections.forEach(section => {
    revealObserver.observe(section);
});