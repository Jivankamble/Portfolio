// Dark mode toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    htmlElement.classList.add(currentTheme);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    htmlElement.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
    htmlElement.classList.toggle('dark');
    localStorage.setItem('theme', htmlElement.classList.contains('dark') ? 'dark' : 'light');
});

// Mobile menu toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const mobileCloseButton = document.getElementById('mobile-close-button');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
});

mobileCloseButton.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = 'auto';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('#mobile-menu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = 'auto';
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Form submission
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Form data collection
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Show success message
    alert(`Thank you for your message, ${formData.name}! I'll get back to you soon at ${formData.email}.`);
    
    // Reset form
    contactForm.reset();
});

// Animate skill bars when they come into view
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-bar');
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            });
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('#skills .card').forEach(card => {
    skillObserver.observe(card);
});

// Animate certificate items on scroll
const certificateObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.certificate-item').forEach(item => {
    certificateObserver.observe(item);
});

// Create dynamic background bubbles
function createBubbles() {
    const background = document.querySelector('.background-animation');
    
    for (let i = 0; i < 15; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        // Random properties
        const size = Math.random() * 60 + 40;
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * 10;
        
        // Random color
        const colors = [
            'rgba(59, 130, 246, 0.1)',
            'rgba(139, 92, 246, 0.1)',
            'rgba(16, 185, 129, 0.1)',
            'rgba(245, 158, 11, 0.1)',
            'rgba(239, 68, 68, 0.1)'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Apply styles
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${left}%`;
        bubble.style.background = color;
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.animationDelay = `${delay}s`;
        
        background.appendChild(bubble);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    createBubbles();
    
    // Add scroll animation to project cards
    const projectObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        projectObserver.observe(card);
    });
});

// Add scroll effect to navigation
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('shadow-lg');
    } else {
        nav.classList.remove('shadow-lg');
    }
});

// Add typewriter effect for hero text
function typeWriterEffect() {
    const heroText = document.querySelector('#home h2');
    const text = "Full Stack Developer";
    let i = 0;
    
    function type() {
        if (i < text.length) {
            heroText.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    
    // Clear existing text and start typing
    setTimeout(() => {
        heroText.textContent = "";
        type();
    }, 1000);
}

// Uncomment to enable typewriter effect
// document.addEventListener('DOMContentLoaded', typeWriterEffect);






// Enhanced bubble animations
function initBubbleAnimations() {
    const bubbles = document.querySelectorAll('.bobble');
    
    // Add random animation delays
    bubbles.forEach((bubble, index) => {
        // Randomize animation properties
        const randomDelay = Math.random() * 10;
        const randomDuration = 15 + Math.random() * 15;
        
        bubble.style.animationDelay = `${randomDelay}s`;
        bubble.style.animationDuration = `${randomDuration}s`;
        
        // Add mouse/touch interaction
        bubble.addEventListener('mouseenter', () => {
            if (window.innerWidth > 768) { // Desktop only
                bubble.style.transform = 'scale(1.3)';
                bubble.style.opacity = '0.8';
                bubble.style.filter = 'blur(0)';
                bubble.style.transition = 'all 0.3s ease';
            }
        });
        
        bubble.addEventListener('mouseleave', () => {
            if (window.innerWidth > 768) {
                bubble.style.transform = '';
                bubble.style.opacity = '';
                bubble.style.filter = '';
                bubble.style.transition = '';
            }
        });
        
        // Touch interaction for mobile
        bubble.addEventListener('touchstart', () => {
            bubble.style.transform = 'scale(1.2)';
            bubble.style.opacity = '0.7';
            
            setTimeout(() => {
                bubble.style.transform = '';
                bubble.style.opacity = '';
            }, 300);
        });
    });
    
    // Create floating effect on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        bubbles.forEach((bubble, index) => {
            const speed = 1 + (index * 0.1);
            bubble.style.transform = `translateY(${rate * speed}px)`;
        });
    });
    
    // Generate random bubbles dynamically (optional)
    if (window.innerWidth > 768) {
        generateRandomBubbles();
    }
}

// Generate additional random bubbles
function generateRandomBubbles() {
    const bubbleContainer = document.querySelector('.bubble-animation');
    const bubbleCount = 5;
    
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bobble';
        
        // Random properties
        const size = Math.random() * 100 + 50;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const duration = 15 + Math.random() * 20;
        const delay = Math.random() * 15;
        
        // Random color
        const colors = [
            'radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.4), rgba(59, 130, 246, 0.1))',
            'radial-gradient(circle at 30% 30%, rgba(139, 92, 246, 0.4), rgba(139, 92, 246, 0.1))',
            'radial-gradient(circle at 30% 30%, rgba(16, 185, 129, 0.4), rgba(16, 185, 129, 0.1))',
            'radial-gradient(circle at 30% 30%, rgba(245, 158, 11, 0.4), rgba(245, 158, 11, 0.1))',
            'radial-gradient(circle at 30% 30%, rgba(239, 68, 68, 0.4), rgba(239, 68, 68, 0.1))'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Apply styles
        bubble.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            top: ${top}%;
            background: ${color};
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            position: absolute;
            border-radius: 50%;
            animation: bobble ${duration}s infinite ease-in-out;
            opacity: 0.4;
            filter: blur(1px);
            z-index: -1;
        `;
        
        bubbleContainer.appendChild(bubble);
    }
}

// Add this to your existing DOMContentLoaded event
document.addEventListener('DOMContentLoaded', () => {
    // ... existing code ...
    initBubbleAnimations();
    // ... existing code ...
});

// Handle window resize for bubble optimization
window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
        // Hide extra bubbles on mobile
        const bubbles = document.querySelectorAll('.bobble');
        bubbles.forEach((bubble, index) => {
            if (index > 7) {
                bubble.style.display = 'none';
            }
        });
    } else {
        // Show all bubbles on desktop
        const bubbles = document.querySelectorAll('.bobble');
        bubbles.forEach(bubble => {
            bubble.style.display = 'block';
        });
    }
});