/**
 * Animations JavaScript File - Dr. Abdullah Safwat Clinic
 * Version: 1.0.0
 */

 (function() {
    'use strict';

    // ============================================
    // Parallax Effects
    // ============================================
    function initParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.parallax || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // ============================================
    // Hover Animations
    // ============================================
    function initHoverAnimations() {
        // 3D tilt effect on cards
        const cards = document.querySelectorAll('.service-card, .credential-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });

        // Ripple effect on buttons
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                ripple.classList.add('ripple');
                
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
                ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
                
                button.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }

    // ============================================
    // Text Animation
    // ============================================
    function initTextAnimation() {
        const animatedTexts = document.querySelectorAll('.animate-text');
        
        animatedTexts.forEach(text => {
            const words = text.textContent.split(' ');
            text.innerHTML = '';
            
            words.forEach((word, index) => {
                const span = document.createElement('span');
                span.textContent = word + ' ';
                span.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.1}s`;
                span.style.opacity = '0';
                text.appendChild(span);
            });
        });
    }

    // ============================================
    // Typing Effect
    // ============================================
    function initTypingEffect() {
        const typingElements = document.querySelectorAll('.typing-effect');
        
        typingElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            element.style.width = '0';
            
            let i = 0;
            function typeWriter() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                }
            }
            
            // Start typing when element is in view
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        typeWriter();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(element);
        });
    }

    // ============================================
    // Floating Elements
    // ============================================
    function initFloatingElements() {
        const floatingElements = document.querySelectorAll('.float-animation');
        
        floatingElements.forEach((element, index) => {
            element.style.animation = `float ${3 + index}s ease-in-out infinite`;
            element.style.animationDelay = `${index * 0.5}s`;
        });
    }

    // ============================================
    // Mouse Trail Effect
    // ============================================
    function initMouseTrail() {
        const trail = document.createElement('div');
        trail.className = 'mouse-trail';
        document.body.appendChild(trail);

        let mouseX = 0;
        let mouseY = 0;
        let trailX = 0;
        let trailY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateTrail() {
            trailX += (mouseX - trailX) * 0.1;
            trailY += (mouseY - trailY) * 0.1;

            trail.style.transform = `translate(${trailX}px, ${trailY}px)`;

            requestAnimationFrame(animateTrail);
        }

        animateTrail();

        // Hide trail when mouse leaves window
        document.addEventListener('mouseleave', () => {
            trail.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            trail.style.opacity = '1';
        });
    }

    // ============================================
    // Scroll Reveal
    // ============================================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Add random delay for child elements
                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        child.style.animationDelay = `${index * 0.1}s`;
                    });
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    // ============================================
    // Particle Background
    // ============================================
    function initParticles() {
        const particlesContainer = document.querySelector('.particles');
        if (!particlesContainer) return;

        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 5 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 10;

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(234, 179, 8, ${Math.random() * 0.3});
                border-radius: 50%;
                left: ${posX}%;
                top: ${posY}%;
                animation: float ${duration}s ease-in-out infinite;
                animation-delay: -${delay}s;
            `;

            particlesContainer.appendChild(particle);
        }
    }

    // ============================================
    // Counter Animation on Scroll
    // ============================================
    function initCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.dataset.count);
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;

                    function updateCounter() {
                        current += step;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    }

                    updateCounter();
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // ============================================
    // Progress Bar Animation
    // ============================================
    function initProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar[data-progress]');
        
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const progress = bar.dataset.progress;
                    
                    setTimeout(() => {
                        bar.style.width = progress + '%';
                    }, 200);
                    
                    progressObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => {
            progressObserver.observe(bar);
        });
    }

    // ============================================
    // Initialize All Animations
    // ============================================
    document.addEventListener('DOMContentLoaded', () => {
        initParallax();
        initHoverAnimations();
        initTextAnimation();
        initTypingEffect();
        initFloatingElements();
        initMouseTrail();
        initScrollReveal();
        initParticles();
        initCounters();
        initProgressBars();
    });

    // Add animation styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .mouse-trail {
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid var(--accent-gold);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.1s ease;
            mix-blend-mode: difference;
            box-shadow: 0 0 20px var(--accent-gold);
        }

        .particle {
            pointer-events: none;
            z-index: -1;
        }

        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }

        .reveal.revealed {
            opacity: 1;
            transform: translateY(0);
        }

        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        }

        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }

        @keyframes float {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-20px);
            }
        }

        .toast-message {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 30px;
            background: var(--white);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xl);
            border-right: 4px solid var(--accent-gold);
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 9999;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        }

        .toast-message.show {
            transform: translateX(0);
        }

        .toast-message i {
            font-size: 24px;
            color: var(--accent-gold);
        }

        .toast-message.success {
            border-right-color: #10b981;
        }

        .toast-message.success i {
            color: #10b981;
        }

        .error-message {
            color: #ef4444;
            font-size: 12px;
            margin-top: 5px;
            padding-right: 10px;
        }

        input.error,
        select.error,
        textarea.error {
            border-color: #ef4444 !important;
        }

        .menu-open {
            overflow: hidden;
        }
    `;

    document.head.appendChild(style);

})();