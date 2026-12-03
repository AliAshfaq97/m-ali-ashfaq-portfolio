(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.querySelectorAll('.img-container').forEach(frame => {
        frame.addEventListener('pointerenter', () => frame.classList.add('is-lit'));
        frame.addEventListener('pointermove', event => {
            const bounds = frame.getBoundingClientRect();
            frame.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
            frame.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
        });
        frame.addEventListener('pointerleave', () => {
            frame.classList.remove('is-lit');
            frame.style.removeProperty('--pointer-x');
            frame.style.removeProperty('--pointer-y');
        });
    });
})();
