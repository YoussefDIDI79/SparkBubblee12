// Particle system for SparkBubble hero section
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        this.animationId = null;
        
        this.config = {
            particleCount: 60,
            particleSize: 2,
            connectionDistance: 150,
            mouseRadius: 100,
            colors: {
                particles: 'rgba(0, 123, 255, 0.6)',
                connections: 'rgba(0, 123, 255, 0.2)',
                mouseConnections: 'rgba(0, 123, 255, 0.4)'
            },
            speed: {
                min: 0.5,
                max: 1.5
            }
        };
        
        this.init();
    }

    init() {
        this.resize();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        this.particles = [];
        
        for (let i = 0; i < this.config.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * (this.config.speed.max - this.config.speed.min) + this.config.speed.min,
                vy: (Math.random() - 0.5) * (this.config.speed.max - this.config.speed.min) + this.config.speed.min,
                size: Math.random() * this.config.particleSize + 1,
                opacity: Math.random() * 0.5 + 0.3
            });
        }
    }

    bindEvents() {
        // Mouse move event
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });

        // Mouse leave event
        this.canvas.addEventListener('mouseleave', () => {
            this.mouse.x = -1000;
            this.mouse.y = -1000;
        });

        // Resize event
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
    }

    updateParticles() {
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Bounce off edges
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.vx *= -1;
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.vy *= -1;
            }

            // Keep particles within bounds
            particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));

            // Mouse interaction
            const dx = this.mouse.x - particle.x;
            const dy = this.mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < this.config.mouseRadius) {
                const force = (this.config.mouseRadius - distance) / this.config.mouseRadius;
                const angle = Math.atan2(dy, dx);
                particle.vx -= Math.cos(angle) * force * 0.5;
                particle.vy -= Math.sin(angle) * force * 0.5;
            }

            // Fade in/out based on scroll position
            const scrollPercent = window.scrollY / window.innerHeight;
            particle.opacity = Math.max(0.1, 0.6 - scrollPercent);
        });
    }

    drawParticles() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw connections first
        this.drawConnections();

        // Draw particles
        this.particles.forEach(particle => {
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = this.config.colors.particles.replace('0.6', particle.opacity);
            this.ctx.fill();
        });
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.config.connectionDistance) {
                    const opacity = (this.config.connectionDistance - distance) / this.config.connectionDistance;
                    
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.strokeStyle = this.config.colors.connections.replace('0.2', opacity * 0.3);
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            }

            // Mouse connections
            const dx = this.mouse.x - this.particles[i].x;
            const dy = this.mouse.y - this.particles[i].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < this.config.mouseRadius) {
                const opacity = (this.config.mouseRadius - distance) / this.config.mouseRadius;
                
                this.ctx.beginPath();
                this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                this.ctx.lineTo(this.mouse.x, this.mouse.y);
                this.ctx.strokeStyle = this.config.colors.mouseConnections.replace('0.4', opacity * 0.6);
                this.ctx.lineWidth = 2;
                this.ctx.stroke();
            }
        }
    }

    animate() {
        this.updateParticles();
        this.drawParticles();
        this.animationId = requestAnimationFrame(() => this.animate());
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        this.canvas.removeEventListener('mousemove', this.boundMouseMove);
        window.removeEventListener('resize', this.boundResize);
    }
}

// Floating elements animation
class FloatingElements {
    constructor() {
        this.elements = [];
        this.init();
    }

    init() {
        this.createFloatingElements();
        this.animate();
    }

    createFloatingElements() {
        const shapes = ['circle', 'triangle', 'square'];
        const colors = ['rgba(0, 123, 255, 0.1)', 'rgba(102, 179, 255, 0.1)', 'rgba(0, 86, 179, 0.1)'];
        
        for (let i = 0; i < 10; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = Math.random() * 100 + 50;
            
            element.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: ${shape === 'circle' ? '50%' : shape === 'triangle' ? '0' : '10%'};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                pointer-events: none;
                z-index: 1;
                ${shape === 'triangle' ? 'clip-path: polygon(50% 0%, 0% 100%, 100% 100%);' : ''}
            `;
            
            // Add to hero section
            const heroSection = document.querySelector('.hero');
            if (heroSection) {
                heroSection.appendChild(element);
            }
            
            this.elements.push({
                element,
                x: parseFloat(element.style.left),
                y: parseFloat(element.style.top),
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                rotation: 0,
                rotationSpeed: (Math.random() - 0.5) * 2
            });
        }
    }

    animate() {
        this.elements.forEach(item => {
            // Update position
            item.x += item.vx;
            item.y += item.vy;
            item.rotation += item.rotationSpeed;

            // Bounce off edges
            if (item.x <= 0 || item.x >= 100) item.vx *= -1;
            if (item.y <= 0 || item.y >= 100) item.vy *= -1;

            // Keep within bounds
            item.x = Math.max(0, Math.min(100, item.x));
            item.y = Math.max(0, Math.min(100, item.y));

            // Apply transforms
            item.element.style.left = `${item.x}%`;
            item.element.style.top = `${item.y}%`;
            item.element.style.transform = `rotate(${item.rotation}deg)`;
        });

        requestAnimationFrame(() => this.animate());
    }

    destroy() {
        this.elements.forEach(item => {
            if (item.element.parentNode) {
                item.element.parentNode.removeChild(item.element);
            }
        });
        this.elements = [];
    }
}

// Initialize particle system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particles-canvas');
    
    if (canvas) {
        // Initialize particle system
        const particleSystem = new ParticleSystem(canvas);
        
        // Initialize floating elements
        const floatingElements = new FloatingElements();
        
        // Pause animations when tab is not visible (performance optimization)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                if (particleSystem.animationId) {
                    cancelAnimationFrame(particleSystem.animationId);
                }
            } else {
                particleSystem.animate();
            }
        });
        
        // Reduce particles on mobile for better performance
        if (window.innerWidth < 768) {
            particleSystem.config.particleCount = 30;
            particleSystem.createParticles();
        }
        
        console.log('Particle system initialized! ✨');
        
        // Clean up on page unload
        window.addEventListener('beforeunload', () => {
            particleSystem.destroy();
            floatingElements.destroy();
        });
    }
});

// Export for external use
window.ParticleSystem = ParticleSystem;
window.FloatingElements = FloatingElements;
