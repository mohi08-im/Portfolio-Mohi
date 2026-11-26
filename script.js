// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');
const mobileLinks = document.querySelectorAll('.mobile-link');

navToggle.addEventListener('click', () => mobileMenu.classList.add('active'));
mobileClose.addEventListener('click', () => mobileMenu.classList.remove('active'));
mobileLinks.forEach(link => link.addEventListener('click', () => mobileMenu.classList.remove('active')));

// Scroll reveal
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// Counter animation
const statNumbers = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const text = el.textContent;
            const num = parseInt(text);
            const suffix = text.replace(/[0-9]/g, '');
            let current = 0;
            const increment = num / 30;
            const timer = setInterval(() => {
                current += increment;
                if (current >= num) {
                    el.textContent = num + suffix;
                    clearInterval(timer);
                } else {
                    el.textContent = Math.floor(current) + suffix;
                }
            }, 40);
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        const name = contactForm.querySelector('#name').value.trim();
        const senderEmail = contactForm.querySelector('#email').value.trim();
        const subject = contactForm.querySelector('#subject').value.trim();
        const message = contactForm.querySelector('#message').value.trim();

        if (!name || !message) {
            btn.textContent = 'Add your name and message';
            setTimeout(() => {
                btn.innerHTML = originalText;
            }, 2500);
            return;
        }

        const mailtoSubject = subject || `Portfolio message from ${name}`;
        const mailtoBody = [
            `Name: ${name}`,
            `Reply Email: ${senderEmail}`,
            '',
            message
        ].join('\n');
        const mailtoUrl = `mailto:mohiuddin11122408@gmail.com?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;

        btn.textContent = 'Opening Email...';
        window.location.href = mailtoUrl;

        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 2500);
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const hash = this.getAttribute('href');
        if (hash.length < 2) return;
        const target = document.querySelector(hash);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

document.querySelectorAll('.portrait-photo').forEach(img => {
    const reveal = () => {
        if (img.complete && img.naturalWidth > 0) {
            img.hidden = false;
        }
    };
    img.addEventListener('load', reveal);
    img.addEventListener('error', () => { img.hidden = true; });
    reveal();
});
