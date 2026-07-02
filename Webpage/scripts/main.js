document.addEventListener('DOMContentLoaded', () => {
    
    // --- Preloader Logic ---
    const preloader = document.getElementById('preloader');
    const preText = document.getElementById('preloader-text');
    
    setTimeout(() => {
        if(preText) preText.innerText = '[System Ready. Initiating Sequence...]';
    }, 1000);

    setTimeout(() => {
        if(preloader) preloader.classList.add('hidden');
        initScrollReveal();
    }, 2000);

    // --- Custom Cursor Logic ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    
    if (cursorDot && cursorRing) {
        window.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                cursorDot.style.left = `${e.clientX}px`;
                cursorDot.style.top = `${e.clientY}px`;
                
                setTimeout(() => {
                    cursorRing.style.left = `${e.clientX}px`;
                    cursorRing.style.top = `${e.clientY}px`;
                }, 50);
            });
        });

        // Hover states for links
        const links = document.querySelectorAll('a, button, .magnetic-btn');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => document.body.classList.add('hover-link'));
            link.addEventListener('mouseleave', () => document.body.classList.remove('hover-link'));
        });

        // Hover state for Archive explore items
        const exploreItems = document.querySelectorAll('.explore-hover');
        exploreItems.forEach(item => {
            item.addEventListener('mouseenter', () => document.body.classList.add('hover-explore'));
            item.addEventListener('mouseleave', () => document.body.classList.remove('hover-explore'));
        });
    }

    // --- Magnetic Buttons Logic ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });

    // --- Navbar Scroll Effect ---
    const nav = document.getElementById('main-nav');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (!nav) return;
        
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Hide nav on scroll down, show on scroll up
        if (window.scrollY > lastScrollY && window.scrollY > 200) {
            nav.classList.add('nav-hidden');
        } else {
            nav.classList.remove('nav-hidden');
        }
        lastScrollY = window.scrollY;
    }, { passive: true });


    // --- Engine Section Canvas Animation ---
    initEngineCanvas();

});

// --- Scroll Reveal Logic ---
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-up');
    
    // Create an Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    });

    revealElements.forEach(el => observer.observe(el));
    
    // Immediately trigger elements in hero if they are already in view
    setTimeout(() => {
        const heroReveals = document.querySelectorAll('.hero-section .reveal-up');
        heroReveals.forEach(el => el.classList.add('is-visible'));
    }, 500); // Wait slightly after preloader hides
}

// --- Engine Canvas Animation (Glowing Nodes) ---
function initEngineCanvas() {
    const container = document.getElementById('engine-canvas-container');
    if (!container) return;

    const canvas = document.createElement('canvas');
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];

    function resize() {
        width = container.clientWidth;
        height = container.clientHeight;
        canvas.width = width;
        canvas.height = height;
    }

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(197, 160, 89, 0.4)'; // Vintage gold slightly more transparent
            ctx.fill();
        }
    }

    // Create particles
    for (let i = 0; i < 40; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(197, 160, 89, ${0.1 - dist/1500})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();
}
