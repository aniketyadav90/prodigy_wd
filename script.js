document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

        hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        
        const bars = hamburger.querySelectorAll('.bar');
        bars[0].style.transform = hamburger.classList.contains('active') ? 'rotate(45deg) translate(5px, 6px)' : 'none';
        bars[1].style.opacity = hamburger.classList.contains('active') ? '0' : '1';
        bars[2].style.transform = hamburger.classList.contains('active') ? 'rotate(-45deg) translate(5px, -6px)' : 'none';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const bars = hamburger.querySelectorAll('.bar');
            bars.forEach(bar => { bar.style.transform = 'none'; bar.style.opacity = '1'; });
        });
    });

    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = "Sending...";
        btn.disabled = true;

        setTimeout(() => {
            alert("Message sent successfully to Prodigy Infotech!");
            btn.innerText = originalText;
            btn.disabled = false;
            form.reset();
        }, 1500);
    });
});