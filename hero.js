const hero = document.querySelector('.hero');
const focus = hero.querySelector('.focus-cursor');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

function resetFocus() {
    hero.classList.remove('is-tracking-pointer');
    focus.style.removeProperty('left');
    focus.style.removeProperty('top');
}

hero.addEventListener('pointermove', (event) => {
    if (!finePointer.matches || event.pointerType !== 'mouse') return;

    const bounds = hero.getBoundingClientRect();
    focus.style.left = `${event.clientX - bounds.left}px`;
    focus.style.top = `${event.clientY - bounds.top}px`;
    hero.classList.add('is-tracking-pointer');
});

hero.addEventListener('pointerleave', resetFocus);
hero.addEventListener('pointercancel', resetFocus);
finePointer.addEventListener('change', resetFocus);
