/**
 * Asmatullah Horra Portfolio - script.js
 * Premium interactivity using Vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Reveal Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Only reveal once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // 2. Custom Cursor Logic (Desktop only)
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Cursor Scaling on link hover
    const links = document.querySelectorAll('a, button, .card');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
            cursor.style.backgroundColor = 'rgba(0, 209, 255, 0.1)';
        });
        link.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.backgroundColor = 'transparent';
        });
    });

    // 3. Navigation Scroll Handling
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '1rem 5%';
            nav.style.backgroundColor = 'rgba(5, 5, 5, 0.9)';
        } else {
            nav.style.padding = '1.5rem 5%';
            nav.style.backgroundColor = 'transparent';
        }
    });

    // 4. Form Handling Placeholder (if needed in future)
    console.log("Asmatullah Horra Portfolio initialized. Visionary Mode Active.");
});
