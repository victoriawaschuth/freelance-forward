/* EDITORIAL SCROLL ANIMATION */

const quote = document.querySelector('.market-quote');

if (quote && 'IntersectionObserver' in window) {
    quote.classList.add('reveal-ready');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.intersectionRatio >= 0.3) {
                entry.target.classList.add('is-visible');
            }

            if (!entry.isIntersecting) {
                entry.target.classList.remove('is-visible');
            }
        });
    }, { threshold: [0, 0.3] });

    observer.observe(quote);
}


/* COMPENSATION — WORD WAVE */

const compensationWave = document.querySelector(
    '#verguetung .word-wave'
);

if (compensationWave && 'IntersectionObserver' in window) {
    const compensationObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.6 }
    );

    compensationObserver.observe(compensationWave);
}
/* KI — COMPETENCE EXPANSION */

const competenceExpansion = document.querySelector(
    '#ki .competence-expansion'
);

if (competenceExpansion && 'IntersectionObserver' in window) {

    const competenceObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                } else {
                    entry.target.classList.remove('is-visible');
                }
            });
        },
        { threshold: 0.2 }
    );

    competenceObserver.observe(competenceExpansion);
}

/* FREEDOM — ANIMATED STATISTICS */

(() => {

    const matrix = document.querySelector('.freedom-matrix');
    const counter = document.querySelector('#freedom-counter');

    if (!matrix || !counter) return;

    const target = 71;
    const duration = 1600;
    const dots = [];

    for (let i = 0; i < 100; i++) {
        const dot = document.createElement('span');

        dot.className = 'freedom-dot';
        matrix.appendChild(dot);
        dots.push(dot);
    }

    function render(value) {
        counter.textContent = value;

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index < value);
        });
    }

    function animate() {

        let start = null;

        function frame(time) {

            if (start === null) start = time;

            const progress = Math.min(
                (time - start) / duration, 1
            );

            const value = Math.floor(progress * target);

            render(value);

            if (progress < 1) {
                requestAnimationFrame(frame);
            } else {
                render(target);
            }
        }

        requestAnimationFrame(frame);
    }

    if (
        !('IntersectionObserver' in window) ||
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) {
        render(target);
        return;
    }

    render(0);

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    animate();
                    observer.unobserve(entry.target);
                }

            });

        },
        { threshold: 0.4 }
    );

    observer.observe(matrix);

})();

/* KI — VIDEO PLAYBACK */

(() => {
    const video = document.getElementById('creator-video');

    if (!video) return;

    video.muted = true;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });
    }, { threshold: 0.15 });

    observer.observe(video);
})();
