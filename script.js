// Handle mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
    const toggleMenu = () => navLinks.classList.toggle('show');
    menuToggle.addEventListener('click', toggleMenu);
    menuToggle.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            toggleMenu();
        }
    });
}

// FAQ accordion logic
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');
    if (!button) return;

    button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', (!expanded).toString());
        item.classList.toggle('active');
    });
});

// Dynamic footer year
const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
