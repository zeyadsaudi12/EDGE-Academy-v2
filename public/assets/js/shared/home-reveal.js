(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.remove('is-waiting');
            observer.unobserve(entry.target);
        }
    }, { threshold: 0.08 });
    function observe(element) {
        if (!element || element.classList.contains('home-reveal')) return;
        const rect = element.getBoundingClientRect();
        if (rect.top < innerHeight && rect.bottom > 0) return;
        element.classList.add('home-reveal', 'is-waiting');
        observer.observe(element);
    }
    document.querySelectorAll('.home-start-heading, .home-start-step, .teachers-section-header, .subject-showcase-heading, .section-main-title').forEach(observe);
    for (const id of ['teachersGrid', 'subjectsWrapper', 'latest-videos']) {
        const container = document.getElementById(id);
        if (!container) continue;
        const observeCards = () => Array.from(container.children).forEach(observe);
        observeCards();
        new MutationObserver(observeCards).observe(container, { childList: true });
    }
    document.addEventListener('focusin', event => {
        const item = event.target.closest('.is-waiting');
        if (item) {
            item.classList.remove('is-waiting');
            observer.unobserve(item);
        }
    });
})();
