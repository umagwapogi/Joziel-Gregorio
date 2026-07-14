document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('navbar');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    const contactForm = document.querySelector('.contact-form');
    const themeToggle = document.getElementById('theme-toggle');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.borderBottom = '1px solid rgba(0, 240, 255, 0.2)';
            header.style.boxShadow = '0 4px 30px rgba(0, 240, 255, 0.05)';
        } else {
            header.style.borderBottom = 'none';
            header.style.boxShadow = 'none';
        }
    });

    const animateSkills = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.getAttribute('data-target');
                entry.target.style.width = targetWidth;
                observer.unobserve(entry.target);
            }
        });
    };

    const observerOptions = {
        root: null,
        threshold: 0.2
    };

    const observer = new IntersectionObserver(animateSkills, observerOptions);
    skillBars.forEach(bar => observer.observe(bar));

    const heroTitle = document.querySelector('.hero-title');
    const titles = ['Web Developer', 'UI/UX Enthusiast', 'Problem Solver'];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
        if (!heroTitle) return;

        const currentText = titles[titleIndex];

        if (!isDeleting) {
            heroTitle.textContent = currentText.slice(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(typeLoop, 1200);
                return;
            }
        } else {
            heroTitle.textContent = currentText.slice(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
            }
        }

        setTimeout(typeLoop, isDeleting ? 80 : 120);
    }

    typeLoop();

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            themeToggle.textContent = document.body.classList.contains('light-mode') ? 'Light' : 'Dark';
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const nameInput = contactForm.querySelector('#name');
            const name = nameInput ? nameInput.value.trim() : 'there';
            const greetingName = name || 'there';

            alert(`Thank you, ${greetingName}! I will get back to you soon.`);
            contactForm.reset();
        });
    }
});