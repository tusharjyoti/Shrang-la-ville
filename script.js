document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll-based Header Animation
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Parallax Effect for Hero Background
    const heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', () => {
        let offset = window.pageYOffset;
        heroBg.style.transform = `scale(1.1) translateY(${offset * 0.4}px)`;
    });

    // 3. Intersection Observer for Reveal Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing after reveal
                // observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(revealCallback, observerOptions);

    // Targets
    const fadeElements = document.querySelectorAll('.fade-up, .reveal');
    fadeElements.forEach(el => observer.observe(el));

    // Initially trigger hero animations
    setTimeout(() => {
        document.querySelectorAll('.hero .fade-up').forEach(el => el.classList.add('active'));
    }, 300);

    // 4. Smooth Scroll for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Simple Form Handling (Visual Only)
    const form = document.getElementById('booking-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        btn.innerText = "Sending Inquiry...";
        btn.style.opacity = "0.7";
        
        setTimeout(() => {
            btn.innerText = "Sent Successfully";
            btn.style.background = "#2d2a26";
            form.reset();
        }, 2000);
    });
});