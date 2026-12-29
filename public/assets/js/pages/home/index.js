(() => {
            const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
            if (!supportsHover) return;

            document.querySelectorAll('.home-faq-item').forEach((item) => {
                item.addEventListener('pointerenter', () => { item.open = true; });
                item.addEventListener('pointerleave', () => { item.open = false; });
            });
        })();
