// Animation controller for SparkBubble website
class AnimationController {
    constructor() {
        this.animatedElements = new Set();
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.initSkillBars();
        this.initScrollAnimations();
        this.initHoverEffects();
    }

    // Intersection Observer for scroll animations
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                    this.animateElement(entry.target);
                    this.animatedElements.add(entry.target);
                }
            });
        }, observerOptions);

        // Observe all animated elements
        this.observeElements();
    }

    observeElements() {
        // Service cards
        document.querySelectorAll('.service-card').forEach((card, index) => {
            card.classList.add('animate-on-scroll');
            card.style.transitionDelay = `${index * 0.1}s`;
            this.observer.observe(card);
        });

        // Project cards
        document.querySelectorAll('.project-card').forEach((card, index) => {
            card.classList.add('animate-on-scroll');
            card.style.transitionDelay = `${index * 0.1}s`;
            this.observer.observe(card);
        });

        // Testimonial cards - cascade animation
        document.querySelectorAll('.testimonial-card').forEach((card, index) => {
            card.classList.add('cascade-animation');
            this.observer.observe(card);
        });

        // Contact section elements
        document.querySelectorAll('.contact-item').forEach((item, index) => {
            item.classList.add('animate-on-scroll', 'animate-left');
            item.style.transitionDelay = `${index * 0.1}s`;
            this.observer.observe(item);
        });

        // Section titles
        document.querySelectorAll('.section-title').forEach(title => {
            title.classList.add('animate-on-scroll');
            this.observer.observe(title);
        });

        // Skills section
        const skillsSection = document.querySelector('.skills');
        if (skillsSection) {
            this.observer.observe(skillsSection);
        }
    }

    animateElement(element) {
        if (element.classList.contains('animate-on-scroll')) {
            element.classList.add('animate');
        }
        
        if (element.classList.contains('cascade-animation')) {
            element.classList.add('animate');
        }

        // Special animation for skills section
        if (element.classList.contains('skills')) {
            this.animateSkillBars();
        }
    }

    // Skill bars animation
    initSkillBars() {
        this.skillBars = document.querySelectorAll('.skill-progress');
    }

    animateSkillBars() {
        this.skillBars.forEach((bar, index) => {
            setTimeout(() => {
                const width = bar.dataset.width;
                bar.style.width = width + '%';
            }, index * 100);
        });
    }

    // Scroll-based animations
    initScrollAnimations() {
        let lastScrollY = window.scrollY;
        
        const scrollHandler = this.debounce(() => {
            const currentScrollY = window.scrollY;
            const scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up';
            
            // Navbar animation
            this.animateNavbar(currentScrollY, scrollDirection);
            
            // Parallax effects
            this.updateParallax(currentScrollY);
            
            lastScrollY = currentScrollY;
        }, 10);

        window.addEventListener('scroll', scrollHandler, { passive: true });
    }

    animateNavbar(scrollY, direction) {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        if (scrollY > 100) {
            navbar.style.transform = direction === 'down' ? 'translateY(-100%)' : 'translateY(0)';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.transform = 'translateY(0)';
            navbar.style.background = 'rgba(255, 255, 255, 0.25)';
        }
    }

    updateParallax(scrollY) {
        // Hero parallax effect
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            const parallaxSpeed = 0.5;
            heroContent.style.transform = `translateY(${scrollY * parallaxSpeed}px)`;
        }

        // Section backgrounds parallax
        document.querySelectorAll('.parallax').forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    // Hover effects
    initHoverEffects() {
        // Service cards hover
        document.querySelectorAll('.service-card').forEach(card => {
            this.addHoverEffect(card, 'service');
        });

        // Project cards hover
        document.querySelectorAll('.project-card').forEach(card => {
            this.addHoverEffect(card, 'project');
        });

        // Testimonial cards hover
        document.querySelectorAll('.testimonial-card').forEach(card => {
            this.addHoverEffect(card, 'testimonial');
        });

        // Button hover effects
        document.querySelectorAll('.cta-button, .project-btn, .submit-btn').forEach(btn => {
            this.addButtonHoverEffect(btn);
        });

        // Nav links hover effect
        document.querySelectorAll('.nav-link').forEach(link => {
            this.addNavLinkHoverEffect(link);
        });
    }

    addHoverEffect(element, type) {
        element.addEventListener('mouseenter', () => {
            element.style.transform = 'translateY(-8px) scale(1.02)';
            element.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translateY(0) scale(1)';
            element.style.boxShadow = '';
        });
    }

    addButtonHoverEffect(button) {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-2px)';
            button.style.boxShadow = '0 10px 25px rgba(0, 123, 255, 0.3)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
            button.style.boxShadow = '';
        });
    }

    addNavLinkHoverEffect(link) {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-1px)';
        });

        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0)';
        });
    }

    // Page load animations
    static initPageLoadAnimations() {
        // Stagger animation for hero content
        const heroElements = document.querySelectorAll('.hero-content > *');
        heroElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.8s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200 + 500); // Start after 500ms
        });

        // Navbar slide in
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            navbar.style.transform = 'translateY(-100%)';
            setTimeout(() => {
                navbar.style.transition = 'transform 0.8s ease';
                navbar.style.transform = 'translateY(0)';
            }, 300);
        }
    }

    // Utility: debounce function
    debounce(func, wait) {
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

    // Cleanup
    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
        this.animatedElements.clear();
    }
}

// Text typing animation
class TypingAnimation {
    constructor(element, texts, options = {}) {
        this.element = element;
        this.texts = texts;
        this.options = {
            typeSpeed: 50,
            deleteSpeed: 30,
            pauseTime: 2000,
            loop: true,
            ...options
        };
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
        this.start();
    }

    start() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.currentTextIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.currentCharIndex - 1);
            this.currentCharIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.currentCharIndex + 1);
            this.currentCharIndex++;
        }

        let typeSpeed = this.isDeleting ? this.options.deleteSpeed : this.options.typeSpeed;

        if (!this.isDeleting && this.currentCharIndex === currentText.length) {
            typeSpeed = this.options.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.currentCharIndex === 0) {
            this.isDeleting = false;
            this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main animation controller
    const animationController = new AnimationController();
    
    // Initialize page load animations
    AnimationController.initPageLoadAnimations();
    
    // Initialize typing animation for hero subtitle (if needed)
    const typingElement = document.querySelector('.typing-animation');
    if (typingElement) {
        const texts = [
            'Développement Web Moderne',
            'Modern Web Development',
            'Innovation Numérique',
            'Digital Innovation'
        ];
        new TypingAnimation(typingElement, texts);
    }
    
    console.log('Animations initialized successfully! ✨');
});

// Export for external use
window.AnimationController = AnimationController;
window.TypingAnimation = TypingAnimation;
