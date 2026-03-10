/**
 * Main JavaScript File - Dr. Abdullah Safwat Clinic
 * Version: 1.0.0
 */

 (function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const body = document.body;
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('progressBar');
    const header = document.querySelector('.header');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');
    const heroSlides = document.querySelectorAll('.hero-slide');
    const sliderPrev = document.getElementById('sliderPrev');
    const sliderNext = document.getElementById('sliderNext');
    const sliderDots = document.getElementById('sliderDots');
    const testimonialsWrapper = document.getElementById('testimonialsWrapper');
    const testimonialPrev = document.getElementById('testimonialPrev');
    const testimonialNext = document.getElementById('testimonialNext');
    const statNumbers = document.querySelectorAll('.stat-number');

    // ============================================
    // Variables
    // ============================================
    let currentSlide = 0;
    let currentTestimonial = 0;
    let testimonialInterval;
    let heroInterval;
    let isAnimating = false;
    let scrollTimeout;

    // ============================================
    // Preloader
    // ============================================
    function initPreloader() {
        if (!preloader) return;

        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 30;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                setTimeout(() => {
                    preloader.classList.add('hidden');
                    body.classList.add('loaded');
                    
                    setTimeout(() => {
                        preloader.style.display = 'none';
                    }, 500);
                }, 500);
            }
            
            if (progressBar) {
                progressBar.style.width = progress + '%';
            }
        }, 200);

        // Fallback
        window.addEventListener('load', () => {
            if (progress < 100) {
                progress = 100;
                if (progressBar) {
                    progressBar.style.width = '100%';
                }
                setTimeout(() => {
                    preloader.classList.add('hidden');
                    body.classList.add('loaded');
                }, 500);
            }
        });
    }

    // ============================================
    // Header Scroll Effect
    // ============================================
    function initHeaderScroll() {
        if (!header) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // ============================================
    // Mobile Menu
    // ============================================
    function initMobileMenu() {
        if (!menuToggle || !navMenu) return;

        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            body.classList.toggle('menu-open');
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                body.classList.remove('menu-open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                body.classList.remove('menu-open');
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                body.classList.remove('menu-open');
            }
        });
    }

    // ============================================
    // Active Navigation Highlight
    // ============================================
    function initActiveNav() {
        const sections = document.querySelectorAll('section[id]');

        function updateActiveNav() {
            const scrollPosition = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        const href = link.getAttribute('href');
                        if (href === `#${sectionId}` || href === `${sectionId}.html`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }

        window.addEventListener('scroll', throttle(updateActiveNav, 100));
        updateActiveNav();
    }

    // ============================================
    // Hero Slider
    // ============================================
    function initHeroSlider() {
        if (!heroSlides.length) return;

        function showSlide(index) {
            if (isAnimating) return;
            isAnimating = true;

            heroSlides.forEach(slide => {
                slide.classList.remove('active');
            });

            heroSlides[index].classList.add('active');

            // Update dots
            const dots = document.querySelectorAll('.dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });

            setTimeout(() => {
                isAnimating = false;
            }, 800);
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % heroSlides.length;
            showSlide(currentSlide);
            resetHeroInterval();
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
            showSlide(currentSlide);
            resetHeroInterval();
        }

        function resetHeroInterval() {
            clearInterval(heroInterval);
            heroInterval = setInterval(nextSlide, 5000);
        }

        // Create dots
        if (sliderDots) {
            heroSlides.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    showSlide(index);
                    currentSlide = index;
                    resetHeroInterval();
                });
                sliderDots.appendChild(dot);
            });
        }

        // Event listeners
        if (sliderNext) {
            sliderNext.addEventListener('click', nextSlide);
        }
        if (sliderPrev) {
            sliderPrev.addEventListener('click', prevSlide);
        }

        // Start autoplay
        resetHeroInterval();

        // Pause on hover
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.addEventListener('mouseenter', () => {
                clearInterval(heroInterval);
            });
            hero.addEventListener('mouseleave', () => {
                resetHeroInterval();
            });
        }
    }

    // ============================================
    // Testimonials Slider
    // ============================================
    function initTestimonialsSlider() {
        if (!testimonialsWrapper) return;

        const testimonialCards = document.querySelectorAll('.testimonial-card');
        if (!testimonialCards.length) return;

        function showTestimonial(index) {
            if (index < 0) {
                index = testimonialCards.length - 1;
            } else if (index >= testimonialCards.length) {
                index = 0;
            }

            currentTestimonial = index;
            
            testimonialCards.forEach((card, i) => {
                if (i === index) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 500);
                }
            });
        }

        function nextTestimonial() {
            showTestimonial(currentTestimonial + 1);
            resetTestimonialInterval();
        }

        function prevTestimonial() {
            showTestimonial(currentTestimonial - 1);
            resetTestimonialInterval();
        }

        function resetTestimonialInterval() {
            clearInterval(testimonialInterval);
            testimonialInterval = setInterval(nextTestimonial, 6000);
        }

        // Initialize
        showTestimonial(0);
        resetTestimonialInterval();

        // Event listeners
        if (testimonialNext) {
            testimonialNext.addEventListener('click', nextTestimonial);
        }
        if (testimonialPrev) {
            testimonialPrev.addEventListener('click', prevTestimonial);
        }

        // Pause on hover
        testimonialsWrapper.addEventListener('mouseenter', () => {
            clearInterval(testimonialInterval);
        });
        testimonialsWrapper.addEventListener('mouseleave', () => {
            resetTestimonialInterval();
        });
    }

    // ============================================
    // Counter Animation
    // ============================================
    function initCounterAnimation() {
        if (!statNumbers.length) return;

        function animateNumber(element) {
            const target = parseInt(element.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            function updateNumber() {
                current += step;
                if (current < target) {
                    element.textContent = Math.floor(current);
                    requestAnimationFrame(updateNumber);
                } else {
                    element.textContent = target;
                }
            }

            updateNumber();
        }

        // Intersection Observer for counters
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumber(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(number => {
            observer.observe(number);
        });
    }

    // ============================================
    // Back to Top Button
    // ============================================
    function initBackToTop() {
        if (!backToTop) return;

        window.addEventListener('scroll', throttle(() => {
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }, 100));

        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.offsetTop - headerHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ============================================
    // AOS Initialization
    // ============================================
    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                once: true,
                offset: 100,
                delay: 100,
                easing: 'ease-in-out'
            });
        }
    }

    // ============================================
    // Form Validation
    // ============================================
    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                let isValid = true;
                const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        isValid = false;
                        showError(input, 'هذا الحقل مطلوب');
                    } else if (input.type === 'email' && !isValidEmail(input.value)) {
                        isValid = false;
                        showError(input, 'البريد الإلكتروني غير صحيح');
                    } else if (input.type === 'tel' && !isValidPhone(input.value)) {
                        isValid = false;
                        showError(input, 'رقم الهاتف غير صحيح');
                    } else {
                        removeError(input);
                    }
                });

                if (isValid) {
                    // Submit form (replace with actual submission)
                    showSuccessMessage('تم إرسال النموذج بنجاح!');
                    form.reset();
                }
            });
        });
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isValidPhone(phone) {
        return /^[\d\+\-\(\)\s]{10,}$/.test(phone);
    }

    function showError(input, message) {
        removeError(input);
        
        const formGroup = input.closest('.form-group');
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        formGroup.appendChild(error);
        
        input.classList.add('error');
    }

    function removeError(input) {
        const formGroup = input.closest('.form-group');
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        input.classList.remove('error');
    }

    function showSuccessMessage(message) {
        const toast = document.createElement('div');
        toast.className = 'toast-message success';
        toast.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    // ============================================
    // Lazy Loading Images
    // ============================================
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // ============================================
    // Utility Functions
    // ============================================
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    function debounce(func, wait) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), wait);
        };
    }

    // ============================================
    // Initialize Everything
    // ============================================
    document.addEventListener('DOMContentLoaded', () => {
        initPreloader();
        initHeaderScroll();
        initMobileMenu();
        initActiveNav();
        initHeroSlider();
        initTestimonialsSlider();
        initCounterAnimation();
        initBackToTop();
        initSmoothScroll();
        initAOS();
        initFormValidation();
        initLazyLoading();
    });

    // Handle window resize
    window.addEventListener('resize', debounce(() => {
        // Reinitialize any responsive components if needed
    }, 250));

})();