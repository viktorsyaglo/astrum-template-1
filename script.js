// FAQ Accordion
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
    
    // Dropdown Menu Handler
    const dropdownToggle = document.querySelectorAll('.dropdown-toggle');
    
    // Function to check if we're on mobile
    function isMobile() {
        return window.innerWidth <= 768;
    }
    
    dropdownToggle.forEach(toggle => {
        const dropdown = toggle.closest('.dropdown');
        
        toggle.addEventListener('click', function(e) {
            if (isMobile()) {
                // Mobile: toggle on click
                e.preventDefault();
                e.stopPropagation();
                
                // Close other dropdowns
                document.querySelectorAll('.dropdown').forEach(d => {
                    if (d !== dropdown) {
                        d.classList.remove('active');
                    }
                });
                
                // Toggle current dropdown
                dropdown.classList.toggle('active');
            } else {
                // Desktop: prevent default link behavior (hover handles dropdown)
                e.preventDefault();
            }
        });
    });
    
    // Close dropdowns when clicking outside (mobile)
    document.addEventListener('click', function(e) {
        if (isMobile()) {
            const clickedDropdown = e.target.closest('.dropdown');
            if (!clickedDropdown) {
                document.querySelectorAll('.dropdown').forEach(d => {
                    d.classList.remove('active');
                });
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (!isMobile()) {
            // Reset dropdown states on desktop
            document.querySelectorAll('.dropdown').forEach(d => {
                d.classList.remove('active');
            });
        }
    });
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        // Ensure menu is properly displayed on desktop on page load
        if (!isMobile()) {
            navMenu.style.display = '';
            navMenu.style.opacity = '';
            navMenu.style.transform = '';
            navMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        }
        // Function to close menu with animation
        function closeMenuWithAnimation() {
            if (isMobile()) {
                navMenu.style.opacity = '0';
                navMenu.style.transform = 'translateY(-20px)';
                setTimeout(() => {
                    navMenu.classList.remove('active');
                    navMenu.style.display = 'none';
                }, 300);
            } else {
                navMenu.classList.remove('active');
            }
            mobileMenuBtn.classList.remove('active');
        }
        
        // Function to open menu with animation
        function openMenuWithAnimation() {
            if (isMobile()) {
                navMenu.style.display = 'flex';
                navMenu.classList.add('active');
                // Force reflow to ensure display change is applied
                navMenu.offsetHeight;
                navMenu.style.opacity = '1';
                navMenu.style.transform = 'translateY(0)';
            } else {
                navMenu.classList.add('active');
            }
            mobileMenuBtn.classList.add('active');
        }
        
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const isActive = navMenu.classList.contains('active');
            
            if (isActive) {
                closeMenuWithAnimation();
            } else {
                openMenuWithAnimation();
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                if (navMenu.classList.contains('active')) {
                    closeMenuWithAnimation();
                }
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (!isMobile()) {
                // Reset all styles for desktop
                navMenu.style.opacity = '';
                navMenu.style.transform = '';
                navMenu.style.display = '';
                navMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close mobile menu if open
                    if (navMenu.classList.contains('active')) {
                        if (isMobile()) {
                            navMenu.style.opacity = '0';
                            navMenu.style.transform = 'translateY(-20px)';
                            setTimeout(() => {
                                navMenu.classList.remove('active');
                                navMenu.style.display = 'none';
                            }, 300);
                        } else {
                            navMenu.classList.remove('active');
                        }
                        mobileMenuBtn.classList.remove('active');
                    }
                }
            }
        });
    });
    
    // Form submission handler
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }
    
    // Header scroll effect
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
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
    
    // Observe elements for animation
    document.querySelectorAll('.spec-card, .blog-card, .stat-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

