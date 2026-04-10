// Smooth scrolling for navigation
function scrollToFeatures() {
    document.getElementById('features').scrollIntoView({
        behavior: 'smooth'
    });
}

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-bg');
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate elements on scroll
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .screenshot');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add racing sound effect on button hover (optional)
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            // Add subtle vibration effect for mobile devices
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
        });
    });
});

// Performance counter animation
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Add dynamic racing stripes effect
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    
    // Create racing stripes
    for (let i = 0; i < 3; i++) {
        const stripe = document.createElement('div');
        stripe.className = 'racing-stripe';
        stripe.style.cssText = `
            position: absolute;
            width: 2px;
            height: 100%;
            background: linear-gradient(to bottom, transparent, #ff6600, transparent);
            left: ${20 + i * 30}%;
            opacity: 0.3;
            animation: raceStripe ${3 + i}s linear infinite;
        `;
        hero.appendChild(stripe);
    }
    
    // Add CSS animation for racing stripes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes raceStripe {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100vh); }
        }
    `;
    document.head.appendChild(style);
});