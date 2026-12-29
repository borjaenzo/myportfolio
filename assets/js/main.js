// Theme
document.querySelector('.theme-toggle').addEventListener('click', () => {
    const root = document.documentElement;
    const theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked: applies to this visit only */ }
});

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-links');

function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
    }
});

// Highlight the section being read
const links = [...menu.querySelectorAll('a')];
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        const link = links.find(a => a.hash === `#${entry.target.id}`);
        if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
    });
}, { rootMargin: '-40% 0px -60% 0px' });

links.forEach(link => {
    const section = link.pathname === location.pathname && document.querySelector(link.hash);
    if (section) observer.observe(section);
});

// Deck screens
document.querySelectorAll('.slides-nav button').forEach(button => button.addEventListener('click', () => {
    const slides = button.closest('.deck-text').querySelector('.slides');
    slides.scrollBy({ left: button.dataset.dir * slides.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));
