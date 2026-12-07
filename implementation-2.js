const projectNames = [
    'Damori Branding',
    'Rebranding',
    'Damori Branding',
    'Damori Branding',
];

const projectGrid = document.querySelector('#project-grid');
const projectCard = document.querySelector('#project-card');

for (const name of projectNames) {
    const card = projectCard.content.cloneNode(true);
    card.querySelector('h3').textContent = name;
    projectGrid.append(card);
}

if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-entering');
            observer.unobserve(entry.target);
        }
    }, { threshold: 0.12 });

    for (const group of [document.querySelector('.credentials'), projectGrid]) {
        Array.from(group.children).forEach((item, index) => {
            item.style.setProperty('--entry-delay', `${index * 75}ms`);
            reveal.observe(item);
        });
    }
}

const seam = document.querySelector('.cover-seam');
const cover = document.querySelector('.cover');
const desktopMotion = window.matchMedia('(min-width: 1001px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let seamFrame = 0;

function updateSeam() {
    seamFrame = 0;
    const progress = Math.min(1, Math.max(0, window.scrollY / cover.offsetHeight));
    seam.style.transform = `translateY(${progress * 16}px)`;
}

function scheduleSeamUpdate() {
    if (!seamFrame) seamFrame = window.requestAnimationFrame(updateSeam);
}

function syncSeamMotion() {
    if (desktopMotion.matches) {
        window.addEventListener('scroll', scheduleSeamUpdate, { passive: true });
        window.addEventListener('resize', scheduleSeamUpdate);
        scheduleSeamUpdate();
        return;
    }

    window.removeEventListener('scroll', scheduleSeamUpdate);
    window.removeEventListener('resize', scheduleSeamUpdate);
    window.cancelAnimationFrame(seamFrame);
    seamFrame = 0;
    seam.style.removeProperty('transform');
}

desktopMotion.addEventListener('change', syncSeamMotion);
syncSeamMotion();
