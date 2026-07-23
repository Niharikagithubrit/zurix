/**
 * Solutions Pages JavaScript
 * Handles animations, interactions, and functionality for solution pages
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initScrollAnimations();
    initStatCounters();
    initFloatingCards();
    initNetworkAnimation();
    initShieldAnimation();
    initSmoothScroll();
    initFormHandling();
    initNavbarScroll();
});

/**
 * Scroll-based animations using Intersection Observer
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                animateOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate on scroll
    const animateElements = document.querySelectorAll(
        '.ecommerce-feature-card, .agents-feature-row, .financial-feature-card, .compliance-card, .trust-badge'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        animateOnScroll.observe(el);
    });

    // Add CSS for animated state
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Animated counter for statistics
 */
function initStatCounters() {
    const statValues = document.querySelectorAll('.banner-stat-value, .agents-stat-value');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statValues.forEach(stat => {
        counterObserver.observe(stat);
    });
}

/**
 * Animate a counter element
 */
function animateCounter(element) {
    const text = element.textContent;
    const hasDecimal = text.includes('.');
    const hasK = text.includes('K');
    const hasM = text.includes('M');
    const hasPercent = text.includes('%');
    const hasDollar = text.includes('$');
    const hasX = text.includes('x');
    
    // Extract the numeric value
    let numericText = text.replace(/[^0-9.]/g, '');
    const targetNumber = parseFloat(numericText);
    
    // Skip non-numeric values
    if (isNaN(targetNumber)) return;
    
    const duration = 2000;
    const startTime = performance.now();
    const startNumber = 0;

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentNumber = startNumber + (targetNumber - startNumber) * easeOutQuart;
        
        // Format the number
        let formattedNumber;
        if (hasDecimal) {
            formattedNumber = currentNumber.toFixed(1);
        } else {
            formattedNumber = Math.floor(currentNumber).toLocaleString();
        }
        
        // Add back the suffixes/prefixes
        let finalText = formattedNumber;
        if (hasDollar) finalText = '$' + finalText;
        if (hasK) finalText = finalText + 'K';
        if (hasM) finalText = finalText + 'M';
        if (hasPercent) finalText = finalText + '%';
        if (hasX) finalText = finalText + 'x';
        
        element.textContent = finalText;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

/**
 * Floating cards animation for e-commerce hero
 */
function initFloatingCards() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        // Add subtle mouse parallax effect
        document.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (e.clientX - centerX) / 50;
            const deltaY = (e.clientY - centerY) / 50;
            
            card.style.transform = `translateY(${Math.sin(Date.now() / 1000 + index) * 10}px) translate(${deltaX}px, ${deltaY}px)`;
        });
    });
}

/**
 * Network animation for agents page
 */
function initNetworkAnimation() {
    const networkBg = document.querySelector('.network-bg');
    if (!networkBg) return;
    
    // Create additional nodes dynamically
    for (let i = 0; i < 5; i++) {
        const node = document.createElement('div');
        node.className = 'network-node';
        node.style.top = `${Math.random() * 100}%`;
        node.style.left = `${Math.random() * 100}%`;
        node.style.animationDelay = `${Math.random() * 3}s`;
        networkBg.appendChild(node);
    }
    
    // Create connecting lines between nodes
    const nodes = networkBg.querySelectorAll('.network-node');
    nodes.forEach((node, index) => {
        if (index < nodes.length - 1) {
            const line = document.createElement('div');
            line.className = 'network-line';
            line.style.top = node.style.top;
            line.style.left = node.style.left;
            line.style.width = `${50 + Math.random() * 150}px`;
            line.style.transform = `rotate(${Math.random() * 360}deg)`;
            line.style.animationDelay = `${Math.random() * 4}s`;
            networkBg.appendChild(line);
        }
    });
}

/**
 * Shield animation for financial page
 */
function initShieldAnimation() {
    const shield = document.querySelector('.security-shield');
    if (!shield) return;
    
    // Add glow effect on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                shield.classList.add('shield-active');
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(shield);
    
    // Add CSS for shield active state
    const style = document.createElement('style');
    style.textContent = `
        .shield-active .shield-main {
            animation: shieldPulse 2s ease-in-out;
        }
        @keyframes shieldPulse {
            0% { box-shadow: 0 0 30px rgba(212, 175, 55, 0.2); }
            50% { box-shadow: 0 0 80px rgba(212, 175, 55, 0.6); }
            100% { box-shadow: 0 0 30px rgba(212, 175, 55, 0.2); }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Form handling with validation and submission
 */
function initFormHandling() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required], input[type="email"]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    showFieldError(field, 'This field is required');
                } else if (field.type === 'email' && !isValidEmail(field.value)) {
                    isValid = false;
                    showFieldError(field, 'Please enter a valid email');
                } else {
                    clearFieldError(field);
                }
            });
            
            if (isValid) {
                // Show success state
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Submitting...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    submitBtn.textContent = 'Submitted!';
                    submitBtn.style.background = '#10b981';
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                        form.reset();
                    }, 2000);
                }, 1500);
            }
        });
    });
}

/**
 * Show field error message
 */
function showFieldError(field, message) {
    clearFieldError(field);
    field.style.borderColor = '#ef4444';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.style.cssText = 'color: #ef4444; font-size: 0.75rem; margin-top: 0.25rem;';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

/**
 * Clear field error message
 */
function clearFieldError(field) {
    field.style.borderColor = '';
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

/**
 * Email validation
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Navbar scroll behavior
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = '';
            navbar.style.boxShadow = '';
        }
        
        lastScrollY = currentScrollY;
    });
}

/**
 * Parallax effect for hero sections
 */
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // E-commerce hero parallax
    const ecommerceHero = document.querySelector('.ecommerce-hero');
    if (ecommerceHero) {
        const heroContent = ecommerceHero.querySelector('.ecommerce-hero-content');
        if (heroContent && scrolled < 800) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / 800);
        }
    }
    
    // Agents hero parallax
    const agentsHero = document.querySelector('.agents-hero');
    if (agentsHero) {
        const networkBg = agentsHero.querySelector('.network-bg');
        if (networkBg && scrolled < 800) {
            networkBg.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    }
    
    // Financial hero parallax
    const financialHero = document.querySelector('.financial-hero');
    if (financialHero) {
        const shield = financialHero.querySelector('.security-shield');
        if (shield && scrolled < 800) {
            shield.style.transform = `translateY(${scrolled * 0.1}px) rotate(${scrolled * 0.02}deg)`;
        }
    }
});

/**
 * Add hover effects to cards
 */
document.querySelectorAll('.ecommerce-feature-card, .financial-feature-card, .compliance-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});
