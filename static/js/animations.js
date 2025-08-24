// SparkBubble 2025 - Advanced Animation System

class AnimationController {
    constructor() {
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupHoverAnimations();
        this.setupLoadingAnimations();
        this.setupParticleEffects();
        this.setupScrollAnimations();
        console.log('✨ Animations initialized successfully!');
    }

    // Enhanced Intersection Observer for scroll animations
    setupIntersectionObserver() {
        const options = {
            threshold: [0.1, 0.3, 0.5],
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Add staggered animation delay
                    setTimeout(() => {
                        this.animateElement(entry.target);
                    }, index * 100);
                    
                    // Unobserve to prevent re-triggering
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        // Observe elements with animation classes
        this.observeElements(observer);
    }

    observeElements(observer) {
        const selectors = [
            '.hero-badge',
            '.hero-title',
            '.hero-description',
            '.hero-buttons',
            '.hero-stats',
            '.hero-visual',
            '.section-badge',
            '.section-title',
            '.section-description',
            '.service-card',
            '.feature-item',
            '.project-card',
            '.process-step',
            '.testimonial-card',
            '.contact-item',
            '.about-visual'
        ];

        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                // Add initial hidden state
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                // Add animation class for identification
                element.classList.add('animate-element');
                
                // Observe for intersection
                observer.observe(element);
            });
        });
    }

    animateElement(element) {
        // Determine animation type based on element class
        const animationType = this.getAnimationType(element);
        
        switch (animationType) {
            case 'fadeInUp':
                this.fadeInUp(element);
                break;
            case 'fadeInLeft':
                this.fadeInLeft(element);
                break;
            case 'fadeInRight':
                this.fadeInRight(element);
                break;
            case 'scaleIn':
                this.scaleIn(element);
                break;
            case 'slideInUp':
                this.slideInUp(element);
                break;
            default:
                this.fadeInUp(element);
        }
    }

    getAnimationType(element) {
        if (element.classList.contains('hero-visual') || 
            element.classList.contains('about-visual')) {
            return 'scaleIn';
        }
        if (element.classList.contains('feature-item')) {
            return 'fadeInLeft';
        }
        if (element.classList.contains('contact-item')) {
            return 'fadeInRight';
        }
        if (element.classList.contains('service-card') || 
            element.classList.contains('project-card') ||
            element.classList.contains('testimonial-card')) {
            return 'slideInUp';
        }
        return 'fadeInUp';
    }

    // Animation functions
    fadeInUp(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    }

    fadeInLeft(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateX(0)';
        element.style.transform = 'translateY(0)';
    }

    fadeInRight(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateX(0)';
        element.style.transform = 'translateY(0)';
    }

    scaleIn(element) {
        element.style.opacity = '1';
        element.style.transform = 'scale(1) translateY(0)';
    }

    slideInUp(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        
        // Add bounce effect for cards
        setTimeout(() => {
            element.style.transform = 'translateY(-5px)';
            setTimeout(() => {
                element.style.transform = 'translateY(0)';
            }, 150);
        }, 400);
    }

    // Hover animations
    setupHoverAnimations() {
        // Service cards
        this.setupCardHovers('.service-card');
        this.setupCardHovers('.project-card');
        this.setupCardHovers('.testimonial-card');
        
        // Button animations
        this.setupButtonHovers();
        
        // Icon animations
        this.setupIconHovers();
    }

    setupCardHovers(selector) {
        const cards = document.querySelectorAll(selector);
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
                card.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
                card.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '';
                card.style.transition = 'all 0.3s ease';
            });
        });
    }

    setupButtonHovers() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-2px) scale(1.05)';
                button.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0) scale(1)';
                button.style.transition = 'all 0.3s ease';
            });
        });
    }

    setupIconHovers() {
        const icons = document.querySelectorAll('.service-icon, .feature-icon, .contact-icon');
        
        icons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                icon.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.transition = 'all 0.3s ease';
            });
        });
    }

    // Loading animations
    setupLoadingAnimations() {
        // Staggered reveal for navigation items
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach((link, index) => {
            link.style.opacity = '0';
            link.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                link.style.opacity = '1';
                link.style.transform = 'translateY(0)';
                link.style.transition = 'all 0.5s ease';
            }, 100 + (index * 50));
        });

        // Hero content reveal
        setTimeout(() => {
            this.revealHeroContent();
        }, 500);
    }

    revealHeroContent() {
        const heroElements = [
            '.hero-badge',
            '.hero-title',
            '.hero-description',
            '.hero-buttons',
            '.hero-stats'
        ];

        heroElements.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                    element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                }, index * 200);
            }
        });
    }

    // Particle effects for hero section
    setupParticleEffects() {
        const canvas = this.createParticleCanvas();
        if (canvas) {
            this.initParticles(canvas);
        }
    }

    createParticleCanvas() {
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return null;

        const canvas = document.createElement('canvas');
        canvas.id = 'particles-canvas';
        canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;

        heroSection.appendChild(canvas);
        return canvas;
    }

    initParticles(canvas) {
        const ctx = canvas.getContext('2d');
        const particles = [];
        const particleCount = 50;

        // Resize canvas
        const resizeCanvas = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // Particle class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 2 + 1;
                this.opacity = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(37, 99, 235, ${this.opacity})`;
                ctx.fill();
            }
        }

        // Create particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });

            // Draw connections
            this.drawConnections(ctx, particles);

            requestAnimationFrame(animate);
        };

        animate();
    }

    drawConnections(ctx, particles) {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    const opacity = (100 - distance) / 100 * 0.2;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(37, 99, 235, ${opacity})`;
                    ctx.stroke();
                }
            }
        }
    }

    // Scroll-based animations
    setupScrollAnimations() {
        let ticking = false;

        const updateScrollAnimations = () => {
            const scrollTop = window.pageYOffset;
            
            // Parallax effect for hero
            const hero = document.querySelector('.hero-content');
            if (hero && scrollTop < window.innerHeight) {
                const speed = scrollTop * 0.5;
                hero.style.transform = `translateY(${speed}px)`;
            }

            // Navbar background change
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                if (scrollTop > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            }

            // Progress indicator
            this.updateScrollProgress();

            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollAnimations);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick);
    }

    updateScrollProgress() {
        let progressBar = document.querySelector('.scroll-progress');
        
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress';
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: linear-gradient(90deg, #2563eb, #3b82f6);
                z-index: 9999;
                transition: width 0.1s ease;
            `;
            document.body.appendChild(progressBar);
        }

        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = `${Math.min(scrollPercent, 100)}%`;
    }

    // Utility functions
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }

    lerp(start, end, factor) {
        return start + (end - start) * factor;
    }

    // Performance optimization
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

    // Responsive animations
    setupResponsiveAnimations() {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (mediaQuery.matches) {
            // Disable animations for users who prefer reduced motion
            this.disableAnimations();
        }

        mediaQuery.addListener((e) => {
            if (e.matches) {
                this.disableAnimations();
            } else {
                this.enableAnimations();
            }
        });
    }

    disableAnimations() {
        const style = document.createElement('style');
        style.textContent = `
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
            }
        `;
        document.head.appendChild(style);
    }

    enableAnimations() {
        const reducedMotionStyle = document.querySelector('style[data-reduced-motion]');
        if (reducedMotionStyle) {
            reducedMotionStyle.remove();
        }
    }

    // Text animation effects
    setupTextAnimations() {
        const animatedTexts = document.querySelectorAll('[data-text-animation]');
        
        animatedTexts.forEach(element => {
            const animationType = element.getAttribute('data-text-animation');
            
            switch (animationType) {
                case 'typewriter':
                    this.typewriterEffect(element);
                    break;
                case 'fade-words':
                    this.fadeWordsEffect(element);
                    break;
                case 'slide-letters':
                    this.slideLettersEffect(element);
                    break;
            }
        });
    }

    typewriterEffect(element) {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid var(--color-blue)';
        
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }, 100);
    }

    fadeWordsEffect(element) {
        const words = element.textContent.split(' ');
        element.innerHTML = words.map(word => 
            `<span style="opacity: 0; display: inline-block;">${word}</span>`
        ).join(' ');
        
        const wordElements = element.querySelectorAll('span');
        wordElements.forEach((word, index) => {
            setTimeout(() => {
                word.style.opacity = '1';
                word.style.transition = 'opacity 0.5s ease';
            }, index * 200);
        });
    }

    slideLettersEffect(element) {
        const text = element.textContent;
        element.innerHTML = text.split('').map(letter => 
            `<span style="display: inline-block; transform: translateY(100%); opacity: 0;">${letter}</span>`
        ).join('');
        
        const letterElements = element.querySelectorAll('span');
        letterElements.forEach((letter, index) => {
            setTimeout(() => {
                letter.style.transform = 'translateY(0)';
                letter.style.opacity = '1';
                letter.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            }, index * 50);
        });
    }
}

// Initialize animation controller when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.animationController = new AnimationController();
});

// Export for external use
window.AnimationController = AnimationController;