(() => {
    const frames = [...document.querySelectorAll('.img-container')];
    let lightOn = false;

    function toggleLight() {
        lightOn = !lightOn;
        frames.forEach(frame => {
            frame.classList.toggle('is-lit', lightOn);
            const pull = frame.querySelector('.photo-pull');
            pull.setAttribute('aria-pressed', String(lightOn));
            pull.setAttribute('aria-label', `Pull cord to turn photo light ${lightOn ? 'off' : 'on'}`);
        });
    }

    frames.forEach(frame => {
        const pull = frame.querySelector('.photo-pull');
        let startY = 0;
        let distance = 0;
        let lastDragToggle = 0;

        pull.addEventListener('pointerdown', event => {
            startY = event.clientY;
            distance = 0;
            pull.classList.add('dragging');
            pull.setPointerCapture(event.pointerId);
        });

        pull.addEventListener('pointermove', event => {
            if (!pull.hasPointerCapture(event.pointerId)) return;
            distance = Math.max(0, Math.min(55, event.clientY - startY));
            pull.style.setProperty('--pull-distance', `${distance}px`);
        });

        function release(event) {
            if (!pull.hasPointerCapture(event.pointerId)) return;
            pull.releasePointerCapture(event.pointerId);
            pull.classList.remove('dragging');
            pull.style.removeProperty('--pull-distance');
            if (event.type === 'pointerup' && distance >= 30) {
                toggleLight();
                lastDragToggle = performance.now();
            }
            distance = 0;
        }

        pull.addEventListener('pointerup', release);
        pull.addEventListener('pointercancel', release);
        pull.addEventListener('click', () => {
            if (performance.now() - lastDragToggle > 500) toggleLight();
        });
    });
})();
