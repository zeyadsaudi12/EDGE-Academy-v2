(() => {
    const scene = document.querySelector('.edge-depth-scene');
    if (!scene) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(pointer: fine)');
    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0;
    function render() {
        frame = 0;
        x += (targetX - x) * .09;
        y += (targetY - y) * .09;
        if (Math.abs(targetX - x) < .002 && Math.abs(targetY - y) < .002) {
            x = targetX;
            y = targetY;
        } else {
            frame = requestAnimationFrame(render);
        }
        scene.style.setProperty('--depth-x', x.toFixed(4));
        scene.style.setProperty('--depth-y', y.toFixed(4));
    }
    function schedule() {
        if (!frame) frame = requestAnimationFrame(render);
    }
    function reset() {
        targetX = targetY = 0;
        if (motion.matches) {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
            x = y = 0;
            scene.style.setProperty('--depth-x', 0);
            scene.style.setProperty('--depth-y', 0);
        } else schedule();
    }
    window.addEventListener('pointermove', event => {
        if (motion.matches || !finePointer.matches || event.pointerType === 'touch') return;
        targetX = (event.clientX / innerWidth - .5) * 2;
        targetY = (event.clientY / innerHeight - .5) * 2;
        schedule();
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    motion.addEventListener('change', reset);
})();
