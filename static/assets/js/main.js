document.addEventListener('DOMContentLoaded', () => {
    const isMobile = window.matchMedia('(max-width: 991.98px)').matches;
    
    // FIXED Loader Logic
    const loaderWrapper = document.getElementById('loader');
    
    // Force hide loader after a maximum time regardless of other conditions
    const maxLoaderTime = 3000; // 3 seconds max
    
    function hideLoader() {
        if (loaderWrapper) {
            loaderWrapper.classList.add('loaded');
            setTimeout(() => {
                loaderWrapper.style.display = 'none';
            }, 1200);
        }
    }
    
    // Hide loader after animation completes or max time
    setTimeout(hideLoader, maxLoaderTime);

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    // MOBILE NAVBAR LOGIC - ENHANCED
    const navbarCollapse = document.getElementById('navbarNav');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarOverlay = document.querySelector('.navbar-overlay');

    if (navbarToggler && navbarCollapse) {
        // Enhanced show/hide logic
        navbarCollapse.addEventListener('show.bs.collapse', function () {
            document.body.classList.add('mobile-nav-active');
            // Store current scroll position
            document.body.dataset.scrollY = window.scrollY;
            document.body.style.top = `-${window.scrollY}px`;
        });

        navbarCollapse.addEventListener('hide.bs.collapse', function () {
            document.body.classList.remove('mobile-nav-active');
            // Restore scroll position
            const scrollY = document.body.dataset.scrollY;
            document.body.style.top = '';
            window.scrollTo(0, parseInt(scrollY || '0'));
        });

        // Enhanced overlay click handling
        if (navbarOverlay) {
            navbarOverlay.addEventListener('click', function() {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
                bsCollapse.hide();
            });
        }
        
        // Close menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 991) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse && navbarCollapse.classList.contains('show')) {
                    bsCollapse.hide();
                }
            }
        });
    }
    
    // Enhanced smooth scroll with better mobile handling
    document.querySelectorAll('a[href^="#"], .mobile-accordion .dropdown-item').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Don't interfere with accordion toggles
            if (this.dataset.bsToggle === 'collapse') return;
            
            const targetId = this.getAttribute('href');
            
            if (!targetId || targetId.startsWith('services/')) {
                // External link, close menu and navigate
                if (document.body.classList.contains('mobile-nav-active')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
                    bsCollapse.hide();
                }
                return;
            }

            e.preventDefault();
            
            // Close mobile menu first
            if (document.body.classList.contains('mobile-nav-active')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
                bsCollapse.hide();
                
                // Wait for menu to close before scrolling
                setTimeout(() => {
                    performScroll(targetId);
                }, 400);
            } else {
                performScroll(targetId);
            }
        });
    });

    function performScroll(targetId) {
        if (targetId === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                window.scrollTo({
                    top: Math.max(0, offsetPosition),
                    behavior: 'smooth'
                });
            }
        }
    }

    // Animation on Scroll
    if (!isMobile) {
        const animateElements = document.querySelectorAll('.animate-up');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        animateElements.forEach(element => observer.observe(element));
    } else {
        document.querySelectorAll('.animate-up').forEach(el => el.classList.add('show'));
    }
    
    // NEW INTERACTIVE PARTICLE ANIMATION SCRIPT
    class ParticleSystem {
        constructor(canvas) {
            this.canvas = canvas;
            this.ctx = canvas.getContext('2d');
            this.particles = [];
            this.mouse = { x: undefined, y: undefined, radius: 150 }; // Radius for mouse interaction
            this.animationId = null;
            
            this.init();
            this.bindEvents();
            this.animate();
        }
        
        init() {
            this.resize();
            this.createParticles();
        }
        
        resize() {
            this.canvas.width = this.canvas.offsetWidth;
            this.canvas.height = this.canvas.offsetHeight;
        }
        
        createParticles() {
            const particleCount = Math.floor((this.canvas.width * this.canvas.height) / 10000);
            for (let i = 0; i < particleCount; i++) {
                this.particles.push({
                    x: Math.random() * this.canvas.width,
                    y: Math.random() * this.canvas.height,
                    vx: (Math.random() - 0.5) * 0.2, // Slow drift
                    vy: (Math.random() - 0.5) * 0.2,
                    size: Math.random() * 1.5 + 1,
                    color: 'rgba(255, 255, 255, 0.7)'
                });
            }
        }
        
        bindEvents() {
            window.addEventListener('resize', () => {
                this.resize();
                this.particles = [];
                this.createParticles();
            });
            const heroSection = document.getElementById('hero');
            heroSection.addEventListener('mousemove', (e) => {
                const rect = this.canvas.getBoundingClientRect();
                this.mouse.x = e.clientX - rect.left;
                this.mouse.y = e.clientY - rect.top;
            });
             heroSection.addEventListener('mouseleave', () => {
                this.mouse.x = undefined;
                this.mouse.y = undefined;
            });
        }
        
        animate() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.particles.forEach(p1 => {
                // Update & Draw Particle
                p1.x += p1.vx;
                p1.y += p1.vy;
                
                if (p1.x < 0 || p1.x > this.canvas.width) p1.vx *= -1;
                if (p1.y < 0 || p1.y > this.canvas.height) p1.vy *= -1;
                
                this.ctx.beginPath();
                this.ctx.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
                this.ctx.fillStyle = p1.color;
                this.ctx.fill();

                // Draw lines to mouse
                if (this.mouse.x !== undefined) {
                    const dxMouse = p1.x - this.mouse.x;
                    const dyMouse = p1.y - this.mouse.y;
                    const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
                    if (distMouse < this.mouse.radius) {
                        this.ctx.beginPath();
                        this.ctx.moveTo(p1.x, p1.y);
                        this.ctx.lineTo(this.mouse.x, this.mouse.y);
                        this.ctx.strokeStyle = `rgba(255, 127, 39, ${1 - distMouse / this.mouse.radius})`;
                        this.ctx.lineWidth = 0.5;
                        this.ctx.stroke();
                    }
                }

                // Draw lines to other nearby particles
                for (let j = 0; j < this.particles.length; j++) {
                    const p2 = this.particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 120) {
                        this.ctx.beginPath();
                        this.ctx.moveTo(p1.x, p1.y);
                        this.ctx.lineTo(p2.x, p2.y);
                        this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 - distance / 120})`;
                        this.ctx.lineWidth = 0.3;
                        this.ctx.stroke();
                    }
                }
            });
            
            this.animationId = requestAnimationFrame(() => this.animate());
        }
    }
    
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        new ParticleSystem(canvas);
    }
});